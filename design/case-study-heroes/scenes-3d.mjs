/*
 * Option 2: a distinct 3D scene per case study (same order and slugs as option 1).
 * Each has its own hero object, layout and stage tint; small pieces float, big ones stay put.
 */
import { C, rect, circle, path, text, ripple } from "./lib.mjs";
import {
  P, tile3d, card3d, extrude, isoBox, iso, coin3d, sphere3d, sparkle, orbit, flowPath, label, qr, lines, scanBand, contact, glyph3d, SHAPE,
} from "./lib3d.mjs";

const CIRCLE = "M50 4A46 46 0 1 1 49.99 4Z";
const rotPt = (x, y, cx, cy, deg) => {
  const a = (deg * Math.PI) / 180, dx = x - cx, dy = y - cy;
  return [+(cx + dx * Math.cos(a) - dy * Math.sin(a)).toFixed(1), +(cy + dx * Math.sin(a) + dy * Math.cos(a)).toFixed(1)];
};
const pills = (x0, y, heights, gap = 34, w = 20, mats = [P.orange, P.amber]) =>
  contact(x0 + (heights.length * gap) / 2, y + 26, heights.length * gap * 0.5, 14, 0.14) +
  heights.map((h, i) => card3d(x0 + i * gap, y - h / 2, w, h, mats[i % mats.length], { r: w / 2, d: 6, shadow: false })).join("");
const starRow = (x, y, n, s, color = C.amber) =>
  Array.from({ length: n }, (_, i) => `<path d="${SHAPE.star}" fill="${color}" transform="translate(${x + i * (s + 6)} ${y}) scale(${s / 100})"/>`).join("");

/* 1 · AI agent & operations automation: an AI core with a ringed orbit of channels */
function aiAgent() {
  const cx = 620, cy = 470, rx = 380, ry = 104, rot = -12;
  const ringPt = (deg) => rotPt(cx + rx * Math.cos((deg * Math.PI) / 180), cy + ry * Math.sin((deg * Math.PI) / 180), cx, cy, rot);
  const sat = (deg, name, mat) => { const [x, y] = ringPt(deg); return tile3d(name, x, y, 112, mat, { rot: deg > 90 && deg < 270 ? -8 : 8 }); };
  const back = [[192, "phone", P.white], [342, "msg", P.dark]];
  const front = [[122, "calendar", P.amber], [52, "db", P.peach]];
  return [
    `<g transform="rotate(${rot} ${cx} ${cy})"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.accent}" stroke-opacity="0.35" stroke-width="12"/></g>`,
    ...back.map((b) => sat(...b)),
    ripple(cx, cy, 160),
    sphere3d(cx, cy, 160, P.orange, { float: false, glyph: "sparkles", groundY: cy + 300 }),
    `<g transform="rotate(${rot} ${cx} ${cy})"><path d="M${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}" fill="none" stroke="${C.accent}" stroke-opacity="0.75" stroke-width="12" stroke-linecap="round"/></g>`,
    ...front.map((f) => sat(...f)),
    pills(410, 850, [40, 70, 110, 80, 140, 100, 60, 120, 90, 50, 30, 64, 36], 34),
    sparkle(860, 250, 20, C.amber), sparkle(380, 300, 14, C.accent), sparkle(1020, 760, 12, C.amber),
    label(310, 110, "1,800 calls handled / day"),
    label(950, 940, "AI voice agent · 24/7", { dot: C.green }),
  ];
}

/* 2 · Real estate on Azure: an isometric house on its plot, cloud above */
function realEstate() {
  const gx = 600, gy = 610, A = 105, B = 85, h = 150;
  const roofH = 82, o = 16;
  const pt = (x, y, z) => iso(gx, gy, x, y, z);
  const pl = (pts, fill) => `<path d="M${pts.map((p) => p.join(" ")).join("L")}Z" fill="${fill}"/>`;
  const L = [-A - 10, 0, h + roofH], R = [A + 10, 0, h + roofH];
  const eF = [[-A - 10, B + o, h - 6], [A + 10, B + o, h - 6]], eB = [[-A - 10, -B - o, h - 6], [A + 10, -B - o, h - 6]];
  const tree = (x, y, s) => coin3d(x, y + s * 0.6, 10, 5, s * 0.5, P.dark, { shadow: false }) + sphere3d(x, y, s * 0.55, P.green, { float: false, shadow: false });
  return [
    isoBox(gx, gy + 20, 460, 420, 26, P.white, { shadowOp: 0.18 }),
    tree(...iso(gx, gy - 6, -170, -150), 60), tree(...iso(gx, gy - 6, 160, -160), 52),
    `<path d="M${iso(gx, gy - 6, 30, 85).join(" ")}L${iso(gx, gy - 6, 30, 200).join(" ")}L${iso(gx, gy - 6, -30, 200).join(" ")}L${iso(gx, gy - 6, -30, 85).join(" ")}Z" fill="#E9DED4"/>`,
    isoBox(gx, gy - 6, A * 2, B * 2, h, P.white, {
      shadow: false,
      left: rect(-25, 8, 50, 67, { r: 6, fill: C.accent }) + rect(-88, -48, 44, 40, { r: 5, fill: "#CFE0FF" }) + rect(44, -48, 44, 40, { r: 5, fill: "#CFE0FF" }),
      right: rect(-30, -42, 60, 42, { r: 5, fill: "#CFE0FF" }),
    }),
    pl([pt(...L), pt(...R), pt(...eB[1]), pt(...eB[0])], P.orange.side),
    pl([pt(A, -B, h), pt(A, B, h), pt(A, 0, h + roofH)], P.white.side),
    pl([pt(...L), pt(...R), pt(...eF[1]), pt(...eF[0])], P.orange.base),
    pl([pt(...eF[0]), pt(...eF[1]), pt(eF[1][0], eF[1][1], eF[1][2] - 12), pt(eF[0][0], eF[0][1], eF[0][2] - 12)], P.orange.side2),
    extrude(SHAPE.cloud, 790, 70, 300, P.white, { float: true, depth: 22, groundY: 430, content: glyph3d("cloud", 900, 150, 80, C.blue, "#B8C9F2") }),
    extrude(SHAPE.pin, 150, 470, 150, P.orange, { float: true, content: circle(225, 527, 20, { fill: "#FFFFFF" }) }),
    tile3d("key", 260, 230, 128, P.amber, { rot: -9 }),
    tile3d("shieldCheck", 1040, 720, 120, P.dark, { rot: 8 }),
    sparkle(470, 180, 16, C.amber), sparkle(1100, 470, 12, C.accent),
    label(940, 470, "Microsoft Azure", { icon: "cloud", ic: C.blue }),
    label(620, 945, "Role-based access", { dot: C.green }),
  ];
}

