/*
 * 3D kit (option 2): extruded "clay" shapes, icon tiles, isometric boxes, coins/cylinders,
 * glossy spheres, cards and sparkles. Pure SVG (gradients, blur, stacked <use> layers for depth),
 * so it stays editable in Figma and animates with the same CSS loop as option 1.
 */
import { C, grad, def, newId, blurFilter, phase, floatWrap, flowStyle, rect, icon, chip, text } from "./lib.mjs";

/** Materials: hi/base/lo = lit face light → dark, side/side2 = extrusion, glyph + its depth colour. */
export const P = {
  orange: { hi: "#FFA772", base: "#EE6A3B", lo: "#DA552B", side: "#B9431F", side2: "#963314", glyph: "#FFFFFF", gsh: "#B03E1A" },
  amber: { hi: "#FFDC92", base: "#F4AD3D", lo: "#E99A2A", side: "#C47D17", side2: "#A56710", glyph: "#FFFFFF", gsh: "#BC7614" },
  dark: { hi: "#423C4C", base: "#25222C", lo: "#1A171F", side: "#0F0D12", side2: "#060508", glyph: "#F5B04A", gsh: "#8A5716" },
  white: { hi: "#FFFFFF", base: "#F7F2ED", lo: "#ECE3DA", side: "#D6C9BD", side2: "#C2B3A6", glyph: "#E8613C", gsh: "#F0BCA6" },
  peach: { hi: "#FFF3EC", base: "#FCD8C6", lo: "#F6C3AB", side: "#E09F81", side2: "#CB8767", glyph: "#E0552F", gsh: "#E7A385" },
  green: { hi: "#9EE3B8", base: "#3FAF6E", lo: "#2F9A5C", side: "#247A48", side2: "#1A5E37", glyph: "#FFFFFF", gsh: "#1F6E40" },
  blue: { hi: "#AFC7FF", base: "#4F7EE2", lo: "#3E69CC", side: "#2E51A3", side2: "#223F82", glyph: "#FFFFFF", gsh: "#2A4A96" },
  red: { hi: "#FFA3A3", base: "#E45050", lo: "#CF3E3E", side: "#A82D2D", side2: "#862121", glyph: "#FFFFFF", gsh: "#9E2A2A" },
  violet: { hi: "#E2B5E4", base: "#A253A6", lo: "#8E4492", side: "#6E3272", side2: "#552657", glyph: "#FFFFFF", gsh: "#64306A" },
};
const r1 = (v) => +(+v).toFixed(1);

/** Radial gradient (objectBoundingBox). stops: [color, offset, opacity?]. */
export function radial(stops, o = {}) {
  const id = newId("r");
  const s = stops.map(([c, p, op = 1]) => `<stop offset="${p}" stop-color="${c}"${op < 1 ? ` stop-opacity="${op}"` : ""}/>`).join("");
  def(`<radialGradient id="${id}" cx="${o.cx ?? 0.5}" cy="${o.cy ?? 0.5}" r="${o.r ?? 0.5}" fx="${o.fx ?? o.cx ?? 0.5}" fy="${o.fy ?? o.cy ?? 0.5}">${s}</radialGradient>`);
  return `url(#${id})`;
}
const faceFill = (pal) => radial([[pal.hi, 0], [pal.base, 0.55], [pal.lo, 1]], { cx: 0.3, cy: 0.22, r: 0.95 });
const rimStroke = () => grad([["#FFFFFF", 0, 0.9], ["#FFFFFF", 0.45, 0], ["#FFFFFF", 1, 0.15]], "d");

/** Soft contact shadow on the ground. */
export const contact = (cx, cy, rx, ry, op = 0.2) =>
  `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="#3A2216" fill-opacity="${op}" filter="${blurFilter(Math.max(4, ry * 0.55))}"/>`;

const wrap = (svg, o, cx, cy) => {
  const inner = o.rot ? `<g transform="rotate(${o.rot} ${r1(cx)} ${r1(cy)})">${svg}</g>` : svg;
  return o.float ? floatWrap(inner) : inner;
};

