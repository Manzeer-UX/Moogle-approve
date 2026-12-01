// Footer sitemap, copied from the footer of https://www.mooglelabs.com/
// Links open this app's page when it has one; the few pages it doesn't have stay on mooglelabs.com.
import { isSitePath, pageHref, withBase } from "./routes";

const ML = "https://www.mooglelabs.com";

export type FooterLink = { label: string; href: string; external?: boolean };
export type FooterColumn = { title: string; links: FooterLink[] };

/** The column whose links are the latest case studies from the backend. */
export const PORTFOLIO_COLUMN = "Portfolio";

/** A mooglelabs.com path ("about-us", "case-study/<slug>"): local when this app has the page. */
const link = (label: string, slug: string): FooterLink =>
  isSitePath(slug) ? { label, href: pageHref(slug) } : { label, href: `${ML}/${slug}`, external: true };

export const SITEMAP_COLUMNS: FooterColumn[] = [
  {
    title: "Services",
    links: [
      link("AI & ML", "artificial-intelligence-services"),
      link("DevOps", "devops-solutions"),
      link("LC/NC Development", "low-code-no-code-development"),
      link("Blockchain", "blockchain-services"),
      link("Data Engineering", "data-analytics"),
      link("AI Application Testing", "ai-testing-services"),
    ],
  },
  {
    title: "Industries",
    links: [
      link("Healthcare", "healthcare-software-development"),
      link("Insurance", "insurance-software-development"),
      link("Fintech", "fintech-software-development"),
      link("Supply Chain", "supply-chain-and-logistics"),
      link("Manufacturing", "manufacturing-software-development"),
      link("Real Estate", "real-estate-app-development"),
      link("Construction", "construction-software-development-company"),
    ],
  },
  // Filled with the latest case studies from the backend by SiteFooter (hidden when there are none).
  { title: PORTFOLIO_COLUMN, links: [] },
  {
    title: "Knowledge",
    links: [
      link("About Us", "about-us"),
      link("Portfolio", "case-study"),
      link("Blog", "blog"),
      link("Contact Us", "contact-us"),
      { label: "Sitemap", href: withBase("/sitemap") },
      link("Privacy Policy", "privacy-policy"),
      link("Cookie Policy", "cookies-policy"),
    ],
  },
];

export const CONTACT_LINKS: FooterLink[] = [
  { label: "info@mooglelabs.com", href: "mailto:info@mooglelabs.com" },
  { label: "+1(209) 201-0654", href: "tel:+12092010654" },
];

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/mooglelabs/", icon: "linkedin" },
  { label: "Facebook", href: "https://www.facebook.com/mooglelabs", icon: "facebook" },
  { label: "Twitter", href: "https://x.com/mooglelabs", icon: "x" },
  { label: "Instagram", href: "https://www.instagram.com/mooglelabs/", icon: "instagram" },
  { label: "YouTube", href: "https://www.youtube.com/c/MoogleLabs", icon: "youtube" },
] as const;

export const OFFICES: { region: string; addresses: string[] }[] = [
  { region: "USA", addresses: ["5858 Horton Street, Suite 101, Emeryville, CA 94608"] },
  {
    region: "Canada",
    addresses: [
      "55 Village Centre Place Suite 307, Mississauga Ontario L4Z1V9, Canada",
      "9328 Stuart Crescent, Surrey, BC, V3V 1T6, Canada",
    ],
  },
  { region: "U.A.E", addresses: ["Meydan Grandstand, 6th floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E"] },
  { region: "India (Development Office)", addresses: ["I-24, 2nd Floor Sector 83, Alpha IT City, Mohali, 140306, India"] },
];

export const BRANDING_PARTNER: FooterLink = { label: "Make My Brand Labs", href: "https://www.makemybrandlabs.com/" };
