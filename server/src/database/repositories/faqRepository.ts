import { FaqModel, VisitorQuestionModel } from '../models/Faq.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

export interface VisitorQuestionInput {
  name: string;
  email: string;
  question: string;
}

export async function listFaqs(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await FaqModel.find({ isActive: { $ne: false } })
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function createVisitorQuestion(input: VisitorQuestionInput): Promise<PublicRecord> {
  const created = await VisitorQuestionModel.create({ ...input, status: 'pending' });
  return toPublicRecord(created.toObject());
}

/** Used by the seed script; idempotent by topic + question. */
export async function upsertFaq(
  record: { topic: string; question: string } & Record<string, unknown>,
): Promise<void> {
  const { topic, question, ...rest } = record;
  await FaqModel.updateOne(
    { topic, question },
    { $set: { ...rest, isActive: record.isActive ?? true } },
    { upsert: true },
  );
}
