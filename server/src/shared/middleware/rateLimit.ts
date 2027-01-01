import type { NextFunction, Request, RequestHandler, Response } from 'express';
import { AppError } from '../errors/AppError.js';

export interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  message?: string;
  keyGenerator?: (req: Request) => string;
}

export interface RateLimiter {
  middleware: RequestHandler;
  reset: () => void;
}

/** Sliding-window in-memory rate limiter for public authentication endpoints. */
export function createRateLimiter({
  windowMs,
  maxRequests,
  message = 'Too many attempts. Please wait a moment and try again.',
  keyGenerator = (req) => req.ip || req.socket.remoteAddress || 'unknown',
}: RateLimitOptions): RateLimiter {
  const hits = new Map<string, number[]>();

  const middleware: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    const cutoff = now - windowMs;
    const key = keyGenerator(req);
    const recent = (hits.get(key) ?? []).filter((timestamp) => timestamp > cutoff);

    if (recent.length >= maxRequests) {
      const oldest = recent[0] ?? now;
      const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSeconds));
      next(new AppError(message, 429, 'RATE_LIMITED'));
      return;
    }

    recent.push(now);
    hits.set(key, recent);
    next();
  };

  return {
    middleware,
    reset: () => hits.clear(),
  };
}
