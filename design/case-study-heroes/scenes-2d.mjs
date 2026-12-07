/*
 * Option 3: one single-piece flat 2D illustration per case study (same order and slugs).
 * Everything sits on one organic backdrop shape; no floating cards, labels or depth.
 * Transparent outside the shape.
 */
import { C, rect, circle, path, icon, text, floatWrap } from "./lib.mjs";
import { SHAPE, qr, lines, flowPath, scanBand, sparkle } from "./lib3d.mjs";

const O = C.accent, O2 = C.accent2, A = C.amber, INK = C.ink, W = "#FFFFFF", G = "#3FAF6E", RED = "#E45050";
const NONE = { none: true };

/** Smooth organic blob (seeded), closed Catmull-Rom through n points. */
function blob(cx, cy, r, seed, fill) {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const n = 9;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const rr = r * (0.9 + rnd() * 0.16);
    return [cx + rr * Math.cos(a), cy + rr * 0.94 * Math.sin(a)];
  });
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1.map((v) => v.toFixed(1)).join(" ")} ${c2.map((v) => v.toFixed(1)).join(" ")} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `<path d="${d}Z" fill="${fill}"/>`;
}
/** A SHAPE path (100 x 100 box) placed at (x, y), size px, flat fill. */
const shape = (name, x, y, size, fill, o = {}) => {
  const k = size / 100;
  const t = `translate(${o.flip ? x + size : x} ${y}) scale(${o.flip ? -k : k} ${k})`;
  const rot = o.rot ? `rotate(${o.rot} ${o.rcx ?? x + size / 2} ${o.rcy ?? y + size / 2}) ` : "";
  return `<path d="${SHAPE[name]}" transform="${rot}${t}" fill="${o.stroke ? "none" : fill}"${o.stroke ? ` stroke="${fill}" stroke-width="${o.stroke}" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"` : ""}${o.evenodd ? ' fill-rule="evenodd"' : ""}/>`;
};
const ground = (cx, y, rx) => `<ellipse cx="${cx}" cy="${y}" rx="${rx}" ry="${Math.round(rx * 0.1)}" fill="${INK}" fill-opacity="0.08"/>`;
const badge = (cx, cy, r, fill, ic, color = W) => floatWrap(circle(cx, cy, r, { fill }) + `<circle cx="${cx}" cy="${cy}" r="${r - 6}" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2"/>` + icon(ic, cx - r * 0.5, cy - r * 0.5, r, color, Math.max(2.6, r * 0.07)));
const arcs = (cx, cy, dir, color, n = 3) =>
  Array.from({ length: n }, (_, i) => {
    const r = 40 + i * 34;
    const a = (dir > 0 ? "" : "-");
    return `<path class="a-glow" style="--ph:-${(i * 0.4).toFixed(1)}s" d="M${cx + dir * r * 0.5} ${cy - r * 0.87}A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${cx + dir * r * 0.5} ${cy + r * 0.87}" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-opacity="${0.9 - i * 0.22}"/>`.replace(a, a);
  }).join("");
const confetti = (items) => items.map(([x, y, c, r]) => rect(x, y, 22, 10, { r: 4, fill: c, rot: r })).join("");

/* 1 · AI agent: a friendly voice-agent robot with a headset */
function aiAgent() {
  return [
    blob(620, 520, 410, 1, "#FDE6DA"),
    ground(620, 790, 230),
    arcs(330, 470, -1, O2), arcs(910, 470, 1, O2),
    path("M405 480C405 205 835 205 835 480", { stroke: INK, sw: 22 }),
    path("M620 300V228", { stroke: INK, sw: 10 }),
    `<circle cx="620" cy="214" r="22" fill="${A}" class="a-blink" style="--ph:0s"/>`,
    rect(500, 615, 240, 150, { r: 40, fill: O2 }),
    rect(560, 665, 120, 44, { r: 22, fill: W, fo: 0.25 }),
    rect(430, 300, 380, 330, { r: 96, fill: O }),
    rect(482, 362, 276, 200, { r: 60, fill: INK }),
    rect(548, 420, 40, 60, { r: 20, fill: A }), rect(652, 420, 40, 60, { r: 20, fill: A }),
    path("M575 512Q620 548 665 512", { stroke: A, sw: 10 }),
    rect(378, 420, 62, 136, { r: 30, fill: INK }), rect(800, 420, 62, 136, { r: 30, fill: INK }),
    path("M410 556C410 640 470 676 540 676", { stroke: INK, sw: 10 }),
    circle(552, 676, 18, { fill: A }),
    badge(820, 300, 58, G, "phone"),
    sparkle(360, 300, 16, A), sparkle(900, 640, 12, O),
  ];
}

