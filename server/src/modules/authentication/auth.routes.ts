import { Router, type Request } from 'express';
import { env } from '../../config/env.js';
import { findSessionByTokenHash } from '../../database/repositories/adminAuthRepository.js';
import { isRegistrationAllowed } from '../../services/settings/settingsService.js';
import { AppError } from '../../shared/errors/AppError.js';
import { createRateLimiter } from '../../shared/middleware/rateLimit.js';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { clearSessionCookie, parseCookies, setSessionCookie } from '../../shared/utils/cookies.js';
import { hashToken } from '../../shared/utils/tokens.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import {
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  resetTokenQuerySchema,
} from './auth.schemas.js';
import {
  changeAdminPassword,
  loginAdmin,
  logoutAdmin,
  registerAdmin,
  requestPasswordReset,
  resetAdminPassword,
  sanitizeAdminUser,
  validateResetToken,
} from './auth.service.js';

const router = Router();

export const loginRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 20,
  message: 'Too many login attempts from this network. Please wait 15 minutes and try again.',
});

export const forgotPasswordRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 10,
  message: 'Too many password reset requests. Please wait 15 minutes and try again.',
});

export const resetPasswordRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 20,
  message:
    'Too many password reset attempts from this network. Please wait a moment and try again.',
});

export const registerRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 10,
  message:
    'Too many registration attempts from this network. Please wait 15 minutes and try again.',
});

function getRequestMeta(req: Request) {
  return {
    ipAddress: req.ip,
    userAgent: req.get('user-agent'),
  };
}

router.post('/login', loginRateLimiter.middleware, async (req, res) => {
  const credentials = parseBody(loginSchema, req.body);
  const result = await loginAdmin(credentials, getRequestMeta(req));
  setSessionCookie(res, result.rawToken, result.cookieMaxAgeMs);
  res.status(200).json({
    user: result.user,
    session: result.session,
  });
});

router.post('/logout', async (req, res) => {
  const cookies = parseCookies(req.headers.cookie);
  const rawToken = cookies[env.SESSION_COOKIE_NAME];
  let adminId: string | undefined;
  if (rawToken) {
    const existing = await findSessionByTokenHash(hashToken(rawToken));
    adminId = existing?.adminId;
  }
  await logoutAdmin(rawToken, getRequestMeta(req), adminId);
  clearSessionCookie(res);
  res.status(200).json({ message: 'Signed out successfully.' });
});

router.post('/register', registerRateLimiter.middleware, async (req, res) => {
  if (!(await isRegistrationAllowed())) {
    throw new AppError('Registration is disabled.', 403, 'REGISTRATION_DISABLED');
  }
  const credentials = parseBody(registerSchema, req.body);
  const result = await registerAdmin(credentials);
  res.status(201).json(result);
});

router.get('/me', requireAuth, (req, res) => {
  const auth = req.auth!;
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    user: sanitizeAdminUser(auth.admin),
    session: {
      inactiveExpiresAt: auth.inactiveExpiresAt.toISOString(),
      absoluteExpiresAt: auth.absoluteExpiresAt.toISOString(),
      inactivityTimeoutMinutes: env.SESSION_INACTIVITY_MINUTES,
    },
  });
});

router.post('/forgot-password', forgotPasswordRateLimiter.middleware, async (req, res) => {
  const { email } = parseBody(forgotPasswordSchema, req.body);
  const result = await requestPasswordReset(email, getRequestMeta(req));
  res.status(200).json(result);
});

router.get('/reset-password/validate', resetPasswordRateLimiter.middleware, async (req, res) => {
  const parsed = resetTokenQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    throw new AppError(
      'This password reset link is invalid, expired, or already used.',
      400,
      'INVALID_RESET_TOKEN',
    );
  }
  await validateResetToken(parsed.data.token);
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ valid: true });
});

router.post('/reset-password', resetPasswordRateLimiter.middleware, async (req, res) => {
  const values = parseBody(resetPasswordSchema, req.body);
  const result = await resetAdminPassword(
    { token: values.token, newPassword: values.newPassword },
    getRequestMeta(req),
  );
  res.status(200).json(result);
});

router.post('/change-password', requireAuth, async (req, res) => {
  const auth = req.auth!;
  const values = parseBody(changePasswordSchema, req.body);
  const result = await changeAdminPassword(
    {
      adminId: auth.admin.id,
      currentSessionId: auth.sessionId,
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
    },
    getRequestMeta(req),
  );
  res.status(200).json(result);
});

export default router;
