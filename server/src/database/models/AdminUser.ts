import { Schema, model, type InferSchemaType } from 'mongoose';

/**
 * Association Admin account model.
 * Strictly uses the approved 'association_admin' role; authorization always
 * evaluates individual PermissionIdentifier values, never role names.
 */
export type AdminUserRole = 'association_admin';

const adminUserSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['association_admin'], default: 'association_admin' },
    roleId: { type: Schema.Types.ObjectId, ref: 'Role', default: null, index: true },
    roleName: { type: String, trim: true, maxlength: 80, default: '' },
    permissions: { type: [String], default: [] },
    isActive: { type: Boolean, default: true, index: true },
    registrationStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'approved',
      index: true,
    },
    submittedAt: { type: Date, default: null },
    reviewedBy: { type: Schema.Types.ObjectId, ref: 'AdminUser', default: null },
    reviewedAt: { type: Date, default: null },
    rejectionReason: { type: String, default: null },
    failedLoginAttempts: { type: Number, default: 0 },
    lockedUntil: { type: Date, default: null },
    lastLoginAt: { type: Date, default: null },
  },
  { timestamps: true },
);

export type AdminUserDocument = InferSchemaType<typeof adminUserSchema>;

export const AdminUserModel = model('AdminUser', adminUserSchema);
