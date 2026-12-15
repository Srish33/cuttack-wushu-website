import { PageContentModel } from '../models/PageContent.js';

export async function getPageContent(key: string): Promise<unknown> {
  const document = await PageContentModel.findOne({ key }).lean();
  return document?.content ?? null;
}

/** Used by the seed script; idempotent by unique key. */
export async function upsertPageContent(key: string, content: unknown): Promise<void> {
  await PageContentModel.updateOne({ key }, { $set: { key, content } }, { upsert: true });
}
