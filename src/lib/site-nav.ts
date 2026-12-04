/**
 * Company pages linked from the header (after Solutions and Challenges) and from the footer's
 * Company column. Slugs are pages of this app (see pageHref in ./routes).
 */
export const COMPANY_PAGES = [
  { label: "Success Stories", slug: "case-study" },
  { label: "Blog", slug: "blog" },
  { label: "About", slug: "about-us" },
] as const;

/** The header's Success Stories dropdown. */
export const SUCCESS_PAGES = [
  { label: "Case Studies", slug: "case-study" },
  { label: "Testimonials", slug: "testimonial" },
] as const;

/** The header's About dropdown. */
export const ABOUT_PAGES = [
  { label: "About Us", slug: "about-us" },
  { label: "Our Partners", slug: "our-partners" },
] as const;

/** Header links between the Success Stories and About dropdowns. */
export const HEADER_LINKS = COMPANY_PAGES.filter((p) => p.slug !== "about-us" && p.slug !== "case-study");

/** The footer's Company column: the pages above plus Contact Us. */
export const FOOTER_COMPANY = [...COMPANY_PAGES, { label: "Contact Us", slug: "contact-us" }] as const;
