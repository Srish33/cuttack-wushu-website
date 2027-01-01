export type RoleStatus = 'active' | 'hidden';

export interface AdminRoleSummary {
  id: string;
  name: string;
  description: string;
  status: RoleStatus;
  isSystem: boolean;
  permissions: string[];
  userCount: number;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface AdminUserSummary {
  id: string;
  fullName: string;
  email: string;
  roleId: string | null;
  roleName: string;
  permissions: string[];
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string | null;
}

export interface PermissionInventoryItem {
  id: string;
  section: string;
  action: string;
  title: string;
  roles: string[];
}

export interface DashboardResponse {
  kpis: {
    totalAdmins: number;
    activeAdmins: number;
    publishedNews: number;
    upcomingEvents: number;
    totalDojos: number;
    totalAchievements: number;
    galleryAlbums: number;
  };
  recentActivity: Array<{
    id: string;
    actorName: string;
    action: string;
    targetType: string;
    targetId: string | null;
    createdAt: string | null;
  }>;
  recentlyUpdatedContent: Array<{ key: string; updatedAt: string | null }>;
}

export interface AuditLogItem {
  id: string;
  actorName: string;
  action: string;
  targetType: string;
  targetId: string | null;
  details: unknown;
  createdAt: string | null;
}

export interface AuditLogResponse {
  items: AuditLogItem[];
  total: number;
  page: number;
  limit: number;
}

export interface AdminListResponse {
  items: AdminUserSummary[];
  total: number;
  page: number;
  limit: number;
}

export interface RoleListResponse {
  roles: AdminRoleSummary[];
}