/* 2 · Real estate on Azure: a home under a cloud */
function realEstate() {
  return [
    blob(620, 520, 410, 2, "#E5ECFB"),
    rect(250, 700, 740, 44, { r: 22, fill: "#BFE3CB" }),
    `<ellipse cx="315" cy="560" rx="74" ry="86" fill="#7CC79B"/>`, rect(306, 610, 18, 100, { r: 6, fill: "#8A5A3C" }),
    rect(735, 320, 44, 110, { fill: O2 }),
    rect(430, 452, 380, 258, { fill: W }),
    path("M390 476L620 288L850 476Z", { fill: O }),
    path("M390 476L850 476L850 494L390 494Z", { fill: "#C9502C" }),
    rect(583, 586, 74, 124, { r: 10, fill: O2 }), circle(642, 650, 6, { fill: W }),
    rect(462, 530, 92, 80, { r: 8, fill: "#BFD3FF" }), path("M508 530V610M462 570H554", { stroke: W, sw: 5 }),
    rect(686, 530, 92, 80, { r: 8, fill: "#BFD3FF" }), path("M732 530V610M686 570H778", { stroke: W, sw: 5 }),
    rect(892, 560, 12, 150, { fill: INK }),
    floatWrap(rect(842, 510, 112, 74, { r: 12, fill: A }) + icon("key", 878, 527, 40, W, 3)),
    floatWrap(shape("cloud", 640, 140, 260, W) + icon("cloud", 740, 222, 60, C.blue, 3.2)),
    sparkle(470, 250, 14, A), sparkle(980, 420, 12, O),
  ];
}

/* 3 · Food ordering: a serving cloche with a ticket */
function foodOrdering() {
  return [
    blob(620, 520, 410, 3, "#FDE3D3"),
    ground(620, 770, 320),
    `<ellipse cx="620" cy="700" rx="320" ry="54" fill="${W}"/><ellipse cx="620" cy="694" rx="250" ry="34" fill="#F3ECE6"/>`,
    path("M370 690A250 250 0 0 1 870 690Z", { fill: O }),
    path("M430 640A190 190 0 0 1 560 470", { stroke: W, sw: 12, so: 0.45 }),
    rect(600, 410, 40, 40, { r: 8, fill: O2 }), circle(620, 404, 26, { fill: O2 }),
    ...[540, 620, 700].map((x, i) => `<path class="a-glow" style="--ph:-${i * 0.6}s" d="M${x} 370C${x - 20} 340 ${x + 20} 320 ${x} 290" fill="none" stroke="${O2}" stroke-width="9" stroke-linecap="round" stroke-opacity="0.7"/>`),
    floatWrap(`<g transform="rotate(8 880 560)">` + rect(800, 450, 170, 230, { r: 16, fill: W, stroke: "#EADFD5", sw: 2 }) + text(822, 494, "ORDER", { s: 16, mono: true, fill: O }) + lines(822, 516, [120, 90, 110], "#E9DFD6", 10, 24) + circle(840, 640, 16, { fill: G }) + path("M832 640l6 6 10 -12", { stroke: W, sw: 3.5 }) + rect(866, 634, 80, 12, { r: 6, fill: "#E9DFD6" }) + `</g>`),
    badge(380, 480, 52, INK, "bag", A),
    sparkle(870, 300, 14, A), sparkle(330, 640, 12, O),
  ];
}

