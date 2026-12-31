import { Resend } from 'resend';
import { env } from '../../config/env.js';

let cachedClient: Resend | null = null;
let cachedApiKey: string | null = null;

export function getResendConfig(): { apiKey: string; fromEmail: string } | null {
  const apiKey = env.RESEND_API_KEY.trim();
  const fromEmail = env.RESEND_FROM_EMAIL.trim();
  if (!apiKey || !fromEmail) return null;
  return { apiKey, fromEmail };
}

export function isResendConfigured(): boolean {
  return getResendConfig() !== null;
}

export function getResendClient(): { client: Resend; fromEmail: string } | null {
  const config = getResendConfig();
  if (!config) return null;

  if (!cachedClient || cachedApiKey !== config.apiKey) {
    cachedClient = new Resend(config.apiKey);
    cachedApiKey = config.apiKey;
  }

  return { client: cachedClient, fromEmail: config.fromEmail };
}