/** Extruded icon glyph (stroke icon with a stacked depth), centred box (x, y, size). */
export function glyph3d(name, x, y, size, color, depthColor, o = {}) {
  const sw = o.sw ?? Math.max(2.8, +(size * 0.064).toFixed(1));
  const depth = o.depth ?? Math.max(3, Math.round(size * 0.07));
  let s = "";
  for (let k = depth; k >= 1; k--) s += icon(name, r1(x + k * 0.35), r1(y + k * 0.9), size, depthColor, sw);
  return s + icon(name, x, y, size, color, sw);
}

/**
 * Extruded 3D icon tile, centred on (cx, cy), size s. o: rot, float, groundY, shadow, shadowOp.
 */
export function tile3d(name, cx, cy, s, pal = P.orange, o = {}) {
  const x = cx - s / 2, y = cy - s / 2;
  const r = Math.round(s * 0.27);
  const d = Math.max(6, Math.round(s * 0.1));
  const sh = o.shadow === false ? "" : contact(cx, o.groundY ?? cy + s / 2 + d + s * 0.24, s * 0.42, s * 0.07, o.shadowOp ?? 0.2);
  const gs = Math.round(s * 0.5);
  const body = [
    rect(x, y + d, s, s, { r, fill: grad([[pal.side, 0], [pal.side2, 1]], "v") }),
    rect(x, y, s, s, { r, fill: faceFill(pal) }),
    rect(x + 1.5, y + 1.5, s - 3, s - 3, { r: r - 1.5, stroke: rimStroke(), sw: 2.5 }),
    `<ellipse cx="${r1(x + s * 0.34)}" cy="${r1(y + s * 0.15)}" rx="${r1(s * 0.24)}" ry="${r1(s * 0.06)}" fill="#FFFFFF" fill-opacity="0.45" filter="${blurFilter(Math.max(2, s * 0.025))}"/>`,
    name ? glyph3d(name, cx - gs / 2, cy - gs / 2 - d * 0.15, gs, pal.glyph, pal.gsh) : "",
    o.content ?? "",
  ].join("");
  return sh + wrap(body, { float: o.float ?? true, rot: o.rot }, cx, cy);
}

/**
 * Extruded rounded card (x, y, w, h) with optional content drawn on its face.
 * o: r, d (depth), rot, float, shadow, content (svg string in the card's own coordinates).
 */
export function card3d(x, y, w, h, pal = P.white, o = {}) {
  const r = o.r ?? Math.round(Math.min(w, h) * 0.12);
  const d = o.d ?? Math.max(8, Math.round(Math.min(w, h) * 0.06));
  const cx = x + w / 2, cy = y + h / 2;
  const sh = o.shadow === false ? "" : contact(cx, o.groundY ?? y + h + d + 30, w * 0.42, Math.max(10, w * 0.06), o.shadowOp ?? 0.18);
  const body = [
    rect(x, y + d, w, h, { r, fill: grad([[pal.side, 0], [pal.side2, 1]], "v") }),
    rect(x, y, w, h, { r, fill: o.face ?? faceFill(pal) }),
    rect(x + 1.5, y + 1.5, w - 3, h - 3, { r: Math.max(0, r - 1.5), stroke: rimStroke(), sw: 2.5 }),
    o.content ?? "",
  ].join("");
  return sh + wrap(body, o, cx, cy);
}

/**
 * Extrude any path drawn in a 100 x 100 box: shape at (x, y), size px wide.
 * o: depth, rot, float, shadow, stroke (sw → extrude a stroked path), content, evenodd, gloss.
 */
