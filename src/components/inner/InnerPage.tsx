import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { contactFieldsHtml } from "@/components/forms/contact-fields";
import { clientsHtml } from "@/components/home/ClientMark";
import { JsonLd } from "@/components/seo/JsonLd";
import { routeJsonLd, routeMetadata } from "@/lib/api/server";
import { CLIENTS } from "@/lib/content";
import { INNER_PAGES } from "@/lib/inner-pages";
import { withBase } from "@/lib/routes";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { accessibleInnerHtml } from "./accessible-html";
import { CASE_STUDIES_MARKER, caseStudiesHtml } from "./case-studies-html";
import { faqHtml } from "./faq-html";
import { reactIconsHtml } from "./icons-html";
import { InnerPageScripts } from "./InnerPageScripts";
import { RELATED_BLOGS_MARKER, relatedBlogsHtml } from "./related-blogs-html";

/** Where the page HTML's contact form (#f) takes the shared fields (forms/contact-fields.ts). */
const CONTACT_FIELDS = "<!-- contact-fields -->";

/** Where the page HTML wants the client strip (names and logos). */
const CLIENTS_MARKER = "<!--clients-->";

/** Pages that were renamed: old slug prefix -> new (next.config.ts redirects the old URLs). */
const RENAMED: Record<string, string> = { "our-partners": "partners" };

/**
 * The current slug for a page. A server updated by copying files can keep a renamed page's old
 * route folder; mapping it here keeps that leftover from failing the build. Unknown slugs: null.
 */
function resolveSlug(slug: string): string | null {
  if (INNER_PAGES[slug]) return slug;
  const [head, ...rest] = slug.split("/");
  const renamed = RENAMED[head] && [RENAMED[head], ...rest].join("/");
  return renamed && INNER_PAGES[renamed] ? renamed : null;
}

/**
 * Metadata for an inner page: its published CMS record (/api/service-meta/<slug>) when there is
 * one, otherwise its own title (the root layout appends "| MoogleLabs") and description.
 */
export function innerMetadata(requested: string): Promise<Metadata> {
  const slug = resolveSlug(requested);
  if (!slug) return Promise.resolve({});
  const { title, description } = INNER_PAGES[slug];
  return routeMetadata(slug, { title, description });
}

/**
 * An inner page: the original staging markup, read from src/content/pages/<slug>.html at build
 * time and prerendered as static HTML. Internal links in it are root-relative ("/agentic-ai"),
 * so they get the deployment's base path here. The template's styles come from the route
 * group's layout; the few interactive bits are wired up by <InnerPageScripts>.
 */
export async function InnerPage({ slug: requested }: { slug: string }) {
  const slug = resolveSlug(requested);
  if (!slug) notFound();
  const file = path.join(process.cwd(), "src", "content", "pages", `${slug}.html`);
  let html = readFileSync(file, "utf8")
    .replace(/href="(\/[^"/][^"]*|\/)"/g, (_, href: string) => `href="${withBase(href)}"`)
    .replace(CONTACT_FIELDS, contactFieldsHtml())
    // The client strip: logos where we have them, names otherwise (lib/content CLIENTS).
    .replace(CLIENTS_MARKER, clientsHtml(CLIENTS));
  // Pages that mark a spot get the latest case studies from the backend there.
  const hasCases = html.includes(CASE_STUDIES_MARKER);
  if (hasCases) {
    // Card titles go one level below the last heading before the cards.
    const before = html.slice(0, html.indexOf(CASE_STUDIES_MARKER));
    const parent = [...before.matchAll(/<h([1-6])\b/g)].pop();
    html = html.replace(CASE_STUDIES_MARKER, await caseStudiesHtml(parent ? Number(parent[1]) + 1 : 3));
  }
  // Pages that mark a topic get its latest blog posts there.
  const topics = [...html.matchAll(RELATED_BLOGS_MARKER)].map((m) => m[1]);
  const hasBlogs = topics.length > 0;
  for (const topic of topics) html = html.replace(`<!--blogs:${topic}-->`, await relatedBlogsHtml(topic));
  // The ported stroke icons become react-icons glyphs (./icons-html.ts). Last, so the inserted
  // blocks are covered too (see ./accessible-html.ts). FAQ sections take the homepage's FAQ
  // layout and icons (./faq-html.ts).
  html = accessibleInnerHtml(faqHtml(reactIconsHtml(html)));
  const jsonLd = await routeJsonLd(slug);
  return (
    <>
      <JsonLd json={jsonLd} />
      <div className="pg" dangerouslySetInnerHTML={{ __html: html }} />
      <InnerPageScripts />
      {(hasCases || hasBlogs) && <MediaFallback />}
    </>
  );
}
