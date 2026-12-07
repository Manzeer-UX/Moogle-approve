/*
 * A tiny SVG drawing kit for the case study hero graphics (1240 x 1040, shown at 620 x 520).
 * Every graphic is plain SVG: shapes, gradients, drop shadows and live text in the site's fonts
 * (Plus Jakarta Sans, JetBrains Mono), so it imports into Figma as editable layers.
 */

export const W = 1240;
export const H = 1040;

export const C = {
  ink: "#16141A",
  ink2: "#55505C",
  ink3: "#8C8590",
  line: "#ECE6DF",
  accent: "#E8613C",
  accent2: "#EF7D3A",
  amber: "#F2A93B",
  soft: "#FDEEE8",
  surface: "#F8F5F1",
  green: "#2E7D5B",
  greenSoft: "#E7F3EC",
  violet: "#8B3F8F",
  violetSoft: "#F6EAF6",
  orange: "#D9861C",
  orangeSoft: "#FBF1E1",
  red: "#D64545",
  redSoft: "#FBE9E9",
  blue: "#3E6FD8",
  blueSoft: "#E8EEFB",
  night: "#16141A",
  night2: "#24212B",
  night3: "#322E3A",
  nightInk: "#CFC9D2",
  white: "#FFFFFF",
};

const JAK = "Plus Jakarta Sans";
const MONO = "JetBrains Mono";

/* ---------- document state ---------- */
let defs = [];
let n = 0;
const uid = (p) => `${p}${++n}`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const attrs = (o) =>
  Object.entries(o)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => `${k}="${v}"`)
    .join(" ");

export function begin() {
  defs = [];
  n = 0;
  an = 0;
}

/* ---------- animation (CSS, one seamless 4s loop) ----------
 * Every animated element gets a phase (--ph). Live, the browser plays it; for GIF frames the
 * exporter sets --ps:paused and --t:<time> on the root, which freezes each element at that time.
 * Static exports (PNG/WebP) switch animation off, which leaves the original static design. */
export const LOOP = 4;
let an = 0;
const phase = (step = 1.37) => `--ph:-${+((an++ * step) % LOOP).toFixed(2)}s`;
const floatWrap = (svg) => `<g class="a-float" style="${phase()}">${svg}</g>`;
/** Flowing dashes: offset by whole dash periods so the loop is seamless. */
const flowStyle = (dash, speed = 40) => {
  let nums = String(dash).split(/[ ,]+/).map(Number).filter((v) => v > 0);
  if (nums.length % 2) nums = nums.concat(nums);
  const period = nums.reduce((a, b) => a + b, 0);
  const k = Math.max(1, Math.round((speed * LOOP) / period));
  return `${phase()};--dp:-${+(period * k).toFixed(2)}px`;
};
/** Expanding ring behind a node (two, half a loop apart). Hidden when not animated. */
const ripple = (cx, cy, r, color = C.accent) =>
  [0, LOOP / 2].map((d) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="3" opacity="0" class="a-ripple" style="--ph:-${d}s"/>`).join("");
const ANIM_CSS = `.a-float,.a-flow,.a-glow,.a-ripple,.a-blink,.a-scan,.a-spin{animation-duration:${LOOP}s;animation-iteration-count:infinite;animation-timing-function:ease-in-out;animation-delay:calc(var(--ph,0s) - var(--t,0s));animation-play-state:var(--ps,running)}` +
  `.a-float{animation-name:aFloat}@keyframes aFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}` +
  `.a-flow{animation-name:aFlow;animation-timing-function:linear}@keyframes aFlow{to{stroke-dashoffset:var(--dp)}}` +
  `.a-glow{animation-name:aGlow}@keyframes aGlow{50%{opacity:.55}}` +
  `.a-ripple{transform-box:fill-box;transform-origin:center;animation-name:aRip;animation-timing-function:ease-out}@keyframes aRip{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.75);opacity:0}}` +
  `.a-blink{animation-name:aBlink;animation-duration:1s}@keyframes aBlink{50%{opacity:.2}}` +
  `.a-scan{animation-name:aScan}@keyframes aScan{0%,100%{transform:translateY(0)}50%{transform:translateY(var(--sy,100px))}}` +
  `.a-spin{animation-name:aSpin;animation-timing-function:linear;transform-box:fill-box;transform-origin:center}@keyframes aSpin{to{transform:rotate(var(--rot,360deg))}}`;

/* ---------- paints ---------- */
/** Linear gradient. dir: h (left→right), v (top→bottom), d (top-left→bottom-right), u (bottom-left→top-right). */
export function grad(stops, dir = "h") {
  const id = uid("g");
  const v = { h: [0, 0, 1, 0], v: [0, 0, 0, 1], d: [0, 0, 1, 1], u: [0, 1, 1, 0] }[dir];
  const s = stops
    .map((st, i) => {
      const [color, pos = i / (stops.length - 1), op = 1] = Array.isArray(st) ? st : [st];
      return `<stop offset="${pos}" stop-color="${color}"${op < 1 ? ` stop-opacity="${op}"` : ""}/>`;
    })
    .join("");
  defs.push(`<linearGradient id="${id}" x1="${v[0]}" y1="${v[1]}" x2="${v[2]}" y2="${v[3]}">${s}</linearGradient>`);
  return `url(#${id})`;
}
/** The brand orange gradient. */
export const brand = (dir = "h") => grad([[C.accent, 0], [C.accent2, 0.45], [C.amber, 1]], dir);

