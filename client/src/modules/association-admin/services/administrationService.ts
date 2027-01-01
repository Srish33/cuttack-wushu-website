const rawBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
const API_BASE_URL = (
  rawBase
    ? rawBase.replace(/\/$/, '').endsWith('/api')
      ? `${rawBase.replace(/\/$/, '')}/v1`
      : rawBase.replace(/\/$/, '')
    : '/api/v1'
) as string;

interface ApiErrorBody {
  error?: { code?: string; message?: string; details?: Record<string, string> };
}

export class AdminApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  constructor(message: string, status: number, code = 'ADMIN_ERROR') {
    super(message);
    this.name = 'AdminApiError';
    this.status = status;
    this.code = code;
  }
}

async function request<T>(path: string, options: RequestInit, fallback: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/admin${path}`, {
      credentials: 'include',
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new AdminApiError(fallback, 0, 'NETWORK_ERROR');
  }
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  if (!response.ok) {
    const ep = (body as ApiErrorBody | null)?.error;
    throw new AdminApiError(ep?.message ?? fallback, response.status, ep?.code ?? 'ADMIN_ERROR');
  }
  return body as T;
}

import type {
  AdminListResponse,
  AdminRoleSummary,
  AdminUserSummary,
  AuditLogResponse,
  DashboardResponse,
  PermissionInventoryItem,
  RoleListResponse,
} from '../types/administration';

export async function fetchDashboard(): Promise<DashboardResponse> {
  return request<DashboardResponse>('/dashboard', { method: 'GET' }, 'Unable to load dashboard.');
}

export async function fetchPermissionInventory(): Promise<PermissionInventoryItem[]> {
  const body = await request<{ permissions: PermissionInventoryItem[] }>(
    '/permissions',
    { method: 'GET' },
    'Unable to load permissions.',
  );
  return body.permissions;
}

export async function fetchRoles(): Promise<AdminRoleSummary[]> {
  const body = await request<RoleListResponse>(
    '/roles',
    { method: 'GET' },
    'Unable to load roles.',
  );
  return body.roles as AdminRoleSummary[];
}

export async function createRole(input: {
  name: string;
  description: string;
  status: 'active' | 'hidden';
  permissions: string[];
}): Promise<AdminRoleSummary> {
  return request<AdminRoleSummary>(
    '/roles',
    { method: 'POST', body: JSON.stringify(input) },
    'Unable to create role.',
  );
}

export async function updateRole(
  id: string,
  input: Partial<{
    name: string;
    description: string;
    status: 'active' | 'hidden';
    permissions: string[];
  }>,
): Promise<AdminRoleSummary> {
  return request<AdminRoleSummary>(
    `/roles/${id}`,
    { method: 'PATCH', body: JSON.stringify(input) },
    'Unable to update role.',
  );
}

export async function deleteRole(id: string): Promise<{ ok: boolean }> {
  return request<{ ok: boolean }>(`/roles/${id}`, { method: 'DELETE' }, 'Unable to delete role.');
}

export async function fetchAdmins(params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: 'all' | 'active' | 'inactive';
}): Promise<AdminListResponse> {
  const qs = new URLSearchParams();
  if (params.page) qs.set('page', String(params.page));
  if (params.limit) qs.set('limit', String(params.limit));
  if (params.search) qs.set('search', params.search);
  if (params.status) qs.set('status', params.status);
  return request<AdminListResponse>(
    `/users?${qs.toString()}`,
    { method: 'GET' },
    'Unable to load administrators.',
  );
}

export async function createAdmin(input: {
  fullName: string;
  email: string;
  password: string;
  roleId: string | null;
  isActive: boolean;
}): Promise<AdminUserSummary> {
  return request<AdminUserSummary>(
    '/users',
    { method: 'POST', body: JSON.stringify(input) },
    'Unable to create administrator.',
  );
}

export async function updateAdmin(
  id: string,
  input: { fullName?: string; email?: string; roleId?: string | null; isActive?: boolean },
): Promise<AdminUserSummary> {
  return request<AdminUserSummary>(
    `/users/${id}`,
    { method: 'PATCH', body: JSON.stringify(input) },
    'Unable to update administrator.',
  );
}

export async function setAdminActive(id: string, active: boolean): Promise<AdminUserSummary> {
  return request<AdminUserSummary>(
    `/users/${id}/${active ? 'activate' : 'deactivate'}`,
    { method: 'POST' },
    'Unable to update status.',
  );
}

export async function resetAdminPassword(
  id: string,
  newPassword: string,
): Promise<AdminUserSummary> {
  return request<AdminUserSummary>(
    `/users/${id}/reset-password`,
    { method: 'POST', body: JSON.stringify({ newPassword }) },
    'Unable to reset password.',
  );
}

export async function deleteAdmin(id: string): Promise<{ ok: boolean }> {
  return request<{ ok: boolean }>(
    `/users/${id}`,
    { method: 'DELETE' },
    'Unable to delete administrator.',
  );
}

export async function fetchAuditLogs(params: {
  page?: number;
  limit?: number;
  action?: string;
  targetType?: string;
  adminId?: string;
  from?: string;
  to?: string;
  q?: string;
}): Promise<AuditLogResponse> {
  const qs = new URLSearchParams();
  if (params.page) qs.set('page', String(params.page));
  if (params.limit) qs.set('limit', String(params.limit));
  if (params.action) qs.set('action', params.action);
  if (params.targetType) qs.set('targetType', params.targetType);
  if (params.adminId) qs.set('adminId', params.adminId);
  if (params.from) qs.set('from', params.from);
  if (params.to) qs.set('to', params.to);
  if (params.q) qs.set('q', params.q);
  return request<AuditLogResponse>(
    `/audit-logs?${qs.toString()}`,
    { method: 'GET' },
    'Unable to load audit log.',
  );
}
