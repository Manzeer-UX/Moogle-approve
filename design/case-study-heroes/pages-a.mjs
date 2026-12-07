import {
  C, card, chip, chipSvg, circle, connector, icon, iconTile, metric, path, rect, text, brand, grad, checkDot, bar,
  browser, phone, screenOf, skel, lineChart, donut, ring, line, ellipse, g, glow, measure,
} from "./lib.mjs";

/* 01 · AI Agent & Operations Automation — a voice call becomes an automated workflow. */
export function aiAgent() {
  const out = [];
  // AI core with rings
  const cx = 620, cy = 500;
  out.push(circle(cx, cy, 190, { stroke: C.accent, sw: 2, so: 0.18, dash: "3 10" }));
  out.push(circle(cx, cy, 140, { stroke: C.accent, sw: 2, so: 0.3 }));
  out.push(circle(cx, cy, 100, { fill: brand("d"), shadow: "glow" }));
  out.push(icon("sparkles", cx - 40, cy - 42, 80, C.white, 2.4));
  out.push(chipSvg(cx - 112, cy + 150, "AI Voice Agent", { fill: C.night, color: C.white, dot: "#4ADE80", shadow: 2 }));

  // connectors
  out.push(connector(`M440 ${cy}H${cx - 104}`));
  out.push(connector(`M${cx + 104} ${cy}H800`));
  out.push(circle(440, cy, 6, { fill: C.accent }));
  out.push(circle(800, cy, 6, { fill: C.accent }));

  // inbound call card (dark)
  const x = 64, y = 250, w = 376, h = 500;
  out.push(card(x, y, w, h, { dark: true, r: 34, shadow: 3 }));
  out.push(text(x + 34, y + 56, "Inbound call", { s: 18, mono: true, fill: C.nightInk, up: true }));
  out.push(circle(x + w - 110, y + 50, 6, { fill: "#4ADE80" }));
  out.push(text(x + w - 34, y + 56, "00:42", { s: 18, mono: true, fill: C.white, anchor: "end" }));
  out.push(circle(x + w / 2, y + 156, 72, { fill: C.night2 }));
  out.push(circle(x + w / 2, y + 156, 54, { fill: brand("d") }));
  out.push(icon("user", x + w / 2 - 26, y + 130, 52, C.white, 2.2));
  out.push(text(x + w / 2, y + 280, "Customer call", { s: 34, w: 700, fill: C.white, anchor: "middle", ls: -0.02 }));
  out.push(text(x + w / 2, y + 316, "Voice → AI agent", { s: 18, mono: true, fill: C.ink3, anchor: "middle", ls: 0 }));
  const heights = [14, 26, 40, 22, 54, 34, 66, 44, 28, 58, 38, 70, 46, 30, 60, 36, 50, 24, 42, 18, 32, 12];
  heights.forEach((bh, i) => out.push(rect(x + 56 + i * 12, y + 380 - bh / 2, 6, bh, { r: 3, fill: brand("v") })));
  [["mic", C.night2], ["phone", brand("d")], ["msg", C.night2]].forEach(([ic, fill], i) => {
    const bx = x + w / 2 - 104 + i * 104;
    out.push(circle(bx, y + h - 50, 30, { fill }));
    out.push(icon(ic, bx - 13, y + h - 63, 26, C.white, 2));
  });

  // automated workflow card
  const wx = 790, wy = 178, ww = 400, wh = 588;
  out.push(card(wx, wy, ww, wh, { r: 32, shadow: 3 }));
  out.push(text(wx + 32, wy + 54, "Automated workflow", { s: 17, mono: true, fill: C.accent, up: true }));
  out.push(text(wx + 32, wy + 96, "Booking request", { s: 30, w: 700, ls: -0.02 }));
  const rows = [
    ["mic", "Voice captured", "Speech → intent"],
    ["layers", "Data structured", "Call → fields"],
    ["zap", "Workflow run", "n8n automation"],
    ["db", "Systems updated", "CRM · tickets"],
  ];
  rows.forEach(([ic, t, s], i) => {
    const ry = wy + 128 + i * 94;
    out.push(rect(wx + 20, ry, ww - 40, 82, { r: 20, fill: i === 2 ? C.soft : C.surface }));
    out.push(iconTile(ic, wx + 34, ry + 15, 52, { fill: C.white, r: 14 }));
    out.push(text(wx + 102, ry + 37, t, { s: 21, w: 700 }));
    out.push(text(wx + 102, ry + 63, s, { s: 16, mono: true, fill: C.ink3, ls: 0 }));
    out.push(checkDot(wx + ww - 54, ry + 41, 15));
  });
  out.push(text(wx + 32, wy + wh - 50, "Automated routing", { s: 16, mono: true, fill: C.ink2, up: true }));
  out.push(text(wx + ww - 32, wy + wh - 50, "100%", { s: 20, w: 800, fill: C.accent, anchor: "end" }));
  out.push(bar(wx + 32, wy + wh - 34, ww - 64, 1, { h: 12 }));

  // metrics
  out.push(metric(372, 74, 340, { icon: "phone", value: "1,800", label: "Calls handled / day" }));
  out.push(metric(452, 834, 330, { icon: "clock", value: "<60 sec", label: "Response time" }));
  out.push(chipSvg(64, 176, "24/7 voice coverage", { dot: "#22A06B", shadow: 1 }));
  return out;
}