/* 4 · Event ticketing: a calendar with a ticket tucked in front */
function eventTicketing() {
  const cells = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const x = 418 + c * 84, y = 420 + r * 70, hot = r === 1 && c === 2;
    cells.push(hot ? circle(x + 26, y + 22, 28, { fill: O }) + icon("star", x + 12, y + 8, 28, W, 2.8) : rect(x + 6, y + 6, 40, 34, { r: 9, fill: "#F4EDE7" }));
  }
  return [
    blob(620, 520, 410, 4, "#F3E6F4"),
    ground(620, 790, 260),
    rect(380, 260, 400, 440, { r: 36, fill: W }),
    `<path d="M416 260H744A36 36 0 0 1 780 296V380H380V296A36 36 0 0 1 416 260Z" fill="${O}"/>`,
    text(580, 338, "EVENT DAY", { s: 22, mono: true, w: 700, fill: W, anchor: "middle" }),
    rect(452, 226, 24, 72, { r: 12, fill: INK }), rect(684, 226, 24, 72, { r: 12, fill: INK }),
    cells.join(""),
    `<g transform="rotate(-9 800 640)">` + shape("ticket", 600, 520, 400, A) + `<path d="M890 616V824" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="8 8"/>` + text(640, 682, "ADMIT ONE", { s: 24, mono: true, w: 700, fill: W }) + lines(640, 708, [170, 120], "#FFE2B0", 10, 24) + qr(906, 690, 62, INK, 2) + `</g>`,
    confetti([[300, 330, O, 20], [880, 260, C.violet, -30], [940, 470, A, 40], [320, 610, C.violet, -15], [520, 190, A, 30]]),
    sparkle(860, 360, 14, O),
  ];
}

/* 5 · Sustainability DevOps: a sprout growing from a laptop, CI/CD loop behind */
function sustainability() {
  const inf = "M620 300C560 220 420 220 420 300C420 380 560 380 620 300C680 220 820 220 820 300C820 380 680 380 620 300Z";
  return [
    blob(620, 520, 410, 5, "#E3F2E8"),
    path(inf, { stroke: "#A7D9B8", sw: 26 }),
    flowPath(inf, { color: W, op: 0.9, sw: 6, dash: "4 18" }),
    ground(620, 760, 300),
    rect(400, 420, 440, 280, { r: 26, fill: INK }), rect(424, 444, 392, 232, { r: 12, fill: "#F7FBF7" }),
    path("M350 712H890L858 744H382Z", { fill: "#CFC6BE" }), rect(560, 700, 120, 12, { r: 6, fill: "#B8AEA5" }),
    ...[[460, 70], [500, 110], [540, 50], [700, 90], [740, 130], [780, 60]].map(([x, h]) => rect(x, 650 - h, 26, h, { r: 6, fill: x < 600 ? "#CDEBD6" : "#A7D9B8" })),
    path("M620 650V500", { stroke: G, sw: 10 }),
    shape("leaf", 620, 400, 130, G),
    shape("leaf", 532, 452, 110, "#62C28A", { flip: true }),
    floatWrap(shape("gear", 812, 386, 96, A, { evenodd: true })),
    sparkle(380, 470, 14, A), sparkle(870, 600, 12, G),
  ];
}

/* 6 · Blockchain EdTech: a cap on a chain of blocks */
function blockchain() {
  const hex = (cx, cy, fill, ic, color = W) => shape("hex", cx - 100, cy - 100, 200, fill) + icon(ic, cx - 34, cy - 34, 68, color, 3.4);
  return [
    blob(620, 520, 410, 6, "#FBEFD9"),
    ground(620, 790, 300),
    path("M360 540L620 470L880 540", { stroke: INK, sw: 14, so: 0.2 }),
    `<ellipse cx="490" cy="505" rx="34" ry="18" transform="rotate(-15 490 505)" fill="none" stroke="${A}" stroke-width="10"/><ellipse cx="750" cy="505" rx="34" ry="18" transform="rotate(15 750 505)" fill="none" stroke="${A}" stroke-width="10"/>`,
    hex(360, 540, O, "coin"), hex(880, 540, A, "shieldCheck"), hex(620, 470, INK, "book", A),
    path("M620 220L760 268L620 316L480 268Z", { fill: INK }),
    path("M556 296V340C556 360 684 360 684 340V296L620 318Z", { fill: "#3B3644" }),
    path("M740 275V340", { stroke: A, sw: 6 }), circle(740, 348, 12, { fill: A }),
    ...[0, 1, 2].map((i) => `<ellipse cx="620" cy="${730 - i * 22}" rx="78" ry="22" fill="${i % 2 ? "#E99A2A" : A}"/>`).join(""),
    sparkle(400, 330, 14, O), sparkle(860, 330, 12, A),
  ];
}

