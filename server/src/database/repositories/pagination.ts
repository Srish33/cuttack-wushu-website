export interface Pagination {
  page: number;
  limit: number;
  skip: number;
  search?: string | undefined;
}

export const MAX_PAGE_LIMIT = 100;
export const DEFAULT_PAGE_LIMIT = 50;

function parsePositiveInt(value: unknown, fallback: number): number {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/** Pagination is opt-in via ?page=&limit=; defaults return the first page of up to 50 records. */
export function parsePagination(query: Record<string, unknown>): Pagination {
  const page = parsePositiveInt(query.page, 1);
  const limit = Math.min(parsePositiveInt(query.limit, DEFAULT_PAGE_LIMIT), MAX_PAGE_LIMIT);
  const searchValue =
    typeof query.q === 'string' && query.q.trim() ? query.q.trim().slice(0, 200) : undefined;
  return {
    page,
    limit,
    skip: (page - 1) * limit,
    ...(searchValue ? { search: searchValue } : {}),
  };
}
