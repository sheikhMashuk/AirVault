import type { Server } from 'node:http';
import type { Express } from 'express';
import { createApp } from './app.ts';
import { connectDatabase, disconnectDatabase } from './config/database.ts';
import { ConfigError, loadConfig } from './config/env.ts';

const SHUTDOWN_TIMEOUT_MS = 10_000;

/** The extra fields Node puts on the error when listen() fails, e.g. EADDRINUSE. */
interface ListenError extends NodeJS.ErrnoException {
  port?: number;
}

/**
 * Starts the API in order: read and check the settings, connect to MongoDB, mount the
 * middleware and routes (createApp), then listen on PORT.
 */
async function start(): Promise<void> {
  const config = loadConfig();

  const db = await connectDatabase(config.mongodbUri);
  console.log(`MongoDB connected: ${db.host}:${db.port}/${db.name}`);

  const app = createApp(config);
  const server = await listen(app, config.port);
  console.log(
    `AirVault API listening on http://localhost:${boundPort(server, config.port)} (${config.nodeEnv})`,
  );

  let shuttingDown = false;

  db.on('disconnected', () => {
    if (!shuttingDown) console.warn('MongoDB disconnected. Mongoose will keep trying to reconnect.');
  });
  db.on('reconnected', () => console.log('MongoDB reconnected'));
  db.on('error', (error: Error) => console.error('MongoDB error:', error.message));

  function shutdown(signal: NodeJS.Signals): void {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`${signal} received: closing the server`);

    setTimeout(() => {
      console.error('Shutdown took longer than 10 seconds. Forcing exit.');
      process.exit(1);
    }, SHUTDOWN_TIMEOUT_MS).unref();

    server.close(() => {
      disconnectDatabase().then(
        () => process.exit(0),
        (error: Error) => {
          console.error('Could not close the MongoDB connection:', error.message);
          process.exit(1);
        },
      );
    });
  }

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

function listen(app: Express, port: number): Promise<Server> {
  return new Promise((resolve, reject) => {
    const server = app.listen(port);
    server.once('listening', () => resolve(server));
    server.once('error', reject);
  });
}

/** The port the server really listens on. It differs from PORT when PORT is 0 (any free port). */
function boundPort(server: Server, fallback: number): number {
  const address = server.address();
  return typeof address === 'object' && address !== null ? address.port : fallback;
}

function describeStartupError(error: unknown): string {
  if (error instanceof ConfigError) {
    return `${error.message}\nCopy .env.example to .env in the backend folder and fill in the values.`;
  }
  if (!(error instanceof Error)) return String(error);

  const { code, port } = error as ListenError;
  if (code === 'EADDRINUSE') {
    return `Port ${port} is already in use. Stop the program using it or set another PORT in .env.`;
  }
  if (error.name === 'MongooseServerSelectionError') {
    return `Could not connect to MongoDB: ${error.message}\nCheck that MongoDB is running and that MONGODB_URI in .env is correct.`;
  }
  return error.stack ?? String(error);
}

start().catch((error: unknown) => {
  console.error(`AirVault API failed to start.\n${describeStartupError(error)}`);
  process.exit(1);
});
