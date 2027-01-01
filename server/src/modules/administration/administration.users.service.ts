import bcrypt from 'bcryptjs';
import { Types } from 'mongoose';
import { AppError, NotFoundError } from '../../shared/errors/AppError.js';
import {
  ALL_PERMISSION_IDS,
  getDashboardCounts,
  listAdmins,
  createAdmin as repoCreateAdmin,
  deleteAdmin as repoDeleteAdmin,
  resetAdminPassword as repoResetAdminPassword,
  setAdminActive,
  updateAdmin as repoUpdateAdmin,
  writeActivityLog,
} from '../../database/repositories/administrationRepository.js';
import {
  deleteAllSessionsForAdmin,
  findAdminById,
  type AdminUserRecord,
} from '../../database/repositories/adminAuthRepository.js';
import { isPlatformAdmin, requirePlatformAdmin } from './administration.role.service.js';
import { BCRYPT_SALT_ROUNDS } from '../authentication/auth.service.js';

async function getRoleOrThrow(roleId: string): Promise<Record<string, unknown>> {
  const { findRoleById } = await import('../../database/repositories/administrationRepository.js');
  const role = await findRoleById(roleId);
  if (!role) throw new NotFoundError('Role not found.');
  return role;
}

export async function getDashboard(_actor: AdminUserRecord) {
  return getDashboardCounts();
}

export async function listAdminsForAdmin(
  filters: {
    page: number;
    limit: number;
    skip: number;
    search?: string | undefined;
    status?: 'all' | 'active' | 'inactive' | undefined;
  },
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  return listAdmins(filters);
}

export async function createAdminForAdmin(
  input: {
    fullName: string;
    email: string;
    password: string;
    roleId: string | null;
    isActive: boolean;
  },
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  if (!input.roleId) {
    throw new AppError('A role is required to create an administrator.', 400, 'ROLE_REQUIRED');
  }
  let roleId: string | null = null;
  let roleName = 'Platform Administrator';
  let permissions: string[] = [...ALL_PERMISSION_IDS];
  if (input.roleId) {
    const role = await getRoleOrThrow(input.roleId);
    roleId = input.roleId;
    roleName = String(role.name);
    permissions = Array.isArray(role.permissions) ? [...(role.permissions as string[])] : [];
  }
  const passwordHash = await bcrypt.hash(input.password, BCRYPT_SALT_ROUNDS);
  try {
    const admin = await repoCreateAdmin({
      fullName: input.fullName.trim(),
      email: input.email.toLowerCase().trim(),
      passwordHash,
      roleId,
      roleName,
      permissions,
      isActive: input.isActive,
    });
    await writeActivityLog({
      actorAdminId: actor.id,
      actorName: actor.fullName,
      action: 'ADMIN_CREATED',
      targetType: 'admin',
      targetId: String(admin.id),
      details: { fullName: admin.fullName, email: admin.email, roleName },
    });
    return admin;
  } catch (error) {
    if ((error as { code?: number })?.code === 11000) {
      throw new AppError('An administrator with this email already exists.', 409, 'EMAIL_TAKEN');
    }
    throw error;
  }
}

export async function updateAdminForAdmin(
  id: string,
  input: {
    fullName?: string | undefined;
    email?: string | undefined;
    roleId?: string | null | undefined;
    isActive?: boolean | undefined;
  },
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  if (id === actor.id && input.isActive === false) {
    throw new AppError(
      'You cannot deactivate your own account.',
      400,
      'SELF_DEACTIVATION_NOT_ALLOWED',
    );
  }
  const patch: Record<string, unknown> = {};
  if (input.fullName !== undefined) patch.fullName = input.fullName.trim();
  if (input.email !== undefined) patch.email = input.email.toLowerCase().trim();
  if (input.isActive !== undefined) patch.isActive = input.isActive;
  if (input.roleId !== undefined) {
    if (input.roleId === null) {
      throw new AppError(
        'Assigning the platform administrator role is not permitted.',
        403,
        'PLATFORM_ROLE_CHANGE_NOT_ALLOWED',
      );
    }
    const role = await getRoleOrThrow(input.roleId);
    patch.roleId = new Types.ObjectId(input.roleId);
    patch.roleName = String(role.name);
    patch.permissions = Array.isArray(role.permissions) ? [...(role.permissions as string[])] : [];
  }
  try {
    const updated = await repoUpdateAdmin(id, patch as never);
    if (!updated) throw new NotFoundError('Administrator not found.');
    await writeActivityLog({
      actorAdminId: actor.id,
      actorName: actor.fullName,
      action: 'ADMIN_UPDATED',
      targetType: 'admin',
      targetId: id,
      details: { fields: Object.keys(patch) },
    });
    return updated;
  } catch (error) {
    if ((error as { code?: number })?.code === 11000) {
      throw new AppError('An administrator with this email already exists.', 409, 'EMAIL_TAKEN');
    }
    throw error;
  }
}

