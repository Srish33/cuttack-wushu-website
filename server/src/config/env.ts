import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  MONGODB_URI: z.string().optional().default(''),
  CLIENT_URI: z.string().url().default('http://localhost:5173'),
  FRONTEND_URL: z
    .string()
    .optional()
    .default('')
    .refine((value) => !value || /^https?:\/\/.+/.test(value), {
      message: 'FRONTEND_URL must be a valid http(s) URL',
    }),
  DNS_SERVERS: z.string().optional().default(''),
  REGISTER_ALLOWED: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true'),
  RESEND_API_KEY: z.string().optional().default(''),
  RESEND_FROM_EMAIL: z.string().optional().default(''),
  SESSION_COOKIE_NAME: z.string().min(1).default('cdwa_admin_session'),
  SESSION_INACTIVITY_MINUTES: z.coerce.number().int().positive().default(30),
  SESSION_ABSOLUTE_HOURS: z.coerce.number().int().positive().default(12),
  PASSWORD_RESET_EXPIRY_MINUTES: z.coerce.number().int().positive().default(15),
  AUTH_COOKIE_SECURE: z
    .enum(['true', 'false', ''])
    .optional()
    .default('')
    .transform((value) => (value === '' ? undefined : value === 'true')),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid server environment variables:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = {
  ...parsed.data,
  FRONTEND_BASE_URL: (parsed.data.FRONTEND_URL || parsed.data.CLIENT_URI).replace(/\/$/, ''),
};