/* 7 · Knowledge assistant: an open book under a magnifier */
function knowledge() {
  return [
    blob(620, 520, 410, 7, "#FBE9DF"),
    ground(620, 760, 300),
    path("M620 690C540 650 430 650 340 670V420C430 400 540 400 620 440Z", { fill: "#C9502C" }),
    path("M620 690C700 650 810 650 900 670V420C810 400 700 400 620 440Z", { fill: "#C9502C" }),
    path("M620 670C540 630 440 630 360 650V400C440 380 540 380 620 420Z", { fill: W }),
    path("M620 670C700 630 800 630 880 650V400C800 380 700 380 620 420Z", { fill: "#FFF8F2" }),
    path("M620 420V670", { stroke: "#EADFD5", sw: 4 }),
    ...[0, 1, 2, 3, 4].map((i) => path(`M400 ${450 + i * 36}C460 ${440 + i * 36} 540 ${440 + i * 36} 590 ${455 + i * 36}`, { stroke: "#E9DFD6", sw: 9 })),
    path("M836 520L930 614", { stroke: INK, sw: 30 }),
    circle(770, 450, 112, { fill: W, fo: 0.55, stroke: INK, sw: 26 }),
    icon("sparkles", 730, 410, 80, O, 3.6),
    floatWrap(shape("bubble", 330, 230, 170, O) + lines(362, 268, [90, 60], "#FFD1BD", 10, 22)),
    sparkle(930, 330, 14, A),
  ];
}

/* 8 · Review management: a speech bubble full of stars */
function reviews() {
  const star = (x, y, s, f) => `<path d="${SHAPE.star}" fill="${f}" transform="translate(${x} ${y}) scale(${s / 100})"/>`;
  return [
    blob(620, 520, 410, 8, "#FCEBCF"),
    ground(620, 800, 280),
    shape("bubble", 330, 230, 560, W),
    ...[0, 1, 2, 3, 4].map((i) => star(392 + i * 88, 330, 72, i < 4 ? A : "#F3E4C8")),
    lines(400, 450, [400, 300], "#EFE4D8", 14, 34),
    floatWrap(shape("bubble", 700, 560, 230, O) + icon("thumb", 765, 604, 72, W, 3.4)),
    circle(360, 720, 58, { fill: INK }), icon("user", 334, 694, 52, A, 3),
    shape("heart", 860, 210, 90, RED),
    sparkle(300, 420, 14, O), sparkle(940, 480, 12, A),
  ];
}

/* 9 · Asset management: an allocation donut, coins and a rising arrow */
function assets() {
  const cx = 560, cy = 500, r = 170, L = 2 * Math.PI * r;
  const seg = (from, len, color) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="74" stroke-dasharray="${(L * len).toFixed(1)} ${L.toFixed(1)}" stroke-dashoffset="${(-L * from).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
  return [
    blob(620, 520, 410, 9, "#FDE5D6"),
    ground(620, 790, 300),
    seg(0, 0.45, O), seg(0.45, 0.3, A), seg(0.75, 0.25, INK),
    circle(cx, cy, 96, { fill: W }), icon("trend", cx - 36, cy - 36, 72, O, 3.6),
    ...[0, 1, 2, 3, 4].map((i) => `<ellipse cx="830" cy="${720 - i * 26}" rx="84" ry="24" fill="${i % 2 ? "#E99A2A" : A}"/>`).join(""),
    `<ellipse cx="830" cy="616" rx="84" ry="24" fill="#FFD27A"/>`, icon("coin", 810, 604, 40, "#B87A16", 3),
    floatWrap(shape("arrowUp", 690, 190, 250, O2)),
    sparkle(350, 300, 14, A), sparkle(950, 450, 12, O),
  ];
}

/* 10 · Calorie counter: an apple inside a daily-goal ring */
function calorie() {
  const L = 2 * Math.PI * 290;
  return [
    blob(620, 520, 410, 10, "#E3F2E8"),
    `<circle cx="620" cy="510" r="290" fill="none" stroke="#CFEAD8" stroke-width="28"/>`,
    `<circle cx="620" cy="510" r="290" fill="none" stroke="${G}" stroke-width="28" stroke-linecap="round" stroke-dasharray="${(L * 0.72).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 620 510)"/>`,
    path("M620 380C560 336 450 352 440 470C430 600 530 702 592 694C606 692 612 684 620 684C628 684 634 692 648 694C710 702 810 600 800 470C790 352 680 336 620 380Z", { fill: RED }),
    `<ellipse cx="530" cy="470" rx="34" ry="62" transform="rotate(20 530 470)" fill="#FFFFFF" fill-opacity="0.35"/>`,
    rect(612, 300, 16, 80, { r: 8, fill: "#8A5A3C" }),
    shape("leaf", 630, 280, 100, G),
    badge(850, 300, 54, A, "flame"),
    rect(560, 760, 120, 40, { r: 20, fill: G }), text(620, 787, "72%", { s: 20, w: 800, fill: W, anchor: "middle" }),
    sparkle(360, 330, 14, A),
  ];
}

