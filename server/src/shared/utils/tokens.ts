import { createHash, randomBytes } from 'node:crypto';

/** Generates an opaque 256-bit cryptographically random hex token. */
export function generateSecureToken(): string {
  return randomBytes(32).toString('hex');
}

/** Hashes tokens before persistence so database reads never expose live credentials. */
export function hashToken(rawToken: string): string {
  return createHash('sha256').update(rawToken).digest('hex');
}
