import { EventModel } from '../models/Event.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

export async function listEvents(pagination: Pagination): Promise<PublicRecord[]> {
  const documents = await EventModel.find()
    .sort({ date: 1 })
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getEventBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await EventModel.findOne({ slug }).lean();
  return document ? toPublicRecord(document) : null;
}

export async function getEventSubEvent(
  eventSlug: string,
  subEventSlug: string,
): Promise<{ event: PublicRecord; subEvent: PublicRecord } | null> {
  const event = await getEventBySlug(eventSlug);
  if (!event) return null;
  const subEvents = Array.isArray(event.subEvents) ? (event.subEvents as PublicRecord[]) : [];
  const subEvent = subEvents.find((item) => item.slug === subEventSlug) ?? null;
  return subEvent ? { event, subEvent } : null;
}

/** Used by the seed script; idempotent by unique slug. */
export async function upsertEvent(
  record: { slug: string } & Record<string, unknown>,
): Promise<void> {
  const { slug, ...rest } = record;
  await EventModel.updateOne({ slug }, { $set: rest }, { upsert: true });
}

export async function deleteEvent(slug: string): Promise<void> {
  await EventModel.deleteOne({ slug });
}
