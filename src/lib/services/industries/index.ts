/** Sitemap → Industries: one file per page, ported from mooglelabs.com. */
import type { ServicePageData } from "@/lib/service-types";
import healthcareSoftwareDevelopment from "./healthcare-software-development";
import insuranceSoftwareDevelopment from "./insurance-software-development";
import fintechSoftwareDevelopment from "./fintech-software-development";
import supplyChainAndLogistics from "./supply-chain-and-logistics";
import edtechAppDevelopment from "./edtech-app-development";
import manufacturingSoftwareDevelopment from "./manufacturing-software-development";
import realEstateAppDevelopment from "./real-estate-app-development";
import constructionSoftwareDevelopmentCompany from "./construction-software-development-company";
import governmentSoftwareDevelopment from "./government-software-development";

export const INDUSTRY_PAGES: Record<string, ServicePageData> = Object.fromEntries(
  [
    healthcareSoftwareDevelopment,
    insuranceSoftwareDevelopment,
    fintechSoftwareDevelopment,
    supplyChainAndLogistics,
    edtechAppDevelopment,
    manufacturingSoftwareDevelopment,
    realEstateAppDevelopment,
    constructionSoftwareDevelopmentCompany,
    governmentSoftwareDevelopment,
  ].map((p) => [p.slug, p]),
);
