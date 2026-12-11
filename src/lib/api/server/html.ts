import "server-only";
import sanitizeHtml from "sanitize-html";
import { isSitePath, withBase } from "@/lib/routes";
import { BASE_PATH } from "../config";
import { mediaUrl } from "../media";
import type { InterlinkRule } from "../types";

/**
 * Stored HTML from the backend (articles, FAQ answers), made safe and local:
 *  - sanitised: only content tags, no scripts, styles, event handlers or unknown iframes;
 *  - images point at the backend media proxy (see lib/api/media.ts) and load lazily;
 *  - links to mooglelabs.com pages that exist here stay on this site; relative links ("../x")
 *    resolve against the page they are on instead of losing their destination;
 *  - every image has an alt attribute, and an image that is the only content of a link names the
 *    link; embedded players have a title; empty headings are dropped and heading levels never
 *    skip (the outline assistive technology reads), without changing how they look;
 *  - the page's interlinking rules are applied to its text.
 */

const SITE_ORIGIN = "https://www.mooglelabs.com";
const SITE_HOSTS = new Set(["www.mooglelabs.com", "mooglelabs.com"]);
const IFRAME_HOSTS = ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com", "player.vimeo.com"];
const REL_TOKENS = new Set(["nofollow", "noopener", "noreferrer", "sponsored", "ugc", "external"]);

/** A mooglelabs.com URL (or root-relative path) for a page this site has, as a local href. */
function localHref(href: string): string | null {
  let url: URL;
  try {
    url = new URL(href, SITE_ORIGIN);
  } catch {
    return null;
  }
  if (!SITE_HOSTS.has(url.hostname)) return null;
  const path = url.pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  return isSitePath(path) ? withBase(path) + url.search + url.hash : null;
}

/**
 * Article images through Next's image optimiser: a WebP up to 1080px wide instead of the full
 * upload (often several MB). One size only, no srcset, so the image keeps its natural size where
 * it is smaller (the optimiser never enlarges) and CSS sizes it exactly as before. Skipped for
 * static exports (no optimiser), other hosts, SVG and GIF.
 */
const OPTIMISE_IMAGES = process.env.NEXT_PUBLIC_STATIC_EXPORT !== "1";
function articleImageSrc(src: string): string {
  if (!OPTIMISE_IMAGES || !src.startsWith("/") || src.startsWith("//") || /\.(svg|gif)(\?|#|$)/i.test(src)) return src;
  return `${BASE_PATH}/_next/image?url=${encodeURIComponent(src)}&w=1080&q=75`;
}

/**
 * http(s), mailto, tel, root-relative or in-page links only. A relative link ("../machine-learning",
 * as older articles have) resolves against the page it is on (`pagePath`, "/blog/<slug>"): to the
 * local page when this site has it, otherwise to that page on mooglelabs.com.
 */
function safeHref(href: string | undefined, pagePath = "/"): string | undefined {
  const value = href?.trim();
  if (!value) return undefined;
  if (value.startsWith("#")) return value;
  const local = localHref(value);
  if (local) return local;
  if (/^(https?:|mailto:|tel:)/i.test(value) || /^\/(?!\/)/.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value) || value.startsWith("//")) return undefined; // javascript:, data:, //host
  try {
    const url = new URL(value, SITE_ORIGIN + (pagePath.startsWith("/") ? pagePath : `/${pagePath}`));
    return localHref(url.href) ?? url.href;
  } catch {
    return undefined;
  }
}

/** Editors sometimes leave attribute debris in the alt ("width=", "undefined"): not a description. */
const cleanAlt = (alt: string | undefined) => {
  const value = alt?.replace(/\s+/g, " ").trim() ?? "";
  return /^(width|height|src|class|style)\s*=|^(undefined|null|image|img)$/i.test(value) ? "" : value;
};

/** "Contact us" for "/contact-us"; the host for a link that leaves the site. */
function linkLabel(href: string): string {
  try {
    const url = new URL(href.replace(/&amp;/g, "&"), SITE_ORIGIN);
    if (!SITE_HOSTS.has(url.hostname)) return `Visit ${url.hostname.replace(/^www\./, "")}`;
    const last = decodeURIComponent(url.pathname.split("/").filter(Boolean).pop() ?? "");
    const words = last.replace(/\.html$/, "").replace(/[-_]+/g, " ").trim();
    return words ? words[0].toUpperCase() + words.slice(1) : "MoogleLabs home";
  } catch {
    return "Open link";
  }
}

/**
 * An image that is a link's only content is the link's name. Where the CMS has no alt for it, the
 * link would be announced as just "link": name it after where it goes.
 */
function nameImageLinks(html: string): string {
  return html.replace(/(<a\b[^>]*\shref="([^"]*)"[^>]*>\s*)(<img\b[^>]*>)(\s*<\/a>)/g, (all, open: string, href: string, img: string, close: string) => {
    if (/\salt="[^"]+"/.test(img)) return all;
    const alt = escapeAttr(linkLabel(href));
    const named = /\salt="/.test(img) ? img.replace(/\salt=""/, ` alt="${alt}"`) : img.replace(/^<img/, `<img alt="${alt}"`);
    return open + named + close;
  });
}

