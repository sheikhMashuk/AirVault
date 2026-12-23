import type { Request, Response } from 'express';

/** Answers requests that matched no route with a JSON 404 instead of Express's HTML page. */
export function notFound(req: Request, res: Response): void {
  res.status(404).json({ status: 'error', message: `Not found: ${req.method} ${req.originalUrl}` });
}
