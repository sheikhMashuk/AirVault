import type { RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import type { RateLimitSettings } from '../config/env.ts';

/**
 * Caps how many requests one IP address can make per time window. Over the cap the API
 * answers 429 Too Many Requests, and the RateLimit headers say when to try again.
 */
export function createRateLimiter({ windowMs, limit }: RateLimitSettings): RequestHandler {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: { status: 'error', message: 'Too many requests. Please try again later.' },
  });
}
