/** Sitemap → Services → Testing And Audit: one file per page, ported from mooglelabs.com. */
import type { ServicePageData } from "@/lib/service-types";
import blockchainAudit from "./blockchain-audit";
import infrastructureAudit from "./infrastructure-audit";
import lowCodeNoCodeAuditServices from "./low-code-no-code-audit-services";
import lowCodeNoCodeTestingServices from "./low-code-no-code-testing-services";
import gdprAndHipaaCompliance from "./gdpr-and-hipaa-compliance";

export const TESTING_AUDIT_PAGES: Record<string, ServicePageData> = Object.fromEntries(
  [
    blockchainAudit,
    infrastructureAudit,
    lowCodeNoCodeAuditServices,
    lowCodeNoCodeTestingServices,
    gdprAndHipaaCompliance,
  ].map((p) => [p.slug, p]),
);