/* 3 · Food ordering: a phone mid-order with a takeaway bag */
function foodOrdering() {
  const px = 300, py = 160, pw = 300, ph = 580;
  const row = (y, ic, w) => rect(px + 40, y, pw - 80, 70, { r: 16, fill: "#FBF5F0" }) + rect(px + 54, y + 13, 44, 44, { r: 12, fill: C.soft }) + glyph3d(ic, px + 64, y + 23, 24, C.accent, "#F3C4B0", { depth: 2 }) + lines(px + 112, y + 20, [110, 70], "#E7DED6", 9, 20);
  const screen =
    rect(px + 16, py + 16, pw - 32, ph - 32, { r: 40, fill: "#FFFFFF" }) + rect(px + pw / 2 - 46, py + 28, 92, 24, { r: 12, fill: C.night }) +
    text(px + 40, py + 104, "Your order", { s: 26, w: 800 }) + text(px + 40, py + 132, "ON THE WAY", { s: 15, mono: true, fill: C.green }) +
    row(py + 160, "chef", 0) + row(py + 244, "coffee", 0) + row(py + 328, "bag", 0) +
    rect(px + 40, py + 420, pw - 80, 10, { r: 5, fill: "#F1E9E1" }) + rect(px + 40, py + 420, (pw - 80) * 0.68, 10, { r: 5, fill: C.accent }) +
    rect(px + 40, py + 466, pw - 80, 58, { r: 29, fill: C.accent }) + text(px + pw / 2, py + 502, "Track order", { s: 19, w: 700, fill: "#FFFFFF", anchor: "middle" });
  return [
    card3d(px, py, pw, ph, P.dark, { r: 52, d: 18, rot: -7, content: screen, groundY: 800 }),
    extrude(SHAPE.bagHandle, 690, 330, 280, P.orange, { stroke: 9, shadow: false, depth: 10 }),
    extrude(SHAPE.bag, 690, 330, 280, P.orange, { depth: 24, groundY: 650, content: glyph3d("chef", 775, 470, 110, "#FFFFFF", P.orange.gsh) }),
    tile3d("truck", 1030, 240, 120, P.dark, { rot: 9 }),
    tile3d("clock", 1040, 760, 108, P.amber, { rot: -7 }),
    sphere3d(700, 230, 22, P.amber), sphere3d(200, 860, 16, P.orange),
    sparkle(950, 450, 16, C.accent), sparkle(180, 300, 12, C.amber),
    label(930, 120, "Real-time ordering"),
    label(700, 920, "Restaurant management", { dot: C.green }),
  ];
}

/* 4 · Event ticketing: two passes fanned out, QR on the front one */
function eventTicketing() {
  const tx = 410, ty = 410, ts = 480, k = ts / 100;
  const face =
    `<path d="M${tx + 72 * k} ${ty + 24 * k}V${ty + 76 * k}" stroke="${C.line}" stroke-width="3" stroke-dasharray="6 8"/>` +
    text(tx + 12 * k, ty + 34 * k, "EVENT PASS", { s: 17, mono: true, fill: C.accent }) +
    text(tx + 12 * k, ty + 46 * k, "Enterprise Summit", { s: 26, w: 800 }) +
    lines(tx + 12 * k, ty + 54 * k, [190, 130], "#E9DFD6", 10, 22) +
    text(tx + 12 * k, ty + 73 * k, "ADMIT ONE · VIP", { s: 15, mono: true, fill: C.ink2 }) +
    qr(tx + 76 * k, ty + 34 * k, 16 * k, C.ink, 3);
  const confetti = [[240, 210, C.accent, 20], [1000, 520, C.amber, -30], [860, 140, C.violet, 45], [180, 560, C.amber, 15], [1080, 860, C.accent, -20], [560, 900, C.violet, 30]]
    .map(([x, y, c, r]) => rect(x, y, 26, 12, { r: 4, fill: c, rot: r })).join("");
  return [
    confetti,
    extrude(SHAPE.ticket, 300, 230, 470, P.orange, { rot: -13, depth: 26, groundY: 720, content: glyph3d("star", 470, 380, 90, "#FFFFFF", P.orange.gsh) }),
    extrude(SHAPE.ticket, tx, ty, ts, P.white, { rot: 6, depth: 26, groundY: 860, content: face }),
    tile3d("calendar", 990, 230, 132, P.amber, { rot: 9 }),
    tile3d("scan", 210, 760, 116, P.dark, { rot: -8 }),
    tile3d("bell", 1040, 700, 100, P.peach, { rot: 7 }),
    sphere3d(820, 330, 18, P.violet), sphere3d(150, 380, 14, P.amber),
    sparkle(700, 180, 18, C.amber), sparkle(1120, 420, 12, C.accent),
    label(330, 120, "Event ticketing"),
    label(900, 950, "QR check-in", { icon: "scan" }),
  ];
}

