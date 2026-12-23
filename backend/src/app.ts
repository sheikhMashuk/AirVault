import express, { type Express } from 'express';
import type { Config } from './config/env.ts';
import { createCors } from './middleware/cors.ts';
import { createErrorHandler } from './middleware/errorHandler.ts';
import { notFound } from './middleware/notFound.ts';
import { createRateLimiter } from './middleware/rateLimiter.ts';
import apiRoutes from './routes/index.ts';

/**
 * Builds the Express app from a config (see config/env.ts). It neither listens on a port
 * nor connects to MongoDB: server.ts does both, and tests build apps directly.
 */
export function createApp(config: Config): Express {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', config.trustProxy);

  // CORS runs first so the React client can also read 429 and error responses.
  app.use(createCors(config.corsOrigins));
  app.use(createRateLimiter(config.rateLimit));
  app.use(express.json({ limit: '100kb' }));

  app.use('/api', apiRoutes);

  app.use(notFound);
  app.use(createErrorHandler({ isProduction: config.isProduction }));

  return app;
}
