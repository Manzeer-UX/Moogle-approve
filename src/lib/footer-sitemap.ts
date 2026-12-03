// Footer link columns, following the footer of https://www.mooglelabs.com/
// Only pages this app has built are listed: a mooglelabs.com link whose page isn't ported here is
// left out (AI & ML, DevOps, Privacy Policy, Cookie Policy) rather than sent off-site.
import { isSitePath, pageHref } from "./routes";
import { CONTACT_EMAIL, CONTACT_PHONE } from "./contact-info";
import { ALL_SOLUTIONS } from "./content";

export type FooterLink = { label: string; href: string };
export type FooterColumn = { title: string; links: FooterLink[] };

/** The column filled with the latest case studies from the backend (see SiteFooter). */
export const PORTFOLIO_COLUMN = "Portfolio";

/** [label, slug] pairs, kept only when the slug is a page of this app. */
const built = (pairs: [string, string][]): FooterLink[] =>
  pairs.filter(([, slug]) => isSitePath(slug)).map(([label, slug]) => ({ label, href: pageHref(slug) }));

/** Solutions left out of the footer (by slug); they stay in the header menu. */
const FOOTER_HIDDEN_SOLUTIONS = new Set(["enterprise-workflow-automation", "blockchain-services"]);

export const SITEMAP_COLUMNS: FooterColumn[] = [
  {
    // The header's Solutions menu, in its order, minus the pages kept out of the footer.
    title: "Solutions",
    links: built(
      ALL_SOLUTIONS.filter((s) => !FOOTER_HIDDEN_SOLUTIONS.has(s.slug)).map((s) => [s.title, s.slug]),
    ),
  },
  {
    title: "Industries",
    links: built([
      ["Healthcare", "healthcare-software-development"],
      ["Insurance", "insurance-software-development"],
      ["Fintech", "fintech-software-development"],
      ["Supply Chain", "supply-chain-and-logistics"],
      ["Manufacturing", "manufacturing-software-development"],
      ["Real Estate", "real-estate-app-development"],
      ["Construction", "construction-software-development-company"],
    ]),
  },
  { title: PORTFOLIO_COLUMN, links: [] },
  {
    title: "Knowledge",
    links: built([
      ["About Us", "about-us"],
      ["Portfolio", "case-study"],
      ["Blog", "blog"],
      ["Contact Us", "contact-us"],
      ["Sitemap", "sitemap"],
    ]),
  },
];

export const CONTACT_LINKS: FooterLink[] = [
  { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/[^\d+]/g, "")}` },
];

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/mooglelabs/", icon: "linkedin" },
  { label: "Facebook", href: "https://www.facebook.com/mooglelabs", icon: "facebook" },
  { label: "X (Twitter)", href: "https://x.com/mooglelabs", icon: "x" },
  { label: "Instagram", href: "https://www.instagram.com/mooglelabs/", icon: "instagram" },
  { label: "YouTube", href: "https://www.youtube.com/c/MoogleLabs", icon: "youtube" },
] as const;

export type SocialIcon = (typeof SOCIAL_LINKS)[number]["icon"];

export const BRANDING_PARTNER: FooterLink = { label: "Make My Brand Labs", href: "https://www.makemybrandlabs.com/" };