export const PAGES_A = [
  { slug: "ai-agent-operations-automation", title: "AI Agent & Operations Automation", draw: aiAgent },
];

/* ---------- shared bits for this set ---------- */
const toggle = (x, y, on = true) =>
  rect(x, y, 56, 32, { r: 16, fill: on ? brand() : C.night3 }) + circle(on ? x + 40 : x + 16, y + 16, 12, { fill: C.white });

/** Deterministic pseudo-random (for QR codes and textures). */
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}
function qr(x, y, size, cells = 11, seed = 7, color = C.ink) {
  const r = rng(seed);
  const c = size / cells;
  const out = [];
  const finder = (fx, fy) =>
    rect(fx, fy, c * 3, c * 3, { r: 3, fill: color }) + rect(fx + c * 0.6, fy + c * 0.6, c * 1.8, c * 1.8, { r: 2, fill: C.white }) + rect(fx + c, fy + c, c, c, { r: 1, fill: color });
  for (let i = 0; i < cells; i++)
    for (let j = 0; j < cells; j++) {
      const inF = (i < 4 && j < 4) || (i > cells - 5 && j < 4) || (i < 4 && j > cells - 5);
      if (!inF && r() > 0.52) out.push(rect(x + i * c + 1, y + j * c + 1, c - 2, c - 2, { r: 2, fill: color }));
    }
  out.push(finder(x, y), finder(x + c * (cells - 3), y), finder(x, y + c * (cells - 3)));
  return out.join("");
}
/** A little house: x,y top-left of a s-wide house. */
function house(x, y, s, wall = C.white, roof = C.accent) {
  const h = s * 0.62;
  return [
    path(`M${x - s * 0.08} ${y + s * 0.42}L${x + s / 2} ${y}L${x + s * 1.08} ${y + s * 0.42}Z`, { fill: roof }),
    rect(x, y + s * 0.38, s, h, { r: 4, fill: wall }),
    rect(x + s * 0.4, y + s * 0.62, s * 0.2, s * 0.38, { r: 3, fill: roof, op: 0.85 }),
    rect(x + s * 0.12, y + s * 0.54, s * 0.18, s * 0.16, { r: 2, fill: "#FCD9C8" }),
    rect(x + s * 0.7, y + s * 0.54, s * 0.18, s * 0.16, { r: 2, fill: "#FCD9C8" }),
  ].join("");
}
/** Plate with food (top view). */
function plate(cx, cy, r, palette) {
  const out = [circle(cx, cy, r, { fill: C.white, stroke: C.line, sw: 2 }), circle(cx, cy, r * 0.74, { fill: palette[0] })];
  const pts = [[-0.3, -0.25, 0.22], [0.28, -0.2, 0.18], [0.05, 0.3, 0.2], [-0.32, 0.22, 0.13], [0.33, 0.25, 0.12]];
  pts.forEach(([dx, dy, rr], i) => out.push(circle(cx + dx * r, cy + dy * r, rr * r, { fill: palette[1 + (i % (palette.length - 1))] })));
  return out.join("");
}

