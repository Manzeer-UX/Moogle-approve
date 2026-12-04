/**
 * Paths of the pages ported from mooglelabs.com via the sitemap (content in lib/service-pages.ts
 * and lib/services/). Kept apart from the copy so link helpers can use the list without pulling
 * the text into client bundles.
 */

/** Top-level pages, served by app/(services)/[slug]. */
export const SERVICE_SLUGS = [
  // Services → Smart App Development
  "low-code-no-code-development",
  "low-code-no-code-design-services",
  "application-modernization-services",
  "app-integration-services",
  "rapid-prototyping-and-mvp-development",
  // Services → Blockchain
  "web3-development-services",
  "crypto-wallet-development-solution",
  "dapp-development-services",
  "smart-contract-development",
  "nft-development-services",
  "web3-migration-services",
  "dao-development-services",
  "defi-development-services",
  "depin-development-services",
  // Services → AI & ML
  "ai-chatbot-development",
  "generative-ai-services",
  "computer-vision-services",
  "machine-learning",
  "natural-language-processing-development-services",
  "predictive-analytics-services",
  "deep-learning-services",
  "sentiment-analysis",
  "ai-development-company-canada",
  "ai-development-company-usa",
  // Services → DevOps And Other Services
  "devops-infrastructure-automation",
  "devsecops-services",
  "metaverse-development-services",
  "iot-development-services",
  // Services → Consulting
  "machine-learning-consulting-company",
  "blockchain-consulting-company",
  "metaverse-consulting-company",
  "devops-consulting-company",
  "low-code-no-code-consulting",
  // Services → Testing And Audit ("ai-testing-services" is an inner page, lib/inner-pages.ts)
  "blockchain-audit",
  "infrastructure-audit",
  "low-code-no-code-audit-services",
  "low-code-no-code-testing-services",
  "gdpr-and-hipaa-compliance",
  // Industries
  "healthcare-software-development",
  "insurance-software-development",
  "fintech-software-development",
  "supply-chain-and-logistics",
  "edtech-app-development",
  "manufacturing-software-development",
  "real-estate-app-development",
  "construction-software-development-company",
  "government-software-development",
  // Knowledge
  "about-us",
  // "blog" is app/(services)/blog: its posts come from the backend.
  // "contact-us" is app/contact-us (its own page), not this template.
  "intelligent-software-lifecycle-control",
  "global-capability-centers",
] as const;

/**
 * Every ported path, as used by pageHref ("blockchain-services").
 * Backend-driven pages (/blog, /blog/<slug>, /case-study/<slug>) are added in lib/routes.ts.
 */
export const PORTED_PATHS: string[] = [...SERVICE_SLUGS];

/** Key of a page in SERVICE_PAGES (a top-level slug). */
export type ServiceSlug = string;
