import { Schema, model, type InferSchemaType } from 'mongoose';

const mediaConsentSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, trim: true, lowercase: true, maxlength: 254, default: null },
    purpose: {
      type: String,
      required: true,
      enum: ['gallery', 'news', 'events', 'achievements', 'dojos', 'promotional'],
    },
    imagePath: { type: String, required: true },
    consentGranted: { type: Boolean, required: true },
    consentDate: { type: Date, default: Date.now },
    ipAddress: { type: String, default: null },
    userAgent: { type: String, default: null },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true },
);

export type MediaConsentDocument = InferSchemaType<typeof mediaConsentSchema>;

export interface MediaConsentRecord {
  id: string;
  fullName: string;
  email: string | null;
  purpose: string;
  imagePath: string;
  consentGranted: boolean;
  consentDate: Date;
  ipAddress: string | null;
  userAgent: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

function toMediaConsentRecord(doc: MediaConsentDocument): MediaConsentRecord {
  const raw = doc as unknown as { _id: string };
  return {
    id: String(raw._id),
    fullName: doc.fullName,
    email: doc.email ?? null,
    purpose: doc.purpose,
    imagePath: doc.imagePath,
    consentGranted: doc.consentGranted,
    consentDate: doc.consentDate,
    ipAddress: doc.ipAddress ?? null,
    userAgent: doc.userAgent ?? null,
    isActive: doc.isActive,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export const MediaConsentModel = model('MediaConsent', mediaConsentSchema);
export { toMediaConsentRecord };
