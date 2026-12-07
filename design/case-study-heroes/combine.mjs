/*
 * Combines the 21 hero graphics into one SVG (all-hero-graphics.svg): a 3-column grid, each graphic
 * in a group named "NN · Title", so one drag into Figma brings in the whole set as named layers.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const dir = join(here, "svg");
const files = readdirSync(dir).filter((f) => f.endsWith(".svg")).sort();
const W = 1240, H = 1040, GAP = 160, COLS = 3;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const parts = files.map((f, i) => {
  const src = readFileSync(join(dir, f), "utf8");
  const title = src.match(/<title>([^<]*)<\/title>/)?.[1] ?? f;
  const p = `h${i + 1}_`;
  const inner = src
    .replace(/^<svg[^>]*>/, "")
    .replace(/<\/svg>\s*$/, "")
    .replace(/<title>[^<]*<\/title>/, "")
    .replace(/id="(\w+)"/g, `id="${p}$1"`)
    .replace(/url\(#(\w+)\)/g, `url(#${p}$1)`);
  const x = (i % COLS) * (W + GAP), y = Math.floor(i / COLS) * (H + GAP);
  return `<g id="${String(i + 1).padStart(2, "0")} · ${esc(title.replace(/&amp;/g, "&"))}" transform="translate(${x} ${y})">${inner}</g>`;
});
const rows = Math.ceil(files.length / COLS);
const TW = COLS * W + (COLS - 1) * GAP, TH = rows * H + (rows - 1) * GAP;
writeFileSync(join(here, "all-hero-graphics.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}" viewBox="0 0 ${TW} ${TH}" fill="none">${parts.join("")}</svg>\n`);
console.log(`combined ${files.length} graphics → all-hero-graphics.svg (${TW}×${TH})`);
