/**
 * Server-side backend API: import from "@/lib/api/server" in server components, route handlers
 * and generateMetadata. Browser code uses "@/lib/api/client" instead.
 */
export { backendBase, backendGet, backendGetOptional, optional } from "./backend";
export * from "./blogs";
export * from "./case-studies";
export * from "./testimonials";
export * from "./seo";
export { htmlToText, renderStoredHtml, safeJsonLd } from "./html";
export { routeJsonLd, routeMetadata, seoMetadata, type PageSeoDefaults } from "./metadata";
export { TAGS } from "./tags";
