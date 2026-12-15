import type { CalendarEvent, EventSubEvent } from '../types/content';
import { fetchJson, fetchJsonOrNull } from './apiClient';

export async function listEvents(): Promise<CalendarEvent[]> {
  return fetchJson<CalendarEvent[]>('/events');
}

export async function getEventBySlug(slug: string): Promise<CalendarEvent | null> {
  return fetchJsonOrNull<CalendarEvent>(`/events/${encodeURIComponent(slug)}`);
}

export async function getEventSubEvent(
  eventSlug: string,
  subEventSlug: string,
): Promise<{ event: CalendarEvent; subEvent: EventSubEvent } | null> {
  return fetchJsonOrNull<{ event: CalendarEvent; subEvent: EventSubEvent }>(
    `/events/${encodeURIComponent(eventSlug)}/sub-events/${encodeURIComponent(subEventSlug)}`,
  );
}
