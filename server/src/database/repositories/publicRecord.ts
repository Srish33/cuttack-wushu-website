const INTERNAL_FIELDS = new Set(['_id', '__v', 'createdAt', 'updatedAt', 'isActive', 'status']);

/**
 * Converts a lean Mongoose record into the public API shape: internal
 * bookkeeping fields are stripped recursively (including subdocuments),
 * so responses mirror the frontend data contracts exactly.
 */
export function toPublicRecord<T>(record: T): T {
  if (Array.isArray(record)) {
    return record.map((item) => toPublicRecord(item)) as T;
  }
  if (!record || typeof record !== 'object') return record;

  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(record as Record<string, unknown>)) {
    if (INTERNAL_FIELDS.has(key)) continue;
    result[key] = toPublicRecord(value);
  }
  return result as T;
}
