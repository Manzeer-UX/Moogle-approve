import "server-only";
import { PiPlus } from "react-icons/pi";
import { iconSvg } from "@/components/ui/icon-svg";

/**
 * The static pages' FAQ sections (`<div class="qs">` lists of `<details>`), shaped like the
 * homepage's FAQ (components/home/Faq.tsx; styles in styles/site-patterns.css):
 * - the section's label and title are grouped (`.faq-head`) so, on wide screens, they sit beside
 *   the questions and stay in view while the questions scroll;
 * - each question is led by the homepage's react-icons plus (`.faq-i`), which turns into a cross
 *   when the answer is open, with the question text in `.faq-t`;
 * - answers open independently (the shared `name` that let only one stay open is dropped), so they
 *   can be compared, as on the homepage.
 */
const PLUS = `<span class="faq-i" aria-hidden="true">${iconSvg(PiPlus, 'class="ico ri" aria-hidden="true" focusable="false"')}</span>`;

/** `.in` opening, an optional label, the title, then the list: the head is wrapped. */
const HEAD = /(<div class="in">\s*)((?:<div class="eyebrow">[^<]*<\/div>\s*)?<h2\b[^>]*>(?:(?!<\/h2>)[\s\S])*<\/h2>)(\s*<div class="qs")/g;

export function faqHtml(html: string): string {
  let out = html.replace(HEAD, (_, open: string, head: string, list: string) => `${open}<div class="faq-head">${head}</div>${list}`);
  // Each list, up to the end of its section: lead every question with the icon, drop exclusivity.
  let from = 0;
  for (;;) {
    const start = out.indexOf('<div class="qs"', from);
    if (start < 0) break;
    const end = out.indexOf("</section>", start);
    const stop = end < 0 ? out.length : end;
    const block = out
      .slice(start, stop)
      .replace(/<summary>((?:(?!<\/summary>)[\s\S])*)<\/summary>/g, (_, text: string) => `<summary>${PLUS}<span class="faq-t">${text.trim()}</span></summary>`)
      .replace(/(<details\b[^>]*?)\s+name="[^"]*"/g, "$1");
    out = out.slice(0, start) + block + out.slice(stop);
    from = start + block.length;
  }
  return out;
}
