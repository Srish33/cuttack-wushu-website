import { Types } from 'mongoose';
import { ActivityLogModel } from '../models/ActivityLog.js';
import { AdminUserModel } from '../models/AdminUser.js';
import { RoleModel } from '../models/Role.js';
import { AchievementModel } from '../models/Achievement.js';
import { AlbumModel } from '../models/Gallery.js';
import { DojoModel } from '../models/Dojo.js';
import { EventModel } from '../models/Event.js';
import { NewsArticleModel } from '../models/News.js';
import { PageContentModel } from '../models/PageContent.js';
import { PERMISSIONS, type PermissionIdentifier } from '../../shared/permissions/permissions.js';
import type { Pagination } from './pagination.js';

export const ALL_PERMISSION_IDS = Object.values(PERMISSIONS) as PermissionIdentifier[];

export interface AdminListFilters extends Pagination {
  status?: 'all' | 'active' | 'inactive' | undefined;
}

export interface ActivityListFilters extends Pagination {
  action?: string | undefined;
  targetType?: string | undefined;
  adminId?: string | undefined;
  from?: string | undefined;
  to?: string | undefined;
  q?: string | undefined;
}

export async function listRoles(): Promise<Array<Record<string, unknown> & { userCount: number }>> {
  const roles = await RoleModel.find().sort({ isSystem: -1, name: 1 }).lean();
  return Promise.all(
    roles.map(async (role) => ({
      ...role,
      id: String(role._id),
      userCount: await AdminUserModel.countDocuments({ roleId: role._id }),
    })),
  );
}

export async function findRoleById(id: string): Promise<Record<string, unknown> | null> {
  const role = await RoleModel.findById(id).lean();
  if (!role) return null;
  return {
    ...role,
    id: String(role._id),
    userCount: await AdminUserModel.countDocuments({ roleId: role._id }),
  };
}

export async function createRole(input: {
  name: string;
  description: string;
  status: 'active' | 'hidden';
  permissions: string[];
  isSystem: boolean;
}): Promise<Record<string, unknown>> {
  const doc = await RoleModel.create({
    name: input.name,
    description: input.description,
    status: input.status,
    isSystem: input.isSystem,
    permissions: input.permissions,
  });
  const role = doc.toObject() as unknown as Record<string, unknown> & { _id: Types.ObjectId };
  return { ...role, userCount: 0, _id: String(role._id) };
}

export async function updateRole(
  id: string,
  input: Partial<{
    name: string;
    description: string;
    status: 'active' | 'hidden';
    permissions: string[];
  }>,
): Promise<Record<string, unknown> | null> {
  const doc = await RoleModel.findByIdAndUpdate(id, { $set: input }, { new: true }).lean();
  if (!doc) return null;
  return { ...doc, userCount: await AdminUserModel.countDocuments({ roleId: doc._id }) };
}

export async function deleteRole(id: string): Promise<boolean> {
  const result = await RoleModel.deleteOne({ _id: id });
  return result.deletedCount === 1;
}

export async function countAdminsWithRole(roleId: string): Promise<number> {
  return AdminUserModel.countDocuments({ roleId });
}

export async function listAdmins(filters: AdminListFilters) {
  const query: Record<string, unknown> = {};
  if (filters.search) {
    const escaped = filters.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    query.$or = [
      { fullName: { $regex: escaped, $options: 'i' } },
      { email: { $regex: escaped, $options: 'i' } },
    ];
  }
  if (filters.status === 'active') query.isActive = true;
  if (filters.status === 'inactive') query.isActive = false;

  const [items, total] = await Promise.all([
    AdminUserModel.find(query)
      .select('-passwordHash')
      .sort({ createdAt: -1 })
      .skip(filters.skip)
      .limit(filters.limit)
      .lean(),
    AdminUserModel.countDocuments(query),
  ]);

  return {
    items: items.map((doc) => ({
      id: String(doc._id),
      fullName: doc.fullName,
      email: doc.email,
      role: doc.role,
      roleId: doc.roleId ? String(doc.roleId) : null,
      roleName: doc.roleName ?? '',
      permissions: doc.permissions,
      isActive: doc.isActive,
      lastLoginAt: doc.lastLoginAt ? new Date(doc.lastLoginAt).toISOString() : null,
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
    })),
    total,
    page: filters.page,
    limit: filters.limit,
  };
}

export async function createAdmin(input: {
  fullName: string;
  email: string;
  passwordHash: string;
  roleId: string | null;
  roleName: string;
  permissions: string[];
  isActive?: boolean;
}): Promise<Record<string, unknown>> {
  const doc = await AdminUserModel.create({
    fullName: input.fullName,
    email: input.email,
    passwordHash: input.passwordHash,
    role: 'association_admin',
    roleId: input.roleId,
    roleName: input.roleName,
    permissions: input.permissions,
    isActive: input.isActive ?? true,
  });
  return toAdminListItem(doc.toObject() as Record<string, unknown>);
}

export async function updateAdmin(
  id: string,
  input: Partial<{
    fullName: string;
    email: string;
    roleId: string | null;
    roleName: string;
    permissions: string[];
    isActive: boolean;
  }>,
): Promise<Record<string, unknown> | null> {
  const doc = await AdminUserModel.findByIdAndUpdate(id, { $set: input }, { new: true }).lean();
  return doc ? toAdminListItem(doc) : null;
}

export async function setAdminActive(
  id: string,
  isActive: boolean,
): Promise<Record<string, unknown> | null> {
  const doc = await AdminUserModel.findByIdAndUpdate(
    id,
    { $set: { isActive }, ...(isActive ? { failedLoginAttempts: 0, lockedUntil: null } : {}) },
    { new: true },
  ).lean();
  return doc ? toAdminListItem(doc) : null;
}

