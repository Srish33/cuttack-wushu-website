import { Schema, Types, model, type InferSchemaType } from 'mongoose';

/**
 * Append-only activity/security log for content, settings, roles and account
 * changes. Auth events remain in AuthAuditLog; this captures CMS/admin actions.
 */
const activityLogSchema = new Schema(
  {
    actorAdminId: { type: Types.ObjectId, ref: 'AdminUser', default: null, index: true },
    actorName: { type: String, required: true, trim: true, maxlength: 100 },
    action: { type: String, required: true, trim: true, maxlength: 120, index: true },
    targetType: { type: String, required: true, trim: true, maxlength: 60, index: true },
    targetId: { type: String, maxlength: 120 },
    details: { type: Schema.Types.Mixed },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true },
);

activityLogSchema.index({ createdAt: -1 });

export type ActivityLogDocument = InferSchemaType<typeof activityLogSchema>;

export const ActivityLogModel = model('ActivityLog', activityLogSchema);
