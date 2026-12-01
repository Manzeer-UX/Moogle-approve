/** Sitemap → Services → Consulting: one file per page, ported from mooglelabs.com. */
import type { ServicePageData } from "@/lib/service-types";
import machineLearningConsultingCompany from "./machine-learning-consulting-company";
import blockchainConsultingCompany from "./blockchain-consulting-company";
import metaverseConsultingCompany from "./metaverse-consulting-company";
import devopsConsultingCompany from "./devops-consulting-company";
import lowCodeNoCodeConsulting from "./low-code-no-code-consulting";

export const CONSULTING_PAGES: Record<string, ServicePageData> = Object.fromEntries(
  [
    machineLearningConsultingCompany,
    blockchainConsultingCompany,
    metaverseConsultingCompany,
    devopsConsultingCompany,
    lowCodeNoCodeConsulting,
  ].map((p) => [p.slug, p]),
);
