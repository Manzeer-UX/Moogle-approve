import "server-only";
import { blogDate } from "@/components/blog/BlogCard";
import { listAllCaseStudies, listBlogs, listTestimonials, optional } from "@/lib/api/server";
import { INSIGHTS, type CaseCard, type Insight } from "@/lib/case-studies";
import type { Block, Quote, ServicePageData } from "@/lib/service-types";

/**
 * Backend data for a service page's shared blocks: the case-study grid, the latest blog posts
 * ("Insights") and testimonials. Fetched only for blocks the page shows. Case studies have no
 * static fallback (the block is hidden when the backend has none); Insights and testimonials
 * fall back to the ported copy.
 */
export interface LiveData {
  /** Empty when the backend has none: the Case Studies block is then left out. */
  cases: CaseCard[];
  insights: Insight[];
  /** null: use the block's own (ported) quotes. */
  testimonials: Quote[] | null;
}

const has = (page: ServicePageData, test: (b: Block) => boolean) => [...page.blocks, ...(page.afterFaq ?? [])].some(test);

const orFallback = <T,>(list: T[] | null, fallback: T[]) => (list?.length ? list : fallback);

export async function loadLiveData(page: ServicePageData): Promise<LiveData> {
  const wantCases = has(page, (b) => b.kind === "cases");
  const wantTestimonials = has(page, (b) => b.kind === "quotes" && b.source === "testimonials");
  const wantInsights = page.insights !== false;

  const [cases, posts, reviews] = await Promise.all([
    wantCases ? optional(listAllCaseStudies(), null, "case studies") : null,
    wantInsights ? optional(listBlogs({ limit: 4 }).then((r) => r.blogs), null, "latest posts") : null,
    wantTestimonials ? optional(listTestimonials(), null, "testimonials") : null,
  ]);

  return {
    cases: (cases ?? []).map((c) => ({
      title: c.title.trim(),
      text: c.shortDescription?.trim() ?? "",
      category: c.category,
      slug: `case-study/${c.slug}`,
      tech: c.chips,
    })),
    insights: orFallback(
      posts?.map((p) => ({ title: p.title.trim(), date: blogDate(p) ?? "", slug: `blog/${encodeURIComponent(p.slug)}` })) ?? null,
      INSIGHTS,
    ),
    testimonials: reviews?.length
      ? reviews.map((t) => ({
          text: t.review.map((p) => p.trim()).filter(Boolean).join(" "),
          author: [t.clientName, t.clientDesignation].map((s) => s?.trim()).filter(Boolean).join(", "),
          role: t.reviewHeading?.trim() || undefined,
          rating: t.rating,
        }))
      : null,
  };
}