/* 5 · Multi-tenant sustainability platform: a clay globe with a leaf and orbiting tenants */
function sustainability() {
  const cx = 600, cy = 500, r = 200;
  const land =
    `<path d="M${cx - 150} ${cy - 70}C${cx - 110} ${cy - 130} ${cx - 40} ${cy - 120} ${cx - 30} ${cy - 70}C${cx - 20} ${cy - 30} ${cx - 80} ${cy - 10} ${cx - 70} ${cy + 40}C${cx - 60} ${cy + 90} ${cx - 120} ${cy + 110} ${cx - 160} ${cy + 60}C${cx - 190} ${cy + 20} ${cx - 180} ${cy - 30} ${cx - 150} ${cy - 70}Z" fill="${P.green.base}" fill-opacity="0.9"/>` +
    `<path d="M${cx + 30} ${cy - 160}C${cx + 90} ${cy - 170} ${cx + 160} ${cy - 120} ${cx + 170} ${cy - 50}C${cx + 120} ${cy - 40} ${cx + 100} ${cy + 10} ${cx + 60} ${cy - 10}C${cx + 20} ${cy - 30} ${cx} ${cy - 90} ${cx + 30} ${cy - 160}Z" fill="${P.green.base}" fill-opacity="0.9"/>` +
    `<path d="M${cx + 40} ${cy + 60}C${cx + 90} ${cy + 40} ${cx + 150} ${cy + 70} ${cx + 130} ${cy + 120}C${cx + 110} ${cy + 160} ${cx + 50} ${cy + 160} ${cx + 30} ${cy + 120}C${cx + 20} ${cy + 95} ${cx + 20} ${cy + 70} ${cx + 40} ${cy + 60}Z" fill="${P.green.base}" fill-opacity="0.9"/>` +
    `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.32}" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2"/><ellipse cx="${cx}" cy="${cy}" rx="${r * 0.4}" ry="${r}" fill="none" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="2"/>`;
  const orx = 400, ory = 120, orot = -10;
  const at = (deg) => rotPt(cx + orx * Math.cos((deg * Math.PI) / 180), cy + 40 + ory * Math.sin((deg * Math.PI) / 180), cx, cy + 40, orot);
  const tenant = (deg, mat, ic) => { const [x, y] = at(deg); return isoBox(x, y + 40, 80, 80, 70, mat, { float: true, top: glyph3d(ic, -22, -22, 44, mat.glyph, mat.gsh, { depth: 2 }) }); };
  return [
    orbit(cx, cy + 40, orx, ory, { rot: orot, op: 0.4 }),
    tenant(200, P.orange, "users"), tenant(320, P.dark, "server"),
    contact(cx, cy + r + 60, r * 0.8, 26, 0.2),
    sphere3d(cx, cy, r, P.white, { float: false, shadow: false, content: land }),
    tenant(100, P.amber, "gear"),
    extrude(SHAPE.leaf, 700, 170, 210, P.green, { rot: 8, float: true, depth: 18, groundY: 470, shadowOp: 0.1 }),
    tile3d("git", 200, 260, 118, P.dark, { rot: -9 }),
    tile3d("trend", 1050, 760, 110, P.peach, { rot: 7 }),
    sphere3d(1010, 240, 18, P.green), sparkle(320, 640, 14, C.amber), sparkle(1090, 480, 16, C.accent),
    label(330, 110, "Multi-tenant platform"),
    label(620, 945, "DevOps automation", { dot: C.green }),
  ];
}

/* 6 · Blockchain EdTech marketplace: a rising chain of blocks */
function blockchain() {
  const blocks = [[900, 420, P.amber, "coin"], [710, 560, P.white, "book"], [520, 700, P.dark, "link"], [330, 840, P.orange, "shieldCheck"]];
  const out = [];
  for (let i = 0; i < blocks.length - 1; i++) {
    const [x1, y1] = blocks[i], [x2, y2] = blocks[i + 1];
    out.push(`<path d="M${x1} ${y1 - 80}L${x2} ${y2 - 80}" stroke="${C.ink}" stroke-opacity="0.18" stroke-width="16" stroke-linecap="round"/>`);
  }
  blocks.forEach(([x, y, mat, ic], i) => {
    out.push(isoBox(x, y, 150, 150, 150, mat, { shadowOp: 0.14, top: glyph3d(ic, -36, -36, 72, mat.glyph, mat.gsh, { depth: 3 }) }));
    if (i < blocks.length - 1) {
      const [x2, y2] = blocks[i + 1];
      const mx = (x + x2) / 2, my = (y + y2) / 2 - 150;
      out.push(`<ellipse cx="${mx}" cy="${my}" rx="34" ry="18" transform="rotate(-36 ${mx} ${my})" fill="none" stroke="${C.amber}" stroke-width="10"/>`);
    }
  });
  out.push(
    tile3d("cap", 1030, 190, 128, P.dark, { rot: 8 }),
    coin3d(1020, 830, 72, 26, 18, P.amber, { shadowOp: 0.2 }), coin3d(1020, 800, 72, 26, 18, P.amber, { shadow: false }), coin3d(1020, 770, 72, 26, 18, P.amber, { shadow: false, icon: "coin", iconColor: "#FFFFFF" }),
    tile3d("wallet", 230, 300, 120, P.peach, { rot: -8 }),
    sphere3d(560, 250, 16, P.orange), sparkle(400, 520, 14, C.amber), sparkle(1110, 560, 16, C.accent),
    label(330, 120, "Tokenized learning"),
    label(860, 950, "Blockchain marketplace", { dot: C.green }),
  );
  return out;
}

