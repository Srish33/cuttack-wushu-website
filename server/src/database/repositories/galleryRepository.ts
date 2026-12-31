import { AlbumModel, VideoModel } from '../models/Gallery.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

export async function listAlbums(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await AlbumModel.find().skip(pagination.skip).limit(pagination.limit).lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getAlbumBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await AlbumModel.findOne({ slug }).lean();
  return document ? toPublicRecord(document) : null;
}

export async function listVideos(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await VideoModel.find().skip(pagination.skip).limit(pagination.limit).lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getVideoBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await VideoModel.findOne({ slug }).lean();
  return document ? toPublicRecord(document) : null;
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