/* 02 · Cloud-Native Real Estate Platform on Microsoft Azure */
export function realEstate() {
  const out = [];
  const bx = 64, by = 132, bw = 700, bh = 600;
  out.push(browser(bx, by, bw, bh, { url: "property portal" }));
  // banner
  const ix = bx + 24, iy = by + 76, iw = bw - 48, ih = 250;
  out.push(rect(ix, iy, iw, ih, { r: 20, fill: grad([["#FFE3D3", 0], ["#FFF6EF", 1]], "v") }));
  out.push(circle(ix + iw - 110, iy + 70, 38, { fill: C.amber, op: 0.8 }));
  [[30, 120, 70, "#F4C7B0"], [110, 70, 90, "#EFB394"], [210, 140, 64, "#F4C7B0"], [430, 90, 80, "#EFB394"], [520, 130, 70, "#F4C7B0"]].forEach(([dx, hh, ww, f]) =>
    out.push(rect(ix + dx, iy + ih - hh, ww, hh, { r: 6, fill: f })));
  out.push(house(ix + 280, iy + 70, 150));
  out.push(rect(ix, iy + ih - 12, iw, 12, { fill: "#E9A07F", op: 0.5 }));
  // search pill
  out.push(rect(ix + 40, iy + ih - 34, iw - 80, 70, { r: 35, fill: C.white, shadow: 2 }));
  out.push(icon("pin", ix + 70, iy + ih - 13, 28, C.accent, 2.2));
  out.push(text(ix + 112, iy + ih + 8, "Search properties", { s: 21, w: 600, fill: C.ink2 }));
  out.push(circle(ix + iw - 80, iy + ih + 1, 25, { fill: brand("d") }));
  out.push(icon("search", ix + iw - 92, iy + ih - 11, 24, C.white, 2.4));
  // listings
  const tags = [["For sale", C.accent], ["For rent", C.violet], ["New", C.green]];
  for (let i = 0; i < 3; i++) {
    const lx = ix + i * 222, ly = iy + ih + 64;
    out.push(rect(lx, ly, 206, 190, { r: 18, fill: C.white, stroke: C.line }));
    out.push(rect(lx + 10, ly + 10, 186, 96, { r: 12, fill: [C.soft, C.violetSoft, C.greenSoft][i] }));
    out.push(house(lx + 70, ly + 26, 64, C.white, tags[i][1]));
    out.push(chipSvg(lx + 16, ly + 120, tags[i][0], { s: 14, h: 28, padX: 12, fill: C.surface, color: tags[i][1] }));
    out.push(rect(lx + 16, ly + 162, 120, 10, { r: 5, fill: C.line }));
  }
  // role-based access
  const rx = 800, ry = 96, rw = 380, rh = 360;
  out.push(card(rx, ry, rw, rh, { dark: true, r: 30, shadow: 3 }));
  out.push(text(rx + 30, ry + 52, "Role-based access", { s: 17, mono: true, fill: C.amber, up: true }));
  [["shieldCheck", "Admin", true], ["briefcase", "Agent", true], ["user", "Customer", true], ["users", "Vendor", false]].forEach(([ic, t, on], i) => {
    const yy = ry + 84 + i * 66;
    out.push(iconTile(ic, rx + 28, yy, 48, { fill: C.night3, color: C.white, r: 14 }));
    out.push(text(rx + 92, yy + 31, t, { s: 21, w: 700, fill: C.white }));
    out.push(toggle(rx + rw - 86, yy + 8, on));
  });
  // customer journey
  const jx = 800, jy = 488, jw = 380, jh = 330;
  out.push(card(jx, jy, jw, jh, { r: 30, shadow: 3 }));
  out.push(text(jx + 30, jy + 52, "Customer journey", { s: 17, mono: true, fill: C.accent, up: true }));
  const steps = ["Property discovery", "Lead management", "Service requests", "Transaction tracking"];
  out.push(line(jx + 46, jy + 92, jx + 46, jy + 92 + 3 * 62, { stroke: C.line, sw: 3 }));
  steps.forEach((t, i) => {
    const yy = jy + 92 + i * 62;
    if (i < 3) out.push(checkDot(jx + 46, yy, 15));
    else out.push(circle(jx + 46, yy, 15, { fill: C.white, stroke: C.accent, sw: 4 }));
    out.push(text(jx + 78, yy + 7, t, { s: 20, w: i === 3 ? 700 : 600, fill: i === 3 ? C.accent : C.ink }));
  });
  // azure + chips
  out.push(metric(64, 784, 360, { icon: "cloud", value: "Azure", label: "Cloud-native foundation" }));
  out.push(chipSvg(456, 800, "Key Vault", { icon: "lock", shadow: 1 }));
  out.push(chipSvg(626, 800, "JWT auth", { icon: "key", shadow: 1 }));
  out.push(chipSvg(456, 860, "SendGrid · Twilio", { icon: "bell", shadow: 1 }));
  out.push(connector(`M764 300H800`));
  out.push(connector(`M764 640H800`));
  return out;
}

