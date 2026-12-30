/** Server-side address of the NestJS API, without a trailing slash. */
export const apiUrl = process.env.API_URL?.trim().replace(/\/+$/, "");

const TIMEOUT_MS = 10_000;

export function isApiConfigured() {
  return Boolean(apiUrl);
}

/** Rejects when the API can't be reached; HTTP errors are left to the caller. */
export function fetchApi(path: string, init: RequestInit = {}) {
  if (!apiUrl) throw new Error("API_URL is not set");
  return fetch(`${apiUrl}/api/${path}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    ...init,
  });
}
