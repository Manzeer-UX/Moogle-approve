import { mediaUrl } from "@/lib/api/media";
import type { CaseStudy, CaseStudySummary, HeadingParagraph, ToolCard } from "@/lib/api/types";
import type { Block, Item, ServicePageData } from "@/lib/service-types";

/**
 * A case study from the backend, laid out in the mooglelabs.com portfolio order (About, Results,
 * Challenges, Approach, Tools, Before & After, Testimonial, Similar) and rendered by
 * components/service/ServicePage.
 */

const text = (s: string | undefined) => s?.replace(/\s+/g, " ").trim() ?? "";
const texts = (list: string[] | undefined) => (list ?? []).map(text).filter(Boolean);

/** Stored paragraphs can hold several paragraphs separated by blank lines. */
const paragraphs = (list: (string | undefined)[] | undefined) =>
  (list ?? []).flatMap((p) => (p ?? "").split(/\n\s*\n/)).map(text).filter(Boolean);

const cards = (list: HeadingParagraph[] | undefined): Item[] =>
  (list ?? []).filter((c) => text(c.heading)).map((c) => ({ title: text(c.heading), text: text(c.paragraph) || undefined }));

const tools = (list: ToolCard[] | undefined): Item[] =>
  (list ?? []).filter((c) => text(c.heading)).map((c) => ({ title: text(c.heading), points: texts(c.listItems) }));

/** "AI-Powered Calorie Counter" -> title "AI-Powered", accent "Calorie Counter" (the live hero style). */
function splitHeading(heading: string): { title: string; accent: string } {
  const words = heading.split(" ");
  return words.length >= 3
    ? { title: words.slice(0, -2).join(" "), accent: words.slice(-2).join(" ") }
    : { title: "", accent: heading };
}

export function caseStudyPage(cs: CaseStudy, similar: CaseStudySummary[] = []): ServicePageData {
  const blocks: Block[] = [];
  const name = text(cs.title);

  const facts: Item[] = [
    { title: "Industry", points: texts(cs.industryList) },
    { title: "Application Type", points: texts(cs.applicationTypeList) },
    { title: "Core Functionality", points: texts(cs.coreFunctionality) },
  ].filter((f) => f.points.length);
  const about = paragraphs([...(cs.aboutParagraphs ?? []), cs.description]);
  if (facts.length) blocks.push({ kind: "cards", eyebrow: "Overview", title: "About", paras: about, items: facts, compact: true });
  else if (about.length) blocks.push({ kind: "intro", eyebrow: "Overview", title: "About", paras: about });

  const results = cards(cs.resultsCards);
  if (results.length) blocks.push({ kind: "cards", tone: "soft", title: "Results", paras: paragraphs([cs.resultsParagraph]), items: results });

  const pullQuote = text(cs.ctaSection2Heading);
  if (pullQuote) blocks.push({ kind: "quote", tone: "dark", text: pullQuote, button: text(cs.ctaSection2ButtonText) || undefined });

  const technical = cards(cs.technicalChallenges);
  if (technical.length) blocks.push({ kind: "cards", title: "Challenges", label: "Technical Challenges", items: technical });
  const operational = cards(cs.operationalChallenges);
  if (operational.length) blocks.push({ kind: "cards", title: "Operational Challenges", items: operational });

  const why = paragraphs([cs.ctaParagraph]);
  if (text(cs.ctaHeading) || why.length) {
    blocks.push({ kind: "intro", tone: "soft", eyebrow: "Impact", title: text(cs.ctaHeading) || "Why It Mattered", paras: why });
  }

  const approach = cards(cs.ourApproachAccordions);
  if (approach.length) {
    blocks.push({ kind: "cards", eyebrow: "Approach", title: "Our Approach", paras: paragraphs([cs.ourApproachParagraph]), items: approach });
  }

  const stack = [...tools(cs.ourToolsBigcard1?.cards), ...tools(cs.ourToolsBigcard2?.cards)];
  if (stack.length) blocks.push({ kind: "cards", tone: "soft", eyebrow: "Tools", title: "Our Tools", items: stack, compact: true });

  const [head, ...rows] = (cs.beforeAfterTable ?? []).map((r) => r.map(text));
  if (head?.length && rows.length) {
    blocks.push({
      kind: "table",
      eyebrow: "Results",
      title: "Before & After",
      paras: paragraphs([cs.beforeAfterParagraph]),
      columns: head,
      rows,
    });
  }

  const testimonial = text(cs.testimonialParagraph);
  if (testimonial) {
    blocks.push({
      kind: "quote",
      eyebrow: "Testimonial",
      title: text(cs.testimonialHeading) || undefined,
      text: testimonial,
      author: text(cs.testimonialName) || undefined,
    });
  }

  if (similar.length) {
    blocks.push({
      kind: "links",
      eyebrow: "More Work",
      title: "Similar Case Studies",
      items: similar.map((s) => ({
        title: text(s.title),
        text: text(s.shortDescription) || undefined,
        tag: s.category,
        slug: `case-study/${s.slug}`,
        tech: s.chips,
      })),
    });
  }

  return {
    slug: `case-study/${cs.slug}`,
    meta: { title: text(cs.metaTitle) || name, description: text(cs.metaDescription) || text(cs.shortDescription) },
    group: "Portfolio",
    crumb: name,
    hero: {
      eyebrow: text(cs.category) || undefined,
      ...splitHeading(text(cs.heroHeading) || name),
      lede: text(cs.heroParagraph) || text(cs.shortDescription) || undefined,
      button: text(cs.heroCtaButton) || undefined,
      image: mediaUrl(cs.heroBannerImage) ?? mediaUrl(cs.featuredImage),
      imageAlt: text(cs.featuredImageAlt) || name,
    },
    glance: false,
    blocks,
    faq: [],
    insights: false,
  };
}
