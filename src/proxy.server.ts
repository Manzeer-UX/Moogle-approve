import { NextResponse, type NextRequest } from "next/server";
import { requestJson } from "@/lib/api/http";
import type { RedirectRule } from "@/lib/api/types";

/**
 * CMS redirects (GET /api/redirects), applied before a page renders. Server builds only: the
 * `.server.ts` extension keeps it out of static exports (see pageExtensions in next.config.ts).
 *
 * Rules are cached in memory for 60 s. If the backend can't be reached, the last good rules keep
 * working (and a fresh copy is retried after 10 s), so an outage never blocks page requests.
 */

const TTL = 60_000;
const RETRY = 10_000;

type Rules = Map<string, RedirectRule>;
let cache: { at: number; rules: Rules } = { at: 0, rules: new Map() };
let inflight: Promise<Rules> | null = null;

/** "/Old/Path/" and "https://site/old/path" both become "/Old/Path". */
function normalise(path: string): string {
  let p = path.trim();
  if (/^https?:\/\//i.test(p)) {
    try {
      p = new URL(p).pathname;
    } catch {
      return "";
    }
  }
  try {
    p = decodeURI(p);
  } catch {
    // Keep it encoded.
  }
  p = p.split(/[?#]/)[0];
  if (!p.startsWith("/")) p = `/${p}`;
  return p.replace(/\/+$/, "") || "/";
}

async function fetchRules(): Promise<Rules> {
  const base = process.env.BACKEND_URL?.trim().replace(/\/+$/, "");
  if (!base) return new Map();
  try {
    const { data } = await requestJson<{ redirects?: RedirectRule[] }>(`${base}/api/redirects`, { timeout: 3000, cache: "no-store" });
    const rules: Rules = new Map();
    for (const r of data.redirects ?? []) {
      const source = normalise(r.sourceUrl ?? "");
      if (source && r.destinationUrl && (r.type === 301 || r.type === 302)) rules.set(source, r);
    }
    cache = { at: Date.now(), rules };
  } catch (e) {
    console.warn(`[redirects] backend unavailable, keeping ${cache.rules.size} cached rules: ${e instanceof Error ? e.message : e}`);
    cache = { at: Date.now() - TTL + RETRY, rules: cache.rules };
  }
  return cache.rules;
}

function getRules(): Promise<Rules> | Rules {
  if (Date.now() - cache.at < TTL) return cache.rules;
  inflight ??= fetchRules().finally(() => {
    inflight = null;
  });
  return inflight;
}

/** The redirect target: a root-relative path on this site or an http(s) URL; anything else is ignored. */
function destination(rule: RedirectRule, request: NextRequest, source: string): URL | null {
  const dest = rule.destinationUrl.trim();
  if (/^https?:\/\//i.test(dest)) {
    try {
      return new URL(dest);
    } catch {
      return null;
    }
  }
  if (!/^\/(?!\/)/.test(dest)) return null;
  const url = request.nextUrl.clone();
  const [pathAndQuery, hash = ""] = dest.split("#");
  const [pathname, search = ""] = pathAndQuery.split("?");
  if (normalise(pathname) === source) return null; // would loop
  url.pathname = pathname; // NextURL adds the base path back
  url.search = search ? `?${search}` : "";
  url.hash = hash ? `#${hash}` : "";
  return url;
}

export async function proxy(request: NextRequest) {
  const source = normalise(request.nextUrl.pathname);
  const rule = (await getRules()).get(source);
  if (!rule) return NextResponse.next();
  const target = destination(rule, request, source);
  return target ? NextResponse.redirect(target, rule.type) : NextResponse.next();
}

export const config = {
  // Pages only: not Next.js assets, API routes, backend media or files with an extension.
  matcher: ["/((?!_next/|api/|uploads/|logo/|.*\\.[a-zA-Z0-9]+$).*)"],
};