/* 03 · Cloud-Native Food Ordering & Restaurant Management Platform */
export function foodOrdering() {
  const out = [];
  const px = 64, py = 96, pw = 360, ph = 800;
  out.push(phone(px, py, pw, ph));
  const s = screenOf(px, py, pw, ph);
  out.push(text(s.x + 28, s.y + 92, "Good evening", { s: 17, mono: true, fill: C.ink3, ls: 0 }));
  out.push(text(s.x + 28, s.y + 130, ["What's on", "the menu?"], { s: 32, w: 800, lh: 38, ls: -0.02 }));
  let chx = s.x + 28;
  ["Bowls", "Pizza", "Sides"].forEach((t, i) => {
    const c = chip(chx, s.y + 196, t, { s: 14, h: 32, padX: 12, fill: i === 0 ? C.night : C.surface, color: i === 0 ? C.white : C.ink2 });
    out.push(c.svg);
    chx += c.w + 8;
  });
  const foods = [
    ["Veggie bowl", ["#B9E3A8", "#4E9F3D", "#F2A93B", "#E8613C"]],
    ["Margherita", ["#F6D7A7", "#E8613C", "#FFFFFF", "#4E9F3D"]],
    ["Burger", ["#E9B872", "#8B4A2B", "#4E9F3D", "#F2A93B"]],
  ];
  foods.forEach(([t, pal], i) => {
    const fy = s.y + 256 + i * 126;
    out.push(rect(s.x + 18, fy, s.w - 36, 102, { r: 22, fill: C.surface }));
    out.push(plate(s.x + 70, fy + 51, 38, pal));
    out.push(text(s.x + 124, fy + 44, t, { s: 20, w: 700 }));
    out.push(rect(s.x + 124, fy + 62, 90, 9, { r: 4.5, fill: C.line }));
    out.push(circle(s.x + s.w - 60, fy + 51, 20, { fill: brand("d") }));
    out.push(path(`M${s.x + s.w - 68} ${fy + 51}h16M${s.x + s.w - 60} ${fy + 43}v16`, { stroke: C.white, sw: 3 }));
  });
  out.push(rect(s.x + 18, s.y + s.h - 96, s.w - 36, 70, { r: 35, fill: C.night }));
  out.push(icon("bag", s.x + 46, s.y + s.h - 75, 28, C.amber, 2.2));
  out.push(text(s.x + 88, s.y + s.h - 53, "Checkout · 3 items", { s: 19, w: 700, fill: C.white }));

  // order tracking
  const ox = 470, oy = 96, ow = 400, oh = 470;
  out.push(card(ox, oy, ow, oh, { r: 32, shadow: 3 }));
  out.push(text(ox + 32, oy + 54, "Order #2481", { s: 17, mono: true, fill: C.accent, up: true }));
  out.push(text(ox + 32, oy + 98, "On its way", { s: 32, w: 800, ls: -0.02 }));
  const steps = [["bag", "Order placed"], ["card", "Payment confirmed"], ["chef", "Kitchen preparing"], ["truck", "Out for delivery"]];
  out.push(line(ox + 60, oy + 150, ox + 60, oy + 150 + 3 * 78, { stroke: C.accent, sw: 4, so: 0.35 }));
  steps.forEach(([ic, t], i) => {
    const yy = oy + 150 + i * 78;
    const last = i === 3;
    out.push(circle(ox + 60, yy, 26, { fill: last ? brand("d") : C.soft, shadow: last ? "glow" : undefined }));
    out.push(icon(ic, ox + 47, yy - 13, 26, last ? C.white : C.accent, 2));
    out.push(text(ox + 104, yy + 8, t, { s: 21, w: last ? 800 : 600 }));
    if (!last) out.push(checkDot(ox + ow - 50, yy, 14));
  });

  // metrics
  out.push(metric(896, 120, 284, { icon: "zap", value: "Live", label: "Order updates" }));
  out.push(metric(896, 284, 284, { icon: "rocket", value: "Faster", label: "Feature delivery" }));
  out.push(chipSvg(896, 452, "Production stable", { dot: "#22A06B", shadow: 1 }));

  // microservices
  const mx = 470, my = 600, mw = 710, mh = 370;
  out.push(card(mx, my, mw, mh, { r: 32, shadow: 2 }));
  out.push(text(mx + 32, my + 52, "Microservices on AWS", { s: 17, mono: true, fill: C.accent, up: true }));
  const gx = mx + mw / 2, gy = my + 180;
  const svc = [["bag", "Orders", -1, -1], ["card", "Payments", 1, -1], ["truck", "Delivery", -1, 1], ["chef", "Restaurants", 1, 1]];
  svc.forEach(([ic, t, sx, sy]) => {
    out.push(connector(`M${gx + sx * 96} ${gy}C${gx + sx * 116} ${gy} ${gx + sx * 116} ${gy + sy * 58} ${gx + sx * 134} ${gy + sy * 58}`, { dash: "2 8" }));
  });
  out.push(rect(gx - 96, gy - 34, 192, 68, { r: 34, fill: C.night, shadow: 2 }));
  out.push(icon("server", gx - 72, gy - 13, 26, C.amber, 2));
  out.push(text(gx - 36, gy + 7, "API gateway", { s: 19, w: 700, fill: C.white }));
  svc.forEach(([ic, t, sx, sy]) => {
    const cx = sx < 0 ? gx - 314 : gx + 134, cy = gy + sy * 58 - 28;
    out.push(rect(cx, cy, 180, 56, { r: 18, fill: C.surface, stroke: C.line }));
    out.push(icon(ic, cx + 16, cy + 15, 26, C.accent, 2));
    out.push(text(cx + 54, cy + 35, t, { s: 18, w: 700 }));
  });
  ["Terraform", "Redis", "PostgreSQL", "Docker"].forEach((t, i, a) => {
    const xs = [mx + 32, mx + 200, mx + 338, mx + 528];
    out.push(chipSvg(xs[i], my + mh - 62, t, { s: 15, h: 36, padX: 14, fill: C.soft, color: C.accent }));
  });
  return out;
}

