const rawBase = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();

// Tolerate older env templates that set the base without the version segment.
const API_BASE_URL = (
  rawBase
    ? rawBase.replace(/\/$/, '').endsWith('/api')
      ? `${rawBase.replace(/\/$/, '')}/v1`
      : rawBase.replace(/\/$/, '')
    : '/api/v1'
) as string;

interface ApiErrorBody {
  error?: { message?: string };
}

async function readErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const body = (await response.json()) as ApiErrorBody;
    return body.error?.message ?? fallback;
  } catch {
    return fallback;
  }
}

export async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(await readErrorMessage(response, 'Unable to load content.'));
  }
  return (await response.json()) as T;
}

/** By-slug lookups resolve to null on 404 so pages keep their existing not-found handling. */
export async function fetchJsonOrNull<T>(path: string): Promise<T | null> {
  const response = await fetch(`${API_BASE_URL}${path}`);
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(await readErrorMessage(response, 'Unable to load content.'));
  }
  return (await response.json()) as T;
}

export async function postJson<T>(
  path: string,
  body: unknown,
  fallbackMessage: string,
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(fallbackMessage);
  }
  if (!response.ok) {
    throw new Error(await readErrorMessage(response, fallbackMessage));
  }
  return (await response.json()) as T;
}
