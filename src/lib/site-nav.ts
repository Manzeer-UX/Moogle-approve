/**
 * Company pages linked from the header (after Solutions and Challenges) and from the footer's
 * Company column. Slugs are pages of this app (see pageHref in ./routes).
 */
export const COMPANY_PAGES = [
  { label: "Success Stories", slug: "case-study" },
  { label: "Blog", slug: "blog" },
  { label: "About", slug: "about-us" },
] as const;

/** Footer-only wording for a Solutions link (by slug), where it differs from the header menu. */
export const FOOTER_SOLUTION_LABELS: Record<string, string> = {
  "enterprise-ai-solutions": "Enterprise Intelligence",
};

/** The footer's Company column: the pages above plus Contact Us. */
export const FOOTER_COMPANY = [...COMPANY_PAGES, { label: "Contact Us", slug: "contact-us" }] as const;