/* 04 · Enterprise Event Management & Ticketing Platform */
export function eventTicketing() {
  const out = [];
  const px = 64, py = 110, pw = 350, ph = 780;
  out.push(phone(px, py, pw, ph));
  const s = screenOf(px, py, pw, ph);
  out.push(text(s.x + 28, s.y + 94, "Choose seats", { s: 28, w: 800, ls: -0.02 }));
  out.push(path(`M${s.x + 50} ${s.y + 150}Q${s.x + s.w / 2} ${s.y + 120} ${s.x + s.w - 50} ${s.y + 150}`, { stroke: brand(), sw: 8 }));
  out.push(text(s.x + s.w / 2, s.y + 180, "Stage", { s: 15, mono: true, fill: C.ink3, anchor: "middle", up: true }));
  const r = rng(11);
  const cols = 7, rows = 8, cs = 30, gap = 8;
  const gx = s.x + (s.w - (cols * cs + (cols - 1) * gap)) / 2;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const sel = (j === 3 && (i === 3 || i === 4));
      const taken = !sel && r() > 0.58;
      out.push(rect(gx + i * (cs + gap), s.y + 210 + j * (cs + gap), cs, cs, {
        r: 8, fill: sel ? brand("d") : taken ? C.line : C.white, stroke: sel || taken ? undefined : C.ink3, sw: 1.5, so: 0.5,
      }));
    }
  out.push(rect(s.x + 18, s.y + s.h - 96, s.w - 36, 70, { r: 35, fill: brand() }));
  out.push(text(s.x + s.w / 2, s.y + s.h - 53, "Book 2 seats", { s: 21, w: 800, fill: C.white, anchor: "middle" }));

  // ticket (tilted)
  const tx = 446, ty = 150, tw = 440, th = 250;
  const tk = [
    rect(tx, ty, tw, th, { r: 28, fill: C.night, shadow: 3 }),
    rect(tx, ty, 12, th, { r: 6, fill: brand("v") }),
    text(tx + 40, ty + 56, "Live event", { s: 16, mono: true, fill: C.amber, up: true }),
    text(tx + 40, ty + 100, ["City Music", "Festival"], { s: 32, w: 800, fill: C.white, lh: 38, ls: -0.02 }),
    text(tx + 40, ty + 196, "SAT 18 JUL", { s: 16, mono: true, fill: C.nightInk }),
    text(tx + 40, ty + 222, "SEATS D4–D5", { s: 16, mono: true, fill: C.white, w: 700 }),
    path(`M${tx + 290} ${ty + 20}V${ty + th - 20}`, { stroke: C.night3, sw: 3, dash: "6 8" }),
    circle(tx + 290, ty, 16, { fill: "#FBF2EC" }),
    circle(tx + 290, ty + th, 16, { fill: "#F7EFE8" }),
    rect(tx + 312, ty + 50, 108, 108, { r: 12, fill: C.white }),
    qr(tx + 318, ty + 56, 96, 11, 5),
    text(tx + 366, ty + 196, "ADMIT 2", { s: 15, mono: true, fill: C.nightInk, anchor: "middle" }),
  ];
  out.push(g(tk, { t: `rotate(-5 ${tx + tw / 2} ${ty + th / 2})` }));

  // checkout
  const cx = 470, cy = 470, cw = 420, ch = 330;
  out.push(card(cx, cy, cw, ch, { r: 30, shadow: 3 }));
  out.push(text(cx + 30, cy + 52, "Multi-currency checkout", { s: 17, mono: true, fill: C.accent, up: true }));
  ["USD", "EUR", "GBP", "INR", "AED", "SGD"].forEach((t, i) => {
    const sel = i === 0;
    out.push(chipSvg(cx + 30 + (i % 3) * 122, cy + 82 + Math.floor(i / 3) * 56, t, { s: 17, h: 42, padX: 30, fill: sel ? C.night : C.surface, color: sel ? C.white : C.ink2 }));
  });
  out.push(rect(cx + 24, cy + ch - 100, cw - 48, 74, { r: 20, fill: C.greenSoft }));
  out.push(checkDot(cx + 66, cy + ch - 63, 18));
  out.push(text(cx + 100, cy + ch - 56, "Payment confirmed", { s: 21, w: 700, fill: C.green }));

  // traffic
  const fx = 924, fy = 440, fw = 256, fh = 300;
  out.push(card(fx, fy, fw, fh, { r: 28, shadow: 2 }));
  out.push(text(fx + 26, fy + 48, "Live traffic", { s: 16, mono: true, fill: C.accent, up: true }));
  const vals = [0.2, 0.25, 0.22, 0.35, 0.3, 0.55, 0.9, 0.75, 0.6, 0.45];
  vals.forEach((v, i) => out.push(rect(fx + 26 + i * 21, fy + 250 - v * 160, 14, v * 160, { r: 5, fill: i === 6 ? brand("v") : C.soft })));
  out.push(path(`M${fx + 20} ${fy + 108}H${fx + fw - 20}`, { stroke: C.green, sw: 2.5, dash: "6 6" }));
  out.push(text(fx + fw - 22, fy + 100, "auto-scale", { s: 14, mono: true, fill: C.green, anchor: "end", ls: 0 }));

  out.push(metric(924, 140, 256, { icon: "ticket", value: "Live", label: "Ticketing" }));
  out.push(chipSvg(924, 296, "Mobile + web", { icon: "phoneDev", shadow: 1 }));
  out.push(chipSvg(470, 840, "AWS · Terraform", { icon: "cloud", shadow: 1 }));
  out.push(chipSvg(728, 840, "Kotlin · Swift", { icon: "code", shadow: 1 }));
  out.push(chipSvg(924, 780, "Release velocity", { dot: "#22A06B", shadow: 1 }));
  return out;
}

