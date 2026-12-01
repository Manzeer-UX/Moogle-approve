import "server-only";
import type { Metadata } from "next";
import { absoluteMediaUrl } from "../media";
import type { SeoFields } from "../types";
import { optional } from "./backend";
import { safeJsonLd } from "./html";
import { getServiceMeta } from "./seo";

/** What a page knows about itself; CMS SEO fields override it. */
export interface PageSeoDefaults {
  /** The root layout appends "| MoogleLabs" to this one. */
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
}

const clean = (s: string | undefined) => s?.replace(/\s+/g, " ").trim() || undefined;

/**
 * Next.js metadata from CMS SEO fields, falling back to the page's own title and description.
 * CMS titles already carry the brand, so they replace the title template.
 */
export function seoMetadata(seo: SeoFields | null | undefined, page: PageSeoDefaults): Metadata {
  const metaTitle = clean(seo?.metaTitle);
  const title = metaTitle ?? page.title;
  const description = clean(seo?.metaDescription) ?? page.description;
  const canonical = clean(seo?.canonicalUrl);
  const ogImage = absoluteMediaUrl(seo?.ogImage) ?? absoluteMediaUrl(page.image);
  const twitterImage = absoluteMediaUrl(seo?.twitterImage) ?? ogImage;

  return {
    title: metaTitle ? { absolute: metaTitle } : page.title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: page.type ?? "website",
      siteName: "MoogleLabs",
      title: clean(seo?.ogTitle) ?? title,
      description: clean(seo?.ogDescription) ?? description,
      url: canonical,
      images: ogImage ? [ogImage] : undefined,
    },
    twitter: {
      card: twitterImage ? "summary_large_image" : "summary",
      title: clean(seo?.twitterTitle) ?? title,
      description: clean(seo?.twitterDescription) ?? description,
      images: twitterImage ? [twitterImage] : undefined,
    },
  };
}

/** Metadata for a static website route, using its CMS record when it has a published one. */
export async function routeMetadata(routePath: string, page: PageSeoDefaults): Promise<Metadata> {
  const meta = await optional(getServiceMeta(routePath), null, `service-meta ${routePath}`);
  return seoMetadata(meta, page);
}

/** The route's CMS JSON-LD, ready for <JsonLd>, or null. */
export async function routeJsonLd(routePath: string): Promise<string | null> {
  const meta = await optional(getServiceMeta(routePath), null, `service-meta ${routePath}`);
  return safeJsonLd(meta?.schemaMarkup);
}