/* 7 · Enterprise AI knowledge assistant: a magnifier over a stack of documents */
function knowledge() {
  const doc = (x, y, rot, mat, extra = "") => card3d(x, y, 300, 390, mat, { r: 28, rot, d: 12, groundY: 800, content: extra });
  const front =
    rect(370, 330, 56, 56, { r: 14, fill: C.soft }) + glyph3d("file", 384, 344, 28, C.accent, "#F3C4B0", { depth: 2 }) +
    text(440, 368, "Knowledge base", { s: 22, w: 800 }) + lines(370, 420, [230, 200, 220, 150], "#E9DFD6", 11, 28) +
    rect(370, 548, 120, 34, { r: 17, fill: C.greenSoft }) + text(386, 571, "VERIFIED", { s: 14, mono: true, fill: C.green });
  const hx = 895, hy = 505;
  return [
    doc(440, 230, 9, P.peach), doc(400, 260, -3, P.white), doc(340, 300, -9, P.white, front),
    card3d(hx - 34, hy - 20, 68, 240, P.dark, { r: 34, rot: -42, d: 10, groundY: 900 }),
    extrude(SHAPE.thickRing, 560, 270, 300, P.orange, { evenodd: true, depth: 24, shadow: false, content: `<circle cx="710" cy="420" r="94" fill="#FFFFFF" fill-opacity="0.35"/>` + glyph3d("sparkles", 670, 380, 80, C.accent, "#F3C4B0") }),
    coin3d(1030, 700, 82, 28, 42, P.white, { shadowOp: 0.2 }), coin3d(1030, 650, 82, 28, 42, P.white, { shadow: false }), coin3d(1030, 600, 82, 28, 42, P.white, { shadow: false, icon: "db", iconColor: C.accent }),
    extrude(SHAPE.bubble, 930, 150, 170, P.dark, { float: true, rot: 6, content: lines(965, 188, [90, 60], "#55505C", 10, 22) }),
    tile3d("lock", 220, 790, 110, P.amber, { rot: -8 }),
    sparkle(220, 300, 16, C.amber), sparkle(800, 220, 14, C.accent),
    label(560, 110, "AI knowledge search", { icon: "search" }),
    label(380, 950, "Enterprise documents", { dot: C.green }),
  ];
}

/* 8 · AI review management: a big star surrounded by replies */
function reviews() {
  return [
    extrude(SHAPE.star, 420, 250, 400, P.amber, { depth: 32, groundY: 760, gx: 0.42, gy: 0.3 }),
    extrude(SHAPE.bubble, 110, 560, 270, P.white, { rot: -6, depth: 20, content: starRow(160, 600, 5, 30) + lines(160, 660, [180, 130], "#E9DFD6", 11, 26) }),
    extrude(SHAPE.bubble, 860, 160, 240, P.orange, { rot: 8, depth: 18, float: true, content: glyph3d("sparkles", 900, 200, 50, "#FFFFFF", P.orange.gsh, { depth: 3 }) + lines(965, 212, [100, 70], "#FFD1BD", 10, 24) }),
    extrude(SHAPE.bubble, 850, 600, 250, P.dark, { rot: -5, depth: 18, content: glyph3d("thumb", 890, 640, 54, C.amber, "#7A4E14", { depth: 3 }) + lines(960, 652, [100, 70], "#55505C", 10, 24) }),
    extrude(SHAPE.heart, 250, 200, 120, P.red, { float: true, rot: -10 }),
    sphere3d(760, 160, 16, P.orange), sphere3d(160, 470, 14, P.amber),
    sparkle(340, 470, 16, C.amber), sparkle(1110, 520, 14, C.accent), sparkle(700, 830, 12, C.amber),
    label(560, 100, "AI review replies"),
    label(620, 950, "Sentiment insights", { dot: C.green }),
  ];
}

/* 9 · AI asset management: isometric bars rising under a trend arrow */
function assets() {
  const gx = 600, gy = 700;
  const heights = [90, 140, 200, 260, 330];
  const mats = [P.peach, P.peach, P.amber, P.orange, P.orange];
  const out = [isoBox(gx, gy, 560, 260, 22, P.white, { shadowOp: 0.18 })];
  heights.forEach((h, i) => { const [x, y] = iso(gx, gy, -200 + i * 100, 0, 22); out.push(isoBox(x, y, 66, 66, h, mats[i], { shadow: false })); });
  out.push(
    extrude(SHAPE.arrowUp, 340, 60, 400, P.dark, { depth: 22, shadow: false, gloss: false }),
    coin3d(220, 640, 66, 24, 16, P.amber, { shadowOp: 0.2 }), coin3d(220, 614, 66, 24, 16, P.amber, { shadow: false }), coin3d(220, 588, 66, 24, 16, P.amber, { shadow: false, icon: "coin", iconColor: "#FFFFFF" }),
    tile3d("briefcase", 230, 270, 120, P.white, { rot: -8 }),
    tile3d("shield", 1050, 330, 116, P.peach, { rot: 8 }),
    tile3d("sparkles", 1040, 760, 104, P.dark, { rot: -6 }),
    sparkle(830, 160, 16, C.amber), sparkle(380, 470, 12, C.accent),
    label(620, 60, "AI portfolio insights"),
    label(620, 960, "Asset management", { dot: C.green }),
  );
  return out;
}

/* 10 · AI calorie counter: a plate in the scanner's frame */
function calorie() {
  const cx = 600, cy = 560;
  const food = [[-110, -10, 46, P.green], [-60, -50, 40, P.green], [-150, -40, 34, P.green], [40, -30, 56, P.amber], [120, 10, 40, P.red], [70, 40, 34, P.orange], [-20, 30, 44, P.peach]]
    .sort((a, b) => a[1] - b[1]).map(([x, y, r, m]) => sphere3d(cx + x, cy + y - 20, r, m, { float: false, shadow: false })).join("");
  const br = (x, y, rot) => extrude(SHAPE.bracket, x, y, 180, P.orange, { stroke: 11, rot, shadow: false, depth: 8 });
  return [
    coin3d(cx, cy, 280, 120, 28, P.white, { shadowOp: 0.22 }),
    `<ellipse cx="${cx}" cy="${cy}" rx="200" ry="84" fill="#FFFFFF" stroke="#EADFD5" stroke-width="3"/>`,
    food,
    br(270, 330, 0), br(750, 330, 90), br(750, 620, 180), br(270, 620, 270),
    scanBand(300, 380, 600, 330, C.accent),
    extrude(SHAPE.flame, 920, 120, 170, P.orange, { float: true, rot: 8, depth: 16 }),
    tile3d("heart", 230, 240, 120, P.red, { rot: -8 }),
    tile3d("target", 1050, 820, 104, P.dark, { rot: 7 }),
    sparkle(860, 300, 14, C.amber), sparkle(160, 520, 12, C.accent),
    label(360, 110, "Snap & count calories", { icon: "camera" }),
    label(620, 950, "AI nutrition", { dot: C.green }),
  ];
}

