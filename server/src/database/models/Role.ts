import { Schema, model, type InferSchemaType } from 'mongoose';

/**
 * Custom administrator role. Roles are bundles of canonical PermissionIdentifier
 * values; authorization always evaluates permissions, never role names.
 * System roles cannot be deleted and are reserved for the platform administrator.
 */
const roleSchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true, maxlength: 80, index: true },
    description: { type: String, trim: true, maxlength: 500, default: '' },
    status: { type: String, enum: ['active', 'hidden'], default: 'active', index: true },
    isSystem: { type: Boolean, default: false },
    permissions: { type: [String], default: [] },
  },
  { timestamps: true },
);

export type RoleDocument = InferSchemaType<typeof roleSchema>;

export const RoleModel = model('Role', roleSchema);
