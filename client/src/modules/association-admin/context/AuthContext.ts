import { createContext } from 'react';
import type { PermissionIdentifier } from '../../../shared/permissions/permissions';
import type { AdminUser, AuthSession, AuthStatus, LoginPayload } from '../types/auth';

export interface AuthContextValue {
  user: AdminUser | null;
  session: AuthSession | null;
  status: AuthStatus;
  sessionExpired: boolean;
  clearSessionExpired: () => void;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<boolean>;
  hasPermission: (permission: PermissionIdentifier) => boolean;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
