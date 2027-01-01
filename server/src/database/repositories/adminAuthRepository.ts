import type { Types } from 'mongoose';
import { AdminSessionModel } from '../models/AdminSession.js';
import { AdminUserModel } from '../models/AdminUser.js';
import { AuthAuditLogModel, type AuthAuditEvent } from '../models/AuthAuditLog.js';
import { PasswordResetTokenModel } from '../models/PasswordResetToken.js';
import type { UserRole } from '../../shared/permissions/permissions.js';

export interface AdminUserRecord {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  roleId: string | null;
  roleName: string;
  permissions: string[];
  isActive: boolean;
  registrationStatus: 'pending' | 'approved' | 'rejected';
  submittedAt: Date | null;
  reviewedBy: string | null;
  reviewedAt: Date | null;
  rejectionReason: string | null;
  failedLoginAttempts: number;
  lockedUntil: Date | null;
  lastLoginAt: Date | null;
}

export interface AdminUserWithPassword extends AdminUserRecord {
  passwordHash: string;
}

export interface AdminSessionRecord {
  id: string;
  tokenHash: string;
  adminId: string;
  lastActivityAt: Date;
  expiresAt: Date;
}

export interface PasswordResetTokenRecord {
  id: string;
  tokenHash: string;
  adminId: string;
  expiresAt: Date;
  usedAt: Date | null;
}

function toAdminUserRecord(doc: {
  _id: Types.ObjectId | string;
  fullName: string;
  email: string;
  role: string;
  roleId?: Types.ObjectId | string | null;
  roleName?: string | null;
  permissions: string[];
  isActive: boolean;
  registrationStatus?: 'pending' | 'approved' | 'rejected';
  submittedAt?: Date | null;
  reviewedBy?: Types.ObjectId | string | null;
  reviewedAt?: Date | null;
  rejectionReason?: string | null;
  failedLoginAttempts: number;
  lockedUntil?: Date | null | undefined;
  lastLoginAt?: Date | null | undefined;
}): AdminUserRecord {
  return {
    id: String(doc._id),
    fullName: doc.fullName,
    email: doc.email,
    role: 'association_admin',
    roleId: doc.roleId ? String(doc.roleId) : null,
    roleName: doc.roleName ?? '',
    permissions: [...doc.permissions],
    isActive: doc.isActive,
    registrationStatus: doc.registrationStatus ?? 'approved',
    submittedAt: doc.submittedAt ?? null,
    reviewedBy: doc.reviewedBy ? String(doc.reviewedBy) : null,
    reviewedAt: doc.reviewedAt ?? null,
    rejectionReason: doc.rejectionReason ?? null,
    failedLoginAttempts: doc.failedLoginAttempts,
    lockedUntil: doc.lockedUntil ?? null,
    lastLoginAt: doc.lastLoginAt ?? null,
  };
}

export async function findAdminByEmail(email: string): Promise<AdminUserRecord | null> {
  const doc = await AdminUserModel.findOne({ email: email.toLowerCase().trim() }).lean();
  return doc ? toAdminUserRecord(doc) : null;
}

export async function findAdminByEmailWithPassword(
  email: string,
): Promise<AdminUserWithPassword | null> {
  const doc = await AdminUserModel.findOne({ email: email.toLowerCase().trim() })
    .select('+passwordHash')
    .lean();
  if (!doc || !doc.passwordHash) return null;
  return { ...toAdminUserRecord(doc), passwordHash: doc.passwordHash };
}

export async function findAdminById(id: string): Promise<AdminUserRecord | null> {
  const doc = await AdminUserModel.findById(id).lean();
  return doc ? toAdminUserRecord(doc) : null;
}

export async function findAdminByIdWithPassword(id: string): Promise<AdminUserWithPassword | null> {
  const doc = await AdminUserModel.findById(id).select('+passwordHash').lean();
  if (!doc || !doc.passwordHash) return null;
  return { ...toAdminUserRecord(doc), passwordHash: doc.passwordHash };
}

