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
 *  - links to mooglelabs.com pages that exist here stay on this site;
 *  - the page's interlinking rules are applied to its text.
 */

const SITE_HOSTS = new Set(["www.mooglelabs.com", "mooglelabs.com"]);
const IFRAME_HOSTS = ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com", "player.vimeo.com"];
const REL_TOKENS = new Set(["nofollow", "noopener", "noreferrer", "sponsored", "ugc", "external"]);

/** A mooglelabs.com URL (or root-relative path) for a page this site has, as a local href. */
function localHref(href: string): string | null {
  let url: URL;
  try {
    url = new URL(href, "https://www.mooglelabs.com");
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

/** http(s), mailto, tel, root-relative or in-page links only. */
function safeHref(href: string | undefined): string | undefined {
  const value = href?.trim();
  if (!value) return undefined;
  if (value.startsWith("#")) return value;
  return localHref(value) ?? (/^(https?:|mailto:|tel:)/i.test(value) || /^\/(?!\/)/.test(value) ? value : undefined);
}

const SANITIZE: sanitizeHtml.IOptions = {
  // Defaults minus <span> (editor highlight wrappers) plus media. Disallowed tags keep their text.
  allowedTags: [...sanitizeHtml.defaults.allowedTags.filter((t) => t !== "span"), "img", "iframe"],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "loading", "decoding"],
    iframe: ["src", "title", "width", "height", "allow", "allowfullscreen", "loading"],
    th: ["colspan", "rowspan", "scope"],
    td: ["colspan", "rowspan"],
    ol: ["start", "type"],
    "*": ["id"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https"] },
  allowedIframeHostnames: IFRAME_HOSTS,
  allowProtocolRelative: false,
  transformTags: {
    // The page title is the only <h1>.
    h1: "h2",
    a: (tagName, attribs) => {
      const href = safeHref(attribs.href);
      const out: sanitizeHtml.Attributes = { ...attribs };
      if (href) out.href = href;
      else delete out.href;
      if (out.target === "_blank") out.rel = "noopener noreferrer";
      else delete out.target;
      return { tagName, attribs: out };
    },
    img: (tagName, attribs) => ({
      tagName,
      attribs: { ...attribs, src: articleImageSrc(mediaUrl(attribs.src) ?? ""), loading: "lazy", decoding: "async" },
    }),
    iframe: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy" } }),
  },
};

/* ---------- interlinking ---------- */

const escapeText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeAttr = (s: string) => escapeText(s).replace(/"/g, "&quot;");

/** Context matches when the available text agrees with it (a text node can be shorter than the context). */
const beforeOk = (text: string, ctx: string) => !ctx || text.endsWith(ctx) || ctx.endsWith(text);
const afterOk = (text: string, ctx: string) => !ctx || text.startsWith(ctx) || ctx.startsWith(text);

function linkTag(rule: InterlinkRule, label: string): string | null {
  const href = safeHref(rule.url);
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
function applyInterlinks(html: string, rules: InterlinkRule[]): string {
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
          const tag = linkTag(p.rule, p.text);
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

/** Article or FAQ HTML, ready for dangerouslySetInnerHTML. */
export function renderStoredHtml(html: string | undefined, interlinks: InterlinkRule[] = []): string {
  if (!html) return "";
  return applyInterlinks(sanitizeHtml(html, SANITIZE), interlinks);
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