export async function resetAdminPassword(
  id: string,
  passwordHash: string,
): Promise<Record<string, unknown> | null> {
  const doc = await AdminUserModel.findByIdAndUpdate(
    id,
    { $set: { passwordHash, failedLoginAttempts: 0, lockedUntil: null } },
    { new: true },
  ).lean();
  return doc ? toAdminListItem(doc) : null;
}

export async function deleteAdmin(id: string): Promise<boolean> {
  const result = await AdminUserModel.deleteOne({ _id: id });
  return result.deletedCount === 1;
}

function toAdminListItem(doc: Record<string, unknown>): Record<string, unknown> {
  return {
    id: String(doc._id),
    fullName: doc.fullName,
    email: doc.email,
    role: doc.role,
    roleId: doc.roleId ? String(doc.roleId) : null,
    roleName: doc.roleName ?? '',
    permissions: doc.permissions,
    isActive: doc.isActive,
    lastLoginAt: doc.lastLoginAt
      ? new Date(doc.lastLoginAt as unknown as string).toISOString()
      : null,
    createdAt: doc.createdAt ? new Date(doc.createdAt as unknown as string).toISOString() : null,
  };
}

export async function writeActivityLog(input: {
  actorAdminId?: string | null;
  actorName: string;
  action: string;
  targetType: string;
  targetId?: string;
  details?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  await ActivityLogModel.create({
    ...(input.actorAdminId ? { actorAdminId: input.actorAdminId } : { actorAdminId: null }),
    actorName: input.actorName,
    action: input.action,
    targetType: input.targetType,
    ...(input.targetId !== undefined ? { targetId: input.targetId } : {}),
    ...(input.details !== undefined ? { details: input.details } : {}),
    ...(input.metadata !== undefined ? { metadata: input.metadata } : {}),
  });
}

export async function listActivityLogs(filters: ActivityListFilters) {
  const query: Record<string, unknown> = {};
  if (filters.action) query.action = filters.action;
  if (filters.targetType) query.targetType = filters.targetType;
  if (filters.adminId && Types.ObjectId.isValid(filters.adminId)) {
    query.actorAdminId = new Types.ObjectId(filters.adminId);
  }
  if (filters.from || filters.to) {
    const range: Record<string, unknown> = {};
    if (filters.from) range.$gte = new Date(filters.from);
    if (filters.to) range.$lte = new Date(filters.to);
    query.createdAt = range;
  }
  if (filters.q) {
    const escaped = filters.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    query.$or = [
      { actorName: { $regex: escaped, $options: 'i' } },
      { action: { $regex: escaped, $options: 'i' } },
      { targetType: { $regex: escaped, $options: 'i' } },
      { targetId: { $regex: escaped, $options: 'i' } },
    ];
  }

  const [items, total] = await Promise.all([
    ActivityLogModel.find(query)
      .sort({ createdAt: -1 })
      .skip(filters.skip)
      .limit(filters.limit)
      .lean(),
    ActivityLogModel.countDocuments(query),
  ]);

  return {
    items: items.map((doc) => ({
      id: String(doc._id),
      actorName: doc.actorName,
      action: doc.action,
      targetType: doc.targetType,
      targetId: doc.targetId ?? null,
      details: doc.details ?? null,
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
    })),
    total,
    page: filters.page,
    limit: filters.limit,
  };
}

export async function getDashboardCounts() {
  const today = new Date().toISOString().slice(0, 10);
  const [
    totalAdmins,
    activeAdmins,
    newsCount,
    upcomingEvents,
    dojoCount,
    achievementCount,
    albumCount,
  ] = await Promise.all([
    AdminUserModel.countDocuments({}),
    AdminUserModel.countDocuments({ isActive: true }),
    NewsArticleModel.countDocuments({}),
    EventModel.countDocuments({ date: { $gte: today } }),
    DojoModel.countDocuments({ isActive: { $ne: false } }),
    AchievementModel.countDocuments({ isActive: { $ne: false } }),
    AlbumModel.countDocuments({}),
  ]);

  const [recentActivity, recentlyUpdatedContent] = await Promise.all([
    ActivityLogModel.find().sort({ createdAt: -1 }).limit(10).lean(),
    PageContentModel.find().sort({ updatedAt: -1 }).limit(8).select('key updatedAt').lean(),
  ]);

  return {
    kpis: {
      totalAdmins,
      activeAdmins,
      publishedNews: newsCount,
      upcomingEvents,
      totalDojos: dojoCount,
      totalAchievements: achievementCount,
      galleryAlbums: albumCount,
    },
    recentActivity: recentActivity.map((doc) => ({
      id: String(doc._id),
      actorName: doc.actorName,
      action: doc.action,
      targetType: doc.targetType,
      targetId: doc.targetId ?? null,
      createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : null,
    })),
    recentlyUpdatedContent: recentlyUpdatedContent.map((doc) => ({
      key: doc.key,
      updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : null,
    })),
    today,
  };
}

export async function ensureSystemRoles(): Promise<void> {
  const existing = await RoleModel.findOne({
    name: 'Platform Administrator',
    isSystem: true,
  }).lean();
  if (existing) return;
  await RoleModel.create({
    name: 'Platform Administrator',
    description: 'System role with every content permission. Cannot be deleted.',
    status: 'active',
    isSystem: true,
    permissions: ALL_PERMISSION_IDS,
  });
}
