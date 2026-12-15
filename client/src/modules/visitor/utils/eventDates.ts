// Matches the Events page filter semantics: ISO date strings compare lexicographically.
export function isUpcomingEvent(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}/.test(date)) return false;
  return date.slice(0, 10) >= new Date().toISOString().slice(0, 10);
}
