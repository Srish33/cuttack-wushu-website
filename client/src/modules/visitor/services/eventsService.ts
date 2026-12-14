import { visitorContent } from '../data/visitorData';
import type { CalendarEvent, EventSubEvent } from '../types/content';

export async function listEvents(): Promise<CalendarEvent[]> {
  await Promise.resolve();
  return visitorContent.events;
}

export async function getEventBySlug(slug: string): Promise<CalendarEvent | null> {
  await Promise.resolve();
  return visitorContent.events.find((item) => item.slug === slug) ?? null;
}

export async function getEventSubEvent(
  eventSlug: string,
  subEventSlug: string,
): Promise<{ event: CalendarEvent; subEvent: EventSubEvent } | null> {
  await Promise.resolve();
  const event = visitorContent.events.find((item) => item.slug === eventSlug);
  const subEvent = event?.subEvents.find((item) => item.slug === subEventSlug);
  return event && subEvent ? { event, subEvent } : null;
}
