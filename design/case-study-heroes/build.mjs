/*
 * Builds the case study hero graphics, one file per case study in portfolio order:
 * ./svg (option 1, UI graphic) and ./svg-3d (option 2, 3D icons), plus an index.html gallery
 * with a style dropdown. Run: node design/case-study-heroes/build.mjs
 */
import { mkdirSync, writeFileSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compose, LOOP } from "./lib.mjs";
import { SCENES_3D } from "./scenes-3d.mjs";
import { SCENES_2D } from "./scenes-2d.mjs";
import { PAGES_A } from "./pages-a.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const lists = [PAGES_A];
for (const f of ["pages-b.mjs", "pages-c.mjs"]) {
  try {
    const m = await import(`./${f}`);
    lists.push(Object.values(m).find(Array.isArray));
  } catch (e) {
    if (e.code !== "ERR_MODULE_NOT_FOUND") throw e;
  }
}
const pages = lists.flat();

const out = join(here, "svg");
mkdirSync(out, { recursive: true });

const only = process.argv[2];
/** Per-graphic [dx, dy] that centres the artwork (see the measuring script in index.html). */
let offsets = {};
try { offsets = JSON.parse(readFileSync(join(here, "offsets.json"), "utf8")); } catch {}
const files = [];
pages.forEach((p, i) => {
  const file = `${String(i + 1).padStart(2, "0")}-${p.slug}.svg`;
  if (!only || p.slug.includes(only) || file.startsWith(only)) {
    writeFileSync(join(out, file), compose(p.title, p.draw, p.stage, offsets[p.slug]));
  }
  files.push({ file, title: p.title });
});

/* Options 2 and 3: same order and file names, in their own folders */
const writeSet = (dir, scenes, kind) => {
  mkdirSync(join(here, dir), { recursive: true });
  pages.forEach((p, i) => {
    const scene = scenes[p.slug];
    if (!scene) throw new Error(`no ${kind} scene for ${p.slug}`);
    const file = files[i].file;
    if (!only || p.slug.includes(only) || file.startsWith(only)) {
      writeFileSync(join(here, dir, file), compose(`${p.title} (${kind})`, scene.draw, scene.stage));
    }
  });
};
writeSet("svg-3d", SCENES_3D, "3D icons");
writeSet("svg-2d", SCENES_2D, "2D illustration");

const SETS = [
  { key: "1", dir: "svg", label: "Option 1 · UI graphic", suffix: "" },
  { key: "2", dir: "svg-3d", label: "Option 2 · 3D icons", suffix: "-3d" },
  { key: "3", dir: "svg-2d", label: "Option 3 · 2D illustration", suffix: "-2d" },
];

