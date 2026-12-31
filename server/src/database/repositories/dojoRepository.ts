import { DojoModel } from '../models/Dojo.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

const ACTIVE_FILTER = { isActive: { $ne: false } };

export async function listDojos(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await DojoModel.find(ACTIVE_FILTER)
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getDojoBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await DojoModel.findOne({ slug, ...ACTIVE_FILTER }).lean();
  return document ? toPublicRecord(document) : null;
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
