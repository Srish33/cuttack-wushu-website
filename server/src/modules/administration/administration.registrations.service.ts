import {
  approveRegistration,
  findRoleForApproval,
  listPendingRegistrations,
  rejectRegistration,
} from '../../database/repositories/registrationRepository.js';
import { writeActivityLog } from '../../database/repositories/administrationRepository.js';
import { AppError } from '../../shared/errors/AppError.js';
import type { AdminUserRecord } from '../../database/repositories/adminAuthRepository.js';
import { requirePlatformAdmin } from './administration.role.service.js';

export async function listPendingRegistrationsForAdmin(actor: AdminUserRecord) {
  requirePlatformAdmin(actor);
  return listPendingRegistrations();
}

export async function approveRegistrationForAdmin(
  id: string,
  roleId: string,
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  const role = await findRoleForApproval(roleId);
  if (!role) throw new AppError('Role not found.', 404, 'ROLE_NOT_FOUND');
  if (role.status !== 'active') {
    throw new AppError(
      'Only active roles can be assigned during approval.',
      400,
      'ROLE_NOT_ACTIVE',
    );
  }
  const approved = await approveRegistration(id, role, actor);
  if (!approved) {
    throw new AppError(
      'Registration request not found or already processed.',
      409,
      'REGISTRATION_ALREADY_PROCESSED',
    );
  }
  await writeActivityLog({
    actorAdminId: actor.id,
    actorName: actor.fullName,
    action: 'REGISTRATION_APPROVED',
    targetType: 'registration',
    targetId: id,
    details: { roleName: role.name },
  });
  return { ok: true };
}

export async function rejectRegistrationForAdmin(
  id: string,
  reason: string,
  actor: AdminUserRecord,
) {
  requirePlatformAdmin(actor);
  const rejected = await rejectRegistration(id, reason, actor);
  if (!rejected) {
    throw new AppError(
      'Registration request not found or already processed.',
      409,
      'REGISTRATION_ALREADY_PROCESSED',
    );
  }
  await writeActivityLog({
    actorAdminId: actor.id,
    actorName: actor.fullName,
    action: 'REGISTRATION_REJECTED',
    targetType: 'registration',
    targetId: id,
    details: { reason: reason || null },
  });
  return { ok: true };
}
