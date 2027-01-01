import { AdminUserModel } from '../models/AdminUser.js';
import { RoleModel } from '../models/Role.js';
import { ALL_PERMISSION_IDS } from './administrationRepository.js';
import type { AdminUserRecord } from './adminAuthRepository.js';

export interface PendingRegistration {
  id: string;
  fullName: string;
  email: string;
  submittedAt: string | null;
  roleName: string;
  isActive: boolean;
}

export interface RolePermissionPayload {
  _id: unknown;
  name: string;
  permissions: string[];
}

export async function createPendingRegistration(input: {
  fullName: string;
  email: string;
  passwordHash: string;
}): Promise<AdminUserRecord> {
  const doc = await AdminUserModel.create({
    fullName: input.fullName.trim(),
    email: input.email.toLowerCase().trim(),
    passwordHash: input.passwordHash,
    role: 'association_admin',
    roleId: null,
    roleName: '',
    permissions: [],
    isActive: false,
    registrationStatus: 'pending',
    submittedAt: new Date(),
  });
  const persisted = doc.toObject();
  return {
    id: String(persisted._id),
    fullName: persisted.fullName,
    email: persisted.email,
    role: 'association_admin',
    roleId: null,
    roleName: '',
    permissions: [],
    isActive: false,
    registrationStatus: 'pending',
    submittedAt: persisted.submittedAt ?? null,
    reviewedBy: null,
    reviewedAt: null,
    rejectionReason: null,
    failedLoginAttempts: persisted.failedLoginAttempts ?? 0,
    lockedUntil: persisted.lockedUntil ?? null,
    lastLoginAt: persisted.lastLoginAt ?? null,
  };
}

export async function listPendingRegistrations(): Promise<PendingRegistration[]> {
  const documents = await AdminUserModel.find({ registrationStatus: 'pending' })
    .sort({ submittedAt: 1 })
    .select('fullName email submittedAt roleName isActive')
    .lean();
  return documents.map((document) => ({
    id: String(document._id),
    fullName: document.fullName,
    email: document.email,
    submittedAt: document.submittedAt ? new Date(document.submittedAt).toISOString() : null,
    roleName: document.roleName ?? '',
    isActive: Boolean(document.isActive),
  }));
}

export async function approveRegistration(
  id: string,
  role: RolePermissionPayload,
  actor: AdminUserRecord,
): Promise<boolean> {
  const updated = await AdminUserModel.findOneAndUpdate(
    { _id: id, registrationStatus: 'pending' },
    {
      $set: {
        roleId: role._id,
        roleName: role.name,
        permissions: [...role.permissions],
        isActive: true,
        registrationStatus: 'approved',
        reviewedBy: actor.id,
        reviewedAt: new Date(),
        rejectionReason: null,
      },
    },
    { new: true },
  ).lean();
  return Boolean(updated);
}

export async function rejectRegistration(
  id: string,
  reason: string | null | undefined,
  actor: AdminUserRecord,
): Promise<boolean> {
  const updated = await AdminUserModel.findOneAndUpdate(
    { _id: id, registrationStatus: 'pending' },
    {
      $set: {
        isActive: false,
        registrationStatus: 'rejected',
        reviewedBy: actor.id,
        reviewedAt: new Date(),
        rejectionReason: reason?.trim() || null,
      },
    },
    { new: true },
  ).lean();
  return Boolean(updated);
}

export async function countPlatformAdmins(): Promise<number> {
  return AdminUserModel.countDocuments({ permissions: { $all: [...ALL_PERMISSION_IDS] } });
}

export async function findPlatformAdminByEmail(email: string): Promise<AdminUserRecord | null> {
  const doc = await AdminUserModel.findOne({
    email: email.toLowerCase().trim(),
    permissions: { $all: [...ALL_PERMISSION_IDS] },
  }).lean();
  if (!doc) return null;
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
    failedLoginAttempts: doc.failedLoginAttempts ?? 0,
    lockedUntil: doc.lockedUntil ?? null,
    lastLoginAt: doc.lastLoginAt ?? null,
  };
}

export async function findRoleForApproval(roleId: string) {
  const role = await RoleModel.findById(roleId).lean();
  if (!role) return null;
  return {
    _id: role._id,
    name: role.name,
    permissions: Array.isArray(role.permissions) ? [...role.permissions] : [],
    status: role.status,
  };
}
