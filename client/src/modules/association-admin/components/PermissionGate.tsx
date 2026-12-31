import type { ReactNode } from 'react';
import type { PermissionIdentifier } from '../../../shared/permissions/permissions';
import { useAuth } from '../hooks/useAuth';

interface PermissionGateProps {
  permission: PermissionIdentifier;
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * UI-only permission guard mirroring backend requirePermission checks.
 * Always evaluates permission identifiers, never role names.
 */
export function PermissionGate({ permission, children, fallback = null }: PermissionGateProps) {
  const { hasPermission } = useAuth();
  return hasPermission(permission) ? <>{children}</> : <>{fallback}</>;
}
