import { Router, type Request } from 'express';
import { requireAuth } from '../../shared/middleware/requireAuth.js';
import { requireAllPermissions } from '../../shared/middleware/requirePermission.js';
import { parseBody } from '../../shared/validation/parseBody.js';
import { parsePagination } from '../../database/repositories/pagination.js';
import { ALL_PERMISSION_IDS } from '../../database/repositories/administrationRepository.js';
import {
  adminCreateSchema,
  adminUpdateSchema,
  approveRegistrationSchema,
  rejectRegistrationSchema,
  resetPasswordBodySchema,
  roleCreateSchema,
  roleUpdateSchema,
} from './administration.schemas.js';
import {
  approveRegistrationForAdmin,
  listPendingRegistrationsForAdmin,
  rejectRegistrationForAdmin,
} from './administration.registrations.service.js';
import {
  createAdminForAdmin,
  createRoleForAdmin,
  deleteAdminForAdmin,
  deleteRoleForAdmin,
  getDashboard,
  getPermissionInventoryForAdmin,
  getRoleByIdForAdmin,
  listAdminsForAdmin,
  listAuditLogsForAdmin,
  listRolesForAdmin,
  resetAdminPasswordForAdmin,
  setAdminStatusForAdmin,
  updateAdminForAdmin,
  updateRoleForAdmin,
} from './administration.service.js';
import { AppError } from '../../shared/errors/AppError.js';
import type { PermissionIdentifier } from '../../shared/permissions/permissions.js';

const router = Router();

function getActor(req: Request) {
  return req.auth!.admin;
}

const platformAdminPermissions: readonly PermissionIdentifier[] = [...ALL_PERMISSION_IDS];

router.get('/dashboard', requireAuth, async (req, res) => {
  const result = await getDashboard(req.auth!.admin);
  res.json(result);
});

router.get('/permissions', requireAuth, async (req, res) => {
  const result = await getPermissionInventoryForAdmin(req.auth!.admin);
  res.json({ permissions: result });
});

router.get(
  '/roles',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const result = await listRolesForAdmin(req.auth!.admin);
    res.json({ roles: result });
  },
);

router.post(
  '/roles',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const input = parseBody(roleCreateSchema, req.body);
    const result = await createRoleForAdmin(input, getActor(req));
    res.status(201).json(result);
  },
);

router.get(
  '/roles/:id',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const result = await getRoleByIdForAdmin(req.params.id ?? '', getActor(req));
    res.json(result);
  },
);

router.patch(
  '/roles/:id',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const input = parseBody(roleUpdateSchema, req.body);
    const patch: {
      name?: string;
      description?: string;
      status?: 'active' | 'hidden';
      permissions?: string[];
    } = {};
    if (input.name !== undefined) patch.name = input.name;
    if (input.description !== undefined) patch.description = input.description;
    if (input.status !== undefined) patch.status = input.status;
    if (input.permissions !== undefined) patch.permissions = input.permissions;
    const result = await updateRoleForAdmin(req.params.id ?? '', patch, getActor(req));
    res.json(result);
  },
);

router.delete(
  '/roles/:id',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const result = await deleteRoleForAdmin(req.params.id ?? '', getActor(req));
    res.json(result);
  },
);

router.get(
  '/users',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const pagination = parsePagination(req.query as Record<string, unknown>);
    const search = typeof req.query.search === 'string' ? req.query.search : undefined;
    const statusRaw = typeof req.query.status === 'string' ? req.query.status : 'all';
    const status = statusRaw === 'active' || statusRaw === 'inactive' ? statusRaw : 'all';
    const filters: {
      page: number;
      limit: number;
      skip: number;
      search?: string;
      status: 'all' | 'active' | 'inactive';
    } = { page: pagination.page, limit: pagination.limit, skip: pagination.skip, status };
    if (search !== undefined) filters.search = search;
    const result = await listAdminsForAdmin(filters, getActor(req));
    res.json(result);
  },
);

