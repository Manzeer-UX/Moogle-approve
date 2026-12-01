/**
 * Sitemap → Knowledge: one file per page, ported from mooglelabs.com.
 * The blog is served from the backend by app/(services)/blog (./blog.ts is no longer used).
 */
import type { ServicePageData } from "@/lib/service-types";
import aboutUs from "./about-us";
import contactUs from "./contact-us";
import intelligentSoftwareLifecycleControl from "./intelligent-software-lifecycle-control";
import globalCapabilityCenters from "./global-capability-centers";

export const KNOWLEDGE_PAGES: Record<string, ServicePageData> = Object.fromEntries(
  [
    aboutUs,
    contactUs,
    intelligentSoftwareLifecycleControl,
    globalCapabilityCenters,
  ].map((p) => [p.slug, p]),
);
