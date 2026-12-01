import "server-only";
import { REVALIDATE, TIMEOUT } from "../config";
import { ApiError, isNotFound, requestJson, withQuery, type Query } from "../http";

/**
 * Server-side reads from the backend (BACKEND_URL, never exposed to the browser).
 * Responses go through the Next.js data cache with a revalidate time and cache tags, so pages
 * stay static and POST /api/revalidate can refresh them on demand.
 */

/** BACKEND_URL without a trailing slash, or null when it isn't configured. */
export function backendBase(): string | null {
  const url = process.env.BACKEND_URL?.trim().replace(/\/+$/, "");
  return url || null;
}

export interface ReadOptions {
  query?: Query;
  /** Seconds before the cached response is refreshed (default: REVALIDATE.content). */
  revalidate?: number;
  /** Cache tags for on-demand revalidation. */
  tags?: string[];
}

/*
 * Prerendering every post and case study fires hundreds of reads at once (per build worker).
 * Capping concurrent requests and retrying transient failures keeps the backend responsive.
 */
const MAX_CONCURRENT = Number(process.env.BACKEND_MAX_CONCURRENCY) || 6;
const RETRY_DELAYS = [400, 1200];

let active = 0;
const waiting: (() => void)[] = [];

async function limited<T>(task: () => Promise<T>): Promise<T> {
  if (active >= MAX_CONCURRENT) await new Promise<void>((resolve) => waiting.push(resolve));
  active++;
  try {
    return await task();
  } finally {
    active--;
    waiting.shift()?.();
  }
}

/** Network errors, timeouts, truncated/non-JSON answers and 5xx are worth another try. */
const transient = (e: unknown) => e instanceof ApiError && (e.status === 0 || e.status >= 500 || !e.isJson);

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** GET a backend path ("/api/blogs") and return its JSON. Throws ApiError on any failure. */
export async function backendGet<T>(path: string, { query, revalidate = REVALIDATE.content, tags }: ReadOptions = {}): Promise<T> {
  const base = backendBase();
  if (!base) throw new ApiError("BACKEND_URL is not set (see .env.example)", 0, false);
  const url = base + withQuery(path, query);

  for (let attempt = 0; ; attempt++) {
    try {
      const { data } = await limited(() => requestJson<T>(url, { timeout: TIMEOUT.server, next: { revalidate, tags } }));
      return data;
    } catch (e) {
      if (attempt >= RETRY_DELAYS.length || !transient(e)) throw e;
      await sleep(RETRY_DELAYS[attempt]);
    }
  }
}

/** Like backendGet, but a JSON 404 (missing content) resolves to null. Other errors still throw. */
export async function backendGetOptional<T>(path: string, options?: ReadOptions): Promise<T | null> {
  try {
    return await backendGet<T>(path, options);
  } catch (e) {
    if (isNotFound(e)) return null;
    throw e;
  }
}

/**
 * Runs a read that the page can live without (related posts, FAQs, interlinks...). On failure
 * it logs once and returns the fallback, so one unavailable endpoint never breaks a page.
 */
export async function optional<T>(read: Promise<T>, fallback: T, label: string): Promise<T> {
  try {
    return await read;
  } catch (e) {
    console.warn(`[api] ${label} unavailable: ${e instanceof Error ? e.message : String(e)}`);
    return fallback;
  }
}