/* 11 · Drowsy driving detection: the car on the road, the watching eye above */
function drowsy() {
  const x = 260, y = 360, s = 640, k = s / 100;
  const win = `<path d="M${x + 33 * k} ${y + 44 * k}L${x + 44 * k} ${y + 30 * k}C${x + 46 * k} ${y + 28 * k} ${x + 50 * k} ${y + 27 * k} ${x + 54 * k} ${y + 27 * k}H${x + 72 * k}C${x + 77 * k} ${y + 27 * k} ${x + 80 * k} ${y + 29 * k} ${x + 82 * k} ${y + 32 * k}L${x + 89 * k} ${y + 44 * k}Z" fill="#2A2630"/>` +
    `<path d="M${x + 60 * k} ${y + 28 * k}V${y + 44 * k}" stroke="${P.orange.base}" stroke-width="8"/>` +
    rect(x + 6 * k, y + 52 * k, 34, 16, { r: 8, fill: "#FFE7A8" });
  const wheel = (wx) => contact(wx, y + 73 * k + 52, 60, 12, 0.25) + `<circle cx="${wx}" cy="${y + 72 * k}" r="60" fill="${C.night}"/><circle cx="${wx}" cy="${y + 72 * k}" r="28" fill="#C9C1B9"/><circle cx="${wx}" cy="${y + 72 * k}" r="10" fill="${C.night3}"/>`;
  return [
    rect(120, 875, 1000, 46, { r: 23, fill: "#2A2630" }),
    flowPath("M160 898H1080", { color: "#FFFFFF", op: 0.8, sw: 5, dash: "30 26" }),
    extrude(SHAPE.carBody, x, y, s, P.orange, { depth: 26, shadow: false, gy: 0.28, content: win }),
    wheel(x + 25 * k), wheel(x + 79 * k),
    tile3d("eye", 600, 200, 170, P.dark, { rot: -4, groundY: 340 }),
    flowPath("M600 330C600 380 620 410 650 430", { op: 0.5 }),
    extrude(SHAPE.triangle, 740, 100, 130, P.red, { float: true, rot: 8, content: text(805, 200, "!", { s: 64, w: 800, fill: "#FFFFFF", anchor: "middle" }) }),
    sphere3d(230, 190, 50, P.amber, { content: `<circle cx="252" cy="176" r="40" fill="#FBF3EA"/>` }),
    tile3d("bell", 1050, 330, 110, P.amber, { rot: 8 }),
    sparkle(400, 290, 14, C.amber), sparkle(960, 160, 12, C.accent),
    label(300, 330, "Driver monitoring"),
    label(980, 530, "Real-time alerts", { dot: C.red }),
  ];
}

/* 12 · Decentralized advertising: a target fed by a network of nodes */
function adPlatform() {
  const cx = 600, cy = 500;
  const disc = (size, mat, depth, extra = {}) => extrude(CIRCLE, cx - size / 2, cy - size / 2, size, mat, { depth, shadow: false, gloss: false, ...extra });
  const nodes = [[190, 260, "coin", P.amber], [170, 700, "eye", P.dark], [1060, 730, "wallet", P.peach], [1080, 380, "link", P.white]];
  return [
    ...nodes.map(([x, y]) => flowPath(`M${x} ${y}Q${(x + cx) / 2} ${(y + cy) / 2 - 80} ${cx} ${cy}`, { op: 0.4 })),
    contact(cx, cy + 270, 200, 30, 0.22),
    disc(460, P.white, 30), disc(340, P.orange, 6), disc(230, P.white, 6), disc(110, P.orange, 6),
    `<path d="M${cx + 260} ${cy - 260}L${cx + 14} ${cy - 14}" stroke="${C.night}" stroke-width="14" stroke-linecap="round"/>`,
    `<path d="M${cx + 260} ${cy - 260}l40 -16 -18 40ZM${cx + 230} ${cy - 290}l44 -6 -8 42Z" fill="${C.amber}"/>`,
    ...nodes.map(([x, y, ic, m]) => tile3d(ic, x, y, 106, m, { rot: x < cx ? -7 : 7 })),
    sphere3d(420, 200, 16, P.orange), sphere3d(860, 860, 14, P.amber),
    sparkle(960, 560, 14, C.amber), sparkle(330, 520, 12, C.accent),
    label(620, 90, "Decentralized ads"),
    label(620, 950, "Transparent metrics", { dot: C.green }),
  ];
}

/* 13 · AI call quality monitoring: a headset, its voice waveform and a QA ring */
function callQuality() {
  const ringCx = 960, ringCy = 640;
  const arc = `<circle cx="${ringCx}" cy="${ringCy}" r="98" fill="none" stroke="${C.accent}" stroke-width="20" stroke-linecap="round" stroke-dasharray="470 616" transform="rotate(-90 ${ringCx} ${ringCy})"/>`;
  return [
    extrude(SHAPE.headband, 330, 160, 460, P.dark, { stroke: 14, depth: 12, shadow: false }),
    card3d(355, 400, 100, 180, P.orange, { r: 46, d: 16, groundY: 720 }),
    card3d(735, 400, 100, 180, P.orange, { r: 46, d: 16, groundY: 720 }),
    `<path d="M405 580C405 660 460 700 540 700" stroke="${C.night}" stroke-width="10" fill="none" stroke-linecap="round"/>`,
    sphere3d(556, 700, 22, P.dark, { float: false, shadow: false }),
    pills(270, 850, [30, 60, 100, 70, 130, 90, 50, 110, 80, 40, 64], 36, 20, [P.amber, P.orange]),
    extrude(SHAPE.thickRing, ringCx - 130, ringCy - 130, 260, P.white, { evenodd: true, depth: 20, gloss: false, content: arc + text(ringCx, ringCy + 14, "QA", { s: 40, w: 800, anchor: "middle" }) }),
    tile3d("shieldCheck", 230, 260, 118, P.green, { rot: -8 }),
    tile3d("mic", 1040, 250, 110, P.peach, { rot: 8 }),
    sparkle(640, 230, 16, C.amber), sparkle(1120, 470, 12, C.accent),
    label(960, 440, "AI call scoring"),
    label(420, 950, "Automated QA", { dot: C.green }),
  ];
}