/* 11 · Drowsy driving: a steering wheel watched by a sleepy eye */
function drowsy() {
  return [
    blob(620, 520, 410, 11, "#F1E8F5"),
    `<circle cx="620" cy="620" r="210" fill="none" stroke="${INK}" stroke-width="44"/>`,
    path("M420 620H540M700 620H820M620 680V820", { stroke: INK, sw: 40, cap: "butt" }),
    circle(620, 640, 72, { fill: INK }), circle(620, 640, 34, { fill: O }),
    path("M460 300Q620 160 780 300Q620 440 460 300Z", { fill: W, stroke: INK, sw: 8 }),
    circle(620, 306, 46, { fill: INK }), circle(636, 292, 12, { fill: W }),
    path("M458 302Q620 160 782 302Z", { fill: O }),
    path("M480 314L462 340M540 336L530 364M620 344V372M700 336L710 364M760 314L778 340", { stroke: INK, sw: 6 }),
    `<g class="a-glow" style="--ph:0s">${text(850, 220, "Z", { s: 56, w: 800, fill: A })}${text(900, 176, "z", { s: 40, w: 800, fill: A })}</g>`,
    floatWrap(shape("triangle", 830, 370, 110, RED) + text(885, 455, "!", { s: 56, w: 800, fill: W, anchor: "middle" })),
    sparkle(360, 420, 14, O),
  ];
}

/* 12 · Decentralized advertising: a megaphone fed by a peer network */
function adPlatform() {
  const nodes = [[310, 300], [410, 240], [460, 340], [350, 400], [520, 260]];
  return [
    blob(620, 520, 410, 12, "#FDE9DE"),
    ground(640, 780, 280),
    path(`M${nodes[0]}L${nodes[1]}L${nodes[2]}L${nodes[3]}L${nodes[0]}M${nodes[1]}L${nodes[4]}L${nodes[2]}`, { stroke: INK, sw: 4, so: 0.35 }),
    ...nodes.map(([x, y], i) => circle(x, y, i === 2 ? 22 : 16, { fill: i % 2 ? A : INK })),
    flowPath("M460 340C500 380 520 420 520 460", { op: 0.6 }),
    rect(420, 450, 70, 130, { r: 18, fill: INK }),
    path("M480 455L810 330V700L480 575Z", { fill: O }),
    `<ellipse cx="810" cy="515" rx="44" ry="185" fill="${O2}"/><ellipse cx="814" cy="515" rx="22" ry="120" fill="#C9502C"/>`,
    path("M540 585L580 720H640L610 590", { fill: INK }),
    arcs(880, 515, 1, A),
    badge(640, 420, 40, W, "target", O),
    sparkle(940, 300, 14, O),
  ];
}

/* 13 · Call quality: a QA gauge over a call */
function callQuality() {
  const cx = 620, cy = 590, r = 250;
  const arc = (a0, a1, color) => {
    const p = (a) => [cx + r * Math.cos(Math.PI + a * Math.PI), cy + r * Math.sin(Math.PI + a * Math.PI)].map((v) => v.toFixed(1)).join(" ");
    return `<path d="M${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}" fill="none" stroke="${color}" stroke-width="56"/>`;
  };
  const needle = 0.78;
  const nx = cx + (r - 70) * Math.cos(Math.PI + needle * Math.PI), ny = cy + (r - 70) * Math.sin(Math.PI + needle * Math.PI);
  return [
    blob(620, 520, 410, 13, "#FDE5D6"),
    arc(0, 0.33, "#F3B6A0"), arc(0.335, 0.66, A), arc(0.665, 1, G),
    ...Array.from({ length: 11 }, (_, i) => { const a = Math.PI + (i / 10) * Math.PI; return path(`M${(cx + (r - 50) * Math.cos(a)).toFixed(1)} ${(cy + (r - 50) * Math.sin(a)).toFixed(1)}L${(cx + (r - 70) * Math.cos(a)).toFixed(1)} ${(cy + (r - 70) * Math.sin(a)).toFixed(1)}`, { stroke: INK, sw: 4, so: 0.4 }); }),
    path(`M${cx} ${cy}L${nx.toFixed(1)} ${ny.toFixed(1)}`, { stroke: INK, sw: 14 }),
    circle(cx, cy, 34, { fill: INK }),
    circle(cx, cy + 170, 86, { fill: O }), icon("phone", cx - 46, cy + 124, 92, W, 3.6),
    text(cx, cy - 110, "QA SCORE", { s: 20, mono: true, w: 700, fill: INK, anchor: "middle" }),
    arcs(cx + 120, cy + 170, 1, O2, 2), arcs(cx - 120, cy + 170, -1, O2, 2),
    sparkle(360, 320, 14, A), sparkle(890, 330, 12, O),
  ];
}

