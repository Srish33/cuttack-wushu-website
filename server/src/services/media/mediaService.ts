import { randomUUID } from 'node:crypto';
import { mkdir, rename, unlink, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { AppError } from '../../shared/errors/AppError.js';
import { IMAGE_CATEGORIES, type ImageCategory } from './media.schemas.js';

export const MAX_PHOTO_BYTES = 150 * 1024;
export const MAX_HERO_BYTES = 250 * 1024;

const DEFAULT_UPLOAD_DIRECTORY = resolve(process.cwd(), '../client/public/assets/images/uploads');

function getUploadDirectory(): string {
  return process.env.MEDIA_UPLOAD_DIR
    ? resolve(process.env.MEDIA_UPLOAD_DIR)
    : DEFAULT_UPLOAD_DIRECTORY;
}

const WEBP_RIFF = 'RIFF';
const WEBP_MARK = 'WEBP';

export interface ValidatedImage {
  imagePath: string;
  mimeType: string;
  sizeBytes: number;
  buffer: Buffer;
}

export function maxBytesForCategory(category: ImageCategory): number {
  switch (category) {
    case 'hero':
      return MAX_HERO_BYTES;
    case 'photo':
    case 'gallery':
    default:
      return MAX_PHOTO_BYTES;
  }
}

export function decodeDataUrl(dataUrl: string): { mimeType: string; buffer: Buffer } {
  const match = dataUrl.match(/^data:image\/([a-zA-Z0-9-+.]+);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    throw new AppError(
      'Invalid image data URL. Expected data:image/webp;base64,...',
      400,
      'INVALID_IMAGE_FORMAT',
    );
  }
  const mimeType = match[1];
  const base64 = match[2];
  if (!mimeType || !base64) {
    throw new AppError('Invalid image data URL.', 400, 'INVALID_IMAGE_FORMAT');
  }
  let buffer: Buffer;
  try {
    buffer = Buffer.from(base64, 'base64');
  } catch {
    throw new AppError('Unable to decode image base64 payload.', 400, 'INVALID_IMAGE_FORMAT');
  }
  return { mimeType, buffer };
}

export function isWebP(buffer: Buffer): boolean {
  if (buffer.length < 12) return false;
  return (
    buffer.subarray(0, 4).toString('ascii') === WEBP_RIFF &&
    buffer.subarray(8, 12).toString('ascii') === WEBP_MARK
  );
}

export function validateImageUpload(input: {
  dataUrl: string;
  category?: ImageCategory;
}): ValidatedImage {
  const category = input.category ?? 'photo';
  if (!IMAGE_CATEGORIES.includes(category)) {
    throw new AppError(`Unsupported image category: ${category}.`, 400, 'INVALID_IMAGE_CATEGORY');
  }

  const maxBytes = maxBytesForCategory(category);
  const { mimeType, buffer } = decodeDataUrl(input.dataUrl);

  if (mimeType !== 'webp') {
    throw new AppError('Only WebP images are accepted.', 400, 'INVALID_IMAGE_FORMAT');
  }
  if (!isWebP(buffer)) {
    throw new AppError('Uploaded file is not a valid WebP image.', 400, 'INVALID_IMAGE_FORMAT');
  }
  if (buffer.length > maxBytes) {
    throw new AppError(
      `Image exceeds ${Math.round(maxBytes / 1024)} KB limit for category '${category}'.`,
      400,
      'IMAGE_TOO_LARGE',
      { maxBytes, sizeBytes: buffer.length },
    );
  }

  const imagePath = `/assets/images/uploads/${Date.now()}-${randomUUID()}.webp`;
  return { imagePath, mimeType: `image/${mimeType}`, sizeBytes: buffer.length, buffer };
}

export async function persistImageUpload(input: {
  dataUrl: string;
  category?: ImageCategory;
}): Promise<ValidatedImage> {
  const validated = validateImageUpload(input);
  const filename = `${Date.now()}-${randomUUID()}.webp`;
  const uploadDirectory = getUploadDirectory();
  const finalPath = resolve(uploadDirectory, filename);
  const tempPath = resolve(uploadDirectory, `.${filename}.${randomUUID()}.tmp`);

  await mkdir(uploadDirectory, { recursive: true });
  try {
    await writeFile(tempPath, validated.buffer);
    await rename(tempPath, finalPath);
  } catch {
    await unlink(tempPath).catch(() => undefined);
    await unlink(finalPath).catch(() => undefined);
    throw new AppError('Failed to store the uploaded image.', 500, 'UPLOAD_STORAGE_FAILED');
  }

  return { ...validated, imagePath: `/assets/images/uploads/${filename}` };
}