/** Drop shadow filter: level 1 (soft), 2 (card), 3 (lifted). */
export function shadow(level = 2, color = "0.086 0.078 0.102") {
  const id = uid("s");
  const [dy, blur, a] = { 1: [8, 10, 0.08], 2: [24, 24, 0.12], 3: [36, 34, 0.18], glow: [14, 22, 0.35] }[level];
  const rgb = level === "glow" ? "0.91 0.38 0.235" : color;
  const [r, g, b] = rgb.split(" ");
  defs.push(
    `<filter id="${id}" x="-40%" y="-40%" width="180%" height="200%" color-interpolation-filters="sRGB">` +
      `<feFlood flood-opacity="0" result="BackgroundImageFix"/>` +
      `<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>` +
      `<feOffset dy="${dy}"/><feGaussianBlur stdDeviation="${blur}"/>` +
      `<feColorMatrix type="matrix" values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 ${a} 0"/>` +
      `<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow"/>` +
      `<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow" result="shape"/></filter>`,
  );
  return `url(#${id})`;
}
function blurFilter(sd) {
  const id = uid("b");
  defs.push(
    `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB">` +
      `<feFlood flood-opacity="0" result="BackgroundImageFix"/>` +
      `<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>` +
      `<feGaussianBlur stdDeviation="${sd}" result="effect1_foregroundBlur"/></filter>`,
  );
  return `url(#${id})`;
}
export function clip(x, y, w, h, r = 0) {
  const id = uid("c");
  defs.push(`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath>`);
  return `url(#${id})`;
}

/* ---------- shapes ---------- */
const sh = (lvl) => (lvl ? shadow(lvl) : undefined);

