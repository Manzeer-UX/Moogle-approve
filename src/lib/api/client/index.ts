/**
 * Browser-side backend API: import from "@/lib/api/client" in client components. Requests go to
 * the site's own origin (proxied to the backend by next.config.ts) or NEXT_PUBLIC_API_BASE_URL.
 */
export { apiUrl, browserRequest, postJson } from "./request";
export * from "./blogs";
export * from "./forms";
export * from "./consent";
export * from "./visitor";