/* 05 · Enterprise DevOps for Sustainability Platforms */
export function sustainability() {
  const out = [];
  const bx = 64, by = 96, bw = 720, bh = 540;
  out.push(browser(bx, by, bw, bh, { url: "emissions dashboard" }));
  const ix = bx + 28, iy = by + 80;
  out.push(text(ix, iy + 28, "Emissions intelligence", { s: 26, w: 800, ls: -0.02 }));
  [["Scope 1", C.green, [0.6, 0.5, 0.55, 0.4, 0.35]], ["Scope 2", C.accent, [0.7, 0.6, 0.62, 0.5, 0.42]], ["Scope 3", C.violet, [0.5, 0.55, 0.45, 0.4, 0.3]]].forEach(([t, col, v], i) => {
    const kx = ix + i * 222, ky = iy + 56;
    out.push(rect(kx, ky, 206, 110, { r: 18, fill: C.surface }));
    out.push(icon("leaf", kx + 18, ky + 18, 24, col, 2));
    out.push(text(kx + 52, ky + 38, t, { s: 18, w: 700 }));
    out.push(path(smoothPts(kx + 20, ky + 60, 166, 34, v), { stroke: col, sw: 3.5 }));
  });
  out.push(lineChart(ix, iy + 210, 420, 190, [0.85, 0.8, 0.82, 0.7, 0.66, 0.58, 0.5, 0.46, 0.38], { color: C.green, stroke: C.green }));
  out.push(text(ix, iy + 430, "Emissions trend · reporting period", { s: 15, mono: true, fill: C.ink3, ls: 0 }));
  out.push(donut(ix + 560, iy + 300, 86, [{ v: 0.32, color: C.green }, { v: 0.4, color: C.accent }, { v: 0.28, color: C.violet }], { sw: 26 }));
  out.push(icon("leaf", ix + 538, iy + 278, 44, C.green, 2.2));

  // tenants
  ["Tenant C", "Tenant B", "Tenant A"].forEach((t, i) => {
    const x = 830 + (2 - i) * 0, y = 112 + i * 52;
    const top = i === 2;
    out.push(card(830 + (2 - i) * 18, y, 350 - (2 - i) * 36, top ? 250 : 120, { r: 26, shadow: top ? 3 : 1 }));
    if (!top) out.push(text(862 + (2 - i) * 18 - 18, y + 38, t, { s: 15, mono: true, fill: C.ink3, up: true }));
    if (top) {
      out.push(text(862, y + 52, "Multi-tenant", { s: 17, mono: true, fill: C.accent, up: true }));
      out.push(text(862, y + 94, t, { s: 30, w: 800, ls: -0.02 }));
      out.push(iconTile("db", 862, y + 128, 58, { r: 16 }));
      out.push(text(936, y + 152, "Isolated database", { s: 19, w: 700 }));
      out.push(text(936, y + 178, "Tenant protection", { s: 15, mono: true, fill: C.ink3, ls: 0 }));
      out.push(iconTile("lock", 1102, y + 32, 50, { fill: C.night, color: C.amber, r: 15 }));
    }
  });
  out.push(metric(830, 470, 350, { icon: "shieldCheck", value: "Secure", label: "File handling" }));

  // pipeline
  const lx = 64, ly = 690, lw = 1116, lh = 220;
  out.push(card(lx, ly, lw, lh, { r: 32, dark: true, shadow: 3 }));
  out.push(text(lx + 34, ly + 54, "Azure DevOps pipeline", { s: 17, mono: true, fill: C.amber, up: true }));
  const st = [["git", "Commit"], ["gear", "Build"], ["shieldCheck", "SonarQube"], ["cube", "Docker"], ["cloud", "Container Apps"]];
  const step = (lw - 240) / (st.length - 1);
  out.push(line(lx + 120, ly + 132, lx + 120 + step * 4, ly + 132, { stroke: C.accent, sw: 4, so: 0.7 }));
  st.forEach(([ic, t], i) => {
    const cx = lx + 120 + i * step;
    out.push(circle(cx, ly + 132, 34, { fill: i === 4 ? brand("d") : C.night2, stroke: C.night3, sw: 2 }));
    out.push(icon(ic, cx - 15, ly + 117, 30, C.white, 2));
    out.push(text(cx, ly + 194, t, { s: 18, w: 700, fill: C.white, anchor: "middle" }));
  });
  out.push(chipSvg(lx + lw - 214, ly + 30, "Terraform IaC", { s: 15, h: 36, fill: C.night2, color: C.white, dot: "#4ADE80" }));
  return out;
}
function smoothPts(x, y, w, h, vals) {
  const pts = vals.map((v, i) => [Math.round(x + (w * i) / (vals.length - 1)), Math.round(y + h - v * h)]);
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    d += `C${(x0 + x1) / 2} ${y0} ${(x0 + x1) / 2} ${y1} ${x1} ${y1}`;
  }
  return d;
}