export async function upsertAdminByEmail(input: {
  fullName: string;
  email: string;
  passwordHash: string;
  permissions: string[];
  isActive?: boolean;
}): Promise<AdminUserRecord> {
  const normalizedEmail = input.email.toLowerCase().trim();
  const doc = await AdminUserModel.findOneAndUpdate(
    { email: normalizedEmail },
    {
      $set: {
        fullName: input.fullName.trim(),
        passwordHash: input.passwordHash,
        role: 'association_admin',
        permissions: input.permissions,
        isActive: input.isActive ?? true,
        registrationStatus: 'approved',
        failedLoginAttempts: 0,
        lockedUntil: null,
      },
    },
    { upsert: true, returnDocument: 'after' },
  ).lean();
  return toAdminUserRecord(doc);
}

export async function createAdmin(input: {
  fullName: string;
  email: string;
  passwordHash: string;
  permissions: string[];
  isActive?: boolean;
}): Promise<AdminUserRecord> {
  const doc = await AdminUserModel.create({
    fullName: input.fullName.trim(),
    email: input.email.toLowerCase().trim(),
    passwordHash: input.passwordHash,
    role: 'association_admin',
    permissions: input.permissions,
    isActive: input.isActive ?? true,
  });
  return toAdminUserRecord(doc);
}

export async function recordLoginFailure(
  adminId: string,
  maxAttempts: number,
  lockDurationMs: number,
): Promise<{ failedAttempts: number; lockedUntil: Date | null }> {
  const updated = await AdminUserModel.findByIdAndUpdate(
    adminId,
    { $inc: { failedLoginAttempts: 1 } },
    { returnDocument: 'after' },
  ).lean();

  if (!updated) return { failedAttempts: 0, lockedUntil: null };
  if (updated.failedLoginAttempts >= maxAttempts) {
    const lockedUntil = new Date(Date.now() + lockDurationMs);
    await AdminUserModel.updateOne(
      { _id: adminId },
      { $set: { lockedUntil, failedLoginAttempts: 0 } },
    );
    return { failedAttempts: updated.failedLoginAttempts, lockedUntil };
  }
  return { failedAttempts: updated.failedLoginAttempts, lockedUntil: null };
}

export async function recordLoginSuccess(adminId: string): Promise<AdminUserRecord | null> {
  const doc = await AdminUserModel.findByIdAndUpdate(
    adminId,
    { $set: { failedLoginAttempts: 0, lockedUntil: null, lastLoginAt: new Date() } },
    { returnDocument: 'after' },
  ).lean();
  return doc ? toAdminUserRecord(doc) : null;
}

export async function updateAdminPassword(adminId: string, passwordHash: string): Promise<void> {
  await AdminUserModel.updateOne(
    { _id: adminId },
    { $set: { passwordHash, failedLoginAttempts: 0, lockedUntil: null } },
  );
}

export async function createSession(input: {
  tokenHash: string;
  adminId: string;
  lastActivityAt: Date;
  expiresAt: Date;
  ipAddress?: string | undefined;
  userAgent?: string | undefined;
}): Promise<AdminSessionRecord> {
  const doc = await AdminSessionModel.create({
    tokenHash: input.tokenHash,
    adminId: input.adminId,
    lastActivityAt: input.lastActivityAt,
    expiresAt: input.expiresAt,
    ...(input.ipAddress !== undefined ? { ipAddress: input.ipAddress.slice(0, 64) } : {}),
    ...(input.userAgent !== undefined ? { userAgent: input.userAgent.slice(0, 512) } : {}),
  });
  return {
    id: String(doc._id),
    tokenHash: doc.tokenHash,
    adminId: String(doc.adminId),
    lastActivityAt: doc.lastActivityAt,
    expiresAt: doc.expiresAt,
  };
}

export async function findSessionByTokenHash(
  tokenHash: string,
): Promise<AdminSessionRecord | null> {
  const doc = await AdminSessionModel.findOne({ tokenHash }).lean();
  if (!doc) return null;
  return {
    id: String(doc._id),
    tokenHash: doc.tokenHash,
    adminId: String(doc.adminId),
    lastActivityAt: doc.lastActivityAt,
    expiresAt: doc.expiresAt,
  };
}

