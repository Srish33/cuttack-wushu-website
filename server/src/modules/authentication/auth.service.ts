import bcrypt from 'bcryptjs';
import { env } from '../../config/env.js';
import {
  consumeResetTokenAtomically,
  createPasswordResetToken,
  createSession,
  deleteAllSessionsForAdmin,
  deleteResetTokenByHash,
  deleteSessionByTokenHash,
  findAdminByEmail,
  findAdminByEmailWithPassword,
  findAdminById,
  findAdminByIdWithPassword,
  findValidResetTokenByHash,
  invalidateUnusedResetTokensForAdmin,
  recordLoginFailure,
  recordLoginSuccess,
  updateAdminPassword,
  writeAuthAuditLog,
  type AdminUserRecord,
} from '../../database/repositories/adminAuthRepository.js';
import { createPendingRegistration } from '../../database/repositories/registrationRepository.js';
import {
  assertEmailServiceConfigured,
  sendPasswordResetEmail,
} from '../../shared/email/emailService.js';
import { AppError, UnauthorizedError } from '../../shared/errors/AppError.js';
import { generateSecureToken, hashToken } from '../../shared/utils/tokens.js';

import { assertLoginCanProceed } from './accountStatus.js';

export const BCRYPT_SALT_ROUNDS = 12;
const MAX_FAILED_LOGIN_ATTEMPTS = 5;
const LOGIN_LOCK_DURATION_MS = 15 * 60 * 1000;
const INVALID_CREDENTIALS_MESSAGE = 'Invalid email or password.';
const INVALID_RESET_TOKEN_MESSAGE =
  'This password reset link is invalid, expired, or already used.';
const FORGOT_PASSWORD_ACK_MESSAGE =
  'If an active administrator account matches that email, a password reset link has been sent.';

// Dummy hash keeps login response timing comparable when no account matches.
const DUMMY_PASSWORD_HASH = bcrypt.hashSync('cdwa-nonexistent-account-placeholder', 10);

export interface RequestMeta {
  ipAddress?: string | undefined;
  userAgent?: string | undefined;
}

export interface SanitizedAdminUser {
  id: string;
  fullName: string;
  email: string;
  role: AdminUserRecord['role'];
  roleId: string | null;
  roleName: string;
  permissions: string[];
  registrationStatus: 'pending' | 'approved' | 'rejected';
  lastLoginAt: string | null;
}

export interface SessionInfo {
  inactiveExpiresAt: string;
  absoluteExpiresAt: string;
  inactivityTimeoutMinutes: number;
}

export function sanitizeAdminUser(admin: AdminUserRecord): SanitizedAdminUser {
  return {
    id: admin.id,
    fullName: admin.fullName,
    email: admin.email,
    role: admin.role,
    roleId: admin.roleId,
    roleName: admin.roleName,
    permissions: admin.permissions,
    registrationStatus: admin.registrationStatus,
    lastLoginAt: admin.lastLoginAt ? admin.lastLoginAt.toISOString() : null,
  };
}

