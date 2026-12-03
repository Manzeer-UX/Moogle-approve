/**
 * Company pages linked from the header (after Solutions and Challenges) and from the footer's
 * Company column. Slugs are pages of this app (see pageHref in ./routes).
 */
export const COMPANY_PAGES = [
  { label: "Success Stories", slug: "case-study" },
  { label: "Blog", slug: "blog" },
  { label: "About", slug: "about-us" },
] as const;

/** The header's About dropdown. "our-partners" has no page yet, so its link 404s until one is built. */
export const ABOUT_PAGES = [
  { label: "About Us", slug: "about-us" },
  { label: "Our Partners", slug: "our-partners" },
] as const;

/** Header links after Solutions and Challenges; About moves into its own dropdown. */
export const HEADER_LINKS = COMPANY_PAGES.filter((p) => p.slug !== "about-us");

/** The footer's Company column: the pages above plus Contact Us. */
export const FOOTER_COMPANY = [...COMPANY_PAGES, { label: "Contact Us", slug: "contact-us" }] as const;