/* 14 · AI yoga instructor: a seated figure on a mat, pose points tracked */
function yoga() {
  const fx = 470, fy = 380, fs = 300, k = fs / 100;
  const pts = [[620, 462], [568, 520], [672, 520], [530, 628], [710, 628]];
  const skel = `<path d="M${pts[0]}L${pts[1]}M${pts[0]}L${pts[2]}M${pts[1]}L${pts[3]}M${pts[2]}L${pts[4]}M${pts[3]}L${pts[4]}" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="6 6" fill="none" opacity="0.9"/>` +
    pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#FFFFFF" stroke="${C.accent}" stroke-width="4"/>`).join("");
  return [
    isoBox(620, 700, 540, 230, 16, P.peach, { shadowOp: 0.2 }),
    extrude(SHAPE.seated, fx, fy, fs, P.orange, { depth: 20, shadow: false, gy: 0.4 }),
    ripple(620, 380, 62, C.violet),
    sphere3d(620, 380, 62, P.orange, { float: false, shadow: false }),
    skel,
    extrude(SHAPE.heart, 760, 210, 90, P.red, { float: true, rot: 10 }),
    tile3d("play", 1030, 260, 128, P.dark, { rot: 8 }),
    sphere3d(240, 200, 46, P.amber, { content: `<circle cx="262" cy="186" r="36" fill="#FBF3EA"/>` }),
    tile3d("target", 230, 780, 108, P.white, { rot: -7 }),
    sparkle(400, 300, 14, C.amber), sparkle(860, 470, 12, C.accent), sparkle(1090, 620, 14, C.violet),
    label(1000, 470, "AI pose feedback", { icon: "camera" }),
    label(620, 950, "Personal yoga coach", { dot: C.green }),
  ];
}

/* 15 · AI job recommendations: a briefcase and matched candidate cards */
function jobs() {
  const profile = (x, y) =>
    `<circle cx="${x + 56}" cy="${y + 66}" r="32" fill="${C.soft}"/>` + glyph3d("user", x + 38, y + 48, 36, C.accent, "#F3C4B0", { depth: 2 }) +
    lines(x + 104, y + 52, [110, 70], "#E9DFD6", 10, 22) +
    `<circle cx="${x + 130}" cy="${y + 190}" r="50" fill="none" stroke="#F1E9E1" stroke-width="12"/><circle cx="${x + 130}" cy="${y + 190}" r="50" fill="none" stroke="${C.green}" stroke-width="12" stroke-linecap="round" stroke-dasharray="290 314" transform="rotate(-90 ${x + 130} ${y + 190})"/>` +
    text(x + 130, y + 198, "MATCH", { s: 15, mono: true, anchor: "middle", fill: C.green }) +
    rect(x + 30, y + 266, 80, 30, { r: 15, fill: C.soft }) + rect(x + 120, y + 266, 100, 30, { r: 15, fill: C.soft });
  return [
    extrude(SHAPE.briefHandle, 170, 300, 380, P.dark, { stroke: 12, depth: 10, shadow: false }),
    extrude(SHAPE.briefcase, 170, 300, 380, P.dark, { depth: 28, groundY: 700, content: rect(170 + 41 * 3.8, 300 + 52 * 3.8, 68, 40, { r: 10, fill: C.amber }) + `<path d="M${170 + 6 * 3.8} ${300 + 58 * 3.8}H${170 + 94 * 3.8}" stroke="#3B3644" stroke-width="5"/>` }),
    card3d(720, 230, 260, 330, P.peach, { r: 26, rot: 10, d: 12, groundY: 700 }),
    card3d(680, 260, 260, 330, P.white, { r: 26, rot: 2, d: 12, groundY: 720 }),
    card3d(630, 300, 260, 330, P.white, { r: 26, rot: -6, d: 12, groundY: 740, content: profile(630, 300) }),
    tile3d("target", 1050, 200, 118, P.amber, { rot: 8 }),
    tile3d("sparkles", 1060, 780, 104, P.orange, { rot: -7 }),
    tile3d("search", 230, 820, 100, P.white, { rot: -6 }),
    sparkle(560, 200, 16, C.amber), sparkle(150, 540, 12, C.accent),
    label(380, 130, "Smart job matching"),
    label(780, 950, "AI recommendations", { dot: C.green }),
  ];
}