/* 14 · Yoga instructor: a meditating figure in a sun */
function yoga() {
  return [
    blob(620, 520, 410, 14, "#F1E8F5"),
    circle(620, 450, 240, { fill: "#FFE3C2" }),
    rect(330, 700, 580, 34, { r: 17, fill: "#E9B9A2" }),
    shape("seated", 440, 330, 360, O),
    path("M540 520C500 600 520 650 600 660M700 520C740 600 720 650 640 660", { stroke: O2, sw: 26 }),
    circle(620, 380, 52, { fill: O }),
    ...[[620, 466], [560, 540], [680, 540], [540, 650], [700, 650]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#FFFFFF" stroke="${C.violet}" stroke-width="4"/>`),
    `<circle cx="620" cy="380" r="80" fill="none" stroke="${C.violet}" stroke-width="4" stroke-dasharray="4 12" class="a-glow" style="--ph:0s"/>`,
    shape("leaf", 300, 600, 110, "#62C28A", { rot: -30 }), shape("leaf", 940, 600, 110, "#62C28A", { flip: true, rot: 30 }),
    badge(880, 300, 50, INK, "play", A),
    sparkle(380, 300, 14, C.violet),
  ];
}

/* 15 · Job recommendations: a briefcase with a matched profile */
function jobs() {
  return [
    blob(620, 520, 410, 15, "#FBEFD9"),
    ground(620, 790, 300),
    shape("briefHandle", 330, 330, 420, INK, { stroke: 14 }),
    shape("briefcase", 330, 330, 420, INK),
    rect(330 + 41 * 4.2, 330 + 52 * 4.2, 72, 42, { r: 10, fill: A }),
    path(`M${330 + 4 * 4.2} ${330 + 58 * 4.2}H${330 + 96 * 4.2}`, { stroke: "#3B3644", sw: 6 }),
    `<g transform="rotate(6 790 500)">` + rect(660, 330, 260, 340, { r: 26, fill: W, stroke: "#EADFD5", sw: 2 }) +
      circle(720, 400, 36, { fill: C.soft }) + icon("user", 700, 380, 40, O, 3) + lines(772, 386, [110, 70], "#E9DFD6", 10, 22) +
      `<circle cx="790" cy="540" r="58" fill="none" stroke="#F1E9E1" stroke-width="14"/><circle cx="790" cy="540" r="58" fill="none" stroke="${G}" stroke-width="14" stroke-linecap="round" stroke-dasharray="330 365" transform="rotate(-90 790 540)"/>` +
      icon("check", 768, 518, 44, G, 4) + `</g>`,
    path("M900 330L960 390", { stroke: O, sw: 22 }),
    circle(860, 290, 64, { fill: W, fo: 0.5, stroke: O, sw: 18 }),
    sparkle(360, 280, 14, O), sparkle(960, 560, 12, A),
  ];
}

/* 16 · Question generator: a clipboard checklist with a question bubble */
function questions() {
  const row = (y, done) => (done ? circle(522, y + 13, 16, { fill: G }) + path(`M514 ${y + 13}l6 6 10 -12`, { stroke: W, sw: 3.5 }) : circle(522, y + 13, 15, { fill: W, stroke: "#D9CEC4", sw: 3 })) + rect(552, y + 7, done ? 180 : 150, 12, { r: 6, fill: "#E9DFD6" });
  return [
    blob(620, 520, 410, 16, "#FDE9DE"),
    ground(620, 790, 260),
    rect(430, 260, 380, 500, { r: 32, fill: "#C98B5E" }),
    rect(460, 310, 320, 420, { r: 16, fill: W }),
    rect(556, 236, 128, 56, { r: 16, fill: INK }), circle(620, 250, 10, { fill: "#C98B5E" }),
    text(490, 370, "QUESTION SET", { s: 17, mono: true, w: 700, fill: O }),
    row(410, true), row(480, true), row(550, true), row(620, false),
    floatWrap(circle(390, 310, 84, { fill: O }) + text(390, 348, "?", { s: 110, w: 800, fill: W, anchor: "middle" })),
    `<g transform="rotate(35 860 560)">` + rect(840, 400, 40, 260, { r: 8, fill: A }) + path("M840 660L860 704L880 660Z", { fill: "#FBE3C0" }) + path("M853 690L860 704L867 690Z", { fill: INK }) + rect(840, 400, 40, 34, { r: 8, fill: O }) + `</g>`,
    sparkle(900, 300, 14, A),
  ];
}

/* 17 · Skill evaluation: a medal above rising results */
function skillEval() {
  return [
    blob(620, 520, 410, 17, "#FDE5D6"),
    rect(390, 580, 150, 180, { r: 14, fill: "#F3B6A0" }), text(465, 690, "2", { s: 60, w: 800, fill: W, anchor: "middle" }),
    rect(545, 490, 150, 270, { r: 14, fill: O }), text(620, 640, "1", { s: 72, w: 800, fill: W, anchor: "middle" }),
    rect(700, 640, 150, 120, { r: 14, fill: A }), text(775, 720, "3", { s: 52, w: 800, fill: W, anchor: "middle" }),
    rect(360, 756, 520, 16, { r: 8, fill: INK, fo: 0.12 }),
    path("M560 220L620 330L680 220Z", { fill: INK }), path("M520 220L590 360L620 330L560 220Z", { fill: O2 }), path("M720 220L650 360L620 330L680 220Z", { fill: O2 }),
    floatWrap(circle(620, 380, 86, { fill: A }) + circle(620, 380, 64, { fill: "none", stroke: W, sw: 4, so: 0.7 }) + `<path d="${SHAPE.star}" fill="#FFFFFF" transform="translate(586 344) scale(0.68)"/>`),
    badge(360, 420, 46, INK, "cap", A), badge(880, 470, 44, W, "briefcase", O),
    sparkle(860, 300, 14, A),
  ];
}

/* 18 · Facial recognition attendance: a face in the scan frame */
function attendance() {
  const c = (x, y, dx, dy) => path(`M${x} ${y + dy * 60}V${y}H${x + dx * 60}`, { stroke: O, sw: 12 });
  return [
    blob(620, 520, 410, 18, "#E5ECFB"),
    path("M400 790C400 650 840 650 840 790Z", { fill: O }),
    rect(585, 600, 70, 70, { fill: "#F2BFA6" }),
    circle(620, 470, 150, { fill: "#FAD3C0" }),
    path("M470 450C470 330 560 300 620 300C700 300 772 340 772 450C740 400 680 380 620 392C560 404 500 400 470 450Z", { fill: INK }),
    circle(568, 480, 12, { fill: INK }), circle(672, 480, 12, { fill: INK }),
    path("M580 548Q620 576 660 548", { stroke: INK, sw: 8 }),
    c(430, 290, 1, 1), c(810, 290, -1, 1), c(430, 650, 1, -1), c(810, 650, -1, -1),
    scanBand(440, 320, 360, 300, O),
    badge(820, 640, 50, G, "check"),
    badge(400, 660, 44, W, "clock", O),
    sparkle(900, 330, 14, A),
  ];
}

/* 19 · AWS DevOps: a cloud feeding a server tower */
function awsDevops() {
  const unit = (y, i) => rect(500, y, 240, 74, { r: 14, fill: INK }) + `<circle cx="530" cy="${y + 37}" r="9" fill="${G}" class="a-blink" style="--ph:-${i * 0.3}s"/>` + circle(558, y + 37, 9, { fill: A }) + rect(590, y + 31, 120, 12, { r: 6, fill: "#3B3644" });
  return [
    blob(620, 520, 410, 19, "#FBEFD9"),
    ground(620, 790, 220),
    flowPath("M560 440V520", { op: 0.7 }), flowPath("M680 440V520", { op: 0.7 }),
    unit(520, 0), unit(604, 1), unit(688, 2),
    shape("cloud", 390, 150, 460, W),
    text(620, 400, "AWS", { s: 78, w: 800, fill: O, anchor: "middle", ls: -0.02 }),
    floatWrap(shape("gear", 330, 560, 120, A, { evenodd: true })),
    badge(880, 600, 46, INK, "terminal", A),
    sparkle(360, 320, 14, O), sparkle(900, 300, 12, A),
  ];
}

/* 20 · Android DevOps: the robot with its build tools */
function androidDevops() {
  const g = "#3DBE7A";
  return [
    blob(620, 520, 410, 20, "#E3F2E8"),
    ground(620, 790, 220),
    path("M540 250L510 200M700 250L730 200", { stroke: g, sw: 10 }),
    path("M480 360A140 140 0 0 1 760 360Z", { fill: g }),
    circle(565, 310, 14, { fill: W }), circle(675, 310, 14, { fill: W }),
    `<path d="M480 380H760V600A30 30 0 0 1 730 630H510A30 30 0 0 1 480 600Z" fill="${g}"/>`,
    rect(410, 390, 54, 180, { r: 27, fill: g }), rect(776, 390, 54, 180, { r: 27, fill: g }),
    rect(540, 610, 56, 140, { r: 28, fill: g }), rect(644, 610, 56, 140, { r: 28, fill: g }),
    rect(560, 450, 120, 80, { r: 16, fill: W, fo: 0.25 }), icon("code", 590, 460, 60, W, 3.4),
    floatWrap(shape("gear", 820, 260, 110, A, { evenodd: true })),
    badge(370, 300, 48, O, "rocket"),
    badge(860, 640, 42, INK, "check", A),
    sparkle(360, 620, 12, A),
  ];
}

/* 21 · Screen damage detection: a cracked phone under a magnifier */
function screenDamage() {
  const ix = 620, iy = 460;
  const cr = [[ix, iy, ix - 90, iy - 120, ix - 120, iy - 210], [ix, iy, ix + 100, iy - 70, ix + 130, iy - 170], [ix, iy, ix + 70, iy + 130, ix + 110, iy + 290], [ix, iy, ix - 80, iy + 90, ix - 130, iy + 150]];
  return [
    blob(620, 520, 410, 21, "#F1E8F5"),
    ground(620, 870, 200),
    rect(450, 200, 340, 640, { r: 52, fill: INK }),
    rect(472, 222, 296, 596, { r: 38, fill: "#2C2833" }),
    rect(570, 236, 100, 24, { r: 12, fill: INK }),
    path(cr.map((c) => `M${c.slice(0, 2).join(" ")}L${c.slice(2).join(" ")}`).join(""), { stroke: W, sw: 3, so: 0.85 }),
    scanBand(472, 300, 296, 440, A),
    path("M800 560L880 640", { stroke: O, sw: 26 }),
    circle(740, 500, 100, { fill: W, fo: 0.18, stroke: O, sw: 22 }),
    badge(460, 760, 56, G, "shieldCheck"),
    floatWrap(shape("triangle", 330, 330, 110, RED) + text(385, 415, "!", { s: 56, w: 800, fill: W, anchor: "middle" })),
    sparkle(900, 330, 14, A),
  ];
}

export const SCENES_2D = {
  "ai-agent-operations-automation": { draw: aiAgent, stage: NONE },
  "cloud-native-real-estate-platform-development": { draw: realEstate, stage: NONE },
  "food-ordering-platform-development": { draw: foodOrdering, stage: NONE },
  "enterprise-event-management-platform": { draw: eventTicketing, stage: NONE },
  "devops-automation-multi-tenant-sustainability-platform": { draw: sustainability, stage: NONE },
  "blockchain-powered-edtech-marketplace": { draw: blockchain, stage: NONE },
  "enterprise-ai-knowledge-assistant-platform": { draw: knowledge, stage: NONE },
  "ai-powered-review-management": { draw: reviews, stage: NONE },
  "ai-powered-asset-management-platform": { draw: assets, stage: NONE },
  "ai-powered-calorie-counter-app": { draw: calorie, stage: NONE },
  "ai-powered-drowsy-driving-detection-system": { draw: drowsy, stage: NONE },
  "decentralized-advertising-platform": { draw: adPlatform, stage: NONE },
  "ai-automated-call-quality-monitoring": { draw: callQuality, stage: NONE },
  "ai-powered-personal-yoga-instructor-app": { draw: yoga, stage: NONE },
  "ai-job-recommendation-system": { draw: jobs, stage: NONE },
  "ai-skill-assessment-question-generator": { draw: questions, stage: NONE },
  "ai-skill-evaluation-schools-offices": { draw: skillEval, stage: NONE },
  "ai-facial-recognition-attendance-system": { draw: attendance, stage: NONE },
  "aws-devops-infrastructure-automation": { draw: awsDevops, stage: NONE },
  "android-devops-automation": { draw: androidDevops, stage: NONE },
  "ai-powered-screen-damage-detection": { draw: screenDamage, stage: NONE },
};
