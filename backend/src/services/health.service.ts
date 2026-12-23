import { getDatabaseState } from '../config/database.ts';

/** The body of GET /api/health. */
export interface Health {
  /** "ok" while MongoDB is connected, otherwise "error". */
  status: 'ok' | 'error';
  /** The Mongoose connection state, e.g. "connected". */
  database: string;
  /** Seconds since the API process started. */
  uptime: number;
  /** When this report was made, as an ISO 8601 date. */
  timestamp: string;
}

/**
 * Reports whether the API can serve requests. It is healthy ("ok") only while the MongoDB
 * connection is up, because nearly every endpoint will need the database.
 */
export function getHealth(): Health {
  const database = getDatabaseState();

  return {
    status: database === 'connected' ? 'ok' : 'error',
    database,
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  };
}
