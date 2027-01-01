import { DojoModel } from '../models/Dojo.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

const ACTIVE_FILTER = { isActive: { $ne: false } };

export async function listDojos(pagination: Pagination): Promise<PublicRecord[]> {
  const filter: Record<string, unknown> = { ...ACTIVE_FILTER };
  if (pagination.search) {
    const escaped = pagination.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { name: { $regex: escaped, $options: 'i' } },
      { location: { $regex: escaped, $options: 'i' } },
      { address: { $regex: escaped, $options: 'i' } },
    ];
  }
  const documents = await DojoModel.find(filter)
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getDojoBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await DojoModel.findOne({ slug, ...ACTIVE_FILTER }).lean();
  return document ? toPublicRecord(document) : null;
}

export async function createDojo(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const exists = await DojoModel.exists({ slug: record.slug });
  if (exists) return false;
  const { slug, ...rest } = record;
  await DojoModel.updateOne(
    { slug },
    { $set: { ...rest, isActive: rest.isActive ?? true } },
    { upsert: true },
  );
  return true;
}

export async function updateDojo(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const { slug, ...rest } = record;
  const updated = await DojoModel.findOneAndUpdate({ slug }, { $set: rest }, { new: true }).lean();
  return Boolean(updated);
}

export async function hideDojo(slug: string): Promise<boolean> {
  const updated = await DojoModel.findOneAndUpdate(
    { slug, isActive: { $ne: false } },
    { $set: { isActive: false } },
    { new: true },
  ).lean();
  return Boolean(updated);
}

/** Used by the seed script; idempotent by unique slug. */
export async function upsertDojo(
  record: { slug: string } & Record<string, unknown>,
): Promise<void> {
  const { slug, ...rest } = record;
  await DojoModel.updateOne(
    { slug },
    { $set: { ...rest, isActive: record.isActive ?? true } },
    { upsert: true },
  );
}

export async function deleteDojo(slug: string): Promise<void> {
  await DojoModel.deleteOne({ slug });
}