export async function loginAdmin(
  input: { email: string; password: string },
  meta: RequestMeta,
): Promise<{
  user: SanitizedAdminUser;
  session: SessionInfo;
  rawToken: string;
  cookieMaxAgeMs: number;
}> {
  const admin = await findAdminByEmailWithPassword(input.email);
  if (!admin) {
    await bcrypt.compare(input.password, DUMMY_PASSWORD_HASH);
    await writeAuthAuditLog({
      event: 'LOGIN_FAILURE',
      email: input.email,
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
      metadata: { reason: 'account_not_found' },
    });
    throw new UnauthorizedError(INVALID_CREDENTIALS_MESSAGE);
  }
  assertLoginCanProceed(admin, meta);
  if (!admin.isActive) {
    await bcrypt.compare(input.password, DUMMY_PASSWORD_HASH);
    await writeAuthAuditLog({
      event: 'LOGIN_FAILURE',
      email: input.email,
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
      metadata: { reason: 'account_disabled' },
    });
    throw new UnauthorizedError(INVALID_CREDENTIALS_MESSAGE);
  }

  const now = new Date();
  if (admin.lockedUntil && admin.lockedUntil.getTime() > now.getTime()) {
    await writeAuthAuditLog({
      event: 'LOGIN_LOCKED',
      adminId: admin.id,
      email: admin.email,
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
    });
    throw new AppError(
      'Too many failed login attempts. Please wait 15 minutes and try again.',
      429,
      'ACCOUNT_LOCKED',
    );
  }

  const passwordMatches = await bcrypt.compare(input.password, admin.passwordHash);
  if (!passwordMatches) {
    const failure = await recordLoginFailure(
      admin.id,
      MAX_FAILED_LOGIN_ATTEMPTS,
      LOGIN_LOCK_DURATION_MS,
    );
    await writeAuthAuditLog({
      event: failure.lockedUntil ? 'LOGIN_LOCKED' : 'LOGIN_FAILURE',
      adminId: admin.id,
      email: admin.email,
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
    });
    if (failure.lockedUntil) {
      throw new AppError(
        'Too many failed login attempts. Please wait 15 minutes and try again.',
        429,
        'ACCOUNT_LOCKED',
      );
    }
    throw new UnauthorizedError(INVALID_CREDENTIALS_MESSAGE);
  }

  const updatedAdmin = (await recordLoginSuccess(admin.id)) ?? admin;
  const rawToken = generateSecureToken();
  const absoluteLifetimeMs = env.SESSION_ABSOLUTE_HOURS * 60 * 60 * 1000;
  const inactivityLimitMs = env.SESSION_INACTIVITY_MINUTES * 60 * 1000;
  const expiresAt = new Date(now.getTime() + absoluteLifetimeMs);

  await createSession({
    tokenHash: hashToken(rawToken),
    adminId: admin.id,
    lastActivityAt: now,
    expiresAt,
    ipAddress: meta.ipAddress,
    userAgent: meta.userAgent,
  });

  await writeAuthAuditLog({
    event: 'LOGIN_SUCCESS',
    adminId: admin.id,
    email: admin.email,
    ipAddress: meta.ipAddress,
    userAgent: meta.userAgent,
  });

  return {
    user: sanitizeAdminUser(updatedAdmin),
    session: {
      inactiveExpiresAt: new Date(now.getTime() + inactivityLimitMs).toISOString(),
      absoluteExpiresAt: expiresAt.toISOString(),
      inactivityTimeoutMinutes: env.SESSION_INACTIVITY_MINUTES,
    },
    rawToken,
    cookieMaxAgeMs: absoluteLifetimeMs,
  };
}

export async function logoutAdmin(
  rawToken: string | undefined,
  meta: RequestMeta,
  adminId?: string,
): Promise<void> {
  if (rawToken) {
    await deleteSessionByTokenHash(hashToken(rawToken));
  }
  if (adminId) {
    await writeAuthAuditLog({
      event: 'LOGOUT',
      adminId,
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
    });
  }
}

export async function requestPasswordReset(
  email: string,
  meta: RequestMeta,
): Promise<{ message: string }> {
  // Check service availability before querying accounts so missing config never enumerates users.
  assertEmailServiceConfigured();

  const admin = await findAdminByEmail(email);
  if (!admin || !admin.isActive) {
    return { message: FORGOT_PASSWORD_ACK_MESSAGE };
  }

  await invalidateUnusedResetTokensForAdmin(admin.id);

  const rawToken = generateSecureToken();
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + env.PASSWORD_RESET_EXPIRY_MINUTES * 60 * 1000);
  await createPasswordResetToken({ tokenHash, adminId: admin.id, expiresAt });

  const resetUrl = `${env.FRONTEND_BASE_URL}/admin/reset-password?token=${encodeURIComponent(rawToken)}`;

  try {
    await sendPasswordResetEmail({
      to: admin.email,
      recipientName: admin.fullName,
      resetUrl,
      expiresInMinutes: env.PASSWORD_RESET_EXPIRY_MINUTES,
    });
  } catch (err) {
    await deleteResetTokenByHash(tokenHash);
    await writeAuthAuditLog({
      event: 'PASSWORD_RESET_EMAIL_FAILED',
      adminId: admin.id,
      email: admin.email,
      ipAddress: meta.ipAddress,
      userAgent: meta.userAgent,
    });
    throw err;
  }

  await writeAuthAuditLog({
    event: 'PASSWORD_RESET_REQUESTED',
    adminId: admin.id,
    email: admin.email,
    ipAddress: meta.ipAddress,
    userAgent: meta.userAgent,
  });

  return { message: FORGOT_PASSWORD_ACK_MESSAGE };
}