export function rect(x, y, w, h, o = {}) {
  return `<rect ${attrs({
    x, y, width: w, height: h, rx: o.r ?? 0,
    fill: o.fill ?? "none",
    "fill-opacity": o.fo,
    stroke: o.stroke,
    "stroke-width": o.stroke ? o.sw ?? 1.5 : undefined,
    "stroke-opacity": o.so,
    "stroke-dasharray": o.dash,
    opacity: o.op,
    filter: sh(o.shadow),
    transform: o.rot ? `rotate(${o.rot} ${x + w / 2} ${y + h / 2})` : undefined,
  })}/>`;
}
export function circle(cx, cy, r, o = {}) {
  let cls, style;
  if (o.dash && o.anim !== false) { cls = "a-flow"; style = flowStyle(o.dash, 24); }
  else if (o.fill === C.green && r <= 7) { cls = "a-blink"; style = phase(0.31); }
  const rip = o.shadow === "glow" && o.anim !== false ? ripple(cx, cy, r) : "";
  return rip + `<circle ${attrs({
    class: cls, style,
    cx, cy, r,
    fill: o.fill ?? "none",
    "fill-opacity": o.fo,
    stroke: o.stroke,
    "stroke-width": o.stroke ? o.sw ?? 1.5 : undefined,
    "stroke-opacity": o.so,
    "stroke-dasharray": o.dash,
    "stroke-linecap": o.cap,
    opacity: o.op,
    filter: sh(o.shadow),
    transform: o.rot != null ? `rotate(${o.rot} ${cx} ${cy})` : undefined,
  })}/>`;
}
export function ellipse(cx, cy, rx, ry, o = {}) {
  return `<ellipse ${attrs({ cx, cy, rx, ry, fill: o.fill ?? "none", stroke: o.stroke, "stroke-width": o.stroke ? o.sw ?? 1.5 : undefined, "stroke-dasharray": o.dash, opacity: o.op, transform: o.rot != null ? `rotate(${o.rot} ${cx} ${cy})` : undefined })}/>`;
}
export function path(d, o = {}) {
  return `<path ${attrs({
    d, class: o.cls, style: o.style,
    fill: o.fill ?? "none",
    "fill-opacity": o.fo,
    stroke: o.stroke,
    "stroke-width": o.stroke ? o.sw ?? 2 : undefined,
    "stroke-opacity": o.so,
    "stroke-linecap": o.stroke ? o.cap ?? "round" : undefined,
    "stroke-linejoin": o.stroke ? "round" : undefined,
    "stroke-dasharray": o.dash,
    opacity: o.op,
    filter: sh(o.shadow),
  })}/>`;
}
export const line = (x1, y1, x2, y2, o = {}) => path(`M${x1} ${y1}L${x2} ${y2}`, o);
export const g = (children, o = {}) =>
  `<g ${attrs({ transform: o.t, opacity: o.op, filter: sh(o.shadow), "clip-path": o.clip })}>${[].concat(children).join("")}</g>`;

/** Soft blurred glow blob. */
export const glow = (cx, cy, r, color, op = 0.25, sd = 90, cls = "a-glow") =>
  `<circle ${cls ? `class="${cls}" style="${phase(1.9)}" ` : ""}cx="${cx}" cy="${cy}" r="${r}" fill="${color}" fill-opacity="${op}" filter="${blurFilter(sd)}"/>`;

/* ---------- text ---------- */
/**
 * Text. `t` may be an array (one line each). o: s (size), w (weight), fill, mono, anchor
 * (start|middle|end), ls (letter-spacing em), lh (line height px), up (uppercase).
 */
