import { AnnouncementModel, NewsArticleModel } from '../models/News.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

const ACTIVE_FILTER = { isActive: { $ne: false } };

export async function listNewsArticles(pagination: Pagination): Promise<PublicRecord[]> {
  const filter: Record<string, unknown> = { ...ACTIVE_FILTER };
  if (pagination.search) {
    const escaped = pagination.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: escaped, $options: 'i' } },
      { category: { $regex: escaped, $options: 'i' } },
      { summary: { $regex: escaped, $options: 'i' } },
    ];
  }
  const documents = await NewsArticleModel.find(filter)
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getNewsArticleBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await NewsArticleModel.findOne({ slug, ...ACTIVE_FILTER }).lean();
  return document ? toPublicRecord(document) : null;
}

export async function listAnnouncements(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await AnnouncementModel.find(ACTIVE_FILTER)
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function createNewsArticle(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const exists = await NewsArticleModel.exists({ slug: record.slug });
  if (exists) return false;
  const { slug, ...rest } = record;
  await NewsArticleModel.updateOne(
    { slug },
    { $set: { ...rest, isActive: rest.isActive ?? true } },
    { upsert: true },
  );
  return true;
}

export async function updateNewsArticle(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const { slug, ...rest } = record;
  const updated = await NewsArticleModel.findOneAndUpdate(
    { slug },
    { $set: rest },
    { new: true },
  ).lean();
  return Boolean(updated);
}

export async function hideNewsArticle(slug: string): Promise<boolean> {
  const updated = await NewsArticleModel.findOneAndUpdate(
    { slug, isActive: { $ne: false } },
    { $set: { isActive: false } },
    { new: true },
  ).lean();
  return Boolean(updated);
}

/** Used by the seed script; idempotent by unique slug / referenceNo. */
export async function upsertNewsArticle(
  record: { slug: string } & Record<string, unknown>,
): Promise<void> {
  const { slug, ...rest } = record;
  await NewsArticleModel.updateOne({ slug }, { $set: rest }, { upsert: true });
}

export async function createAnnouncement(
  record: { referenceNo: string } & Record<string, unknown>,
): Promise<boolean> {
  const exists = await AnnouncementModel.exists({ referenceNo: record.referenceNo });
  if (exists) return false;
  const { referenceNo, ...rest } = record;
  await AnnouncementModel.updateOne(
    { referenceNo },
    { $set: { ...rest, isActive: rest.isActive ?? true } },
    { upsert: true },
  );
  return true;
}

export async function updateAnnouncement(
  record: { referenceNo: string } & Record<string, unknown>,
): Promise<boolean> {
  const { referenceNo, ...rest } = record;
  const updated = await AnnouncementModel.findOneAndUpdate(
    { referenceNo },
    { $set: rest },
    { new: true },
  ).lean();
  return Boolean(updated);
}

export async function hideAnnouncement(referenceNo: string): Promise<boolean> {
  const updated = await AnnouncementModel.findOneAndUpdate(
    { referenceNo, isActive: { $ne: false } },
    { $set: { isActive: false } },
    { new: true },
  ).lean();
  return Boolean(updated);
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
