import "server-only";
import { seg } from "../http";
import type { CaseStudy, CaseStudyListResponse, CaseStudySummary, HeadingParagraph } from "../types";
import { backendGet, backendGetOptional } from "./backend";
import { TAGS } from "./tags";

export interface CaseStudyQuery {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

/** The card fields of a case study (list responses carry every section). */
export function toCaseStudySummary(c: CaseStudySummary): CaseStudySummary {
  const { _id, slug, title, category, shortDescription, featuredImage, featuredImageAlt, publishDate } = c;
  // CMS values can carry stray spaces ("DevOps "), which would split the category filter.
  const chips = (c.chips ?? []).map((t) => t?.trim()).filter(Boolean);
  return {
    _id,
    slug,
    title,
    category: category?.trim() || undefined,
    shortDescription,
    featuredImage,
    featuredImageAlt,
    publishDate,
    chips,
  };
}

/** One page of published case studies. */
export async function listCaseStudies(query: CaseStudyQuery = {}): Promise<CaseStudyListResponse> {
  const data = await backendGet<CaseStudyListResponse>("/api/case-studies", {
    query: { page: 1, limit: 12, ...query },
    tags: [TAGS.caseStudies],
  });
  return { caseStudies: (data.caseStudies ?? []).map(toCaseStudySummary), pagination: data.pagination };
}

/** Every published case study, following the pagination. */
export async function listAllCaseStudies(): Promise<CaseStudySummary[]> {
  const limit = 50;
  const first = await listCaseStudies({ limit });
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, first.pagination.pages - 1) }, (_, i) => listCaseStudies({ limit, page: i + 2 })),
  );
  return [first, ...rest].flatMap((r) => r.caseStudies);
}

/** A case study card with its headline result ("1,800" + "Calls Handled Per Day"). */
export interface CaseStudyHighlight {
  slug: string;
  title: string;
  category?: string;
  industry?: string;
  summary?: string;
  image?: string;
  imageAlt?: string;
  result?: { value: string; label: string };
  /** Tech stack (the backend's `chips`). */
  tech: string[];
}

const clean = (s: string | undefined) => s?.replace(/\s+/g, " ").trim() ?? "";
const NUMBER_FIRST = /^([<>~]?\s?[$€£]?\d[\d.,]*\s?(?:%|×|x|\+|k|K|M|B)?(?:\/\d+)?)\s+(.+)$/;
const NUMBER_IN_TEXT = /(\d[\d.,]*\s?%|\d[\d.,]*\s?×)/;

/** The first result card that has a number: in its heading, or in its text (heading as label). */
function headlineResult(cards: HeadingParagraph[] | undefined): CaseStudyHighlight["result"] {
  for (const c of cards ?? []) {
    const heading = clean(c.heading);
    const lead = heading.match(NUMBER_FIRST);
    if (lead) return { value: lead[1].replace(/\s/g, ""), label: lead[2] };
    const inText = clean(c.paragraph).match(NUMBER_IN_TEXT);
    if (inText && heading) return { value: inText[1].replace(/\s/g, ""), label: heading };
  }
  return undefined;
}

/** The latest case studies as highlight cards (homepage "Work we've delivered"). */
export async function listCaseStudyHighlights(limit = 3): Promise<CaseStudyHighlight[]> {
  const data = await backendGet<{ caseStudies?: CaseStudy[] }>("/api/case-studies", {
    query: { page: 1, limit },
    tags: [TAGS.caseStudies],
  });
  return (data.caseStudies ?? []).map((c) => ({
    slug: c.slug,
    title: clean(c.title),
    category: clean(c.category) || undefined,
    industry: clean(c.industryList?.[0]) || clean(c.category) || undefined,
    summary: clean(c.shortDescription) || undefined,
    image: c.featuredImage || c.heroBannerImage || undefined,
    imageAlt: clean(c.featuredImageAlt) || clean(c.title),
    tech: (c.chips ?? []).map((t) => clean(t)).filter(Boolean),
    result: headlineResult(c.resultsCards),
  }));
}

/** A published case study, or null when it doesn't exist. */
export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const data = await backendGetOptional<{ caseStudy: CaseStudy }>(`/api/case-studies/${seg(slug)}`, {
    tags: [TAGS.caseStudies, TAGS.caseStudy(slug)],
  });
  return data?.caseStudy ?? null;
}
