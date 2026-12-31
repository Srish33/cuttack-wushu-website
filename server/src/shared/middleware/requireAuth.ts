import type { NextFunction, Request, Response } from 'express';
import { env } from '../../config/env.js';
import {
  deleteSessionById,
  findAdminById,
  findSessionByTokenHash,
  touchSession,
  writeAuthAuditLog,
  type AdminUserRecord,
} from '../../database/repositories/adminAuthRepository.js';
import { AppError, UnauthorizedError } from '../errors/AppError.js';
import { clearSessionCookie, parseCookies } from '../utils/cookies.js';
import { hashToken } from '../utils/tokens.js';

export interface AuthContext {
  admin: AdminUserRecord;
  sessionId: string;
  tokenHash: string;
  inactiveExpiresAt: Date;
  absoluteExpiresAt: Date;
}

declare module 'express-serve-static-core' {
  interface Request {
    auth?: AuthContext;
  }
}

export async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const cookies = parseCookies(req.headers.cookie);
    const rawToken = cookies[env.SESSION_COOKIE_NAME];
    if (!rawToken) {
      throw new UnauthorizedError('Authentication required.');
    }

    const tokenHash = hashToken(rawToken);
    const session = await findSessionByTokenHash(tokenHash);
    if (!session) {
      clearSessionCookie(res);
      throw new UnauthorizedError('Your session is invalid or has expired. Please sign in again.');
    }

    const now = new Date();
    const inactivityLimitMs = env.SESSION_INACTIVITY_MINUTES * 60 * 1000;
    const isAbsoluteExpired = session.expiresAt.getTime() <= now.getTime();
    const isInactiveExpired = now.getTime() - session.lastActivityAt.getTime() >= inactivityLimitMs;

    if (isAbsoluteExpired || isInactiveExpired) {
      await deleteSessionById(session.id);
      clearSessionCookie(res);
      await writeAuthAuditLog({
        event: 'SESSION_EXPIRED',
        adminId: session.adminId,
        ipAddress: req.ip,
        userAgent: req.get('user-agent'),
        metadata: { reason: isAbsoluteExpired ? 'absolute_timeout' : 'inactivity_timeout' },
      });
      throw new AppError('Your session has expired. Please sign in again.', 401, 'SESSION_EXPIRED');
    }

    const admin = await findAdminById(session.adminId);
    if (!admin || !admin.isActive) {
      await deleteSessionById(session.id);
      clearSessionCookie(res);
      throw new UnauthorizedError('This administrator account is unavailable.');
    }

    await touchSession(session.id, now);

    req.auth = {
      admin,
      sessionId: session.id,
      tokenHash,
      inactiveExpiresAt: new Date(now.getTime() + inactivityLimitMs),
      absoluteExpiresAt: session.expiresAt,
    };
    next();
  } catch (err) {
    next(err);
  }
}