/** Inline each SVG (so the page's web fonts apply), with its ids made unique per graphic. */
const inline = (dir, file, pre) =>
  readFileSync(join(here, dir, file), "utf8")
    .replace(/id="(\w+)"/g, `id="${pre}_$1"`)
    .replace(/url\(#(\w+)\)/g, `url(#${pre}_$1)`)
    .replace(/xlink:href="#(\w+)"/g,`xlink:href="#${pre}_$1"`)
    .replace(/<svg /, `<svg style="width:100%;height:auto" `);
const gallery = `<!doctype html><meta charset="utf-8"><title>Case study hero graphics</title>
<style>@font-face{font-family:"Plus Jakarta Sans";font-weight:400 800;src:url(fonts/PlusJakartaSans-latin.woff2) format("woff2")}
@font-face{font-family:"JetBrains Mono";font-weight:400 800;src:url(fonts/JetBrainsMono-latin.woff2) format("woff2")}
body{margin:0;padding:32px;background:#fff;font-family:'Plus Jakarta Sans',sans-serif;color:#16141a}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(620px,100%),1fr));gap:32px}
figure{margin:0}figcaption{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:14px;font-weight:600;margin-bottom:10px}
.dl{display:flex;gap:6px;flex:none}
.dl a,.dl button{font:600 12px/1 'JetBrains Mono',monospace;letter-spacing:.04em;text-transform:uppercase;color:#16141a;background:#fff;border:1px solid #ece6df;border-radius:999px;padding:8px 12px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.dl a:hover,.dl button:hover{border-color:#e8613c;color:#e8613c}
.dl button[disabled]{opacity:.5;cursor:wait}
.dl svg{width:13px;height:13px}
header{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:0 0 24px}
header h1{margin:0}
.pick{position:relative;display:inline-flex;align-items:center}
.pick select{appearance:none;-webkit-appearance:none;font:600 14px/1 'Plus Jakarta Sans',sans-serif;color:#16141a;background:#fff;border:1px solid #ece6df;border-radius:12px;padding:12px 44px 12px 16px;cursor:pointer;min-width:230px;box-shadow:0 6px 18px rgba(22,20,26,.06)}
.pick select:hover,.pick select:focus{border-color:#e8613c;outline:none}
.pick svg{position:absolute;right:16px;width:14px;height:14px;pointer-events:none;color:#e8613c}
.grid[hidden]{display:none}
.grid[data-set="2"] figure>svg,.grid[data-set="3"] figure>svg{border-radius:24px;background:repeating-conic-gradient(#f3efeb 0 25%,#fff 0 50%) 0 0/28px 28px}</style>
<header><h1>Case study hero graphics (${files.length})</h1>
<label class="pick" title="Graphic style"><select id="set" aria-label="Graphic style">${SETS.map((s) => `<option value="${s.key}">${s.label}</option>`).join("")}</select>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></label></header>
${SETS.map((s) => `<div class="grid" data-set="${s.key}"${s.key === "1" ? "" : " hidden"}>
${files
  .map((f, i) => {
    const arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>`;
    const src = `${s.dir}/${f.file}`;
    const name = f.file.replace(/\.svg$/, "") + s.suffix;
    const btn = (type, title) => `<button type="button" data-src="${src}" data-name="${name}" data-type="${type}" title="${title}">${arrow}${type === "webp" ? "WebP" : type.toUpperCase()}</button>`;
    const dl =
      `<div class="dl"><a href="${src}" download="${name}.svg" title="Download SVG (editable, for Figma)">${arrow}SVG</a>` +
      btn("png", "Download PNG (1240 × 1040)") +
      btn("webp", "Download WebP (1240 × 1040)") +
      btn("gif", `Download animated GIF (1240 × 1040, ${LOOP}s loop)`) +
      `</div>`;
    return `<figure id="s${s.key}-${i + 1}"><figcaption><span>${name}.svg</span>${dl}</figcaption>${inline(s.dir, f.file, `s${s.key}p${i}`)}</figure>`;
  })
  .join("\n")}
</div>`).join("\n")}
<script>
/*
 * PNG / WebP downloads: the SVG is drawn onto a canvas. An SVG drawn as an image can't load web
 * fonts, so the page's Google Fonts (latin subset) are embedded into it as data URLs first.
 */
let fontCss = null;
async function embeddedFonts() {
  if (fontCss !== null) return fontCss;
  const FONTS = [["Plus Jakarta Sans", "fonts/PlusJakartaSans-latin.woff2"], ["JetBrains Mono", "fonts/JetBrainsMono-latin.woff2"]];
  let css = "";
  for (const [family, src] of FONTS) {
    const blob = new Blob([await (await fetch(src)).arrayBuffer()], { type: "font/woff2" });
    const data = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(blob); });
    css += "@font-face{font-family:'" + family + "';font-weight:400 800;font-style:normal;src:url(" + data + ") format('woff2')}";
  }
  return (fontCss = css);
}
function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
async function rasterise(file, type) {
  const svg = await (await fetch(file)).text(); // file = "svg/…" or "svg-3d/…"
  const css = await embeddedFonts();
  // static export: animation off = the original static design
  const withFonts = svg.replace("<defs>", "<defs><style>" + css + "*{animation:none!important}</style>");
  const url = URL.createObjectURL(new Blob([withFonts], { type: "image/svg+xml" }));
  const img = new Image();
  img.src = url;
  await img.decode();
  await new Promise((r) => setTimeout(r, 250)); // let the embedded fonts settle
  const canvas = document.createElement("canvas");
  canvas.width = 1240;
  canvas.height = 1040;
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  URL.revokeObjectURL(url);
  const mime = type === "png" ? "image/png" : "image/webp";
  return new Promise((r) => canvas.toBlob(r, mime, 0.92));
}
/*
 * Animated GIF: the graphic's CSS animation is one seamless loop (LOOP s). Each frame is the SVG
 * frozen at time t (--ps:paused, --t:t), drawn to a canvas. One shared 254-colour palette (sampled
 * from 8 frames) with ordered dithering keeps colours stable; index 254 = the stage's transparent
 * corners, index 255 = "unchanged since the previous frame", so each frame stores only what moved.
 */
const GIF = { W: 1240, H: 1040, FPS: 20, LOOP: ${LOOP} };
let gifenc = null;
async function makeGif(file, progress) {
  gifenc = gifenc || (await import("./vendor/gifenc.esm.js"));
  const { W, H, FPS } = GIF;
  const N = FPS * GIF.LOOP;
  const svg = await (await fetch(file)).text(); // file = "svg/…" or "svg-3d/…"
  const css = await embeddedFonts();
  const ctx = new OffscreenCanvas(W, H).getContext("2d", { willReadFrequently: true });
  async function frameAt(i) {
    const s = svg.replace("<defs>", "<defs><style>" + css + "svg{--ps:paused;--t:" + (i / FPS).toFixed(3) + "s}</style>");
    const url = URL.createObjectURL(new Blob([s], { type: "image/svg+xml" }));
    const img = new Image();
    img.src = url;
    await img.decode();
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(img, 0, 0, W, H);
    URL.revokeObjectURL(url);
    const d = ctx.getImageData(0, 0, W, H).data;
    // GIF has 1-bit transparency: near-clear pixels become transparent, soft edges and shadows
    // are flattened onto white (best on white / light page backgrounds)
    for (let p = 0; p < d.length; p += 4) {
      const a = d[p + 3];
      if (a === 255) continue;
      if (a < 24) { d[p + 3] = 0; continue; }
      const f = a / 255, w = 255 * (1 - f);
      d[p] = d[p] * f + w; d[p + 1] = d[p + 1] * f + w; d[p + 2] = d[p + 2] * f + w; d[p + 3] = 255;
    }
    return d;
  }
  // 1. palette from a sample of frames
  const step = N / 8, px = [];
  for (let i = 0; i < N; i += step) {
    const d = await frameAt(i);
    for (let p = 0; p < d.length; p += 12) if (d[p + 3] >= 128) px.push(d[p], d[p + 1], d[p + 2], 255);
    progress(0.15 * (i + step) / N);
  }
  const pal = gifenc.quantize(new Uint8ClampedArray(px), 254, { format: "rgb565" });
  while (pal.length < 254) pal.push([0, 0, 0]);
  pal.push([255, 255, 255], [0, 0, 0]);
  const NP = 254;
  const cache = new Int16Array(1 << 18).fill(-1);
  const nearest = (r, g, b) => {
    const key = ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2);
    let k = cache[key];
    if (k >= 0) return k;
    let bd = Infinity;
    for (let j = 0; j < NP; j++) {
      const c = pal[j], dr = c[0] - r, dg = c[1] - g, db = c[2] - b;
      const dist = 2 * dr * dr + 4 * dg * dg + 3 * db * db;
      if (dist < bd) { bd = dist; k = j; }
    }
    return (cache[key] = k);
  };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v / 16 - 0.47) * 10);
  const clamp = (v) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);
  // 2. encode every frame as a delta against the previous one
  const enc = gifenc.GIFEncoder();
  let prev = null;
  for (let i = 0; i < N; i++) {
    const d = await frameAt(i);
    const idx = new Uint8Array(W * H), out = new Uint8Array(W * H);
    for (let y = 0, q = 0; y < H; y++) {
      for (let x = 0; x < W; x++, q++) {
        const p = q * 4;
        let v = 254;
        if (d[p + 3] >= 128) {
          const o = BAYER[((y & 3) << 2) | (x & 3)];
          v = nearest(clamp(d[p] + o), clamp(d[p + 1] + o), clamp(d[p + 2] + o));
        }
        idx[q] = v;
        out[q] = prev && prev[q] === v ? 255 : v;
      }
    }
    enc.writeFrame(out, W, H, { palette: i === 0 ? pal : undefined, delay: 1000 / FPS, repeat: 0, transparent: true, transparentIndex: i === 0 ? 254 : 255, dispose: 1 });
    prev = idx;
    progress(0.15 + 0.85 * (i + 1) / N);
  }
  enc.finish();
  return new Blob([enc.bytes()], { type: "image/gif" });
}
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".dl button");
  if (!btn) return;
  const { src, name, type } = btn.dataset;
  const label = btn.innerHTML;
  btn.disabled = true;
  try {
    const blob = type === "gif"
      ? await makeGif(src, (f) => { btn.textContent = "GIF " + Math.round(f * 100) + "%"; })
      : await rasterise(src, type);
    save(blob, name + "." + type);
  } catch (err) {
    alert("Could not create the " + type.toUpperCase() + ": " + err.message);
  } finally {
    btn.disabled = false;
    btn.innerHTML = label;
  }
});
</script>
<script>/* style dropdown: ?set=2 (or the last choice) picks the option shown */
const q=new URLSearchParams(location.search);
const sel=document.getElementById("set");
function showSet(k){sel.value=k;document.querySelectorAll(".grid").forEach(g=>{g.hidden=g.dataset.set!==k});try{localStorage.setItem("heroSet",k)}catch{}}
sel.addEventListener("change",()=>{showSet(sel.value);const u=new URL(location.href);u.searchParams.set("set",sel.value);history.replaceState(null,"",u)});
let start=q.get("set");try{start=start||localStorage.getItem("heroSet")}catch{}
showSet([...sel.options].some(o=>o.value===start)?start:"1");
</script>
<script>/* ?n=3 shows graphic 3 alone (of the chosen option), fitted to the window */
const n=q.get("n");
if(n){document.body.style.padding="8px";document.querySelector("header").remove();document.querySelectorAll("figure").forEach(f=>{if(f.id!=="s"+sel.value+"-"+n)f.remove()});const w=Math.min(innerWidth-16,(innerHeight-16)*1240/1040,690);document.querySelectorAll("figcaption").forEach(c=>c.remove());document.querySelectorAll("svg").forEach(v=>v.style.width=w+"px");}
</script>`;
writeFileSync(join(here, "index.html"), gallery);
console.log(`built ${files.length} graphics`);
