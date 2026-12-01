import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/api/config";
import { getCrawlableLinks, optional } from "@/lib/api/server";
import { withBase } from "@/lib/routes";
import { STATIC_ROUTES } from "@/lib/site-routes";

// Prerendered (and refreshed with the crawlable-links data); also works in static exports.
export const dynamic = "force-static";

/** /sitemap.xml: the site's static routes plus every published blog post and case study. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const links = await optional(getCrawlableLinks(), {}, "crawlable links");
  const url = (path: string) => SITE_URL + withBase(path);

  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    ...STATIC_ROUTES.map((slug) => ({ url: url(`/${slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...(links.blogs ?? []).map((b) => ({
      url: url(`/blog/${encodeURIComponent(b.slug)}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...(links.caseStudies ?? []).map((c) => ({
      url: url(`/case-study/${encodeURIComponent(c.slug)}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
