import { AlbumModel, VideoModel } from '../models/Gallery.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

const ACTIVE_FILTER = { isActive: { $ne: false } };

export async function listAlbums(pagination: Pagination): Promise<PublicRecord[]> {
  const filter: Record<string, unknown> = { ...ACTIVE_FILTER };
  if (pagination.search) {
    const escaped = pagination.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: escaped, $options: 'i' } },
      { description: { $regex: escaped, $options: 'i' } },
    ];
  }
  const documents = await AlbumModel.find(filter)
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getAlbumBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await AlbumModel.findOne({ slug, ...ACTIVE_FILTER }).lean();
  return document ? toPublicRecord(document) : null;
}

export async function listVideos(pagination: Pagination): Promise<PublicRecord[]> {
  const filter: Record<string, unknown> = { ...ACTIVE_FILTER };
  if (pagination.search) {
    const escaped = pagination.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: escaped, $options: 'i' } },
      { description: { $regex: escaped, $options: 'i' } },
    ];
  }
  const documents = await VideoModel.find(filter)
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getVideoBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await VideoModel.findOne({ slug, ...ACTIVE_FILTER }).lean();
  return document ? toPublicRecord(document) : null;
}

export async function createAlbum(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const exists = await AlbumModel.exists({ slug: record.slug });
  if (exists) return false;
  const { slug, ...rest } = record;
  await AlbumModel.updateOne(
    { slug },
    { $set: { ...rest, isActive: rest.isActive ?? true } },
    { upsert: true },
  );
  return true;
}

export async function updateAlbum(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const { slug, ...rest } = record;
  const updated = await AlbumModel.findOneAndUpdate({ slug }, { $set: rest }, { new: true }).lean();
  return Boolean(updated);
}

export async function hideAlbum(slug: string): Promise<boolean> {
  const updated = await AlbumModel.findOneAndUpdate(
    { slug, isActive: { $ne: false } },
    { $set: { isActive: false } },
    { new: true },
  ).lean();
  return Boolean(updated);
}

export async function createVideo(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const exists = await VideoModel.exists({ slug: record.slug });
  if (exists) return false;
  const { slug, ...rest } = record;
  await VideoModel.updateOne(
    { slug },
    { $set: { ...rest, isActive: rest.isActive ?? true } },
    { upsert: true },
  );
  return true;
}

export async function updateVideo(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const { slug, ...rest } = record;
  const updated = await VideoModel.findOneAndUpdate({ slug }, { $set: rest }, { new: true }).lean();
  return Boolean(updated);
}

export async function hideVideo(slug: string): Promise<boolean> {
  const updated = await VideoModel.findOneAndUpdate(
    { slug, isActive: { $ne: false } },
    { $set: { isActive: false } },
    { new: true },
  ).lean();
  return Boolean(updated);
}

/** Used by the seed script; idempotent by unique slug. */
export async function upsertAlbum(
  record: { slug: string } & Record<string, unknown>,
): Promise<void> {
  const { slug, ...rest } = record;
  await AlbumModel.updateOne({ slug }, { $set: rest }, { upsert: true });
}

export async function upsertVideo(
  record: { slug: string } & Record<string, unknown>,
): Promise<void> {
  const { slug, ...rest } = record;
  await VideoModel.updateOne({ slug }, { $set: rest }, { upsert: true });
}

export async function deleteAlbum(slug: string): Promise<void> {
  await AlbumModel.deleteOne({ slug });
}

export async function deleteVideo(slug: string): Promise<void> {
  await VideoModel.deleteOne({ slug });
}
