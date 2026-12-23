import type { Request, Response } from 'express';
import { getHealth } from '../services/health.service.ts';

/** GET /api/health: 200 with status "ok" while MongoDB is connected, otherwise 503. */
export function healthCheck(_req: Request, res: Response): void {
  const health = getHealth();

  res.set('Cache-Control', 'no-store');
  res.status(health.status === 'ok' ? 200 : 503).json(health);
}
