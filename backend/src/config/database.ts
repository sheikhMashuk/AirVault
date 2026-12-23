import mongoose, { type Connection } from 'mongoose';

export interface ConnectOptions {
  /** How long to wait for a MongoDB server to answer before giving up, in milliseconds. */
  serverSelectionTimeoutMS?: number;
}

/**
 * Opens the shared Mongoose connection. Resolves once MongoDB answers and rejects if no
 * server is reachable within `serverSelectionTimeoutMS`, so a wrong MONGODB_URI fails fast
 * at startup instead of hanging.
 */
export async function connectDatabase(
  uri: string,
  { serverSelectionTimeoutMS = 10_000 }: ConnectOptions = {},
): Promise<Connection> {
  await mongoose.connect(uri, { serverSelectionTimeoutMS });
  return mongoose.connection;
}

export function disconnectDatabase(): Promise<void> {
  return mongoose.disconnect();
}

/** The connection's state: "connected", "connecting", "disconnecting" or "disconnected". */
export function getDatabaseState(): string {
  return mongoose.STATES[mongoose.connection.readyState] ?? 'unknown';
}