export function extrude(d, x, y, size, pal = P.orange, o = {}) {
  const k = size / 100;
  const id = newId("x");
  def(`<path id="${id}" d="${d}"${o.evenodd ? ' fill-rule="evenodd"' : ""}/>`);
  const depth = o.depth ?? Math.round(size * 0.09);
  const step = Math.max(1, depth / 16);
  const tf = (dy = 0) => `transform="translate(${r1(x)} ${r1(y + dy)}) scale(${+k.toFixed(4)})"`;
  const paint = (c) => (o.stroke ? `fill="none" stroke="${c}" stroke-width="${r1(o.stroke / k)}" stroke-linecap="round" stroke-linejoin="round"` : `fill="${c}"`);
  let s = "";
  for (let z = depth; z > 0; z -= step) s += `<use xlink:href="#${id}" ${tf(z)} ${paint(z > depth * 0.5 ? pal.side2 : pal.side)}/>`;
  s += `<use xlink:href="#${id}" ${tf()} ${paint(o.face ?? faceFill(pal))}/>`;
  if (!o.stroke) s += `<use xlink:href="#${id}" ${tf()} fill="none" stroke="${rimStroke()}" stroke-width="${r1(2.5 / k)}"/>`;
  if (o.gloss !== false && !o.stroke) {
    const cid = newId("c");
    def(`<clipPath id="${cid}"><use xlink:href="#${id}" ${tf()}/></clipPath>`);
    s += `<g clip-path="url(#${cid})"><ellipse cx="${r1(x + size * (o.gx ?? 0.36))}" cy="${r1(y + size * (o.gy ?? 0.2))}" rx="${r1(size * 0.26)}" ry="${r1(size * 0.08)}" fill="#FFFFFF" fill-opacity="0.42" filter="${blurFilter(Math.max(2, size * 0.025))}"/></g>`;
  }
  s += o.content ?? "";
  const cx = x + size / 2, cy = y + size * (o.cyf ?? 0.5);
  const sh = o.shadow === false ? "" : contact(cx, o.groundY ?? y + size * (o.bottom ?? 1) + depth + size * 0.16, size * 0.4, size * 0.06, o.shadowOp ?? 0.2);
  return sh + wrap(s, o, cx, cy);
}

/** Isometric projection of (x, y, z) around the ground point (cx, cy). */
const C30 = Math.cos(Math.PI / 6), S30 = 0.5;
export const iso = (cx, cy, x, y, z = 0) => [r1(cx + (x - y) * C30), r1(cy + (x + y) * S30 - z)];
const poly = (pts, fill, extra = "") => `<path d="M${pts.map((p) => p.join(" ")).join("L")}Z" fill="${fill}"${extra}/>`;

/**
 * Isometric box: footprint a (x) by b (y), height h, standing on ground point (cx, cy).
 * o: top (svg drawn on the top face, local coords centred at 0,0, in footprint units),
 *    left / right (svg on the front-left / front-right face: local x along the face, y down, centred).
 */
export function isoBox(cx, cy, a, b, h, pal = P.white, o = {}) {
  const A = a / 2, B = b / 2;
  const top = [iso(cx, cy, -A, -B, h), iso(cx, cy, A, -B, h), iso(cx, cy, A, B, h), iso(cx, cy, -A, B, h)];
  const left = [iso(cx, cy, -A, B, 0), iso(cx, cy, A, B, 0), iso(cx, cy, A, B, h), iso(cx, cy, -A, B, h)];
  const right = [iso(cx, cy, A, B, 0), iso(cx, cy, A, -B, 0), iso(cx, cy, A, -B, h), iso(cx, cy, A, B, h)];
  const out = [
    o.shadow === false ? "" : contact(cx + (A - B) * C30 * 0.5, cy + (A + B) * S30 * 0.9, (a + b) * 0.5, (a + b) * 0.16, o.shadowOp ?? 0.16),
    poly(left, grad([[pal.base, 0], [pal.lo, 1]], "v")),
    poly(right, grad([[pal.side, 0], [pal.side2, 1]], "v")),
    poly(top, grad([[pal.hi, 0], [pal.base, 1]], "d")),
    `<path d="M${left[3].join(" ")}L${top[2].join(" ")}L${right[2].join(" ")}" fill="none" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="2" stroke-linejoin="round"/>`,
  ];
  const [tx, ty] = iso(cx, cy, 0, 0, h);
  if (o.top) out.push(`<g transform="matrix(${C30.toFixed(4)} ${S30} ${(-C30).toFixed(4)} ${S30} ${tx} ${ty})">${o.top}</g>`);
  if (o.left) { const [lx, ly] = iso(cx, cy, 0, B, h / 2); out.push(`<g transform="matrix(${C30.toFixed(4)} ${S30} 0 1 ${lx} ${ly})">${o.left}</g>`); }
  if (o.right) { const [rx, ry] = iso(cx, cy, A, 0, h / 2); out.push(`<g transform="matrix(${C30.toFixed(4)} ${-S30} 0 1 ${rx} ${ry})">${o.right}</g>`); }
  const svg = out.join("");
  return o.float ? floatWrap(svg) : svg;
}

