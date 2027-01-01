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

export async function listFaqsAdmin(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await FaqModel.find().skip(pagination.skip).limit(pagination.limit).lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function listVisitorQuestions(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await VisitorQuestionModel.find()
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function deleteVisitorQuestion(id: string): Promise<void> {
  await VisitorQuestionModel.deleteOne({ _id: id });
}

export async function deleteFaq(topic: string, question: string): Promise<void> {
  await FaqModel.deleteOne({ topic, question });
}

export async function createVisitorQuestion(input: VisitorQuestionInput): Promise<PublicRecord> {
  const created = await VisitorQuestionModel.create({ ...input, status: 'pending' });
  return toPublicRecord(created.toObject());
}

export async function createFaq(
  record: { topic: string; question: string } & Record<string, unknown>,
): Promise<boolean> {
  const exists = await FaqModel.exists({ topic: record.topic, question: record.question });
  if (exists) return false;
  const { topic, question, ...rest } = record;
  await FaqModel.updateOne(
    { topic, question },
    { $set: { ...rest, isActive: rest.isActive ?? true } },
    { upsert: true },
  );
  return true;
}

export async function updateFaq(
  record: { topic: string; question: string } & Record<string, unknown>,
): Promise<boolean> {
  const { topic, question, ...rest } = record;
  const updated = await FaqModel.findOneAndUpdate(
    { topic, question },
    { $set: rest },
    { new: true },
  ).lean();
  return Boolean(updated);
}

export async function hideFaq(record: { topic: string; question: string }): Promise<boolean> {
  const updated = await FaqModel.findOneAndUpdate(
    { topic: record.topic, question: record.question, isActive: { $ne: false } },
    { $set: { isActive: false } },
    { new: true },
  ).lean();
  return Boolean(updated);
}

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
