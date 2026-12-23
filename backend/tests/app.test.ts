import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import express from 'express';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { createApp } from '../src/app.ts';
import { connectDatabase, disconnectDatabase } from '../src/config/database.ts';
import { loadConfig, type Config } from '../src/config/env.ts';
import { createErrorHandler } from '../src/middleware/errorHandler.ts';

const CLIENT_ORIGIN = 'http://localhost:5173';

/** A real, throwaway MongoDB server, so these tests need no MongoDB installed. */
let mongod: MongoMemoryServer;
let config: Config;

before(async () => {
  mongod = await MongoMemoryServer.create();
  config = loadConfig({
    MONGODB_URI: mongod.getUri('airvault-test'),
    JWT_SECRET: 'x'.repeat(32),
    NODE_ENV: 'test',
  });
  await connectDatabase(config.mongodbUri);
});

after(async () => {
  await disconnectDatabase();
  await mongod?.stop();
});

describe('GET /api/health', () => {
  it('returns status ok while MongoDB is connected', async () => {
    const res = await request(createApp(config))
      .get('/api/health')
      .expect('Content-Type', /json/)
      .expect(200);

    assert.equal(res.body.status, 'ok');
    assert.equal(res.body.database, 'connected');
    assert.equal(typeof res.body.uptime, 'number');
    assert.ok(!Number.isNaN(Date.parse(res.body.timestamp)), 'timestamp is a date');
    assert.equal(res.headers['cache-control'], 'no-store');
  });
});

describe('CORS', () => {
  it('lets the React client origin read responses', async () => {
    const res = await request(createApp(config)).get('/api/health').set('Origin', CLIENT_ORIGIN).expect(200);

    assert.equal(res.headers['access-control-allow-origin'], CLIENT_ORIGIN);
    assert.equal(res.headers['access-control-allow-credentials'], 'true');
  });

  it('gives other origins no CORS headers', async () => {
    const res = await request(createApp(config)).get('/api/health').set('Origin', 'https://evil.example').expect(200);

    assert.equal(res.headers['access-control-allow-origin'], undefined);
  });

  it('answers preflight requests from the client', async () => {
    const res = await request(createApp(config))
      .options('/api/health')
      .set('Origin', CLIENT_ORIGIN)
      .set('Access-Control-Request-Method', 'POST')
      .expect(204);

    assert.equal(res.headers['access-control-allow-origin'], CLIENT_ORIGIN);
    assert.match(res.headers['access-control-allow-methods'], /POST/);
  });
});

describe('rate limiter', () => {
  it('answers 429 once an IP address goes over the limit', async () => {
    const app = createApp({ ...config, rateLimit: { windowMs: 60_000, limit: 2 } });

    await request(app).get('/api/health').expect(200);
    const second = await request(app).get('/api/health').expect(200);
    const third = await request(app).get('/api/health').expect(429);

    assert.ok(second.headers['ratelimit-policy'], 'sends the RateLimit-Policy header');
    assert.deepEqual(third.body, { status: 'error', message: 'Too many requests. Please try again later.' });
  });
});

describe('errors', () => {
  it('answers unknown routes with a JSON 404', async () => {
    const res = await request(createApp(config)).get('/api/does-not-exist').expect(404);

    assert.deepEqual(res.body, { status: 'error', message: 'Not found: GET /api/does-not-exist' });
  });

  it('answers malformed JSON with a 400', async () => {
    const res = await request(createApp(config))
      .post('/api/health')
      .set('Content-Type', 'application/json')
      .send('{"broken"')
      .expect(400);

    assert.deepEqual(res.body, { status: 'error', message: 'Request body is not valid JSON.' });
  });

  it('does not advertise Express in the headers', async () => {
    const res = await request(createApp(config)).get('/api/health');

    assert.equal(res.headers['x-powered-by'], undefined);
  });

  it('hides server error details in production', async (t) => {
    t.mock.method(console, 'error', () => {});
    const app = express();
    app.get('/boom', () => {
      throw new Error('internal detail');
    });
    app.use(createErrorHandler({ isProduction: true }));

    const res = await request(app).get('/boom').expect(500);

    assert.deepEqual(res.body, { status: 'error', message: 'Internal server error' });
  });

  it('shows server error details outside production', async (t) => {
    t.mock.method(console, 'error', () => {});
    const app = express();
    app.get('/boom', () => {
      throw new Error('Something broke');
    });
    app.use(createErrorHandler({ isProduction: false }));

    const res = await request(app).get('/boom').expect(500);

    assert.equal(res.body.message, 'Something broke');
    assert.match(res.body.stack, /Something broke/);
  });

  it('answers anything thrown that is not an Error with a generic 500', async (t) => {
    t.mock.method(console, 'error', () => {});
    const app = express();
    app.get('/boom', (_req, _res, next) => next('a plain string'));
    app.use(createErrorHandler({ isProduction: false }));

    const res = await request(app).get('/boom').expect(500);

    assert.deepEqual(res.body, { status: 'error', message: 'Something went wrong' });
  });
});

// Runs last because it closes the shared connection.
describe('when MongoDB is disconnected', () => {
  it('GET /api/health returns 503 with status error', async () => {
    await disconnectDatabase();

    const res = await request(createApp(config)).get('/api/health').expect(503);

    assert.equal(res.body.status, 'error');
    assert.equal(res.body.database, 'disconnected');
  });
});
