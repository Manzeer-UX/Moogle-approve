import { INNER_PAGES } from "./inner-pages";
import { SERVICE_SLUGS } from "./service-slugs";

/**
 * The website's own static routes, without leading slashes (the homepage is ""). Blog posts and
 * case studies are not here: the backend owns those slugs (see /api/crawlable-links).
 * Used by GET /api/all-slugs and sitemap.xml.
 */
export const STATIC_ROUTES: string[] = [...Object.keys(INNER_PAGES), ...SERVICE_SLUGS, "blog", "case-study", "testimonial", "sitemap", "contact-us"];
