import { getHealth } from '../services/healthService.js';

export function checkHealth(req, res) {
  const health = getHealth();
  res.status(health.status === 'ok' ? 200 : 503).json(health);
}
