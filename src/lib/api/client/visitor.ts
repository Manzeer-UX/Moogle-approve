/**
 * Anonymous visitor state kept in the browser: a stable visitorId (consent + events), a
 * per-session sessionId, the session's first page and its UTM parameters.
 * Storage can be blocked (private mode, strict settings), so every access is guarded.
 */

const KEYS = {
  visitor: "ml_visitor_id",
  session: "ml_session_id",
  firstPage: "ml_first_page",
  utm: "ml_utm",
  consent: "ml_consent",
} as const;

function read(store: "local" | "session", key: string): string | null {
  try {
    return (store === "local" ? localStorage : sessionStorage).getItem(key);
  } catch {
    return null;
  }
}

function write(store: "local" | "session", key: string, value: string) {
  try {
    (store === "local" ? localStorage : sessionStorage).setItem(key, value);
  } catch {
    // Not persisted: the value lives for this page load only.
  }
}

const newId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

let memoryVisitor: string | undefined;
let memorySession: string | undefined;

/** The visitor's stable anonymous ID (created on first use). */
export function getVisitorId(): string {
  const stored = read("local", KEYS.visitor);
  if (stored) return stored;
  memoryVisitor ??= newId();
  write("local", KEYS.visitor, memoryVisitor);
  return memoryVisitor;
}

/** Persists the visitor ID the backend returned with a saved consent. */
export function setVisitorId(id: string) {
  write("local", KEYS.visitor, id);
}

/** The ID of this analytics session (one per browser tab session). */
export function getSessionId(): string {
  const stored = read("session", KEYS.session);
  if (stored) return stored;
  memorySession ??= newId();
  write("session", KEYS.session, memorySession);
  return memorySession;
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

/** Remembers the session's landing page and UTM parameters (call once per page load). */
export function captureLanding() {
  if (!read("session", KEYS.firstPage)) write("session", KEYS.firstPage, location.pathname + location.search);
  const params = new URLSearchParams(location.search);
  const utm: Utm = {};
  for (const k of UTM_KEYS) {
    const v = params.get(k);
    if (v) utm[k] = v.slice(0, 200);
  }
  if (Object.keys(utm).length) write("session", KEYS.utm, JSON.stringify(utm));
}

/** The first page of this session (sent with forms). */
export const getFirstPage = () => read("session", KEYS.firstPage) ?? undefined;

export function getUtm(): Utm {
  try {
    return JSON.parse(read("session", KEYS.utm) ?? "{}") as Utm;
  } catch {
    return {};
  }
}

/** Last saved consent, cached so the banner doesn't flash before the backend answers. */
export function readCachedConsent<T>(): T | null {
  try {
    return JSON.parse(read("local", KEYS.consent) ?? "null") as T | null;
  } catch {
    return null;
  }
}

export function cacheConsent(value: unknown) {
  write("local", KEYS.consent, JSON.stringify(value));
}
