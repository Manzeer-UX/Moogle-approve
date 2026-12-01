/**
 * Cache tags on server reads. POST /api/revalidate accepts these in `tags` to refresh content
 * without a rebuild (share this list with the backend team).
 */
export const TAGS = {
  blogs: "blogs",
  blog: (slug: string) => `blog:${slug}`,
  categories: "categories",
  faqs: "faqs",
  authors: "authors",
  caseStudies: "case-studies",
  caseStudy: (slug: string) => `case-study:${slug}`,
  testimonials: "testimonials",
  serviceMeta: "service-meta",
  seo: "seo",
  redirects: "redirects",
} as const;