/* 16 · AI skill assessment question generator: question cards cascading out */
function questions() {
  const opt = (x, y, on) => rect(x, y, 26, 26, { r: 8, fill: on ? C.green : "#FFFFFF", stroke: on ? undefined : "#D9CEC4", sw: 2.5 }) + (on ? `<path d="M${x + 7} ${y + 13}l5 5 8 -10" stroke="#FFFFFF" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : "") + rect(x + 40, y + 8, on ? 170 : 140, 10, { r: 5, fill: "#E9DFD6" });
  return [
    card3d(170, 170, 360, 250, P.peach, { r: 30, rot: -7, d: 14, groundY: 470, content: text(350, 340, "?", { s: 150, w: 800, fill: C.accent, anchor: "middle" }) }),
    card3d(380, 340, 380, 260, P.white, { r: 30, rot: 3, d: 14, groundY: 650, content: text(414, 392, "QUESTION 1 OF 10", { s: 15, mono: true, fill: C.accent }) + lines(414, 412, [300, 230], "#E9DFD6", 12, 26) + opt(414, 478, false) + opt(414, 520, true) }),
    card3d(600, 530, 380, 250, P.white, { r: 30, rot: -4, d: 14, groundY: 830, content: [0, 1, 2].map((i) => `<circle cx="${648}" cy="${590 + i * 52}" r="15" fill="${C.green}"/><path d="M641 ${590 + i * 52}l5 5 9 -10" stroke="#FFFFFF" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + rect(678, 584 + i * 52, [220, 180, 200][i], 12, { r: 6, fill: "#E9DFD6" })).join("") }),
    tile3d("sparkles", 1000, 240, 160, P.orange, { rot: 8 }),
    tile3d("cap", 220, 780, 108, P.dark, { rot: -8 }),
    tile3d("clock", 1080, 560, 96, P.peach, { rot: 6 }),
    sparkle(820, 170, 14, C.amber), sparkle(150, 560, 12, C.accent),
    label(1000, 380, "AI-generated questions"),
    label(400, 950, "Skill assessments", { dot: C.green }),
  ];
}

/* 17 · AI skill evaluation for schools & offices: a podium with a trophy */
function skillEval() {
  const num = (n) => text(0, 22, String(n), { s: 64, w: 800, fill: "#FFFFFF", anchor: "middle" });
  return [
    isoBox(447, 620, 180, 180, 160, P.white, { left: text(0, 22, "2", { s: 64, w: 800, fill: C.accent, anchor: "middle" }) }),
    isoBox(620, 720, 180, 180, 240, P.orange, { left: num(1) }),
    isoBox(793, 820, 180, 180, 110, P.peach, { left: text(0, 20, "3", { s: 56, w: 800, fill: C.accent, anchor: "middle" }) }),
    contact(620, 486, 70, 14, 0.25),
    coin3d(620, 440, 56, 20, 16, P.dark, { shadow: false, float: false }),
    card3d(604, 384, 32, 56, P.amber, { r: 8, d: 6, shadow: false }),
    `<path d="M560 290C520 290 515 345 572 352M680 290C720 290 725 345 668 352" stroke="${P.amber.side}" stroke-width="12" fill="none" stroke-linecap="round"/>`,
    extrude(SHAPE.trophy, 535, 270, 170, P.amber, { depth: 14, shadow: false, content: glyph3d("star", 596, 290, 48, "#FFFFFF", P.amber.gsh, { depth: 3 }) }),
    tile3d("cap", 447, 370, 104, P.dark, { rot: -8, groundY: 440 }),
    tile3d("briefcase", 793, 630, 96, P.white, { rot: 7, groundY: 690 }),
    tile3d("bars", 1060, 300, 112, P.amber, { rot: 8 }),
    tile3d("users", 200, 820, 108, P.peach, { rot: -7 }),
    sparkle(740, 220, 18, C.amber), sparkle(500, 200, 12, C.accent), sparkle(1000, 560, 14, C.amber),
    label(300, 120, "Schools & offices"),
    label(960, 960, "Skill evaluation", { dot: C.green }),
  ];
}

/* 18 · Facial recognition attendance: a face in the scanner, mesh points on */
function attendance() {
  const cx = 620, cy = 500, r = 105;
  const mesh = [[-50, -30], [50, -30], [0, 0], [-40, 40], [40, 40], [0, 60], [-70, 10], [70, 10], [0, -70]];
  const meshSvg = `<path d="${[[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5], [0, 6], [1, 7], [6, 3], [7, 4], [8, 0], [8, 1]].map(([a, b]) => `M${cx + mesh[a][0]} ${cy + mesh[a][1]}L${cx + mesh[b][0]} ${cy + mesh[b][1]}`).join("")}" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="2.5"/>` +
    mesh.map(([x, y]) => `<circle cx="${cx + x}" cy="${cy + y}" r="6" fill="#FFFFFF"/>`).join("");
  const br = (x, y, rot) => extrude(SHAPE.bracket, x, y, 170, P.orange, { stroke: 11, rot, shadow: false, depth: 8 });
  return [
    extrude(SHAPE.shoulders, cx - 210, cy - 156, 420, P.peach, { depth: 24, groundY: cy + 290, gy: 0.66 }),
    sphere3d(cx, cy, r, P.peach, { float: false, shadow: false, content: meshSvg }),
    br(cx - 220, cy - 210, 0), br(cx + 50, cy - 210, 90), br(cx + 50, cy + 60, 180), br(cx - 220, cy + 60, 270),
    scanBand(cx - 190, cy - 170, 380, 300, C.accent),
    sphere3d(cx + 290, cy + 240, 70, P.green, { glyph: "check" }),
    tile3d("calendar", 220, 270, 120, P.amber, { rot: -8 }),
    tile3d("clock", 1040, 290, 116, P.dark, { rot: 8 }),
    tile3d("user", 220, 760, 100, P.white, { rot: -6 }),
    sparkle(1060, 560, 14, C.amber), sparkle(380, 600, 12, C.accent),
    label(620, 100, "Face recognition", { icon: "scan" }),
    label(620, 960, "Automatic attendance", { dot: C.green }),
  ];
}

