import { Schema, Types, model, type InferSchemaType } from 'mongoose';

/**
 * Single-use password reset token store. Stores only the SHA-256 hash of the
 * opaque token emailed to the administrator.
 */
const passwordResetTokenSchema = new Schema(
  {
    tokenHash: { type: String, required: true, unique: true },
    adminId: { type: Types.ObjectId, ref: 'AdminUser', required: true, index: true },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

passwordResetTokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type PasswordResetTokenDocument = InferSchemaType<typeof passwordResetTokenSchema>;

export const PasswordResetTokenModel = model('PasswordResetToken', passwordResetTokenSchema);
