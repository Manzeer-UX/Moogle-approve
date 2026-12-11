/**
 * Sitemap page data, copied from https://www.mooglelabs.com/sitemap (labels verbatim).
 * Visitors must stay on this site, so an item links only when this app has a matching page
 * (`slug`, or `href` for an in-page anchor). Everything else is listed as plain text.
 *
 * Four pages of this site are not on that older sitemap and are added here under their own page
 * titles (AI Quality Engineering and the three partner pages), so the sitemap lists every page
 * and each one can be found a second way besides the menus (WCAG 2.4.5).
 */
import { SOLUTION_GROUPS } from "./content";

export type SitemapItem = { label: string; slug?: string; href?: string };
export type SitemapGroup = { title: string; items: SitemapItem[] };
export type SitemapSection = { title: string; groups: SitemapGroup[] };

/** The section whose items are the backend case studies. */
export const PORTFOLIO_SECTION = "Portfolio";

export const SITEMAP: SitemapSection[] = [
  // The header’s Solutions menu, with the same groups, labels and links (built from its data).
  {
    title: "Solutions",
    groups: SOLUTION_GROUPS.map((g) => ({
      title: g.title,
      items: g.items.map((i) => ({ label: i.title, slug: i.slug })),
    })),
  },
  {
    title: "Services",
    groups: [
      {
        title: "AI & ML",
        items: [
          { label: "Chatbot Development Services", slug: "ai-chatbot-development" },
          { label: "Generative AI Solutions", slug: "generative-ai-services" },
          { label: "Computer Vision Solutions", slug: "computer-vision-services" },
          { label: "Machine Learning Services", slug: "machine-learning" },
          { label: "Natural Language Processing Solutions", slug: "natural-language-processing-development-services" },
          { label: "Predictive Analysis Services", slug: "predictive-analytics-services" },
          { label: "Deep Learning Solutions", slug: "deep-learning-services" },
          { label: "Sentiment Analysis Solutions", slug: "sentiment-analysis" },
          { label: "AI ML Development Company Canada", slug: "ai-development-company-canada" },
          { label: "AI ML Development Company USA", slug: "ai-development-company-usa" },
        ],
      },
      {
        title: "Smart App Development",
        items: [
          { label: "LC/NC Development", slug: "low-code-no-code-development" },
          { label: "LC/NC Design", slug: "low-code-no-code-design-services" },
          { label: "Enterprise Workflow Automation", slug: "enterprise-workflow-automation" },
          { label: "Legacy App Modernization", slug: "application-modernization-services" },
          { label: "App Integration Services", slug: "app-integration-services" },
          { label: "Rapid Prototyping And MVP Development", slug: "rapid-prototyping-and-mvp-development" },
        ],
      },
      {
        title: "Blockchain",
        items: [
          { label: "Blockchain Services", slug: "blockchain-services" },
          { label: "Web 3.0", slug: "web3-development-services" },
          { label: "Crypto Wallet Development", slug: "crypto-wallet-development-solution" },
          { label: "DApp", slug: "dapp-development-services" },
          { label: "Smart Contract Development", slug: "smart-contract-development" },
          { label: "NFT", slug: "nft-development-services" },
          { label: "Web 3 Migration Services", slug: "web3-migration-services" },
          { label: "DAO", slug: "dao-development-services" },
          { label: "DeFi", slug: "defi-development-services" },
          { label: "DePin", slug: "depin-development-services" },
        ],
      },
      {
        title: "DevOps And Other Services",
        items: [
          { label: "DevOps Services", slug: "ai-cloud-engineering" },
          { label: "Cloud Infrastructure Automation", slug: "ai-cloud-engineering" },
          { label: "DevOps infrastructure Automation", slug: "devops-infrastructure-automation" },
          { label: "DevSecOps Services", slug: "devsecops-services" },
          { label: "MLOps Services", slug: "ai-cloud-engineering" },
          { label: "Data Engineering", slug: "data-engineering-services" },
          { label: "Metaverse", slug: "metaverse-development-services" },
          { label: "IOT", slug: "iot-development-services" },
        ],
      },
      {
        title: "Consulting",
        items: [
          { label: "AI Consulting Services", slug: "where-to-start" },
          { label: "ML Consulting", slug: "machine-learning-consulting-company" },
          { label: "Blockchain Consulting", slug: "blockchain-consulting-company" },
          { label: "Metaverse Consulting", slug: "metaverse-consulting-company" },
          { label: "DevOps Consulting", slug: "devops-consulting-company" },
          { label: "LC/NC Consulting", slug: "low-code-no-code-consulting" },
        ],
      },
      {
        title: "Testing And Audit",
        items: [
          { label: "AI Application Testing", slug: "ai-testing-services" },
          { label: "AI Quality Engineering", slug: "ai-quality-engineering" },
          { label: "Blockchain And Smart Contract Audit", slug: "blockchain-audit" },
          { label: "Infrastructure Audit", slug: "infrastructure-audit" },
          { label: "LCNC Audit", slug: "low-code-no-code-audit-services" },
          { label: "LCNC Testing", slug: "low-code-no-code-testing-services" },
          { label: "GDPR & HIPAA Compliance", slug: "gdpr-and-hipaa-compliance" },
        ],
      },
    ],
  },
  {
    title: "Industries",
    groups: [
      {
        title: "Industries",
        items: [
          { label: "Health", slug: "healthcare-software-development" },
          { label: "Insurance", slug: "insurance-software-development" },
          { label: "Fintech", slug: "fintech-software-development" },
          { label: "Logistics", slug: "supply-chain-and-logistics" },
          { label: "EdTech", slug: "edtech-app-development" },
          { label: "Manufacturing", slug: "manufacturing-software-development" },
          { label: "Real Estate", slug: "real-estate-app-development" },
          { label: "Construction", slug: "construction-software-development-company" },
          { label: "Government", slug: "government-software-development" },
        ],
      },
    ],
  },
  {
    title: "Knowledge",
    groups: [
      {
        title: "Knowledge",
        items: [
          { label: "About Us", slug: "about-us" },
          { label: "Our Partners", slug: "partners" },
          { label: "Databricks AI Partner", slug: "partners/databricks" },
          { label: "OpenAI Technology Partner", slug: "partners/openai" },
          { label: "AWS Technology Partner", slug: "partners/aws" },
          { label: "Testimonials", slug: "testimonial" },
          { label: "Blog", slug: "blog" },
          { label: "Contact Us", slug: "contact-us" },
          { label: "ISLC™", slug: "intelligent-software-lifecycle-control" },
          { label: "GCC", slug: "global-capability-centers" },
        ],
      },
    ],
  },
  {
    title: "Portfolio",
    groups: [
      {
        title: "Portfolio",
        // Filled with every published case study from the backend by app/sitemap/page.tsx.
        items: [],
      },
    ],
  },
];