export async function setAdminStatusForAdmin(
  id: string,
  isActive: boolean,
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  if (id === actor.id && !isActive) {
    throw new AppError(
      'You cannot deactivate your own account.',
      400,
      'SELF_DEACTIVATION_NOT_ALLOWED',
    );
  }
  const updated = await setAdminActive(id, isActive);
  if (!updated) throw new NotFoundError('Administrator not found.');
  if (!isActive) await deleteAllSessionsForAdmin(id);
  await writeActivityLog({
    actorAdminId: actor.id,
    actorName: actor.fullName,
    action: isActive ? 'ADMIN_ACTIVATED' : 'ADMIN_DEACTIVATED',
    targetType: 'admin',
    targetId: id,
  });
  return updated;
}

export async function resetAdminPasswordForAdmin(
  id: string,
  newPassword: string,
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  if (id === actor.id) {
    throw new AppError(
      'Use Change Password to update your own password.',
      400,
      'SELF_PASSWORD_RESET_NOT_ALLOWED',
    );
  }
  const target = await findAdminById(id);
  if (!target) throw new NotFoundError('Administrator not found.');
  if (isPlatformAdmin(target) || target.permissions.length >= actor.permissions.length) {
    throw new AppError(
      'You can only reset passwords for accounts with strictly lower privileges.',
      403,
      'EQUAL_OR_HIGHER_PRIVILEGE_PASSWORD_RESET_NOT_ALLOWED',
    );
  }
  const passwordHash = await bcrypt.hash(newPassword, BCRYPT_SALT_ROUNDS);
  const updated = await repoResetAdminPassword(id, passwordHash);
  if (!updated) throw new NotFoundError('Administrator not found.');
  await deleteAllSessionsForAdmin(id);
  await writeActivityLog({
    actorAdminId: actor.id,
    actorName: actor.fullName,
    action: 'ADMIN_PASSWORD_RESET',
    targetType: 'admin',
    targetId: id,
  });
  return updated;
}

export async function deleteAdminForAdmin(id: string, actor: AdminUserRecord) {
  requirePlatformAdmin(actor);
  if (id === actor.id)
    throw new AppError('You cannot delete your own account.', 400, 'SELF_DELETE_NOT_ALLOWED');
  const target = await findAdminById(id);
  if (!target) throw new NotFoundError('Administrator not found.');
  if (isPlatformAdmin(target)) {
    const list = await listAdmins({ page: 1, limit: 1000, skip: 0, status: 'all' });
    const remaining = list.items.filter(
      (item) =>
        item.id !== id &&
        ALL_PERMISSION_IDS.every((p) => (item.permissions as string[]).includes(p)),
    );
    if (remaining.length === 0) {
      throw new AppError(
        'At least one platform administrator must remain.',
        400,
        'LAST_PLATFORM_ADMIN',
      );
    }
  }
  if (!(await repoDeleteAdmin(id))) throw new NotFoundError('Administrator not found.');
  await deleteAllSessionsForAdmin(id);
  await writeActivityLog({
    actorAdminId: actor.id,
    actorName: actor.fullName,
    action: 'ADMIN_DELETED',
    targetType: 'admin',
    targetId: id,
    details: { fullName: target.fullName, email: target.email },
  });
  return { ok: true };
}

export async function listAuditLogsForAdmin(
  filters: {
    page: number;
    limit: number;
    skip: number;
    action?: string | undefined;
    targetType?: string | undefined;
    adminId?: string | undefined;
    from?: string | undefined;
    to?: string | undefined;
    q?: string | undefined;
  },
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  return (await import('../../database/repositories/administrationRepository.js')).listActivityLogs(
    filters,
  );
}

export async function ensureSystemRoles(): Promise<void> {
  await (
    await import('../../database/repositories/administrationRepository.js')
  ).ensureSystemRoles();
}
