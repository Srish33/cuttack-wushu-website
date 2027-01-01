import bcrypt from 'bcryptjs';
import express from 'express';
import { MongoMemoryServer } from 'mongodb-memory-server';
import request from 'supertest';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../../app.js';
import { env } from '../../config/env.js';
import { connectDB, disconnectDB } from '../../database/connection/connectDB.js';
import { AdminSessionModel } from '../../database/models/AdminSession.js';
import { AdminUserModel } from '../../database/models/AdminUser.js';
import { AuthAuditLogModel } from '../../database/models/AuthAuditLog.js';
import { PasswordResetTokenModel } from '../../database/models/PasswordResetToken.js';
import { upsertAdminByEmail } from '../../database/repositories/adminAuthRepository.js';
import { errorHandler } from '../../shared/errors/errorHandler.js';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requirePermission } from '../../shared/middleware/requirePermission.js';
import { PERMISSIONS } from '../../shared/permissions/permissions.js';
import { hashToken } from '../../shared/utils/tokens.js';
import {
  forgotPasswordRateLimiter,
  loginRateLimiter,
  registerRateLimiter,
  resetPasswordRateLimiter,
} from './auth.routes.js';

const mockSendEmail = vi.fn();

vi.mock('resend', () => ({
  Resend: class MockResend {
    emails = { send: mockSendEmail };
  },
}));

const app = createApp({ clientOrigin: 'http://localhost:5173' });

const ADMIN_EMAIL = 'admin@cdwa-test.org';
const ADMIN_PASSWORD = 'StrongTestPassword!2026';

function extractCookieValue(setCookieHeader: string[] | string | undefined): string {
  const headers = Array.isArray(setCookieHeader)
    ? setCookieHeader
    : setCookieHeader
      ? [setCookieHeader]
      : [];
  const match = headers.find((header) => header.startsWith(`${env.SESSION_COOKIE_NAME}=`));
  if (!match) return '';
  return match.split(';')[0] ?? '';
}

function extractTokenFromHtml(html: string): string {
  const match = html.match(/token=([a-f0-9]{64})/);
  return match?.[1] ?? '';
}