/** Cylinder / coin: top face centre (cx, cy), radii rx/ry, thickness t. o: icon, iconColor, top (svg), shadow, float. */
export function coin3d(cx, cy, rx, ry, t, pal = P.amber, o = {}) {
  const side = grad([[pal.side, 0], [pal.lo, 0.3], [pal.base, 0.55], [pal.side2, 1]], "h");
  const out = [
    o.shadow === false ? "" : contact(cx, cy + t + ry * 0.9, rx * 0.95, ry * 0.45, o.shadowOp ?? 0.18),
    `<ellipse cx="${cx}" cy="${r1(cy + t)}" rx="${rx}" ry="${ry}" fill="${side}"/>`,
    rect(cx - rx, cy, rx * 2, t, { fill: side }),
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${grad([[pal.hi, 0], [pal.base, 1]], "d")}"/>`,
    `<ellipse cx="${cx}" cy="${cy}" rx="${r1(rx - 1.5)}" ry="${r1(ry - 1.5)}" fill="none" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="2"/>`,
  ];
  if (o.icon) {
    const s = o.iconSize ?? rx * 0.9;
    out.push(`<g transform="translate(${cx} ${cy}) scale(1 ${+(ry / rx).toFixed(3)})">${icon(o.icon, -s / 2, -s / 2, s, o.iconColor ?? pal.glyph, o.sw ?? Math.max(2.6, s * 0.07))}</g>`);
  }
  if (o.top) out.push(o.top);
  const svg = out.join("");
  return o.float ? floatWrap(svg) : svg;
}

/** Glossy sphere. o: float, shadow, glyph (icon name). */
export function sphere3d(cx, cy, r, pal = P.amber, o = {}) {
  let body =
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${radial([[pal.hi, 0], [pal.base, 0.5], [pal.side, 1]], { cx: 0.38, cy: 0.32, r: 0.72 })}"/>` +
    `<ellipse cx="${r1(cx - r * 0.32)}" cy="${r1(cy - r * 0.4)}" rx="${r1(r * 0.32)}" ry="${r1(r * 0.18)}" fill="#FFFFFF" fill-opacity="0.6" transform="rotate(-30 ${r1(cx - r * 0.32)} ${r1(cy - r * 0.4)})"/>`;
  if (o.glyph) { const s = r * 0.95; body += glyph3d(o.glyph, cx - s / 2, cy - s / 2, s, pal.glyph, pal.gsh); }
  if (o.content) body += o.content;
  const sh = o.shadow === false ? "" : contact(cx, o.groundY ?? cy + r * 2.1, r * 0.8, r * 0.18, 0.14);
  return sh + (o.float === false ? body : floatWrap(body));
}

/** Four-point sparkle that twinkles. */
export const sparkle = (cx, cy, s, color = C.amber) =>
  `<path class="a-glow" style="${phase(0.9)}" d="M${cx} ${cy - s}Q${cx} ${cy} ${cx + s} ${cy}Q${cx} ${cy} ${cx} ${cy + s}Q${cx} ${cy} ${cx - s} ${cy}Q${cx} ${cy} ${cx} ${cy - s}Z" fill="${color}"/>`;

