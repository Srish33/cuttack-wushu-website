import { Schema, Types, model, type InferSchemaType } from 'mongoose';

/**
 * Server-side admin session store. Only the SHA-256 hash of the cookie token
 * is persisted so database access never leaks live session credentials.
 */
const adminSessionSchema = new Schema(
  {
    tokenHash: { type: String, required: true, unique: true },
    adminId: { type: Types.ObjectId, ref: 'AdminUser', required: true, index: true },
    lastActivityAt: { type: Date, required: true },
    expiresAt: { type: Date, required: true },
    ipAddress: { type: String, maxlength: 64 },
    userAgent: { type: String, maxlength: 512 },
  },
  { timestamps: true },
);

adminSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type AdminSessionDocument = InferSchemaType<typeof adminSessionSchema>;

export const AdminSessionModel = model('AdminSession', adminSessionSchema);