/* 06 · Tokenized Education Commerce Platform */
export function tokenizedEdu() {
  const out = [];
  // NFT card
  const nx = 446, ny = 110, nw = 360, nh = 560;
  out.push(card(nx, ny, nw, nh, { dark: true, r: 34, shadow: 3 }));
  const ax = nx + 20, ay = ny + 20, aw = nw - 40, ah = 300;
  out.push(rect(ax, ay, aw, ah, { r: 24, fill: grad([[C.violet, 0], [C.accent, 0.7], [C.amber, 1]], "d") }));
  const acx = ax + aw / 2, acy = ay + ah / 2;
  [0, 60, 120].forEach((a) => out.push(ellipse(acx, acy, 110, 40, { stroke: C.white, sw: 3, rot: a, op: 0.85 })));
  out.push(circle(acx, acy, 22, { fill: C.white }));
  [[acx + 104, acy, 0], [acx - 52, acy - 90, 0], [acx - 52, acy + 90, 0]].forEach(([x, y]) => out.push(circle(x, y, 9, { fill: C.amber, stroke: C.white, sw: 3 })));
  out.push(chipSvg(ax + 16, ay + 16, "ERC-721", { s: 14, h: 32, padX: 12, fill: C.night, color: C.white }));
  out.push(text(nx + 28, ny + 368, "Purchase NFT", { s: 16, mono: true, fill: C.amber, up: true }));
  out.push(text(nx + 28, ny + 408, "STEM Robotics Kit", { s: 29, w: 800, fill: C.white, ls: -0.02 }));
  out.push(text(nx + 28, ny + 442, "#0421 · burnable", { s: 16, mono: true, fill: C.nightInk, ls: 0 }));
  out.push(rect(nx + 20, ny + nh - 92, nw - 40, 72, { r: 20, fill: C.night2 }));
  out.push(icon("coin", nx + 40, ny + nh - 70, 28, C.amber, 2));
  out.push(text(nx + 80, ny + nh - 49, "Paid in EDR", { s: 20, w: 700, fill: C.white }));
  out.push(chipSvg(nx + nw - 150, ny + nh - 74, "Discount", { s: 13, h: 36, padX: 12, fill: brand(), color: C.white }));

  // wallet
  const wx = 64, wy = 190, ww = 340, wh = 400;
  out.push(card(wx, wy, ww, wh, { r: 30, shadow: 3 }));
  out.push(text(wx + 28, wy + 52, "Wallet", { s: 17, mono: true, fill: C.accent, up: true }));
  out.push(iconTile("wallet", wx + 28, wy + 76, 58, { r: 16 }));
  out.push(text(wx + 102, wy + 102, "EDR token", { s: 22, w: 800 }));
  out.push(text(wx + 102, wy + 128, "ERC-20 utility", { s: 15, mono: true, fill: C.ink3, ls: 0 }));
  out.push(text(wx + 28, wy + 186, "EDR / USD", { s: 15, mono: true, fill: C.ink2 }));
  out.push(text(wx + ww - 28, wy + 186, "Chainlink feed", { s: 14, mono: true, fill: C.green, anchor: "end", ls: 0 }));
  out.push(lineChart(wx + 28, wy + 206, ww - 56, 100, [0.4, 0.45, 0.42, 0.55, 0.5, 0.62, 0.6, 0.72], { grid: false }));
  out.push(rect(wx + 24, wy + wh - 76, ww - 48, 56, { r: 28, fill: C.night }));
  out.push(icon("link", wx + 50, wy + wh - 62, 26, C.amber, 2));
  out.push(text(wx + 88, wy + wh - 41, "WalletConnect", { s: 19, w: 700, fill: C.white }));

  // on-chain steps
  const steps = [["cube", "Atomic settlement", "PurchaseSettlement.sol"], ["users", "Verifier queue", "VerifierQueue.sol"], ["file", "Audit log", "On-chain hash registry"]];
  steps.forEach(([ic, t, s], i) => {
    const x = 846, y = 150 + i * 168;
    out.push(card(x, y, 334, 130, { r: 26, shadow: 2 }));
    out.push(iconTile(ic, x + 24, y + 30, 70, { fill: i === 0 ? brand("d") : C.soft, color: i === 0 ? C.white : C.accent, r: 20, is: 34 }));
    out.push(text(x + 112, y + 60, t, { s: 21, w: 800 }));
    out.push(text(x + 112, y + 88, s, { s: 13, mono: true, fill: C.ink3, ls: 0 }));
    if (i < 2) out.push(path(`M${x + 59} ${y + 130}V${y + 168}`, { stroke: C.accent, sw: 3, dash: "2 8" }));
  });
  out.push(connector(`M404 390H446`));
  out.push(connector(`M806 390H846`));
  // bottom
  out.push(metric(64, 640, 340, { icon: "shieldCheck", value: "Atomic", label: "Settlement integrity" }));
  ["Polygon L2", "IPFS", "OpenZeppelin RBAC"].forEach((t, i) => out.push(chipSvg([446, 640, 446][i], [720, 720, 784][i], t, { icon: ["layers", "globe", "lock"][i], shadow: 1 })));
  out.push(metric(846, 664, 334, { icon: "users", value: "Governed", vs: 32, label: "Vendors & verifiers" }));
  return out;
}

