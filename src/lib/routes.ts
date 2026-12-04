import { INNER_PAGES } from "./inner-pages";
import { PORTED_PATHS } from "./service-slugs";

/**
 * Link helpers.
 *
 * Every page of the original site is now a route of this app: the homepage and the 15 inner
 * pages listed in INNER_PAGES. LEGACY_SITE is only a fallback for a slug that has not been
 * ported (none today), so a missing page never turns into a broken link.
 */
export const LEGACY_SITE = "https://stgps.appsndevs.com/BEL/mooglelabs_v1/";

const PORTED = new Set<string>([...Object.keys(INNER_PAGES), ...PORTED_PATHS, "blog", "case-study", "testimonial", "sitemap", "contact-us"]);

/** Blog posts and case studies come from the backend, so any slug under these is a page here. */
const CMS_PATH = /^(blog|case-study)\/[^/]+$/;

/** True when a path ("agentic-ai", "/blog/<slug>", "case-study/<slug>") is a page of this site. */
export function isSitePath(path: string): boolean {
  const p = path.replace(/^\/+|\/+$/g, "");
  return p === "" || PORTED.has(p) || CMS_PATH.test(p);
}

// Set in next.config.ts (inlined into client code too).
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const TRAILING_SLASH = process.env.NEXT_PUBLIC_STATIC_EXPORT === "1";

/**
 * A root-relative href ("/agentic-ai#how") for a plain <a>: adds the deployment's base path and,
 * for static exports, the trailing slash the exported folders use. (next/link does this itself.)
 */
export function withBase(href: string): string {
  const cut = href.indexOf("#");
  const hash = cut < 0 ? "" : href.slice(cut);
  let path = cut < 0 ? href : href.slice(0, cut);
  path = path === "/" ? BASE || "/" : BASE + path;
  if (TRAILING_SLASH && !path.endsWith("/")) path += "/";
  return path + hash;
}

export function pageHref(slug: string, hash = ""): string {
  return isSitePath(slug) ? withBase(`/${slug}${hash}`) : `${LEGACY_SITE}${slug}.html${hash}`;
}

/** The contact section: every page (home and inner) ends with section#talk. */
export const CONTACT_HREF = "#talk";

/** The Contact Us page, linked from the header button. */
export const CONTACT_PAGE = "contact-us";

export const EXTERNAL = {
  devforge: "https://devforge.ai",
} as const;

/** Props for links that leave the site. */
export const newTab = { target: "_blank", rel: "noopener" } as const;