export async function validateResetToken(rawToken: string): Promise<boolean> {
  const token = await findValidResetTokenByHash(hashToken(rawToken));
  if (!token) {
    throw new AppError(INVALID_RESET_TOKEN_MESSAGE, 400, 'INVALID_RESET_TOKEN');
  }
  const admin = await findAdminById(token.adminId);
  if (!admin || !admin.isActive) {
    throw new AppError(INVALID_RESET_TOKEN_MESSAGE, 400, 'INVALID_RESET_TOKEN');
  }
  return true;
}

export async function resetAdminPassword(
  input: { token: string; newPassword: string },
  meta: RequestMeta,
): Promise<{ message: string }> {
  const consumed = await consumeResetTokenAtomically(hashToken(input.token));
  if (!consumed) {
    throw new AppError(INVALID_RESET_TOKEN_MESSAGE, 400, 'INVALID_RESET_TOKEN');
  }

  const admin = await findAdminById(consumed.adminId);
  if (!admin || !admin.isActive) {
    throw new AppError(INVALID_RESET_TOKEN_MESSAGE, 400, 'INVALID_RESET_TOKEN');
  }

  const passwordHash = await bcrypt.hash(input.newPassword, BCRYPT_SALT_ROUNDS);
  await updateAdminPassword(admin.id, passwordHash);
  await deleteAllSessionsForAdmin(admin.id);

  await writeAuthAuditLog({
    event: 'PASSWORD_RESET_COMPLETED',
    adminId: admin.id,
    email: admin.email,
    ipAddress: meta.ipAddress,
    userAgent: meta.userAgent,
  });

  return {
    message: 'Your password has been reset successfully. You can now sign in.',
  };
}

function isDuplicateKeyError(error: unknown): boolean {
  return (
    typeof error === 'object' && error !== null && (error as { code?: unknown }).code === 11000
  );
}

export async function registerAdmin(input: {
  fullName: string;
  email: string;
  password: string;
}): Promise<{ admin: AdminUserRecord; message: string }> {
  const normalizedEmail = input.email.toLowerCase().trim();
  const existing = await findAdminByEmail(normalizedEmail);
  if (existing) {
    throw new AppError('An administrator with this email already exists.', 409, 'EMAIL_TAKEN');
  }

  const passwordHash = await bcrypt.hash(input.password, BCRYPT_SALT_ROUNDS);

  let admin;
  try {
    admin = await createPendingRegistration({
      fullName: input.fullName,
      email: normalizedEmail,
      passwordHash,
    });
  } catch (error) {
    if (isDuplicateKeyError(error)) {
      throw new AppError('An administrator with this email already exists.', 409, 'EMAIL_TAKEN');
    }
    throw error;
  }

  await writeAuthAuditLog({
    event: 'ADMIN_REGISTRATION_SUBMITTED',
    adminId: admin.id,
    email: admin.email,
    ipAddress: '0.0.0.0',
    userAgent: 'register',
  });

  return {
    admin,
    message: 'Registration submitted. Your account is pending administrator approval.',
  };
}

export async function changeAdminPassword(
  input: {
    adminId: string;
    currentSessionId: string;
    currentPassword: string;
    newPassword: string;
  },
  meta: RequestMeta,
): Promise<{ message: string }> {
  const admin = await findAdminByIdWithPassword(input.adminId);
  if (!admin || !admin.isActive) {
    throw new UnauthorizedError('This administrator account is unavailable.');
  }

  const matches = await bcrypt.compare(input.currentPassword, admin.passwordHash);
  if (!matches) {
    throw new AppError('Your current password is incorrect.', 400, 'INVALID_CURRENT_PASSWORD');
  }

  const passwordHash = await bcrypt.hash(input.newPassword, BCRYPT_SALT_ROUNDS);
  await updateAdminPassword(admin.id, passwordHash);
  await deleteAllSessionsForAdmin(admin.id, input.currentSessionId);

  await writeAuthAuditLog({
    event: 'PASSWORD_CHANGED',
    adminId: admin.id,
    email: admin.email,
    ipAddress: meta.ipAddress,
    userAgent: meta.userAgent,
  });

  return { message: 'Your password has been updated successfully.' };
}
