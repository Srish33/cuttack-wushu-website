import { Schema, Types, model, type InferSchemaType } from 'mongoose';

export const AUTH_AUDIT_EVENTS = [
  'LOGIN_SUCCESS',
  'LOGIN_FAILURE',
  'LOGIN_LOCKED',
  'LOGOUT',
  'SESSION_EXPIRED',
  'PASSWORD_RESET_REQUESTED',
  'PASSWORD_RESET_EMAIL_FAILED',
  'PASSWORD_RESET_COMPLETED',
  'PASSWORD_CHANGED',
  'ADMIN_REGISTERED',
  'ADMIN_REGISTRATION_SUBMITTED',
  'LOGIN_BLOCKED_PENDING',
  'LOGIN_BLOCKED_REJECTED',
] as const;

export type AuthAuditEvent = (typeof AUTH_AUDIT_EVENTS)[number];

/** Append-only security audit log for authentication and account lifecycle events. */
const authAuditLogSchema = new Schema(
  {
    event: { type: String, enum: AUTH_AUDIT_EVENTS, required: true, index: true },
    adminId: { type: Types.ObjectId, ref: 'AdminUser', index: true },
    email: { type: String, maxlength: 254 },
    ipAddress: { type: String, maxlength: 64 },
    userAgent: { type: String, maxlength: 512 },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true },
);

authAuditLogSchema.index({ createdAt: -1 });

export type AuthAuditLogDocument = InferSchemaType<typeof authAuditLogSchema>;

export const AuthAuditLogModel = model('AuthAuditLog', authAuditLogSchema);
