/**
 * Public API settings, safe in both server and browser code (see .env.example).
 * The server-only backend URL lives in ./server/backend.ts.
 *
 * NEXT_PUBLIC_* values are inlined at build time, so they must be read with literal names.
 */
const trimSlash = (s: string) => s.replace(/\/+$/, "");

/** The site's base path ("" or e.g. "/BEL/mooglelabs_next"), set in next.config.ts. */
export const BASE_PATH = trimSlash(process.env.NEXT_PUBLIC_BASE_PATH ?? "");

/**
 * Where the browser reaches the backend's public paths (/api/*, /uploads/*). By default this is
 * the site's own origin, which next.config.ts proxies to BACKEND_URL.
 */
export const PUBLIC_API_BASE = trimSlash(process.env.NEXT_PUBLIC_API_BASE_URL || BASE_PATH);

/** Public origin of this website, for canonical URLs, the sitemap and absolute image URLs. */
export const SITE_URL = trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");

/** Cache lifetimes for server reads, in seconds. */
export const REVALIDATE = {
  /** Blogs, case studies, testimonials, FAQs, authors. */
  content: 300,
  /** Metadata, page images, crawlable links, interlinks, redirects (the backend caches these for 60 s). */
  seo: 60,
} as const;

/** Request timeouts, in milliseconds. */
export const TIMEOUT = {
  server: 15_000,
  browser: 15_000,
  /** AI summaries take longer than a normal read. */
  summary: 60_000,
  /** Form posts with file attachments. */
  upload: 90_000,
} as const;
