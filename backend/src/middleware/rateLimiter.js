import { rateLimit } from 'express-rate-limit';

const options = {
  windowMs: 15 * 60 * 1000,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
};

export const apiLimiter = rateLimit({
  ...options,
  limit: 300,
  message: { message: 'Too many requests. Please try again in 15 minutes.' },
});

export const loginLimiter = rateLimit({
  ...options,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { message: 'Too many failed logins. Please try again in 15 minutes.' },
});
