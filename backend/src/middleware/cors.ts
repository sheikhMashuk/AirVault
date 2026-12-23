import cors from 'cors';
import type { RequestHandler } from 'express';

/**
 * Lets the listed browser origins (the React client) call the API, cookies included.
 * Other sites get no CORS headers, so browsers block their requests.
 */
export function createCors(origins: readonly string[]): RequestHandler {
  return cors({ origin: [...origins], credentials: true });
}