/** Flowing dashed ellipse (orbit). */
export const orbit = (cx, cy, rx, ry, o = {}) => {
  const dash = o.dash ?? "2 12";
  return `<ellipse class="a-flow" style="${flowStyle(dash, 30)}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${o.color ?? C.accent}" stroke-opacity="${o.op ?? 0.45}" stroke-width="${o.sw ?? 2.5}" stroke-linecap="round" stroke-dasharray="${dash}"${o.rot ? ` transform="rotate(${o.rot} ${cx} ${cy})"` : ""}/>`;
};
/** Flowing dashed path. */
export const flowPath = (d, o = {}) => {
  const dash = o.dash ?? "3 12";
  return `<path class="a-flow" style="${flowStyle(dash, 36)}" d="${d}" fill="none" stroke="${o.color ?? C.accent}" stroke-opacity="${o.op ?? 0.6}" stroke-width="${o.sw ?? 3}" stroke-linecap="round" stroke-dasharray="${dash}"/>`;
};

/** Label chip, horizontally centred on cx (or left-aligned with o.left). */
export function label(cx, y, t, o = {}) {
  const opts = { s: 17, dot: o.dot ?? C.accent, icon: o.icon, ic: o.ic };
  if (o.icon) delete opts.dot;
  const w = chip(0, 0, t, opts).w;
  return chip(Math.round(o.left ? cx : cx - w / 2), y, t, { ...opts, shadow: 1 }).svg;
}

/** A tiny QR-like pattern (deterministic). */
export function qr(x, y, size, color = C.ink, seed = 7) {
  const n = 9, c = size / n;
  let s = 0x2f6b ^ seed, out = "";
  const rnd = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const finder = (fx, fy) => rect(x + fx * c, y + fy * c, c * 3, c * 3, { r: c * 0.6, stroke: color, sw: c * 0.8 }) + rect(x + (fx + 1) * c, y + (fy + 1) * c, c, c, { fill: color });
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const inF = (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5);
    if (!inF && rnd() > 0.5) out += rect(x + i * c + c * 0.1, y + j * c + c * 0.1, c * 0.8, c * 0.8, { r: c * 0.2, fill: color });
  }
  return out + finder(0, 0) + finder(6, 0) + finder(0, 6);
}

/** Skeleton text lines. */
export const lines = (x, y, widths, color = "#E7DED6", h = 10, gap = 22) =>
  widths.map((w, i) => rect(x, y + i * gap, w, h, { r: h / 2, fill: color })).join("");

/** Scan band that sweeps down by `dist` px and back. */
export const scanBand = (x, y, w, dist, color = C.accent) => {
  const g = grad([[color, 0, 0], [color, 0.85, 0.35], [color, 1, 0.9]], "v");
  return `<g class="a-scan" style="${phase(0)};--sy:${dist}px"><rect x="${x}" y="${y - 46}" width="${w}" height="46" fill="${g}"/><rect x="${x}" y="${y - 3}" width="${w}" height="4" rx="2" fill="${color}"/></g>`;
};

export { text };

/* ---------- shapes in a 100 x 100 box ---------- */
const starPts = (n, R, r, cx = 50, cy = 52) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    const rr = i % 2 ? r : R;
    return `${r1(cx + rr * Math.cos(a))} ${r1(cy + rr * Math.sin(a))}`;
  });
