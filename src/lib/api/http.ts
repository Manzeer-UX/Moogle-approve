/**
 * JSON request helper shared by the server and browser API clients (the handover's
 * `requestJson`). It tells apart a network failure, a non-JSON answer (usually a wrong URL or
 * proxy) and a JSON error from the backend.
 */

export class ApiError extends Error {
  constructor(
    message: string,
    /** HTTP status, or 0 when the request never got an answer. */
    readonly status: number,
    /** True when the backend answered with JSON (a real API error, not a proxy page). */
    readonly isJson: boolean,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** A JSON 404 from the backend: the content is missing (as opposed to a URL or proxy mismatch). */
export const isNotFound = (e: unknown): boolean => e instanceof ApiError && e.status === 404 && e.isJson;

export type Query = Record<string, string | number | boolean | null | undefined>;

/** Appends the defined query values (encoded with URLSearchParams) to a path. */
export function withQuery(path: string, query?: Query): string {
  if (!query) return path;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined && v !== null && v !== "") params.set(k, String(v));
  }
  const qs = params.toString();
  return qs ? `${path}${path.includes("?") ? "&" : "?"}${qs}` : path;
}

/** Encodes one path segment (a slug or an author name). */
export const seg = (value: string) => encodeURIComponent(value);

export type RequestJsonInit = RequestInit & {
  /** Aborts the request after this many milliseconds (ignored when `signal` is given). */
  timeout?: number;
  /** Next.js data cache options (server only). */
  next?: { revalidate?: number | false; tags?: string[] };
};

export async function requestJson<T>(url: string, init: RequestJsonInit = {}): Promise<{ status: number; data: T }> {
  const { timeout, ...rest } = init;
  const headers = new Headers(rest.headers);
  headers.set("Accept", "application/json");
  const signal = rest.signal ?? (timeout ? AbortSignal.timeout(timeout) : undefined);

  let response: Response;
  try {
    response = await fetch(url, { ...rest, headers, signal });
  } catch (e) {
    const reason = e instanceof Error && e.name === "TimeoutError" ? "Request timed out" : "Network error";
    throw new ApiError(reason, 0, false);
  }

  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new ApiError(`Expected a JSON API response (HTTP ${response.status})`, response.status, false);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new ApiError("Invalid JSON in API response", response.status, false);
  }

  if (!response.ok) {
    const body = data as { error?: unknown; message?: unknown } | null;
    const message = typeof body?.error === "string" ? body.error : typeof body?.message === "string" ? body.message : "Request failed";
    throw new ApiError(message, response.status, true);
  }

  return { status: response.status, data: data as T };
}
