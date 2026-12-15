/**
 * Accessibility fixes for the inner pages' ported markup (src/content/pages/*.html), applied when a
 * page is built so the HTML files stay as they were ported:
 *  - decorative icons are hidden from assistive technology;
 *  - wide tables that scroll sideways on small screens can be reached and scrolled by keyboard,
 *    and the scorecard tables scroll inside their card instead of being cut off on small phones;
 *  - the comparison grids (built from <div>s) are exposed as tables, with row and column headers;
 *  - labelled example panels get a role, so their aria-label is actually announced;
 *  - the status column of the scorecard tables has a header, and its ✓ / ! / ✕ marks have text;
 *  - the contact form has a name and its confirmation is a status message.
 * Nothing here changes what is drawn on screen.
 */

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Plain text of a fragment (tags dropped, the entities the pages use decoded). */
const textOf = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8211;|&#8212;/g, "-")
    .replace(/&#183;/g, "·")
    .replace(/&#\d+;/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** The text of the last heading before `index`: what a table that follows it is about. */
function headingBefore(html: string, index: number): string {
  const headings = [...html.slice(0, index).matchAll(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/g)];
  return headings.length ? textOf(headings[headings.length - 1][2]) : "";
}

/** Index just past the </div> that closes the <div> opening at `start`. */
function closeOfDiv(html: string, start: number): number {
  const tag = /<(\/?)div\b[^>]*>/g;
  tag.lastIndex = start;
  let depth = 0;
  for (let m = tag.exec(html); m; m = tag.exec(html)) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return tag.lastIndex;
  }
  return -1;
}

/** The direct <div> children of a fragment, each with its opening tag and inner HTML. */
function divChildren(inner: string): { open: string; body: string }[] {
  const cells: { open: string; body: string }[] = [];
  let at = inner.indexOf("<div");
  while (at >= 0) {
    const end = closeOfDiv(inner, at);
    if (end < 0) break;
    const openEnd = inner.indexOf(">", at) + 1;
    cells.push({ open: inner.slice(at, openEnd), body: inner.slice(openEnd, end - "</div>".length) });
    at = inner.indexOf("<div", end);
  }
  return cells;
}

/**
 * A comparison grid is a flat run of cells in a CSS grid of `--c` columns: the first row is the
 * column headers, and each later row starts with its label. Wrapping every row in a
 * `display: contents` element (so the grid is laid out exactly as before) lets it carry the table
 * roles a screen reader needs to read a cell with its headers.
 */
function comparisonTables(html: string): string {
  let out = "";
  let from = 0;
  const grid = /<div class="cmp" style="--c:(\d+)">/g;
  for (let m = grid.exec(html); m; m = grid.exec(html)) {
    const end = closeOfDiv(html, m.index);
    if (end < 0) break;
    const columns = Number(m[1]);
    const cells = divChildren(html.slice(m.index + m[0].length, end - "</div>".length));
    if (!columns || cells.length % columns !== 0) continue; // unexpected shape: leave it alone
    const role = (cell: { open: string; body: string }, row: number, col: number) => {
      const kind = row === 0 ? (textOf(cell.body) ? "columnheader" : "cell") : col === 0 ? "rowheader" : "cell";
      return `${cell.open.replace(/>$/, ` role="${kind}">`)}${cell.body}</div>`;
    };
    const rows: string[] = [];
    for (let r = 0; r * columns < cells.length; r++) {
      rows.push(`<div class="cmp-r" role="row">${cells.slice(r * columns, (r + 1) * columns).map((c, i) => role(c, r, i)).join("")}</div>`);
    }
    const name = headingBefore(html, m.index);
    out += html.slice(from, m.index) + `<div class="cmp" style="--c:${columns}" role="table"${name ? ` aria-label="${escapeAttr(name)}"` : ""}>${rows.join("")}</div>`;
    from = end;
    grid.lastIndex = end;
  }
  return out + html.slice(from);
}

const STATUS: Record<string, string> = { ok: "In place", wn: "Needs attention", bd: "Missing" };

export function accessibleInnerHtml(source: string): string {
  let html = source
    // Icons sit next to the text they illustrate.
    .replace(/<svg class="ico"(?![^>]*aria-)/g, '<svg class="ico" aria-hidden="true"')
    // The large faded opening quote beside a quotation is an ornament, not text to read out.
    .replace(/<span class="qm">/g, '<span class="qm" aria-hidden="true">')
    // An aria-label on a plain <div> is ignored: these labelled example panels are groups.
    .replace(/<div class="(hv|life|con)"( aria-label=)/g, '<div class="$1" role="group"$2')
    // The contact form: a name (pages can hold several forms) and an announced confirmation.
    .replace('<form id="f" novalidate>', '<form id="f" novalidate aria-label="Contact form">')
    .replace('<div class="done" id="done" hidden>', '<div class="done" id="done" role="status" hidden>')
    // The scorecard tables' last column holds only a mark.
    .replace(/<th><\/th>/g, '<th><span class="visually-hidden">Status</span></th>')
    .replace(/<td class="(ok|wn|bd)">([^<]*)<\/td>/g, (_, kind: string, mark: string) => `<td class="${kind}"><span aria-hidden="true">${mark}</span><span class="visually-hidden">${STATUS[kind]}</span></td>`);

  html = comparisonTables(html);

  // The scorecard tables sit in a card that clips its content. On the narrowest phones (320px)
  // the table is wider than the card and its last columns were cut off with no way to reach them:
  // a named, focusable scroller keeps every column reachable (WCAG 1.4.10, 2.1.1). It also holds
  // the table's hidden status labels, which would otherwise widen the page.
  html = html.replace(/<table class="vt">[\s\S]*?<\/table>/g, (table: string, index: number) => {
    const card = [...html.slice(Math.max(0, index - 400), index).matchAll(/<small>([\s\S]*?)<\/small>/g)].pop();
    const name = card ? textOf(card[1]) : headingBefore(html, index);
    return `<div class="vt-w" tabindex="0" role="region" aria-label="${escapeAttr(name ? `${name}: table` : "Table")}">${table}</div>`;
  });

  // Wide tables scroll sideways on small screens: the scroller is focusable and named, so keyboard
  // users can scroll it (WCAG 2.1.1) and know what it holds.
  return html.replace(/<div class="(cmp-w|tbl-w)">/g, (tag, cls: string, index: number) => {
    const name = headingBefore(html, index);
    return `<div class="${cls}" tabindex="0" role="region" aria-label="${escapeAttr(name ? `${name}: table` : "Table")}">`;
  });
}
