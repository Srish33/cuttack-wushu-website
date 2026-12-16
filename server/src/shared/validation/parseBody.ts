import type { ZodType } from 'zod';
import { ValidationError } from '../errors/AppError.js';

/** Parses a request body, flattening Zod issues into the shared {field: message} details shape. */
export function parseBody<T>(schema: ZodType<T>, body: unknown): T {
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    const details: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path.join('.') || 'body';
      if (!(field in details)) details[field] = issue.message;
    }
    throw new ValidationError('Validation failed', details);
  }
  return parsed.data;
}
