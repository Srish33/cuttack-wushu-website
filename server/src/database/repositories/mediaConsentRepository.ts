import type { MediaConsentDocument } from '../models/MediaConsent.js';
import type { MediaPurpose } from '../../services/media/media.schemas.js';
import {
  MediaConsentModel,
  type MediaConsentRecord,
  toMediaConsentRecord,
} from '../models/MediaConsent.js';

export async function recordMediaConsent(input: {
  fullName: string;
  email: string | null;
  purpose: MediaPurpose;
  imagePath: string;
  consentGranted: boolean;
  ipAddress?: string | undefined;
  userAgent?: string | undefined;
}): Promise<MediaConsentRecord> {
  const doc = await MediaConsentModel.create({
    fullName: input.fullName.trim(),
    email: input.email?.trim().toLowerCase() ?? null,
    purpose: input.purpose,
    imagePath: input.imagePath,
    consentGranted: input.consentGranted === true,
    consentDate: new Date(),
    ipAddress: input.ipAddress ?? null,
    userAgent: input.userAgent ?? null,
    isActive: true,
  });
  return toMediaConsentRecord(doc);
}

export async function listMediaConsents(
  filter: { purpose?: MediaPurpose; isActive?: boolean } = {},
): Promise<MediaConsentRecord[]> {
  const query: { purpose?: MediaPurpose; isActive?: boolean } = {};
  if (filter.purpose) query.purpose = filter.purpose;
  if (filter.isActive !== undefined) query.isActive = filter.isActive;
  const docs = (await MediaConsentModel.find(query)
    .sort({ createdAt: -1 })
    .lean()) as MediaConsentDocument[];
  return docs.map((doc) => toMediaConsentRecord(doc));
}
