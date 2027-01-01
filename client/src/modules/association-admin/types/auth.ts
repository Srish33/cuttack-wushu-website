export type AdminRole = 'association_admin';

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  role: AdminRole;
  roleId: string | null;
  roleName: string;
  permissions: string[];
  lastLoginAt: string | null;
}

export interface AuthSession {
  inactiveExpiresAt: string;
  absoluteExpiresAt: string;
  inactivityTimeoutMinutes: number;
}

export interface AuthMeResponse {
  user: AdminUser;
  session: AuthSession;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
  admin: AdminUser;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface ChangePasswordPayload {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface MessageResponse {
  message: string;
}

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';
