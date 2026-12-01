/** Sitemap → Services → DevOps And Other Services: one file per page, ported from mooglelabs.com. */
import type { ServicePageData } from "@/lib/service-types";
import devopsInfrastructureAutomation from "./devops-infrastructure-automation";
import devsecopsServices from "./devsecops-services";
import metaverseDevelopmentServices from "./metaverse-development-services";
import iotDevelopmentServices from "./iot-development-services";

export const DEVOPS_OTHER_PAGES: Record<string, ServicePageData> = Object.fromEntries(
  [devopsInfrastructureAutomation, devsecopsServices, metaverseDevelopmentServices, iotDevelopmentServices].map(
    (p) => [p.slug, p],
  ),
);
