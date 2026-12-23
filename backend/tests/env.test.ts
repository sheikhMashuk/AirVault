import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ConfigError, loadConfig, type Env } from '../src/config/env.ts';

const VALID_ENV = {
  MONGODB_URI: 'mongodb://127.0.0.1:27017/airvault',
  JWT_SECRET: 'a'.repeat(32),
};

/** The problems loadConfig reports for `env`; fails the test if it does not throw. */
function problemsFor(env: Env): readonly string[] {
  try {
    loadConfig(env);
  } catch (error) {
    assert.ok(error instanceof ConfigError, `expected a ConfigError, got ${error}`);
    return error.problems;
  }
  assert.fail('expected loadConfig to throw');
}

describe('loadConfig', () => {
  it('reads PORT, MONGODB_URI and JWT_SECRET from the environment', () => {
    const config = loadConfig({ ...VALID_ENV, PORT: '8080' });

    assert.equal(config.port, 8080);
    assert.equal(config.mongodbUri, VALID_ENV.MONGODB_URI);
    assert.equal(config.jwtSecret, VALID_ENV.JWT_SECRET);
  });

  it('defaults to port 5000, development mode and the Vite dev server origin', () => {
    const config = loadConfig(VALID_ENV);

    assert.equal(config.port, 5000);
    assert.equal(config.nodeEnv, 'development');
    assert.equal(config.isProduction, false);
    assert.deepEqual(config.corsOrigins, ['http://localhost:5173']);
    assert.equal(config.trustProxy, false);
  });

  it('accepts a mongodb+srv:// Atlas connection string', () => {
    const uri = 'mongodb+srv://cluster0.example.mongodb.net/airvault';

    assert.equal(loadConfig({ ...VALID_ENV, MONGODB_URI: uri }).mongodbUri, uri);
  });

  it('reports every missing required variable at once', () => {
    assert.deepEqual(problemsFor({}), ['MONGODB_URI is missing.', 'JWT_SECRET is missing.']);
  });

  it('rejects a PORT that is not a whole number from 0 to 65535', () => {
    for (const PORT of ['abc', '70000', '-1', '50.5']) {
      assert.match(problemsFor({ ...VALID_ENV, PORT }).join(' '), /PORT must be/, `PORT=${PORT}`);
    }
  });

  it('rejects a MONGODB_URI that is not a MongoDB connection string', () => {
    assert.deepEqual(problemsFor({ ...VALID_ENV, MONGODB_URI: 'localhost:27017/airvault' }), [
      'MONGODB_URI must start with mongodb:// or mongodb+srv://.',
    ]);
  });

  it('rejects a JWT_SECRET shorter than 32 characters without repeating it', () => {
    assert.deepEqual(problemsFor({ ...VALID_ENV, JWT_SECRET: 'short-secret' }), [
      'JWT_SECRET must be at least 32 characters long.',
    ]);
  });

  it('reads a comma-separated CORS_ORIGIN list and rejects a path or trailing slash', () => {
    const config = loadConfig({ ...VALID_ENV, CORS_ORIGIN: 'http://localhost:5173, https://airvault.example' });

    assert.deepEqual(config.corsOrigins, ['http://localhost:5173', 'https://airvault.example']);
    assert.match(problemsFor({ ...VALID_ENV, CORS_ORIGIN: 'http://localhost:5173/' }).join(' '), /CORS_ORIGIN/);
  });

  it('reads TRUST_PROXY as a number of proxies', () => {
    assert.equal(loadConfig({ ...VALID_ENV, TRUST_PROXY: '1' }).trustProxy, 1);
    assert.equal(loadConfig({ ...VALID_ENV, TRUST_PROXY: '0' }).trustProxy, false);
    assert.match(problemsFor({ ...VALID_ENV, TRUST_PROXY: 'yes' }).join(' '), /TRUST_PROXY/);
  });

  it('recognises production mode', () => {
    assert.equal(loadConfig({ ...VALID_ENV, NODE_ENV: 'production' }).isProduction, true);
  });
});
