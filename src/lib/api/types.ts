/**
 * Response shapes of the MoogleLabs backend's public API (checked against staging,
 * 27 November 2026). Fields the website doesn't use are left out. Optional fields can be
 * missing or empty in real records, so render code must handle both.
 */

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

/** Shared SEO fields on blogs, case studies and service metadata records. */
export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  /** JSON-LD, usually as a string (some records hold the object). Only used when enabled. */
  schemaMarkup?: string | object;
}

/* ---------- blogs ---------- */

export interface BlogSummary {
  _id: string;
  slug: string;
  title: string;
  excerpt?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  author?: string;
  tags?: string[];
  publishDate?: string;
  formattedDate?: string;
  readTime?: number;
  updatedAt?: string;
  lastModified?: string;
}

export interface Blog extends BlogSummary, SeoFields {
  /** Stored article HTML. Always render it through lib/api/server/html.ts. */
  content: string;
  editor?: string;
  enableSchema?: boolean;
  createdAt?: string;
}

export interface BlogListResponse {
  blogs: BlogSummary[];
  pagination: Pagination;
}

export interface BlogListQuery {
  page?: number;
  limit?: number;
  /** Matches the article tags (a category `name`). */
  category?: string;
  search?: string;
  sortBy?: "publishDate" | "title" | "views" | (string & {});
  sortOrder?: "asc" | "desc";
  /** A slug to leave out (the current article, for related posts). */
  exclude?: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  type: string;
}

export interface FaqQuestion {
  id: string;
  question: string;
  /** Stored HTML. */
  answer: string;
}

export interface FaqGroup {
  id: string;
  questions: FaqQuestion[];
  schemaEnabled?: boolean;
  schemaMarkup?: string | object;
}

/** Public display fields of an author profile (the response has more; don't render the rest). */
export interface Author {
  fullName: string;
  designation?: string;
  description?: string;
  avatar?: string;
}

/* ---------- case studies ---------- */

export interface HeadingParagraph {
  heading: string;
  paragraph?: string;
}

export interface ToolCard {
  heading: string;
  listItems?: string[];
}

export interface CaseStudySummary {
  _id: string;
  slug: string;
  title: string;
  category?: string;
  shortDescription?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  publishDate?: string;
  /** The tech stack ("Python", "OpenCV", ...), shown as chips on the case study cards. */
  chips?: string[];
}

export interface CaseStudy extends CaseStudySummary, SeoFields {
  description?: string;
  enableSchema?: boolean;
  heroBannerImage?: string;
  heroHeading?: string;
  heroParagraph?: string;
  heroCtaButton?: string;
  industryList?: string[];
  applicationTypeList?: string[];
  coreFunctionality?: string[];
  aboutParagraphs?: string[];
  resultsParagraph?: string;
  resultsCards?: HeadingParagraph[];
  technicalChallenges?: HeadingParagraph[];
  operationalChallenges?: HeadingParagraph[];
  ourApproachParagraph?: string;
  ourApproachAccordions?: HeadingParagraph[];
  ourToolsBigcard1?: { cards?: ToolCard[] };
  ourToolsBigcard2?: { cards?: ToolCard[] };
  beforeAfterParagraph?: string;
  /** First row is the header. */
  beforeAfterTable?: string[][];
  testimonialHeading?: string;
  testimonialParagraph?: string;
  testimonialName?: string;
  ctaHeading?: string;
  ctaParagraph?: string;
  ctaSection2Heading?: string;
  ctaSection2ButtonText?: string;
  updatedAt?: string;
}

export interface CaseStudyListResponse {
  caseStudies: CaseStudySummary[];
  pagination: Pagination;
}

/* ---------- testimonials ---------- */

export interface Testimonial {
  _id: string;
  clientName: string;
  clientDesignation?: string;
  clientCompany?: string;
  clientCompanyLogo?: string;
  rating?: number;
  reviewHeading?: string;
  /** Review paragraphs. */
  review: string[];
  isFeatured?: boolean;
  platformLogo?: string;
}

/* ---------- SEO and navigation ---------- */

export interface ServiceMeta extends SeoFields {
  slug: string;
  status?: string;
  /** Present on some records; `false` hides the record. */
  visible?: boolean;
  hidden?: boolean;
}

export interface PageImage {
  url: string;
  altText?: string;
  title?: string;
  caption?: string;
  dimensions?: { width?: number; height?: number };
}

export interface CrawlableLinks {
  blogs?: { slug: string; title: string }[];
  caseStudies?: { slug: string; title: string }[];
}

export interface InterlinkRule {
  pagePath: string;
  selectedText: string;
  contextBefore?: string;
  contextAfter?: string;
  url: string;
  rel?: string;
}

export interface RedirectRule {
  sourceUrl: string;
  destinationUrl: string;
  type: 301 | 302;
}

export type RedirectLookup = { found: false } | { found: true; destination: string; type: 301 | 302 };

/* ---------- forms ---------- */

export interface ContactInput {
  name: string;
  email: string;
  /** National number; the dial code goes in `countryCode`. */
  phone: string;
  /** Dial code, e.g. "+1". */
  countryCode?: string;
  companyname?: string;
  comment?: string;
  /** Up to 10 MiB each (backend limit). */
  attachments?: File[];
  /** Google reCAPTCHA v2 token, sent as `g-recaptcha-response`. */
  recaptchaToken?: string;
}

export interface ConsultationInput {
  name: string;
  email: string;
  phone: string;
  companyname?: string;
  message?: string;
  address?: string;
  /** Marks an inquiry sent from a blog article. */
  blogcontactform?: string;
  /** The first page of the visitor's session. */
  firstPage?: string;
}

export interface NewsletterInput {
  name: string;
  email: string;
  sourcePage?: string;
  sourceType?: "blog" | "news" | "thought_leadership";
}

/* ---------- consent and tracking ---------- */

export type ConsentAction = "accept_all" | "reject_non_essential" | "custom";

export interface ConsentChoice {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  consent_action: ConsentAction;
}

export interface VisitorEvent {
  visitorId: string;
  sessionId: string;
  page: string;
  event?: "page_view" | "cta_click" | (string & {});
  consentStatus?: string;
  consent_action?: ConsentAction;
  referrer?: string;
  deviceType?: string;
  browser?: string;
  os?: string;
  screenResolution?: string;
  language?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  ctaLabel?: string;
  ctaTarget?: string;
  timestamp?: string;
}