describe('Admin authentication & authorization (integration)', () => {
  let mongod: MongoMemoryServer;
  let adminId: string;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    await connectDB(mongod.getUri());
  }, 120000);

  afterAll(async () => {
    await disconnectDB();
    await mongod.stop();
  });

  beforeEach(async () => {
    mockSendEmail.mockReset();
    loginRateLimiter.reset();
    forgotPasswordRateLimiter.reset();
    resetPasswordRateLimiter.reset();
    registerRateLimiter.reset();
    env.REGISTER_ALLOWED = false;
    env.RESEND_API_KEY = '';
    env.RESEND_FROM_EMAIL = '';

    await Promise.all([
      AdminUserModel.deleteMany({}),
      AdminSessionModel.deleteMany({}),
      PasswordResetTokenModel.deleteMany({}),
      AuthAuditLogModel.deleteMany({}),
    ]);

    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);
    const admin = await upsertAdminByEmail({
      fullName: 'CDWA Test Admin',
      email: ADMIN_EMAIL,
      passwordHash,
      permissions: [PERMISSIONS.NEWS_ARTICLES_VIEW, PERMISSIONS.NEWS_ARTICLES_CREATE],
      isActive: true,
    });
    adminId = admin.id;
  });

  afterEach(() => {
    env.REGISTER_ALLOWED = false;
  });

  it('rejects unauthenticated access to /api/v1/auth/me with 401', async () => {
    const res = await request(app).get('/api/v1/auth/me');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('validates login input fields and email format', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'not-an-email', password: '' });
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details.email).toBeDefined();
    expect(res.body.error.details.password).toBeDefined();
  });

  it('returns identical generic 401 for wrong password and unknown email', async () => {
    const wrongPassword = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: 'WrongPassword123!' });
    const unknownEmail = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'nobody@cdwa-test.org', password: 'WrongPassword123!' });

    expect(wrongPassword.status).toBe(401);
    expect(unknownEmail.status).toBe(401);
    expect(wrongPassword.body.error.message).toBe(unknownEmail.body.error.message);
  });

  it('logs in, sets HttpOnly cookie, stores only hashed session token, and verifies /me', async () => {
    const loginRes = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });

    expect(loginRes.status).toBe(200);
    expect(loginRes.body.user.email).toBe(ADMIN_EMAIL);
    expect(loginRes.body.user).not.toHaveProperty('passwordHash');
    expect(loginRes.body.session.inactivityTimeoutMinutes).toBe(env.SESSION_INACTIVITY_MINUTES);

    const setCookies = loginRes.headers['set-cookie'];
    const rawCookieLine = Array.isArray(setCookies) ? setCookies[0] : setCookies;
    expect(rawCookieLine).toContain('HttpOnly');
    expect(rawCookieLine).toContain('SameSite=Lax');

    const cookiePair = extractCookieValue(setCookies);
    const rawToken = cookiePair.split('=')[1] ?? '';
    expect(rawToken).toMatch(/^[a-f0-9]{64}$/);

    const storedSession = await AdminSessionModel.findOne({ tokenHash: hashToken(rawToken) });
    expect(storedSession).not.toBeNull();
    expect(await AdminSessionModel.findOne({ tokenHash: rawToken })).toBeNull();

    const meRes = await request(app).get('/api/v1/auth/me').set('Cookie', cookiePair);
    expect(meRes.status).toBe(200);
    expect(meRes.body.user.id).toBe(adminId);
  });

  it('rejects disabled accounts', async () => {
    await AdminUserModel.updateOne({ _id: adminId }, { $set: { isActive: false } });
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    expect(res.status).toBe(401);
  });

  it('locks account after 5 consecutive failed logins', async () => {
    for (let i = 0; i < 4; i++) {
      const attempt = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: ADMIN_EMAIL, password: 'WrongPassword123!' });
      expect(attempt.status).toBe(401);
    }

    const fifth = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: 'WrongPassword123!' });
    expect(fifth.status).toBe(429);
    expect(fifth.body.error.code).toBe('ACCOUNT_LOCKED');

    const whileLocked = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    expect(whileLocked.status).toBe(429);
  });

  it('destroys session on logout and expires inactive sessions', async () => {
    const loginRes = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    const cookiePair = extractCookieValue(loginRes.headers['set-cookie']);

    const logoutRes = await request(app).post('/api/v1/auth/logout').set('Cookie', cookiePair);
    expect(logoutRes.status).toBe(200);

    const afterLogout = await request(app).get('/api/v1/auth/me').set('Cookie', cookiePair);
    expect(afterLogout.status).toBe(401);

    const secondLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    const secondCookie = extractCookieValue(secondLogin.headers['set-cookie']);
    const rawToken = secondCookie.split('=')[1] ?? '';

    await AdminSessionModel.updateOne(
      { tokenHash: hashToken(rawToken) },
      { $set: { lastActivityAt: new Date(Date.now() - 31 * 60 * 1000) } },
    );

    const expiredRes = await request(app).get('/api/v1/auth/me').set('Cookie', secondCookie);
    expect(expiredRes.status).toBe(401);
    expect(expiredRes.body.error.code).toBe('SESSION_EXPIRED');
  });

  it('enforces permission middleware (401 unauthenticated, 403 missing, 200 granted)', async () => {
    const protectedApp = express();
    protectedApp.get(
      '/news-create',
      requireAuth,
      requirePermission(PERMISSIONS.NEWS_ARTICLES_CREATE),
      (_req, res) => res.json({ ok: true }),
    );
    protectedApp.get(
      '/news-delete',
      requireAuth,
      requirePermission(PERMISSIONS.NEWS_ARTICLES_DELETE),
      (_req, res) => res.json({ ok: true }),
    );
    protectedApp.use(errorHandler);

    const noAuth = await request(protectedApp).get('/news-create');
    expect(noAuth.status).toBe(401);

    const loginRes = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    const cookiePair = extractCookieValue(loginRes.headers['set-cookie']);

    const allowed = await request(protectedApp).get('/news-create').set('Cookie', cookiePair);
    expect(allowed.status).toBe(200);

    const forbidden = await request(protectedApp).get('/news-delete').set('Cookie', cookiePair);
    expect(forbidden.status).toBe(403);
    expect(forbidden.body.error.code).toBe('FORBIDDEN');
  });

  it('returns 503 when Resend credentials are not configured', async () => {
    const res = await request(app)
      .post('/api/v1/auth/forgot-password')
      .send({ email: ADMIN_EMAIL });
    expect(res.status).toBe(503);
    expect(res.body.error.code).toBe('EMAIL_SERVICE_UNAVAILABLE');
  });

  it('completes forgot-password -> Resend email -> validate -> reset -> prevent reuse -> login', async () => {
    env.RESEND_API_KEY = 're_test_key_placeholder';
    env.RESEND_FROM_EMAIL = 'noreply@cdwa-test.org';
    mockSendEmail.mockResolvedValue({ data: { id: 'email_123' }, error: null });

    const loginBefore = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    const oldCookie = extractCookieValue(loginBefore.headers['set-cookie']);

    const unknownRes = await request(app)
      .post('/api/v1/auth/forgot-password')
      .send({ email: 'missing@cdwa-test.org' });
    expect(unknownRes.status).toBe(200);
    expect(mockSendEmail).not.toHaveBeenCalled();

    const forgotRes = await request(app)
      .post('/api/v1/auth/forgot-password')
      .send({ email: ADMIN_EMAIL });
    expect(forgotRes.status).toBe(200);
    expect(forgotRes.body.message).toBe(unknownRes.body.message);
    expect(mockSendEmail).toHaveBeenCalledTimes(1);

    const emailPayload = mockSendEmail.mock.calls[0]?.[0] as {
      from: string;
      to: string;
      subject: string;
      html: string;
    };
    expect(emailPayload.from).toBe('noreply@cdwa-test.org');
    expect(emailPayload.to).toBe(ADMIN_EMAIL);

    const resetToken = extractTokenFromHtml(emailPayload.html);
    expect(resetToken).toMatch(/^[a-f0-9]{64}$/);
    expect(
      await PasswordResetTokenModel.findOne({ tokenHash: hashToken(resetToken) }),
    ).not.toBeNull();
    expect(await PasswordResetTokenModel.findOne({ tokenHash: resetToken })).toBeNull();

    const validateOk = await request(app).get(
      `/api/v1/auth/reset-password/validate?token=${resetToken}`,
    );
    expect(validateOk.status).toBe(200);
    expect(validateOk.body.valid).toBe(true);

    const newPassword = 'UpdatedStrongPassword!2027';
    const mismatchRes = await request(app).post('/api/v1/auth/reset-password').send({
      token: resetToken,
      newPassword,
      confirmPassword: 'DifferentPassword!2027',
    });
    expect(mismatchRes.status).toBe(400);

    const resetRes = await request(app).post('/api/v1/auth/reset-password').send({
      token: resetToken,
      newPassword,
      confirmPassword: newPassword,
    });
    expect(resetRes.status).toBe(200);

    // Existing session must be invalidated after password reset.
    const oldSessionRes = await request(app).get('/api/v1/auth/me').set('Cookie', oldCookie);
    expect(oldSessionRes.status).toBe(401);

    // Token reuse must fail.
    const reuseRes = await request(app).post('/api/v1/auth/reset-password').send({
      token: resetToken,
      newPassword: 'AnotherPassword!2028',
      confirmPassword: 'AnotherPassword!2028',
    });
    expect(reuseRes.status).toBe(400);
    expect(reuseRes.body.error.code).toBe('INVALID_RESET_TOKEN');

    const oldPwLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    expect(oldPwLogin.status).toBe(401);

    const newPwLogin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: newPassword });
    expect(newPwLogin.status).toBe(200);
  });

  it('cleans up reset token and returns 502 when Resend fails to deliver', async () => {
    env.RESEND_API_KEY = 're_test_key_placeholder';
    env.RESEND_FROM_EMAIL = 'noreply@cdwa-test.org';
    mockSendEmail.mockResolvedValue({
      data: null,
      error: { name: 'validation_error', statusCode: 403, message: 'Domain not verified' },
    });

    const res = await request(app)
      .post('/api/v1/auth/forgot-password')
      .send({ email: ADMIN_EMAIL });
    expect(res.status).toBe(502);
    expect(res.body.error.code).toBe('EMAIL_DELIVERY_FAILED');
    expect(await PasswordResetTokenModel.countDocuments()).toBe(0);
    const failedLog = await AuthAuditLogModel.findOne({ event: 'PASSWORD_RESET_EMAIL_FAILED' });
    expect(failedLog).not.toBeNull();
  });

  it('changes password for authenticated admin and revokes other sessions', async () => {
    const sessionOne = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    const sessionTwo = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });

    const cookieOne = extractCookieValue(sessionOne.headers['set-cookie']);
    const cookieTwo = extractCookieValue(sessionTwo.headers['set-cookie']);

    const newPassword = 'ChangedAdminPassword!2027';
    const changeRes = await request(app)
      .post('/api/v1/auth/change-password')
      .set('Cookie', cookieOne)
      .send({
        currentPassword: ADMIN_PASSWORD,
        newPassword,
        confirmPassword: newPassword,
      });
    expect(changeRes.status).toBe(200);

    expect((await request(app).get('/api/v1/auth/me').set('Cookie', cookieOne)).status).toBe(200);
    expect((await request(app).get('/api/v1/auth/me').set('Cookie', cookieTwo)).status).toBe(401);
  });
});
