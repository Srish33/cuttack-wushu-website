export {
  createRoleForAdmin,
  deleteRoleForAdmin,
  getPermissionInventoryForAdmin,
  getRoleByIdForAdmin,
  isPlatformAdmin,
  listRolesForAdmin,
  updateRoleForAdmin,
  getAllPermissionIds,
} from './administration.role.service.js';

export {
  createAdminForAdmin,
  deleteAdminForAdmin,
  getDashboard,
  listAdminsForAdmin,
  listAuditLogsForAdmin,
  resetAdminPasswordForAdmin,
  setAdminStatusForAdmin,
  updateAdminForAdmin,
  ensureSystemRoles,
} from './administration.users.service.js';

export { isPlatformAdmin as isPlatformAdminAccount } from './administration.role.service.js';
