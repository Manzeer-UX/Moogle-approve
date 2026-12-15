import { CONTACT_PAGE, pageHref } from "@/lib/routes";

/** Where a visitor who hit a dead end (a missing page, a page that failed to load) most likely wants to go next. */
export const NEXT_STEPS = [
  { label: "All solutions and services", href: pageHref("sitemap") },
  { label: "Case studies", href: pageHref("case-study") },
  { label: "Blog", href: pageHref("blog") },
  { label: "Contact us", href: pageHref(CONTACT_PAGE) },
];