const gearPath = () => {
  const pts = [];
  for (let i = 0; i < 32; i++) {
    const a = (i * Math.PI * 2) / 32;
    const rr = [48, 48, 38, 38][i % 4];
    pts.push(`${r1(50 + rr * Math.cos(a))} ${r1(50 + rr * Math.sin(a))}`);
  }
  return `M${pts.join("L")}Z M50 34 A16 16 0 1 0 50.01 34Z`;
};
export const SHAPE = {
  star: `M${starPts(5, 50, 22).join("L")}Z`,
  heart: "M50 90C22 70 4 54 4 33C4 17 16 6 30 6C40 6 46 12 50 19C54 12 60 6 70 6C84 6 96 17 96 33C96 54 78 70 50 90Z",
  shield: "M50 4L88 18V46C88 70 72 86 50 96C28 86 12 70 12 46V18Z",
  pin: "M50 97C50 97 14 62 14 37A36 36 0 0 1 86 37C86 62 50 97 50 97Z",
  cloud: "M27 82H76A21 21 0 0 0 80 40.5A30 30 0 0 0 23.5 38A22 22 0 0 0 27 82Z",
  house: "M50 6L95 44H83V93H17V44H5Z",
  bolt: "M60 3L15 57H46L37 97L85 40H54Z",
  bubble: "M18 8H82A14 14 0 0 1 96 22V58A14 14 0 0 1 82 72H46L24 92V72H18A14 14 0 0 1 4 58V22A14 14 0 0 1 18 8Z",
  ticket: "M4 20H96V40A10 10 0 0 0 96 60V80H4V60A10 10 0 0 0 4 40Z",
  leaf: "M90 8C42 6 10 34 12 70C12 80 15 87 20 92C27 70 45 52 66 41C47 56 33 72 27 94C66 99 94 70 90 8Z",
  flame: "M50 3C59 25 84 37 84 63A34 34 0 0 1 16 63C16 46 27 37 34 26C38 39 44 44 51 46C46 30 46 15 50 3Z",
  arrowUp: "M6 80L36 50L52 64L76 40L66 30H96V60L86 50L52 84L36 70L18 92Z",
  bag: "M16 32H84L90 95H10Z",
  bagHandle: "M34 34V25A16 16 0 0 1 66 25V34",
  briefcase: "M14 30H86A10 10 0 0 1 96 40V84A10 10 0 0 1 86 94H14A10 10 0 0 1 4 84V40A10 10 0 0 1 14 30Z",
  briefHandle: "M34 30V18A8 8 0 0 1 42 10H58A8 8 0 0 1 66 18V30",
  carBody: "M4 72V58C4 51 8 47 15 46L30 43L43 27C46 23 51 21 57 21H74C80 21 85 24 88 28L97 43C100 45 100 49 100 54V72Z",
  dome: "M10 64A40 40 0 0 1 90 64Z",
  trophy: "M22 8H78V30C78 52 66 64 50 64C34 64 22 52 22 30Z",
  play: "M30 14C30 9 35 6 40 9L84 44C88 47 88 53 84 56L40 91C35 94 30 91 30 86Z",
  ring: "M50 4A46 46 0 1 1 49.99 4ZM50 26A24 24 0 1 0 50.01 26Z",
  thickRing: "M50 4A46 46 0 1 1 49.99 4ZM50 18A32 32 0 1 0 50.01 18Z",
  triangle: "M50 6C54 6 57 8 59 12L95 80C99 87 94 94 86 94H14C6 94 1 87 5 80L41 12C43 8 46 6 50 6Z",
  gear: gearPath(),
  seated: "M50 30C66 30 73 44 73 60L88 76C93 81 90 90 82 90H18C10 90 7 81 12 76L27 60C27 44 34 30 50 30Z",
  shoulders: "M8 96C8 70 26 56 50 56C74 56 92 70 92 96Z",
  bracket: "M6 34V16A10 10 0 0 1 16 6H34",
  droplet: "M50 4C50 4 84 44 84 64A34 34 0 0 1 16 64C16 44 50 4 50 4Z",
  headband: "M14 70V52A36 36 0 0 1 86 52V70",
  mat: "M6 30H94V70H6Z",
  hex: `M${starPts(6, 48, 48, 50, 50).filter((_, i) => i % 2 === 0).join("L")}Z`,
};
