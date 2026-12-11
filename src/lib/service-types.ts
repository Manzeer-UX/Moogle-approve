/**
 * Shape of a service page ported from mooglelabs.com (see lib/service-pages.ts and
 * lib/services/). Rendered by components/service/ServicePage.tsx in this site's theme.
 *
 * Rules for the data: text is ported from the live page and keeps the live section order; buttons
 * all open our #talk form.
 *
 * Since the copy pass of 2026-12-11 the body text is no longer word for word the live page's:
 * stock marketing words were replaced with plain ones ("leverage" -> "use", "seamless" ->
 * "smooth", ...), words corrupted by an old search-and-replace were repaired, duplicated cards
 * and lists were removed on four pages, and two generic button labels were made specific.
 * Headings, FAQ questions, quotes, calls to action and meta text are still the live site's.
 */
export type Tone = "light" | "soft" | "dark";
export type Item = { title: string; text?: string; points?: string[] };
export type Stat = { value: string; label: string };
export type Quote = { text: string; author?: string; role?: string; heading?: string; rating?: number };

/** Fields every content section can have. `button` adds a call-to-action under the section. */
type Section = { tone?: Tone; eyebrow?: string; title: string; paras?: string[]; button?: string };

export type Block =
  /** Heading on the left, copy (and optional stat tiles) on the right. `paras` may be empty. */
  | (Section & { kind: "intro"; listLabel?: string; stats?: Stat[] })
  /**
   * Grid of numbered cards; `label` sits above the grid, `footnote` below it. `compact`: short
   * cards (a title and a few points, e.g. facts or tools) without the number badge, as many a
   * row as fit.
   */
  | (Section & { kind: "cards"; label?: string; items: Item[]; footnote?: string; compact?: boolean })
  /**
   * Categories of cards behind tabs: the heading and `paras` on top, then a tab bar above the
   * active category's cards. Every category stays in the HTML (the inactive ones hidden).
   */
  | (Section & { kind: "tabs"; tabs: { label: string; items: Item[] }[] })
  /** Numbered steps (a process). */
  | (Section & { kind: "steps"; items: Item[] })
  /** Two-column list with check marks. */
  | (Section & { kind: "checklist"; items: Item[] })
  /** Row of tags (industries, tech stack categories). */
  | (Section & { kind: "chips"; chips: string[] })
  /** A table (e.g. a case study's "Before & After"): header row + body rows, cells verbatim. */
  | (Section & { kind: "table"; columns: string[]; rows: string[][] })
  /** A testimonial / pull quote. `title` is an optional heading above it. */
  | { kind: "quote"; tone?: Tone; eyebrow?: string; title?: string; text: string; author?: string; role?: string; button?: string }
  /**
   * Several testimonials in one section (grid of quote cards). With `source: "testimonials"` the
   * cards come from the backend's testimonials; `items` is then the fallback when it's unavailable.
   */
  | (Section & { kind: "quotes"; source?: "testimonials"; items: Quote[] })
  /**
   * Cards that can link to another page of this site (`slug`, e.g. "case-study/ai-powered-...";
   * never an external URL). Used for "Similar Case study" and the blog post list. `tag` is a small
   * label above the title (category, date), `meta` a line under the text (e.g. tech used).
   */
  | (Section & {
      kind: "links";
      /** `tech`: a case study's tech stack, shown as chips. */
      items: { title: string; text?: string; tag?: string; meta?: string; slug?: string; tech?: string[] }[];
    })
  /** The shared, filterable "Case Studies" block (lib/case-studies.ts), placed where the live page has it. */
  | { kind: "cases"; tone?: Tone }
  /**
   * A strip of short facts. Each title is "<value> · <label>" (e.g. "2020 · Built for Production
   * AI"); the value is shown large. `title` may be "" for a strip without a heading.
   */
  | (Section & { kind: "facts"; items: Item[] })
  /** Dark call-to-action strip; `note` is a line of small print under it. */
  | { kind: "banner"; eyebrow?: string; title: string; text?: string; button?: string; note?: string };

/** Icons a flow graphic's endings can use (see components/ui/FlowGraphic.tsx). */
export type FlowIcon = "check" | "up" | "growth" | "shield" | "user" | "alert";

/**
 * The hero's flow graphic, written from the page's own copy: an input row (`tag` + `chips`),
 * a box of three steps, then two endings. `tone` colours an ending: "ok" green, "sf" orange,
 * "wn" amber (an exception). `raw` tilts the chips (messy, unprocessed input).
 */
export type HeroFlow = {
  title: string;
  label: string;
  input: { tag: string; chips: string[]; note?: string; raw?: boolean };
  steps: { title: string; note?: string; rows: { tag: string; text: string; value?: string }[] };
  ends: { tone: "ok" | "sf" | "wn"; icon: FlowIcon; title: string; text: string }[];
};

export interface ServicePageData {
  slug: string;
  /** <title> (the root layout appends "| MoogleLabs") and meta description, from the live page. */
  meta: { title: string; description: string };
  /** Sitemap group, shown in the breadcrumb (e.g. "Smart App Development", "Blockchain", "Industries"). */
  group: string;
  /** Breadcrumb label (the item's name in the sitemap). */
  crumb: string;
  /** `accent` (orange gradient) follows `title`; `title + " " + accent` is the live H1. */
  /** `image` (a usable URL) fills the hero's right column instead of the "at a glance" card. */
  /** `strip` is a row of short proof points under the button. */
  hero: { eyebrow?: string; title: string; accent: string; lede?: string; button?: string; strip?: string[]; image?: string; imageAlt?: string };
  /** Flow graphic for the hero's right column; it replaces the "at a glance" card. */
  flow?: HeroFlow;
  /** Show the hero's "at a glance" card (default true; it lists the first cards block). */
  glance?: boolean;
  blocks: Block[];
  faq: { q: string; a: string }[];
  /** Sections the live page shows after its FAQ (rendered between the FAQ and `cta`). */
  afterFaq?: Block[];
  /** Closing call to action shown just above the contact form. */
  cta?: { title: string; text?: string; button: string };
  /** Show the shared "Insights" block (default true; set false when the live page has none). */
  insights?: boolean;
  /** Show our #talk contact form at the end (default true). */
  contact?: boolean;
}
