import { getImageProps } from "next/image";
import { mediaUrl } from "@/lib/api/media";
import { listCaseStudyHighlights, optional } from "@/lib/api/server";
import { pageHref } from "@/lib/routes";

/** Where an inner page's HTML wants the latest case studies (the "Work We've Delivered" cards). */
export const CASE_STUDIES_MARKER = "<!--case-studies-->";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** An optimised <img> for a CMS image, same as <CmsImage> renders it. */
export function imgTag(src: string, alt: string): string {
  const local = src.startsWith("/") && !src.startsWith("//");
  const { props } = getImageProps({
    src,
    alt,
    width: 640,
    height: 280,
    sizes: "(max-width: 1080px) 100vw, 400px",
    unoptimized: !local,
  });
  const attrs: string[] = [`alt="${esc(alt)}"`, 'loading="lazy"', 'decoding="async"'];
  attrs.push(`width="${props.width}"`, `height="${props.height}"`);
  if (props.srcSet) attrs.push(`srcset="${esc(props.srcSet)}"`);
  if (props.sizes) attrs.push(`sizes="${esc(props.sizes)}"`);
  attrs.push(`src="${esc(props.src)}"`);
  return `<img ${attrs.join(" ")}>`;
}

/**
 * The latest three case studies from the backend as the inner pages' dark case cards, or an
 * empty string when the backend has none (or is down), so the section shows just its heading.
 * `level` is the card titles' heading level: one below the heading the cards sit under, so the
 * outline never skips a level (h2 section -> h3 cards; h3 sub-section -> h4 cards).
 */
export async function caseStudiesHtml(level = 3): Promise<string> {
  const h = `h${Math.min(6, Math.max(2, level))}`;
  const cases = await optional(listCaseStudyHighlights(3), [], "inner page case studies");
  if (!cases.length) return "";
  const cards = cases.map((c, i) => {
    const href = esc(pageHref(`case-study/${c.slug}`));
    const img = mediaUrl(c.image);
    return [
      `<article class="case">`,
      `<div class="cv c${(i % 3) + 1}" data-media>`,
      img ? imgTag(img, c.imageAlt ?? "") : "",
      c.industry ? `<span class="ind">${esc(c.industry)}</span>` : "",
      `</div><div class="cb">`,
      c.category ? `<small>${esc(c.category)}</small>` : "",
      `<${h}><a href="${href}">${esc(c.title)}</a></${h}>`,
      c.summary ? `<p>${esc(c.summary)}</p>` : "",
      c.tech.length
        ? `<ul class="case-tech" aria-label="Tech stack">${c.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`
        : "",
      `<a class="case-more" href="${href}" aria-hidden="true" tabindex="-1">Read case study &#8594;</a>`,
      `</div></article>`,
    ].join("");
  });
  return `<div class="cases">${cards.join("")}</div>`;
}
