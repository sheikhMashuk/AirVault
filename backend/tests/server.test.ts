import assert from 'node:assert/strict';
import { spawn, type ChildProcessByStdio } from 'node:child_process';
import { once } from 'node:events';
import type { Readable } from 'node:stream';
import { after, before, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { MongoMemoryServer } from 'mongodb-memory-server';
import type { Health } from '../src/services/health.service.ts';

const BACKEND_DIR = fileURLToPath(new URL('..', import.meta.url));
const API_VARIABLES = ['PORT', 'MONGODB_URI', 'JWT_SECRET', 'NODE_ENV', 'CORS_ORIGIN', 'TRUST_PROXY'];

interface RunningServer {
  child: ChildProcessByStdio<null, Readable, Readable>;
  /** Everything the server has printed so far, stdout and stderr together. */
  output: () => string;
}

/** This process's environment without any API settings, plus `extra`. */
function cleanEnv(extra: Record<string, string> = {}): NodeJS.ProcessEnv {
  const env: NodeJS.ProcessEnv = { ...process.env };
  for (const name of API_VARIABLES) delete env[name];
  return { ...env, ...extra };
}

/** Runs `node src/server.ts` like `npm run dev` does, but without reading .env. */
function startServer(env: NodeJS.ProcessEnv): RunningServer {
  const child = spawn(process.execPath, ['src/server.ts'], {
    cwd: BACKEND_DIR,
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let output = '';
  child.stdout.setEncoding('utf8').on('data', (chunk: string) => (output += chunk));
  child.stderr.setEncoding('utf8').on('data', (chunk: string) => (output += chunk));
  return { child, output: () => output };
}

/** Resolves with the port from the "listening on" line; rejects if the server exits first. */
function waitForPort(server: RunningServer, timeoutMs = 30_000): Promise<number> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => fail(new Error(`No "listening" line in time:\n${server.output()}`)), timeoutMs);
    const onData = () => {
      const match = server.output().match(/listening on http:\/\/localhost:(\d+)/);
      if (match) {
        cleanUp();
        resolve(Number(match[1]));
      }
    };
    const onExit = (code: number | null) => fail(new Error(`Server exited with code ${code}:\n${server.output()}`));

    function cleanUp() {
      clearTimeout(timer);
      server.child.stdout.off('data', onData);
      server.child.off('exit', onExit);
    }

    function fail(error: Error) {
      cleanUp();
      reject(error);
    }

    server.child.stdout.on('data', onData);
    server.child.once('exit', onExit);
  });
}

let mongod: MongoMemoryServer;

before(async () => {
  mongod = await MongoMemoryServer.create();
});

after(async () => {
  await mongod?.stop();
});

describe('server.ts', () => {
  it('connects to MongoDB first, then answers GET /api/health on PORT', async (t) => {
    const server = startServer(
      cleanEnv({
        PORT: '0',
        MONGODB_URI: mongod.getUri('airvault-test'),
        JWT_SECRET: 'x'.repeat(32),
        NODE_ENV: 'test',
      }),
    );
    t.after(() => server.child.kill());

    const port = await waitForPort(server);
    const output = server.output();
    assert.ok(
      output.indexOf('MongoDB connected') < output.indexOf('listening on'),
      `connects to MongoDB before listening:\n${output}`,
    );

    const res = await fetch(`http://localhost:${port}/api/health`);
    const body = (await res.json()) as Health;

    assert.equal(res.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.database, 'connected');
  });

  it('refuses to start and names the missing settings', async () => {
    const server = startServer(cleanEnv());
    const [code] = await once(server.child, 'close');

    assert.equal(code, 1);
    assert.match(server.output(), /MONGODB_URI is missing/);
    assert.match(server.output(), /JWT_SECRET is missing/);
  });
});