/* 19 · AWS DevOps infrastructure: a cloud over a server stack */
function awsDevops() {
  const rack = (gy, i) => isoBox(620, gy, 220, 160, 60, P.dark, {
    shadow: i === 0,
    left: `<circle cx="-70" cy="0" r="7" fill="${C.green}" class="a-blink" style="--ph:-${i * 0.3}s"/><circle cx="-48" cy="0" r="7" fill="${C.amber}"/>` + rect(-20, -6, 90, 12, { r: 6, fill: "#3B3644" }),
  });
  return [
    rack(820, 0), rack(760, 1), rack(700, 2),
    flowPath("M560 470C560 520 560 540 575 560", { op: 0.6 }), flowPath("M690 470C690 520 680 540 665 560", { op: 0.6 }),
    extrude(SHAPE.cloud, 370, 50, 500, P.white, { depth: 30, shadow: false, content: text(625, 360, "AWS", { s: 84, w: 800, fill: C.accent, anchor: "middle", ls: -0.02 }) }),
    tile3d("terminal", 220, 640, 120, P.dark, { rot: -8 }),
    tile3d("git", 200, 240, 110, P.white, { rot: -7 }),
    tile3d("lock", 1030, 650, 110, P.amber, { rot: 8 }),
    tile3d("rocket", 1060, 220, 122, P.orange, { rot: 8 }),
    sparkle(900, 470, 14, C.amber), sparkle(340, 470, 12, C.accent),
    label(620, 960, "Infrastructure as code", { dot: C.green }),
  ];
}

/* 20 · Android DevOps: a robot overseeing a build → test → release conveyor */
function androidDevops() {
  const gx = 640, gy = 700, len = 640;
  const out = [isoBox(gx, gy, len, 150, 30, P.dark, { shadowOp: 0.2 })];
  const [ax, ay] = iso(gx, gy, -len / 2 + 20, 0, 30), [bx, by] = iso(gx, gy, len / 2 - 20, 0, 30);
  out.push(flowPath(`M${ax} ${ay}L${bx} ${by}`, { color: "#FFFFFF", op: 0.5, sw: 4, dash: "18 18" }));
  [[-210, P.white, "code"], [0, P.amber, "check"], [210, P.orange, "upload"]].forEach(([x, m, ic]) => {
    const [px, py] = iso(gx, gy, x, 0, 30);
    out.push(isoBox(px, py, 110, 110, 100, m, { shadow: false, top: glyph3d(ic, -36, -36, 72, m.glyph, m.gsh, { depth: 4, sw: 7.5 }) }));
  });
  const hx = 150, hy = 120, hs = 300, k = hs / 100;
  out.push(
    `<path d="M${hx + 32 * k} ${hy + 30 * k}L${hx + 24 * k} ${hy + 16 * k}M${hx + 68 * k} ${hy + 30 * k}L${hx + 76 * k} ${hy + 16 * k}" stroke="${P.green.side}" stroke-width="10" stroke-linecap="round"/>`,
    extrude(SHAPE.dome, hx, hy, hs, P.green, { depth: 22, groundY: hy + 64 * k + 70, content: `<circle cx="${hx + 34 * k}" cy="${hy + 47 * k}" r="${5 * k}" fill="#FFFFFF"/><circle cx="${hx + 66 * k}" cy="${hy + 47 * k}" r="${5 * k}" fill="#FFFFFF"/>` }),
    tile3d("rocket", 1050, 270, 130, P.orange, { rot: 8 }),
    extrude(SHAPE.gear, 920, 460, 120, P.amber, { evenodd: true, float: true, depth: 12 }),
    tile3d("phoneDev", 200, 820, 104, P.white, { rot: -7 }),
    sparkle(560, 260, 16, C.amber), sparkle(1110, 640, 12, C.accent),
    label(300, 440, "Android CI/CD", { dot: C.green }),
    label(900, 960, "Automated builds"),
  );
  return out;
}

/* 21 · AI screen damage detection: a cracked phone under the scanner */
function screenDamage() {
  const x = 420, y = 150, w = 380, h = 720;
  const ix = 600, iy = 420;
  const cracks = [[ix, iy, ix - 120, iy - 160, ix - 150, iy - 250], [ix, iy, ix + 130, iy - 90, ix + 160, iy - 200], [ix, iy, ix + 90, iy + 150, ix + 140, iy + 300], [ix, iy, ix - 100, iy + 110, ix - 160, iy + 170], [ix, iy, ix - 30, iy + 210]];
  const screen =
    rect(x + 18, y + 18, w - 36, h - 36, { r: 46, fill: "#1E1B24" }) + rect(x + w / 2 - 50, y + 32, 100, 26, { r: 13, fill: C.night }) +
    `<path d="${cracks.map((c) => `M${c.slice(0, 2).join(" ")}L${c.slice(2).join(" ")}`).join("")}" stroke="#FFFFFF" stroke-opacity="0.85" stroke-width="3" fill="none" stroke-linejoin="round"/>` +
    `<circle cx="${ix}" cy="${iy}" r="70" fill="none" stroke="${C.accent}" stroke-width="4" stroke-dasharray="10 8"/>` +
    rect(ix - 110, iy + 90, 220, 44, { r: 22, fill: C.accent }) + text(ix, iy + 119, "DAMAGE FOUND", { s: 16, mono: true, fill: "#FFFFFF", anchor: "middle" }) +
    scanBand(x + 18, y + 120, w - 36, 480, C.amber);
  return [
    card3d(x, y, w, h, P.dark, { r: 60, d: 20, rot: 6, content: screen, groundY: 950 }),
    extrude(SHAPE.shield, 860, 560, 190, P.green, { float: true, rot: 8, depth: 18, content: glyph3d("check", 917, 625, 76, "#FFFFFF", P.green.gsh) }),
    extrude(SHAPE.triangle, 860, 170, 130, P.red, { float: true, rot: -8, content: text(925, 270, "!", { s: 64, w: 800, fill: "#FFFFFF", anchor: "middle" }) }),
    tile3d("camera", 230, 300, 120, P.white, { rot: -8 }),
    tile3d("sparkles", 220, 760, 108, P.orange, { rot: -6 }),
    sparkle(1100, 470, 14, C.amber), sparkle(330, 540, 12, C.accent),
    label(300, 120, "AI damage detection"),
    label(1000, 860, "Instant grading", { dot: C.green }),
  ];
}

/* option 2 has no backdrop: transparent, so it sits on any page background */
const NONE = { none: true };

export const SCENES_3D = {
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
