import "server-only";
import { REVALIDATE } from "../config";
import { seg } from "../http";
import type { CrawlableLinks, InterlinkRule, PageImage, RedirectLookup, RedirectRule, ServiceMeta } from "../types";
import { backendGet, backendGetOptional } from "./backend";
import { TAGS } from "./tags";

const seo = (tag: string) => ({ revalidate: REVALIDATE.seo, tags: [TAGS.seo, tag] });

/**
 * Metadata record for a website route ("agentic-ai", "services/brand-development"), or null when
 * there is none, it's a draft or it's hidden: the page then keeps its own defaults.
 */
export async function getServiceMeta(routePath: string): Promise<ServiceMeta | null> {
  const path = routePath.split("/").filter(Boolean).map(seg).join("/");
  if (!path) return null;
  const meta = await backendGetOptional<ServiceMeta>(`/api/service-meta/${path}`, seo(TAGS.serviceMeta));
  if (!meta || typeof meta !== "object") return null;
  const published = !meta.status || meta.status.toLowerCase() === "published";
  return published && meta.visible !== false && meta.hidden !== true ? meta : null;
}

/** Image metadata for a public pathname ("/blog/<slug>"). */
export async function getPageImages(pathname: string): Promise<PageImage[]> {
  const data = await backendGet<{ images: PageImage[] }>("/api/page-images", {
    query: { pageUrl: pathname },
    ...seo("page-images"),
  });
  return data.images ?? [];
}

/** Slugs and titles of every published blog post and case study. */
export function getCrawlableLinks(type?: "blog" | "case-study"): Promise<CrawlableLinks> {
  return backendGet<CrawlableLinks>("/api/crawlable-links", { query: { type }, ...seo("crawlable-links") });
}

/** Active interlinking rules for a public pathname. */
export async function getInterlinks(pathname: string): Promise<InterlinkRule[]> {
  const data = await backendGet<{ rules: InterlinkRule[] }>("/api/interlinking", {
    query: { path: pathname },
    ...seo("interlinking"),
  });
  return data.rules ?? [];
}

/** Every redirect rule (used by src/proxy.server.ts). */
export async function getRedirects(): Promise<RedirectRule[]> {
  const data = await backendGet<{ redirects: RedirectRule[] }>("/api/redirects", seo(TAGS.redirects));
  return data.redirects ?? [];
}

/** A single-path redirect lookup. */
export function lookupRedirect(pathname: string): Promise<RedirectLookup> {
  return backendGet<RedirectLookup>("/api/redirects/lookup", { query: { path: pathname }, ...seo(TAGS.redirects) });
}
