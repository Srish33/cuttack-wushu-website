import { AppError, ForbiddenError, NotFoundError } from '../../shared/errors/AppError.js';
import { hasPermission, type PermissionIdentifier } from '../../shared/permissions/permissions.js';
import {
  ALL_PERMISSION_IDS,
  countAdminsWithRole,
  createRole as repoCreateRole,
  deleteRole as repoDeleteRole,
  findRoleById,
  listRoles,
  updateRole as repoUpdateRole,
  writeActivityLog,
} from '../../database/repositories/administrationRepository.js';
import type { AdminUserRecord } from '../../database/repositories/adminAuthRepository.js';
import type { RoleDocument } from '../../database/models/Role.js';

export function isPlatformAdmin(admin: AdminUserRecord): boolean {
  return ALL_PERMISSION_IDS.every((permission) =>
    hasPermission(admin.permissions, permission as PermissionIdentifier),
  );
}

export function requirePlatformAdmin(admin: AdminUserRecord): void {
  if (!isPlatformAdmin(admin)) {
    throw new ForbiddenError('Platform administrator access is required.');
  }
}

function normalizePermissions(value: string[]): string[] {
  const allowed = new Set<string>(ALL_PERMISSION_IDS);
  return [...new Set(value.filter((item) => allowed.has(item)))];
}

export async function listRolesForAdmin(actor: AdminUserRecord) {
  requirePlatformAdmin(actor);
  return listRoles();
}

export async function getRoleByIdForAdmin(id: string, actor: AdminUserRecord) {
  requirePlatformAdmin(actor);
  const role = await findRoleById(id);
  if (!role) throw new NotFoundError('Role not found.');
  return role;
}

export async function createRoleForAdmin(
  input: { name: string; description: string; status: 'active' | 'hidden'; permissions: string[] },
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  const name = input.name.trim();
  const existing = (await listRoles()).find((role) => String(role.name) === name);
  if (existing) {
    throw new AppError('A role with this name already exists.', 409, 'ROLE_NAME_TAKEN');
  }
  const permissions = normalizePermissions(input.permissions);
  const role = await repoCreateRole({
    name,
    description: input.description,
    status: input.status,
    permissions,
    isSystem: false,
  });
  await writeActivityLog({
    actorAdminId: actor.id,
    actorName: actor.fullName,
    action: 'ROLE_CREATED',
    targetType: 'role',
    targetId: String(role._id ?? role.id),
    details: { name, permissionsCount: permissions.length },
  });
  return role;
}

export async function updateRoleForAdmin(
  id: string,
  input: {
    name?: string | undefined;
    description?: string | undefined;
    status?: 'active' | 'hidden' | undefined;
    permissions?: string[] | undefined;
  },
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  const existing = (await findRoleById(id)) as (RoleDocument & { _id: unknown }) | null;
  if (!existing) throw new NotFoundError('Role not found.');
  if (existing.isSystem && input.name && input.name !== existing.name) {
    throw new AppError('System role names cannot be changed.', 400, 'SYSTEM_ROLE_PROTECTED');
  }

  const patch: Record<string, unknown> = {};
  if (input.name !== undefined) patch.name = input.name.trim();
  if (input.description !== undefined) patch.description = input.description;
  if (input.status !== undefined) patch.status = input.status;
  if (input.permissions !== undefined) patch.permissions = normalizePermissions(input.permissions);

  if (patch.name && patch.name !== existing.name) {
    const duplicate = (await listRoles()).find(
      (role) => String(role.name) === String(patch.name) && String(role._id ?? role.id) !== id,
    );
    if (duplicate) {
      throw new AppError('A role with this name already exists.', 409, 'ROLE_NAME_TAKEN');
    }
  }

  const updated = await repoUpdateRole(id, patch as never);
  if (!updated) throw new NotFoundError('Role not found.');

  if (input.permissions !== undefined || input.name !== undefined) {
    const users = await (
      await import('../../database/repositories/administrationRepository.js')
    ).listAdmins({ page: 1, limit: 1000, skip: 0, status: 'all' });
    const affected = users.items.filter((user) => user.roleId === id);
    for (const user of affected) {
      const patch: Record<string, unknown> = {};
      if (input.permissions !== undefined)
        patch.permissions = normalizePermissions(input.permissions);
      if (input.name !== undefined) patch.roleName = String(patch.name ?? updated.name);
      if (Object.keys(patch).length > 0) {
        await (
          await import('../../database/repositories/administrationRepository.js')
        ).updateAdmin(String(user.id), patch as never);
      }
    }
  }

  await writeActivityLog({
    actorAdminId: actor.id,
    actorName: actor.fullName,
    action: 'ROLE_UPDATED',
    targetType: 'role',
    targetId: id,
    details: {
      name: updated.name,
      permissionsCount: Array.isArray(updated.permissions) ? updated.permissions.length : 0,
    },
  });
  return updated;
}

export async function deleteRoleForAdmin(id: string, actor: AdminUserRecord) {
  requirePlatformAdmin(actor);
  const existing = await findRoleById(id);
  if (!existing) throw new NotFoundError('Role not found.');
  if (existing.isSystem) {
    throw new AppError('System roles cannot be deleted.', 400, 'SYSTEM_ROLE_PROTECTED');
  }
  if ((await countAdminsWithRole(id)) > 0) {
    throw new AppError(
      'This role is assigned to administrators and cannot be deleted.',
      400,
      'ROLE_IN_USE',
    );
  }
  if (!(await repoDeleteRole(id))) throw new NotFoundError('Role not found.');
  await writeActivityLog({
    actorAdminId: actor.id,
    actorName: actor.fullName,
    action: 'ROLE_DELETED',
    targetType: 'role',
    targetId: id,
    details: { name: existing.name },
  });
  return { ok: true };
}

export async function getPermissionInventoryForAdmin(actor: AdminUserRecord) {
  requirePlatformAdmin(actor);
  const roles = await listRoles();
  const rolesHolding = new Map<string, string[]>();
  for (const role of roles) {
    const perms = Array.isArray(role.permissions) ? (role.permissions as string[]) : [];
    for (const perm of perms) {
      if (!rolesHolding.has(perm)) rolesHolding.set(perm, []);
      rolesHolding.get(perm)!.push(String(role.name));
    }
  }

  return ALL_PERMISSION_IDS.map((permission) => {
    const parts = permission.split('.');
    const section = parts.slice(0, -1).join('.') || permission;
    const action = parts.pop() ?? '';
    return {
      id: permission,
      section,
      action,
      title: permission.replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      roles: rolesHolding.get(permission) ?? [],
    };
  });
}

export function getAllPermissionIds(): string[] {
  return [...ALL_PERMISSION_IDS];
}