export function text(x, y, t, o = {}) {
  const s = o.s ?? 16;
  const lines = [].concat(t).map((l) => (o.up ? String(l).toUpperCase() : l));
  const lh = o.lh ?? Math.round(s * 1.35);
  const body =
    lines.length === 1
      ? esc(lines[0])
      : lines.map((l, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : lh}">${esc(l)}</tspan>`).join("");
  return `<text ${attrs({
    x, y,
    "font-family": o.mono ? MONO : JAK,
    "font-size": s,
    "font-weight": o.w ?? (o.mono ? 500 : 600),
    "letter-spacing": o.ls != null ? `${o.ls}em` : o.mono ? "0.04em" : undefined,
    fill: o.fill ?? C.ink,
    "fill-opacity": o.fo,
    "text-anchor": o.anchor,
    opacity: o.op,
  })}>${body}</text>`;
}
/** Approximate rendered width of a string (mono is exact: 0.6em + letter-spacing). */
export function measure(t, s, mono = false, ls = mono ? 0.04 : 0) {
  return String(t).length * s * ((mono ? 0.6 : 0.56) + ls);
}

/* ---------- icons (24 x 24, stroke) ---------- */
export const ICON = {
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  sparkles: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/><path d="M19 2v4M17 4h4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  cloud: '<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.3 13 3.5 3.5 0 0 0 6.5 19z"/>',
  server: '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  bars: '<path d="M3 3v18h18"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  ticket: '<path d="M3 9V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3a3 3 0 0 0 0 6v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a3 3 0 0 0 0-6z"/><path d="M13 5v2M13 11v2M13 17v2"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
  cube: '<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>',
  git: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="8" r="3"/><path d="M6 9v6M18 11c0 4-6 3-9 6"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5M22 10v6"/>',
  pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  play: '<path d="m7 4 13 8-13 8z"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  phoneDev: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  wallet: '<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
  truck: '<path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  chef: '<path d="M6 13.9A4 4 0 0 1 7.2 6a5 5 0 0 1 9.6 0A4 4 0 0 1 18 13.9V21H6z"/><path d="M6 17h12"/>',
  car: '<path d="M5 17h14M3 17v-5l2.5-6h13L21 12v5"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
  box: '<rect x="3" y="3" width="18" height="18" rx="3"/>',
  terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
  android: '<path d="M5 16V11a7 7 0 0 1 14 0v5zM7 5 5.5 3M17 5l1.5-2"/><circle cx="9" cy="10" r=".8"/><circle cx="15" cy="10" r=".8"/><path d="M8 16v4M16 16v4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  coffee: '<path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.3 1.6 1.4 2.8 2.5 2.8z"/>',
  heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  thumb: '<path d="M7 10v12M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9z"/>',
  filter: '<path d="M22 3H2l8 9.5V19l4 2v-8.5z"/>',
  hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
};
/** A stroke icon at x,y (top-left), `size` px, visual stroke `sw` px. */
export function icon(name, x, y, size = 24, color = C.ink, sw = 2) {
  const k = size / 24;
  return `<g transform="translate(${x} ${y}) scale(${+k.toFixed(4)})" fill="none" stroke="${color}" stroke-width="${+(sw / k).toFixed(3)}" stroke-linecap="round" stroke-linejoin="round">${ICON[name]}</g>`;
}
/** A rounded tile with a centred icon. */
export function iconTile(name, x, y, size = 48, o = {}) {
  const is = o.is ?? Math.round(size * 0.5);
  return [
    rect(x, y, size, size, { r: o.r ?? size * 0.3, fill: o.fill ?? C.soft, stroke: o.stroke, sw: o.sw, shadow: o.shadow }),
    icon(name, x + (size - is) / 2, y + (size - is) / 2, is, o.color ?? C.accent, o.isw ?? 2),
  ].join("");
}
/** A filled circle with a white check. */
export const checkDot = (cx, cy, r = 12, fill = C.green) =>
  circle(cx, cy, r, { fill }) + icon("check", cx - r * 0.6, cy - r * 0.6, r * 1.2, C.white, 2.4);

/* ---------- composites ---------- */
/** White card (or `dark`), rounded, with a drop shadow. */
export function card(x, y, w, h, o = {}) {
  return rect(x, y, w, h, {
    r: o.r ?? 26,
    fill: o.fill ?? (o.dark ? C.night : C.white),
    stroke: o.stroke ?? (o.dark ? undefined : C.line),
    sw: 1.5,
    shadow: o.shadow ?? 2,
  });
}
/** A pill with optional leading dot/icon; mono text by default. Returns { svg, w }. */
export function chip(x, y, label, o = {}) {
  const s = o.s ?? 17;
  const mono = o.mono ?? true;
  const padX = o.padX ?? 16;
  const h = o.h ?? s + 20;
  const lead = o.icon ? s + 8 : o.dot ? 16 : 0;
  const tw = measure(o.up === false ? label : label.toUpperCase(), s, mono, mono ? 0.04 : 0);
  const w = Math.round(padX * 2 + lead + tw);
  const parts = [rect(x, y, w, h, { r: h / 2, fill: o.fill ?? C.white, stroke: o.stroke ?? (o.fill ? undefined : C.line), shadow: o.shadow })];
  if (o.dot) parts.push(circle(x + padX + 4, y + h / 2, 4.5, { fill: o.dot }));
  if (o.icon) parts.push(icon(o.icon, x + padX, y + (h - s - 2) / 2, s + 2, o.ic ?? o.color ?? C.accent, 2));
  parts.push(text(x + padX + lead, y + h / 2 + s * 0.36, label, { s, mono, w: o.w ?? 600, fill: o.color ?? C.ink, up: o.up !== false && mono, ls: mono ? 0.04 : 0 }));
  return { svg: o.shadow && o.anim !== false ? floatWrap(parts.join("")) : parts.join(""), w, h };
}
export const chipSvg = (...a) => chip(...a).svg;

/** Metric badge card: icon tile, big value, small label. */
export function metric(x, y, w, o) {
  const h = o.h ?? 124;
  // never narrower than its text
  w = Math.max(w, 110 + measure(o.label.toUpperCase(), 16, true) + 30, 110 + measure(o.value, o.vs ?? 40) * 1.08 + 30);
  x = Math.min(x, W - 64 - w); // keep inside the stage when widened
  const body = [
    card(x, y, w, h, { r: 24, dark: o.dark, shadow: o.shadow ?? 3 }),
    iconTile(o.icon, x + 22, y + (h - 68) / 2, 68, { fill: o.dark ? C.night3 : o.tileFill ?? C.soft, color: o.dark ? C.amber : o.color ?? C.accent, r: 16 }),
    text(x + 110, y + h / 2 + 4, o.value, { s: o.vs ?? 40, w: 800, fill: o.vfill ?? (o.dark ? C.white : brand()), ls: -0.02 }),
    text(x + 110, y + h / 2 + 34, o.label, { s: 16, mono: true, w: 500, fill: o.dark ? C.nightInk : C.ink2, up: true }),
  ].join("");
  return o.anim === false ? body : floatWrap(body);
}

/** Browser window frame; content goes from (x, y + 52). */
export function browser(x, y, w, h, o = {}) {
  const dark = o.dark;
  return [
    rect(x, y, w, h, { r: 22, fill: dark ? C.night : C.white, stroke: dark ? undefined : C.line, shadow: o.shadow ?? 3 }),
    path(`M${x} ${y + 52}H${x + w}`, { stroke: dark ? C.night3 : C.line, sw: 1.5 }),
    circle(x + 26, y + 26, 6, { fill: "#FF6159" }),
    circle(x + 46, y + 26, 6, { fill: "#FFBD2E" }),
    circle(x + 66, y + 26, 6, { fill: "#29CA42" }),
    o.url ? rect(x + 96, y + 13, Math.min(w - 192, 340), 26, { r: 13, fill: dark ? C.night2 : C.surface }) : "",
    o.url ? icon("lock", x + 108, y + 19, 14, dark ? C.nightInk : C.ink3, 2) : "",
    o.url ? text(x + 130, y + 32, o.url, { s: 15, mono: true, w: 500, fill: dark ? C.nightInk : C.ink3, ls: 0 }) : "",
  ].join("");
}

/** Phone frame; screen content area returned as {x,y,w,h} via the `screen` helper. */
export function phone(x, y, w, h, o = {}) {
  const b = 14;
  return [
    rect(x, y, w, h, { r: 54, fill: C.night, shadow: o.shadow ?? 3 }),
    rect(x + b, y + b, w - b * 2, h - b * 2, { r: 42, fill: o.screen ?? C.white }),
    rect(x + w / 2 - 52, y + b + 10, 104, 28, { r: 14, fill: C.night }),
  ].join("");
}
export const screenOf = (x, y, w, h) => ({ x: x + 14, y: y + 14, w: w - 28, h: h - 28 });

/** Horizontal progress bar. */
export const bar = (x, y, w, pct, o = {}) =>
  rect(x, y, w, o.h ?? 10, { r: (o.h ?? 10) / 2, fill: o.track ?? C.surface }) +
  rect(x, y, Math.max(o.h ?? 10, w * pct), o.h ?? 10, { r: (o.h ?? 10) / 2, fill: o.fill ?? brand() });

/** Smooth line through points (Catmull-Rom → cubic Bézier). */
export function smooth(pts) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}
/** Line chart with soft area fill inside (x, y, w, h); values 0..1. */
export function lineChart(x, y, w, h, vals, o = {}) {
  const pts = vals.map((v, i) => [Math.round(x + (w * i) / (vals.length - 1)), Math.round(y + h - v * h)]);
  const d = smooth(pts);
  const color = o.color ?? C.accent;
  const out = [];
  if (o.grid !== false) for (let i = 0; i <= 3; i++) out.push(line(x, y + (h * i) / 3, x + w, y + (h * i) / 3, { stroke: o.gridColor ?? C.line, sw: 1.2, dash: "4 6" }));
  out.push(path(`${d}L${x + w} ${y + h}L${x} ${y + h}Z`, { fill: grad([[color, 0, 0.28], [color, 1, 0]], "v") }));
  out.push(path(d, { stroke: o.stroke ?? brand(), sw: o.sw ?? 4 }));
  if (o.dot !== false) {
    const [lx, ly] = pts[o.dotAt ?? pts.length - 1];
    out.push(ripple(lx, ly, 9, color), circle(lx, ly, 9, { fill: C.white, stroke: color, sw: 4 }));
  }
  return out.join("");
}
/** Donut from segments [{v, color}] (fractions summing to ≤ 1). */
export function donut(cx, cy, r, segs, o = {}) {
  const sw = o.sw ?? 22;
  const circ = 2 * Math.PI * r;
  let acc = 0;
  const out = [circle(cx, cy, r, { stroke: o.track ?? C.surface, sw })];
  for (const s of segs) {
    const len = circ * s.v;
    out.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="${sw}" stroke-dasharray="${(len - (o.gap ?? 4)).toFixed(1)} ${(circ - len + (o.gap ?? 4)).toFixed(1)}" stroke-dashoffset="${(-acc).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"${o.cap ? ' stroke-linecap="round"' : ""}/>`);
    acc += len;
  }
  return out.join("");
}
/** Ring progress (0..1). */
export const ring = (cx, cy, r, pct, o = {}) => donut(cx, cy, r, [{ v: pct, color: o.color ?? brand("d") }], { sw: o.sw ?? 14, gap: 0, cap: true, track: o.track });

/** Dashed connector with end dots. */
export function connector(d, o = {}) {
  const dash = o.dash ?? "2 9";
  return path(d, { stroke: o.color ?? C.accent, sw: o.sw ?? 2.5, dash, op: o.op ?? 0.9, cls: o.anim === false ? undefined : "a-flow", style: o.anim === false ? undefined : flowStyle(dash) });
}
/** Lines of skeleton text (rounded bars). */
export const skel = (x, y, widths, o = {}) =>
  widths.map((w, i) => rect(x, y + i * (o.gap ?? 18), w, o.h ?? 8, { r: (o.h ?? 8) / 2, fill: o.fill ?? C.line })).join("");

/* ---------- the stage ---------- */
export function stage(o = {}) {
  const cl = clip(0, 0, W, H, 40);
  let grid = "";
  for (let x = 62; x < W; x += 62) grid += `M${x} 0V${H}`;
  for (let y = 52; y < H; y += 52) grid += `M0 ${y}H${W}`;
  const bg = [
    rect(0, 0, W, H, { r: 40, fill: grad([[o.from ?? "#FFF8F3", 0], [o.to ?? "#F5F0EB", 1]], "d") }),
    path(grid, { stroke: C.ink, sw: 1, so: 0.045, cap: "butt" }),
    glow(o.g1x ?? 1040, o.g1y ?? 120, 300, o.g1 ?? C.accent, 0.2, 110, null),
    glow(o.g2x ?? 160, o.g2y ?? 940, 280, o.g2 ?? C.violet, 0.1, 110, null),
  ];
  return { open: `<g clip-path="${cl}">${bg.join("")}`, close: "</g>" };
}

export function svgDoc(body, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">` +
    `<title>${esc(title)}</title><defs><style>${ANIM_CSS}</style>${defs.join("")}</defs>${body}</svg>\n`;
}

/** Build one graphic: `draw()` returns the SVG body (inside the stage). */
export function compose(title, draw, stageOpts, shift = [0, 0]) {
  begin();
  const st = stageOpts?.none ? { open: "<g>", close: "</g>" } : stage(stageOpts); // none: transparent, no backdrop
  const body = [].concat(draw()).join("");
  // shift: centres the artwork on the stage (measured by build.mjs --measure, saved in offsets.json)
  const t = shift[0] || shift[1] ? ` transform="translate(${shift[0]} ${shift[1]})"` : "";
  return svgDoc(`${st.open}<g class="art"${t}>${body}</g>${st.close}`, title);
}

/* ---------- low-level access for other kits (lib3d.mjs) ---------- */
export const def = (s) => { defs.push(s); };
export const newId = (p) => uid(p);
export { blurFilter, phase, floatWrap, flowStyle, ripple };
