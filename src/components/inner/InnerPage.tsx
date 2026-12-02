import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { DEFAULT_COUNTRY, DIAL_CODES } from "@/components/forms/dial-codes";
import { JsonLd } from "@/components/seo/JsonLd";
import { routeJsonLd, routeMetadata } from "@/lib/api/server";
import { INNER_PAGES } from "@/lib/inner-pages";
import { withBase } from "@/lib/routes";
import { MediaFallback } from "@/components/ui/MediaFallback";
import { CASE_STUDIES_MARKER, caseStudiesHtml } from "./case-studies-html";
import { InnerPageScripts } from "./InnerPageScripts";

/** The contact form's empty country picker in the page HTML gets the shared dial codes. */
const COUNTRY_SELECT = '<select id="cc" aria-label="Country code"></select>';
const DIAL_OPTIONS = DIAL_CODES.map(
  (d) => `<option value="${d.iso}"${d.iso === DEFAULT_COUNTRY ? " selected" : ""}>${d.iso} ${d.dial}</option>`,
).join("");

/**
 * Metadata for an inner page: its published CMS record (/api/service-meta/<slug>) when there is
 * one, otherwise its own title (the root layout appends "| MoogleLabs") and description.
 */
export function innerMetadata(slug: string): Promise<Metadata> {
  const { title, description } = INNER_PAGES[slug];
  return routeMetadata(slug, { title, description });
}

/**
 * An inner page: the original staging markup, read from src/content/pages/<slug>.html at build
 * time and prerendered as static HTML. Internal links in it are root-relative ("/agentic-ai"),
 * so they get the deployment's base path here. The template's styles come from the route
 * group's layout; the few interactive bits are wired up by <InnerPageScripts>.
 */
export async function InnerPage({ slug }: { slug: string }) {
  const file = path.join(process.cwd(), "src", "content", "pages", `${slug}.html`);
  let html = readFileSync(file, "utf8")
    .replace(/href="(\/[^"/][^"]*|\/)"/g, (_, href: string) => `href="${withBase(href)}"`)
    .replace(COUNTRY_SELECT, `<select id="cc" aria-label="Country code">${DIAL_OPTIONS}</select>`);
  // Pages that mark a spot get the latest case studies from the backend there.
  const hasCases = html.includes(CASE_STUDIES_MARKER);
  if (hasCases) html = html.replace(CASE_STUDIES_MARKER, await caseStudiesHtml());
  const jsonLd = await routeJsonLd(slug);
  return (
    <>
      <JsonLd json={jsonLd} />
      <div className="pg" dangerouslySetInnerHTML={{ __html: html }} />
      <InnerPageScripts />
      {hasCases && <MediaFallback />}
    </>
  );
}
