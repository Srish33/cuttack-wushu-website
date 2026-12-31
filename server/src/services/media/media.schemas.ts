import { z } from 'zod';

export const IMAGE_CATEGORIES = ['hero', 'photo', 'gallery'] as const;
export type ImageCategory = (typeof IMAGE_CATEGORIES)[number];

export const MEDIA_PURPOSES = [
  'gallery',
  'news',
  'events',
  'achievements',
  'dojos',
  'promotional',
] as const;
export type MediaPurpose = (typeof MEDIA_PURPOSES)[number];

export const uploadImageSchema = z.object({
  image: z.string().min(1, 'Image data URL is required.'),
  category: z.enum(IMAGE_CATEGORIES).default('photo'),
});

export const recordConsentSchema = z.object({
  fullName: z.string().min(1, 'Full name is required.').max(100, 'Full name too long.'),
  email: z.string().email('Invalid email address.').optional().or(z.literal('')),
  purpose: z.enum(MEDIA_PURPOSES),
  imagePath: z.string().min(1, 'Image path is required.'),
  consentGranted: z
    .boolean()
    .refine((value) => value === true, { message: 'Photo and media consent must be granted.' }),
});

export interface NormalisedConsentInput {
  fullName: string;
  email: string | null;
  purpose: MediaPurpose;
  imagePath: string;
  consentGranted: true;
  ipAddress: string | undefined;
  userAgent: string | undefined;
}