/**
 * Header rows the editor left as ordinary cells in bold. With no header cells a screen reader
 * reads a table as loose values, with nothing to say which column a value belongs to (WCAG
 * 1.3.1). When a table has no <th> at all and every cell of its first row holds only bold text,
 * that row becomes the column headers. Anything else is left exactly as stored.
 */
function headerRows(html: string): string {
  return html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/g, (table) => {
    if (/<th\b/.test(table) || (table.match(/<tr\b/g) ?? []).length < 2) return table;
    const first = table.match(/<tr\b[^>]*>[\s\S]*?<\/tr>/)?.[0];
    if (!first) return table;
    const cells = [...first.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((c) => c[1].replace(/<\/?p>/g, "").trim());
    if (cells.length < 2 || !cells.every((c) => /^<(strong|b)>[\s\S]*<\/\1>$/.test(c))) return table;
    return table.replace(first, first.replace(/<td\b/g, '<th scope="col"').replace(/<\/td>/g, "</th>"));
  });
}

const HEADING = /^h([1-6])$/;

/** Options for one piece of stored HTML shown on `pagePath` (they keep per-document state). */
function sanitizeOptions(pagePath: string): sanitizeHtml.IOptions {
  // The page title is the h1, so content starts at h2, and a heading sits one level below the
  // nearest earlier heading that outranks it. Where the CMS skips levels (h2 -> h4) or starts
  // deeper than h2, aria-level carries that outline level for assistive technology; the tag (and
  // so the look) stays as the editor chose, and equal headings in a section get equal levels.
  const open: { own: number; level: number }[] = [];
  const heading = (tagName: string, attribs: sanitizeHtml.Attributes) => {
    const tag = tagName === "h1" ? "h2" : tagName;
    const own = Number(tag[1]);
    while (open.length && open[open.length - 1].own >= own) open.pop();
    const level = open.length ? open[open.length - 1].level + 1 : 2;
    open.push({ own, level });
    const out: sanitizeHtml.Attributes = { ...attribs };
    delete out["aria-level"];
    if (level !== own) out["aria-level"] = String(level);
    return { tagName: tag, attribs: out };
  };

  return {
    // Defaults minus <span> (editor highlight wrappers) plus media. Disallowed tags keep their text.
    allowedTags: [...sanitizeHtml.defaults.allowedTags.filter((t) => t !== "span"), "img", "iframe"],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading", "decoding"],
      iframe: ["src", "title", "width", "height", "allow", "allowfullscreen", "loading"],
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan"],
      ol: ["start", "type"],
      h2: ["aria-level"],
      h3: ["aria-level"],
      h4: ["aria-level"],
      h5: ["aria-level"],
      h6: ["aria-level"],
      "*": ["id"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowedIframeHostnames: IFRAME_HOSTS,
    allowProtocolRelative: false,
    // A heading with no text (a stray empty line in the editor) is noise in the page outline.
    exclusiveFilter: (frame) => HEADING.test(frame.tag) && !frame.text.trim() && !frame.mediaChildren.length,
    transformTags: {
      h1: heading,
      h2: heading,
      h3: heading,
      h4: heading,
      h5: heading,
      h6: heading,
      a: (tagName, attribs) => {
        const href = safeHref(attribs.href, pagePath);
        const out: sanitizeHtml.Attributes = { ...attribs };
        if (href) out.href = href;
        else delete out.href;
        if (out.target === "_blank") out.rel = "noopener noreferrer";
        else delete out.target;
        return { tagName, attribs: out };
      },
      // Always an alt attribute: without one, screen readers read out the file's URL instead.
      img: (tagName, attribs) => ({
        tagName,
        attribs: {
          ...attribs,
          src: articleImageSrc(mediaUrl(attribs.src) ?? ""),
          alt: cleanAlt(attribs.alt),
          loading: "lazy",
          decoding: "async",
        },
      }),
      // Only video hosts are allowed (IFRAME_HOSTS), so an untitled frame is an embedded video.
      iframe: (tagName, attribs) => ({
        tagName,
        attribs: { ...attribs, title: attribs.title?.trim() || "Embedded video", loading: "lazy" },
      }),
    },
  };
}

/* ---------- interlinking ---------- */

const escapeText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeAttr = (s: string) => escapeText(s).replace(/"/g, "&quot;");

/** Context matches when the available text agrees with it (a text node can be shorter than the context). */
const beforeOk = (text: string, ctx: string) => !ctx || text.endsWith(ctx) || ctx.endsWith(text);
const afterOk = (text: string, ctx: string) => !ctx || text.startsWith(ctx) || ctx.startsWith(text);

function linkTag(rule: InterlinkRule, label: string, pagePath: string): string | null {
  const href = safeHref(rule.url, pagePath);
  if (!href) return null;
  const rel = (rule.rel ?? "")
    .split(/\s+/)
    .filter((t) => REL_TOKENS.has(t.toLowerCase()))
    .join(" ");
  return `<a href="${escapeAttr(href)}"${rel ? ` rel="${escapeAttr(rel)}"` : ""}>${label}</a>`;
}

/**
 * Wraps each rule's text in a link, once per rule, outside existing links. Runs on sanitised
 * HTML, where every literal "<" in text is escaped, so splitting on tags is reliable.
 */
function applyInterlinks(html: string, rules: InterlinkRule[], pagePath: string): string {
  const pending = rules
    .filter((r) => r.selectedText?.trim() && r.url)
    .map((r) => ({
      rule: r,
      text: escapeText(r.selectedText),
      before: escapeText(r.contextBefore ?? ""),
      after: escapeText(r.contextAfter ?? ""),
    }));
  if (!pending.length) return html;

  let insideLink = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith("<")) {
        if (/^<a[\s>]/i.test(part)) insideLink++;
        else if (/^<\/a>/i.test(part)) insideLink = Math.max(0, insideLink - 1);
        return part;
      }
      if (insideLink || !part) return part;
      // Find non-overlapping matches in this text node first, then build the new text once.
      const hits: { at: number; end: number; tag: string }[] = [];
      for (let i = 0; i < pending.length; i++) {
        const p = pending[i];
        for (let at = part.indexOf(p.text); at >= 0; at = part.indexOf(p.text, at + 1)) {
          const end = at + p.text.length;
          if (hits.some((h) => at < h.end && end > h.at)) continue;
          if (!beforeOk(part.slice(0, at), p.before) || !afterOk(part.slice(end), p.after)) continue;
          const tag = linkTag(p.rule, p.text, pagePath);
          if (tag) hits.push({ at, end, tag });
          pending.splice(i--, 1);
          break;
        }
      }
      if (!hits.length) return part;
      hits.sort((a, b) => a.at - b.at);
      let out = "";
      let from = 0;
      for (const h of hits) {
        out += part.slice(from, h.at) + h.tag;
        from = h.end;
      }
      return out + part.slice(from);
    })
    .join("");
}

/**
 * Article or FAQ HTML, ready for dangerouslySetInnerHTML. `pagePath` is the public path of the
 * page showing it ("/blog/<slug>"): relative links in the content resolve against it.
 */
export function renderStoredHtml(html: string | undefined, interlinks: InterlinkRule[] = [], pagePath = "/"): string {
  if (!html) return "";
  return applyInterlinks(headerRows(nameImageLinks(sanitizeHtml(html, sanitizeOptions(pagePath)))), interlinks, pagePath);
}

const ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };

/** Plain text of stored HTML (descriptions, JSON-LD), unescaped: React escapes it again. */
export function htmlToText(html: string | undefined): string {
  if (!html) return "";
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/&(amp|lt|gt|quot|#39);/g, (m) => ENTITIES[m])
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * A JSON-LD string from the CMS, validated and made safe for a <script> tag, or null when it
 * isn't valid JSON.
 */
export function safeJsonLd(markup: unknown): string | null {
  // Most records store a JSON string; some store the object itself.
  let data: unknown = markup;
  if (typeof markup === "string") {
    if (!markup.trim()) return null;
    try {
      data = JSON.parse(markup);
    } catch {
      return null;
    }
  }
  if (!data || typeof data !== "object") return null;
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