export async function touchSession(sessionId: string, lastActivityAt: Date): Promise<void> {
  await AdminSessionModel.updateOne({ _id: sessionId }, { $set: { lastActivityAt } });
}

export async function deleteSessionByTokenHash(tokenHash: string): Promise<void> {
  await AdminSessionModel.deleteOne({ tokenHash });
}

export async function deleteSessionById(sessionId: string): Promise<void> {
  await AdminSessionModel.deleteOne({ _id: sessionId });
}

export async function deleteAllSessionsForAdmin(
  adminId: string,
  exceptSessionId?: string,
): Promise<void> {
  const filter: Record<string, unknown> = { adminId };
  if (exceptSessionId) filter._id = { $ne: exceptSessionId };
  await AdminSessionModel.deleteMany(filter);
}

export async function invalidateUnusedResetTokensForAdmin(adminId: string): Promise<void> {
  await PasswordResetTokenModel.updateMany(
    { adminId, usedAt: null },
    { $set: { usedAt: new Date() } },
  );
}

export async function createPasswordResetToken(input: {
  tokenHash: string;
  adminId: string;
  expiresAt: Date;
}): Promise<PasswordResetTokenRecord> {
  const doc = await PasswordResetTokenModel.create({
    tokenHash: input.tokenHash,
    adminId: input.adminId,
    expiresAt: input.expiresAt,
    usedAt: null,
  });
  return {
    id: String(doc._id),
    tokenHash: doc.tokenHash,
    adminId: String(doc.adminId),
    expiresAt: doc.expiresAt,
    usedAt: doc.usedAt ?? null,
  };
}

export async function findValidResetTokenByHash(
  tokenHash: string,
  now = new Date(),
): Promise<PasswordResetTokenRecord | null> {
  const doc = await PasswordResetTokenModel.findOne({
    tokenHash,
    usedAt: null,
    expiresAt: { $gt: now },
  }).lean();
  if (!doc) return null;
  return {
    id: String(doc._id),
    tokenHash: doc.tokenHash,
    adminId: String(doc.adminId),
    expiresAt: doc.expiresAt,
    usedAt: doc.usedAt ?? null,
  };
}

export async function consumeResetTokenAtomically(
  tokenHash: string,
  now = new Date(),
): Promise<PasswordResetTokenRecord | null> {
  const doc = await PasswordResetTokenModel.findOneAndUpdate(
    { tokenHash, usedAt: null, expiresAt: { $gt: now } },
    { $set: { usedAt: now } },
    { returnDocument: 'after' },
  ).lean();
  if (!doc) return null;
  return {
    id: String(doc._id),
    tokenHash: doc.tokenHash,
    adminId: String(doc.adminId),
    expiresAt: doc.expiresAt,
    usedAt: doc.usedAt ?? null,
  };
}

export async function deleteResetTokenByHash(tokenHash: string): Promise<void> {
  await PasswordResetTokenModel.deleteOne({ tokenHash });
}

export async function writeAuthAuditLog(input: {
  event: AuthAuditEvent;
  adminId?: string | undefined;
  email?: string | undefined;
  ipAddress?: string | undefined;
  userAgent?: string | undefined;
  metadata?: Record<string, unknown> | undefined;
}): Promise<void> {
  await AuthAuditLogModel.create({
    event: input.event,
    ...(input.adminId !== undefined ? { adminId: input.adminId } : {}),
    ...(input.email !== undefined ? { email: input.email.toLowerCase().slice(0, 254) } : {}),
    ...(input.ipAddress !== undefined ? { ipAddress: input.ipAddress.slice(0, 64) } : {}),
    ...(input.userAgent !== undefined ? { userAgent: input.userAgent.slice(0, 512) } : {}),
    ...(input.metadata !== undefined ? { metadata: input.metadata } : {}),
  });
}
