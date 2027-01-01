import { AchievementModel } from '../models/Achievement.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

const ACTIVE_FILTER = { isActive: { $ne: false } };

export interface MedalStats {
  gold: number;
  silver: number;
  bronze: number;
  total: number;
}

export async function listAchievements(pagination: Pagination): Promise<PublicRecord[]> {
  const filter: Record<string, unknown> = { ...ACTIVE_FILTER };
  if (pagination.search) {
    const escaped = pagination.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: escaped, $options: 'i' } },
      { year: { $regex: escaped, $options: 'i' } },
      { discipline: { $regex: escaped, $options: 'i' } },
    ];
  }
  const documents = await AchievementModel.find(filter)
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getAchievementBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await AchievementModel.findOne({ slug, ...ACTIVE_FILTER }).lean();
  return document ? toPublicRecord(document) : null;
}

/** Medal totals are always aggregated live from achievement records, never stored. */
export async function getMedalStats(): Promise<MedalStats> {
  const rows = await AchievementModel.aggregate<{ _id: string | null; count: number }>([
    { $match: { isActive: { $ne: false }, medal: { $in: ['gold', 'silver', 'bronze'] } } },
    { $group: { _id: '$medal', count: { $sum: 1 } } },
  ]);
  const stats: MedalStats = { gold: 0, silver: 0, bronze: 0, total: 0 };
  for (const row of rows) {
    if (row._id === 'gold' || row._id === 'silver' || row._id === 'bronze') {
      stats[row._id] = row.count;
      stats.total += row.count;
    }
  }
  return stats;
}

export async function createAchievement(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const exists = await AchievementModel.exists({ slug: record.slug });
  if (exists) return false;
  const { slug, ...rest } = record;
  await AchievementModel.updateOne(
    { slug },
    { $set: { ...rest, isActive: rest.isActive ?? true } },
    { upsert: true },
  );
  return true;
}

export async function updateAchievement(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const { slug, ...rest } = record;
  const updated = await AchievementModel.findOneAndUpdate(
    { slug },
    { $set: rest },
    { new: true },
  ).lean();
  return Boolean(updated);
}

export async function hideAchievement(slug: string): Promise<boolean> {
  const updated = await AchievementModel.findOneAndUpdate(
    { slug, isActive: { $ne: false } },
    { $set: { isActive: false } },
    { new: true },
  ).lean();
  return Boolean(updated);
}

/** Used by the seed script; idempotent by unique slug. */
export async function upsertAchievement(
  record: { slug: string } & Record<string, unknown>,
): Promise<void> {
  const { slug, ...rest } = record;
  await AchievementModel.updateOne(
    { slug },
    { $set: { ...rest, isActive: record.isActive ?? true } },
    { upsert: true },
  );
}

export async function deleteAchievement(slug: string): Promise<void> {
  await AchievementModel.deleteOne({ slug });
}