router.post(
  '/users',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const input = parseBody(adminCreateSchema, req.body);
    const result = await createAdminForAdmin(
      {
        fullName: input.fullName,
        email: input.email,
        password: input.password,
        roleId: input.roleId ?? null,
        isActive: input.isActive,
      },
      getActor(req),
    );
    res.status(201).json(result);
  },
);

router.patch(
  '/users/:id',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const input = parseBody(adminUpdateSchema, req.body);
    const patch: {
      fullName?: string;
      email?: string;
      roleId?: string | null;
      isActive?: boolean;
    } = {};
    if (input.fullName !== undefined) patch.fullName = input.fullName;
    if (input.email !== undefined) patch.email = input.email;
    if (input.roleId !== undefined) patch.roleId = input.roleId;
    if (input.isActive !== undefined) patch.isActive = input.isActive;
    const result = await updateAdminForAdmin(req.params.id ?? '', patch, getActor(req));
    res.json(result);
  },
);

router.post(
  '/users/:id/activate',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const result = await setAdminStatusForAdmin(req.params.id ?? '', true, getActor(req));
    res.json(result);
  },
);

router.post(
  '/users/:id/deactivate',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const result = await setAdminStatusForAdmin(req.params.id ?? '', false, getActor(req));
    res.json(result);
  },
);

router.post(
  '/users/:id/reset-password',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const input = parseBody(resetPasswordBodySchema, req.body);
    const result = await resetAdminPasswordForAdmin(
      req.params.id ?? '',
      input.newPassword,
      getActor(req),
    );
    res.json(result);
  },
);

router.post(
  '/registrations',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const registrations = await listPendingRegistrationsForAdmin(getActor(req));
    res.json({ registrations });
  },
);

router.post(
  '/registrations/:id/approve',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const input = parseBody(approveRegistrationSchema, req.body);
    const result = await approveRegistrationForAdmin(
      req.params.id ?? '',
      input.roleId,
      getActor(req),
    );
    res.json(result);
  },
);

router.post(
  '/registrations/:id/reject',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const input = parseBody(rejectRegistrationSchema, req.body);
    const result = await rejectRegistrationForAdmin(
      req.params.id ?? '',
      input.reason,
      getActor(req),
    );
    res.json(result);
  },
);

router.delete(
  '/users/:id',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const result = await deleteAdminForAdmin(req.params.id ?? '', getActor(req));
    res.json(result);
  },
);

router.get(
  '/audit-logs',
  requireAuth,
  requireAllPermissions(platformAdminPermissions),
  async (req, res) => {
    const pagination = parsePagination(req.query as Record<string, unknown>);
    const action = typeof req.query.action === 'string' ? req.query.action : undefined;
    const targetType = typeof req.query.targetType === 'string' ? req.query.targetType : undefined;
    const adminId = typeof req.query.adminId === 'string' ? req.query.adminId : undefined;
    const from = typeof req.query.from === 'string' ? req.query.from : undefined;
    const to = typeof req.query.to === 'string' ? req.query.to : undefined;
    const q = typeof req.query.q === 'string' ? req.query.q : undefined;
    const filters: {
      page: number;
      limit: number;
      skip: number;
      action?: string;
      targetType?: string;
      adminId?: string;
      from?: string;
      to?: string;
      q?: string;
    } = { page: pagination.page, limit: pagination.limit, skip: pagination.skip };
    if (action !== undefined) filters.action = action;
    if (targetType !== undefined) filters.targetType = targetType;
    if (adminId !== undefined) filters.adminId = adminId;
    if (from !== undefined) filters.from = from;
    if (to !== undefined) filters.to = to;
    if (q !== undefined) filters.q = q;
    const result = await listAuditLogsForAdmin(filters, getActor(req));
    res.json(result);
  },
);

void AppError;

export default router;
