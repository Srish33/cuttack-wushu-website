import { EventModel } from '../models/Event.js';
import type { Pagination } from './pagination.js';
import { toPublicRecord } from './publicRecord.js';

type PublicRecord = Record<string, unknown>;

const ACTIVE_FILTER = { isActive: { $ne: false } };

export async function listEvents(pagination: Pagination): Promise<PublicRecord[]> {
  const filter: Record<string, unknown> = { ...ACTIVE_FILTER };
  if (pagination.search) {
    const escaped = pagination.search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.$or = [
      { title: { $regex: escaped, $options: 'i' } },
      { category: { $regex: escaped, $options: 'i' } },
      { venue: { $regex: escaped, $options: 'i' } },
    ];
  }
  const documents = await EventModel.find(filter)
    .sort({ date: 1 })
    .skip(pagination.skip)
    .limit(pagination.limit)
    .lean();
  return documents.map((document) => toPublicRecord(document));
}

export async function getEventBySlug(slug: string): Promise<PublicRecord | null> {
  const document = await EventModel.findOne({ slug, ...ACTIVE_FILTER }).lean();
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

export async function createEvent(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const exists = await EventModel.exists({ slug: record.slug });
  if (exists) return false;
  const { slug, ...rest } = record;
  await EventModel.updateOne(
    { slug },
    { $set: { ...rest, isActive: rest.isActive ?? true } },
    { upsert: true },
  );
  return true;
}

export async function updateEvent(
  record: { slug: string } & Record<string, unknown>,
): Promise<boolean> {
  const { slug, ...rest } = record;
  const updated = await EventModel.findOneAndUpdate({ slug }, { $set: rest }, { new: true }).lean();
  return Boolean(updated);
}

export async function hideEvent(slug: string): Promise<boolean> {
  const updated = await EventModel.findOneAndUpdate(
    { slug, isActive: { $ne: false } },
    { $set: { isActive: false } },
    { new: true },
  ).lean();
  return Boolean(updated);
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
