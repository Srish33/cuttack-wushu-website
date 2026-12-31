import { AnnouncementModel, NewsArticleModel } from '../models/News.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

export async function listNewsArticles(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await NewsArticleModel.find()
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getNewsArticleBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await NewsArticleModel.findOne({ slug }).lean();
  return document ? toPublicRecord(document) : null;
}

export async function listAnnouncements(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await AnnouncementModel.find()
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

/** Used by the seed script; idempotent by unique slug / referenceNo. */
export async function upsertNewsArticle(
  record: { slug: string } & Record<string, unknown>,
): Promise<void> {
  const { slug, ...rest } = record;
  await NewsArticleModel.updateOne({ slug }, { $set: rest }, { upsert: true });
}

export async function upsertAnnouncement(
  record: { referenceNo: string } & Record<string, unknown>,
): Promise<void> {
  const { referenceNo, ...rest } = record;
  await AnnouncementModel.updateOne({ referenceNo }, { $set: rest }, { upsert: true });
}

export async function deleteNewsArticle(slug: string): Promise<void> {
  await NewsArticleModel.deleteOne({ slug });
}

export async function deleteAnnouncement(referenceNo: string): Promise<void> {
  await AnnouncementModel.deleteOne({ referenceNo });
}