/* 07 · Enterprise AI Search & Knowledge Assistant */
export function aiSearch() {
  const out = [];
  // search bar
  const sx = 120, sy = 96, sw = 1000, shh = 112;
  out.push(rect(sx, sy, sw, shh, { r: 56, fill: C.white, stroke: C.line, shadow: 3 }));
  out.push(iconTile("sparkles", sx + 24, sy + 24, 64, { fill: brand("d"), color: C.white, r: 32, is: 32 }));
  out.push(text(sx + 112, sy + 66, "How do we onboard a new enterprise client?", { s: 26, w: 600 }));
  out.push(circle(sx + sw - 56, sy + 56, 32, { fill: C.night }));
  out.push(icon("send", sx + sw - 70, sy + 42, 28, C.white, 2));

  // sources (left)
  const src = [["file", "Docs"], ["msg", "Chat"], ["code", "Code"], ["db", "CRM"]];
  src.forEach(([ic, t], i) => {
    const y = 270 + i * 128;
    out.push(card(64, y, 200, 96, { r: 24, shadow: 1 }));
    out.push(iconTile(ic, 84, y + 22, 52, { r: 15 }));
    out.push(text(152, y + 56, t, { s: 21, w: 700 }));
    out.push(connector(`M264 ${y + 48}C300 ${y + 48} 300 480 330 480`, { op: 0.6 }));
  });

  // answer
  const ax = 330, ay = 262, aw = 580, ah = 480;
  out.push(card(ax, ay, aw, ah, { r: 32, shadow: 3 }));
  out.push(iconTile("sparkles", ax + 30, ay + 30, 48, { r: 14 }));
  out.push(text(ax + 92, ay + 62, "AI answer", { s: 22, w: 800 }));
  out.push(chipSvg(ax + aw - 196, ay + 36, "Context-aware", { s: 13, h: 34, padX: 12, fill: C.greenSoft, color: C.green }));
  out.push(text(ax + 30, ay + 128, ["Follow the onboarding playbook:", "kick-off call, SSO set-up, then", "connect their data sources."], { s: 22, w: 500, fill: C.ink, lh: 34 }));
  out.push(skel(ax + 30, ay + 250, [520, 470, 300], { h: 10, gap: 24 }));
  out.push(text(ax + 30, ay + 362, "Sources", { s: 15, mono: true, fill: C.ink3, up: true }));
  let cx = ax + 30;
  ["Confluence", "Jira", "Slack", "Drive"].forEach((t) => {
    const c = chip(cx, ay + 384, t, { s: 14, h: 38, padX: 14, fill: C.surface, color: C.ink2, icon: "link" });
    out.push(c.svg);
    cx += c.w + 10;
  });

  // permissions (right)
  const px = 946, py = 262, pw = 234, ph = 360;
  out.push(card(px, py, pw, ph, { dark: true, r: 28, shadow: 3 }));
  out.push(text(px + 24, py + 50, "Permissions", { s: 16, mono: true, fill: C.amber, up: true }));
  [["Engineering", true], ["Sales", true], ["Finance", false], ["HR", false]].forEach(([t, ok], i) => {
    const y = py + 82 + i * 64;
    out.push(rect(px + 16, y, pw - 32, 52, { r: 16, fill: C.night2 }));
    out.push(icon(ok ? "check" : "lock", px + 30, y + 14, 24, ok ? "#4ADE80" : C.amber, 2.2));
    out.push(text(px + 66, y + 33, t, { s: 18, w: 700, fill: C.white }));
  });
  out.push(connector(`M910 440H946`));

  out.push(metric(330, 790, 340, { icon: "search", value: "Faster", label: "Knowledge discovery" }));
  out.push(metric(700, 790, 300, { icon: "shieldCheck", value: "SSO", label: "RBAC · audit logging" }));
  out.push(chipSvg(946, 660, "Self-hosted", { icon: "server", shadow: 1 }));
  out.push(chipSvg(64, 800, "30+ connectors", { icon: "link", shadow: 1 }));
  out.push(chipSvg(64, 860, "RAG pipeline", { icon: "layers", shadow: 1 }));
  return out;
}

PAGES_A.push(
  { slug: "cloud-native-real-estate-platform-development", title: "Cloud-Native Real Estate Platform Development on Microsoft Azure", draw: realEstate },
  { slug: "food-ordering-platform-development", title: "Cloud-Native Food Ordering & Restaurant Management Platform", draw: foodOrdering },
  { slug: "enterprise-event-management-platform", title: "Enterprise Event Management & Ticketing Platform", draw: eventTicketing },
  { slug: "devops-automation-multi-tenant-sustainability-platform", title: "Enterprise DevOps for Sustainability Platforms", draw: sustainability },
  { slug: "blockchain-powered-edtech-marketplace", title: "Tokenized Education Commerce Platform", draw: tokenizedEdu },
  { slug: "enterprise-ai-knowledge-assistant-platform", title: "Enterprise AI Search & Knowledge Assistant", draw: aiSearch },
);
