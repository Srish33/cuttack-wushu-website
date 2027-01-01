import {
  writeAuthAuditLog,
  type AdminUserWithPassword,
} from '../../database/repositories/adminAuthRepository.js';
import { AppError } from '../../shared/errors/AppError.js';

export interface LoginMeta {
  ipAddress?: string | undefined;
  userAgent?: string | undefined;
}

export function assertLoginCanProceed(admin: AdminUserWithPassword, meta: LoginMeta): void {
  if (admin.registrationStatus === 'pending') {
    void writeAuthAuditLog({
      event: 'LOGIN_BLOCKED_PENDING',
      adminId: admin.id,
      email: admin.email,
      ipAddress: meta.ipAddress ?? '0.0.0.0',
      userAgent: meta.userAgent ?? 'unknown',
    });
    throw new AppError(
      'Your account is pending administrator approval.',
      403,
      'ACCOUNT_PENDING_APPROVAL',
    );
  }

  if (admin.registrationStatus === 'rejected') {
    void writeAuthAuditLog({
      event: 'LOGIN_BLOCKED_REJECTED',
      adminId: admin.id,
      email: admin.email,
      ipAddress: meta.ipAddress ?? '0.0.0.0',
      userAgent: meta.userAgent ?? 'unknown',
    });
    throw new AppError('Your registration was rejected.', 403, 'ACCOUNT_REJECTED');
  }
}
