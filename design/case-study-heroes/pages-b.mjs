import {
  C, card, chip, chipSvg, circle, connector, icon, iconTile, metric, path, rect, text, brand, grad, checkDot, bar,
  browser, phone, screenOf, skel, lineChart, donut, ring, line, ellipse, g, smooth,
} from "./lib.mjs";

const stars = (x, y, n, size = 22, of = 5) =>
  Array.from({ length: of }, (_, i) =>
    `<g transform="translate(${x + i * (size + 4)} ${y}) scale(${size / 24})"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" fill="${i < n ? C.amber : C.line}"/></g>`,
  ).join("");

const avatar = (cx, cy, r, fill, initials) =>
  circle(cx, cy, r, { fill }) + text(cx, cy + r * 0.34, initials, { s: r * 0.9, w: 700, fill: C.white, anchor: "middle" });

/* 08 · AI-Powered Review Engagement Platform */
export function reviews() {
  const out = [];
  const revs = [
    ["AK", C.violet, 5, ["Fast delivery and friendly", "staff. Loved it!"], "Positive", C.green, C.greenSoft, "Google"],
    ["JM", C.blue, 2, ["My order arrived late", "and cold."], "Negative", C.red, C.redSoft, "Yelp"],
    ["SR", C.orange, 4, ["Great value, will be", "back next week."], "Positive", C.green, C.greenSoft, "Facebook"],
  ];
  revs.forEach(([ini, col, n, body, tag, tc, tf, src], i) => {
    const x = 64, y = 96 + i * 236, w = 380, h = 212;
    out.push(card(x, y, w, h, { r: 26, shadow: i === 1 ? 3 : 1, stroke: i === 1 ? C.accent : undefined }));
    out.push(avatar(x + 50, y + 52, 26, col, ini));
    out.push(stars(x + 92, y + 30, n, 22));
    out.push(text(x + 92, y + 78, src, { s: 15, mono: true, fill: C.ink3, up: true }));
    out.push(text(x + 26, y + 124, body, { s: 20, w: 500, lh: 28 }));
    out.push(chipSvg(x + w - 26 - chip(0, 0, tag, { s: 14, h: 32, padX: 12 }).w, y + 34, tag, { s: 14, h: 32, padX: 12, fill: tf, color: tc }));
  });

  // AI reply composer
  const ax = 480, ay = 188, aw = 410, ah = 420;
  out.push(connector(`M444 434H480`));
  out.push(card(ax, ay, aw, ah, { r: 32, shadow: 3 }));
  out.push(iconTile("sparkles", ax + 28, ay + 28, 52, { fill: brand("d"), color: C.white, r: 16 }));
  out.push(text(ax + 96, ay + 54, "AI reply draft", { s: 23, w: 800 }));
  out.push(text(ax + 96, ay + 78, "Personalised · on-brand", { s: 14, mono: true, fill: C.ink3, ls: 0 }));
  out.push(rect(ax + 24, ay + 108, aw - 48, 160, { r: 22, fill: C.soft }));
  out.push(text(ax + 48, ay + 152, ["Sorry about the delay, Jamie.", "We've added a credit to", "your next order."], { s: 21, w: 500, lh: 32 }));
  ["Empathetic", "Resolves issue"].forEach((t, i) => out.push(chipSvg(ax + 24 + i * 172, ay + 292, t, { s: 13, h: 34, padX: 12, icon: "check", fill: C.surface, color: C.ink2, ic: C.green })));
  out.push(rect(ax + 24, ay + ah - 84, aw - 48, 60, { r: 30, fill: brand() }));
  out.push(icon("send", ax + aw / 2 - 72, ay + ah - 67, 24, C.white, 2.2));
  out.push(text(ax + aw / 2 - 38, ay + ah - 47, "Send reply", { s: 20, w: 800, fill: C.white }));

  // sentiment
  const sx = 920, sy = 96, sw = 260, shh = 360;
  out.push(card(sx, sy, sw, shh, { r: 28, shadow: 2 }));
  out.push(text(sx + 26, sy + 50, "Sentiment", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(donut(sx + sw / 2, sy + 160, 72, [{ v: 0.62, color: C.green }, { v: 0.24, color: C.amber }, { v: 0.14, color: C.red }], { sw: 24 }));
  out.push(icon("thumb", sx + sw / 2 - 20, sy + 140, 40, C.green, 2.2));
  [["Positive", C.green], ["Neutral", C.amber], ["Negative", C.red]].forEach(([t, c], i) => {
    out.push(circle(sx + 34, sy + 274 + i * 28, 6, { fill: c }));
    out.push(text(sx + 50, sy + 280 + i * 28, t, { s: 16, w: 600, fill: C.ink2 }));
  });
  out.push(metric(920, 484, 260, { icon: "clock", value: "Faster", label: "Response time" }));

  // engagement chart
  const ex = 480, ey = 650, ew = 700, eh = 260;
  out.push(card(ex, ey, ew, eh, { r: 30, shadow: 2 }));
  out.push(text(ex + 30, ey + 50, "Customer engagement", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(chipSvg(ex + ew - 170, ey + 26, "Growing", { s: 14, h: 34, padX: 12, icon: "trend", fill: C.greenSoft, color: C.green, ic: C.green }));
  const v = [0.3, 0.38, 0.35, 0.5, 0.56, 0.62, 0.74, 0.7, 0.86];
  v.forEach((h, i) => out.push(rect(ex + 40 + i * 72, ey + eh - 32 - h * 150, 44, h * 150, { r: 10, fill: i === v.length - 1 ? brand("v") : C.soft })));
  out.push(chipSvg(64, 830, "Google · Yelp · Facebook", { icon: "link", shadow: 1 }));
  return out;
}

/* 09 · AI-Powered Multi-Asset Portfolio Platform */
export function portfolio() {
  const out = [];
  const bx = 64, by = 96, bw = 760, bh = 560;
  out.push(browser(bx, by, bw, bh, { url: "portfolio overview" }));
  const ix = bx + 30, iy = by + 82;
  out.push(text(ix, iy + 30, "Portfolio overview", { s: 28, w: 800, ls: -0.02 }));
  out.push(chipSvg(ix, iy + 52, "AI forecast", { s: 14, h: 34, padX: 12, icon: "sparkles", fill: C.soft, color: C.accent }));
  ["1W", "1M", "1Y", "All"].forEach((t, i) => out.push(chipSvg(ix + 420 + i * 62, iy + 4, t, { s: 13, h: 32, padX: 12, fill: i === 2 ? C.night : C.surface, color: i === 2 ? C.white : C.ink2 })));
  // chart with forecast band
  const cx0 = ix, cy0 = iy + 120, cw = 420, ch = 280;
  const hist = [0.2, 0.28, 0.24, 0.36, 0.33, 0.46, 0.5, 0.58];
  out.push(lineChart(cx0, cy0, cw * 0.7, ch, hist, { dot: true }));
  const lx = cx0 + cw * 0.7, ly = cy0 + ch - 0.58 * ch;
  out.push(path(`M${lx} ${ly}L${cx0 + cw} ${cy0 + ch - 0.92 * ch}L${cx0 + cw} ${cy0 + ch - 0.62 * ch}Z`, { fill: C.accent, fo: 0.12 }));
  out.push(path(`M${lx} ${ly}L${cx0 + cw} ${cy0 + ch - 0.78 * ch}`, { stroke: C.accent, sw: 4, dash: "8 9" }));
  out.push(text(cx0 + cw - 4, cy0 + ch - 0.95 * ch - 10, "forecast", { s: 14, mono: true, fill: C.accent, anchor: "end", ls: 0 }));
  // allocation
  const dx = ix + 560, dy = iy + 220;
  out.push(donut(dx, dy, 90, [{ v: 0.42, color: C.accent }, { v: 0.24, color: C.violet }, { v: 0.2, color: C.amber }, { v: 0.14, color: C.green }], { sw: 28 }));
  out.push(text(dx, dy + 8, "Mix", { s: 22, w: 800, anchor: "middle" }));
  [["Equities", C.accent], ["Crypto", C.violet], ["Real estate", C.amber], ["Bonds", C.green]].forEach(([t, c], i) => {
    const lx2 = ix + 470 + (i % 2) * 120, ly2 = iy + 356 + Math.floor(i / 2) * 32;
    out.push(circle(lx2 + 6, ly2 - 5, 6, { fill: c }));
    out.push(text(lx2 + 20, ly2, t, { s: 15, w: 600, fill: C.ink2 }));
  });

  // metrics (real results)
  out.push(metric(860, 96, 320, { icon: "clock", value: "62%", label: "Faster monitoring" }));
  out.push(metric(860, 248, 320, { icon: "trend", value: "3×", label: "Forecast accuracy" }));
  out.push(metric(860, 400, 320, { icon: "target", value: "45%", label: "Fewer errors" }));

  // alert
  const ax = 64, ay = 700, aw = 560, ah = 170;
  out.push(card(ax, ay, aw, ah, { dark: true, r: 30, shadow: 3 }));
  out.push(iconTile("bell", ax + 28, ay + 40, 64, { fill: brand("d"), color: C.white, r: 20 }));
  out.push(text(ax + 116, ay + 64, "Real-time alert", { s: 16, mono: true, fill: C.amber, up: true }));
  out.push(text(ax + 116, ay + 102, "Rebalance suggested", { s: 26, w: 800, fill: C.white, ls: -0.02 }));
  out.push(text(ax + 116, ay + 132, "Crypto is above its target mix", { s: 17, w: 500, fill: C.nightInk }));
  // asset tiles
  [["Equities", C.accent, [0.3, 0.4, 0.35, 0.55, 0.6, 0.7]], ["Crypto", C.violet, [0.5, 0.3, 0.6, 0.45, 0.75, 0.8]]].forEach(([t, c, v], i) => {
    const tx = 656 + i * 270, ty = 700;
    out.push(card(tx, ty, 254, 170, { r: 26, shadow: 1 }));
    out.push(text(tx + 24, ty + 46, t, { s: 20, w: 800 }));
    out.push(icon("trend", tx + 200, ty + 26, 28, C.green, 2.2));
    out.push(path(smooth(v.map((vv, k) => [tx + 24 + k * 41, ty + 140 - vv * 70])), { stroke: c, sw: 4 }));
  });
  out.push(chipSvg(860, 560, "Mobile + web", { icon: "phoneDev", shadow: 1 }));
  return out;
}

/* 10 · AI-Powered Meal Tracking for Calorie Counting */
export function calorie() {
  const out = [];
  const px = 72, py = 80, pw = 380, ph = 860;
  out.push(phone(px, py, pw, ph, { screen: C.night }));
  const s = screenOf(px, py, pw, ph);
  out.push(text(s.x + s.w / 2, s.y + 92, "Scan your meal", { s: 20, w: 700, fill: C.white, anchor: "middle" }));
  const cx = s.x + s.w / 2, cy = s.y + 300;
  // plate
  out.push(circle(cx, cy, 140, { fill: "#F4EFEA" }));
  out.push(circle(cx, cy, 112, { fill: C.white }));
  out.push(path(`M${cx - 92} ${cy - 20}C${cx - 80} ${cy - 92} ${cx - 10} ${cy - 104} ${cx + 8} ${cy - 40}C${cx - 20} ${cy - 10} ${cx - 60} ${cy + 10} ${cx - 92} ${cy - 20}Z`, { fill: "#7CC46A" }));
  [[-62, -52, 14, "#4E9F3D"], [-30, -70, 12, "#E8613C"], [-50, -24, 10, "#F2A93B"]].forEach(([dx, dy, r, f]) => out.push(circle(cx + dx, cy + dy, r, { fill: f })));
  out.push(path(`M${cx + 18} ${cy - 70}C${cx + 80} ${cy - 84} ${cx + 104} ${cy - 20} ${cx + 82} ${cy + 20}C${cx + 50} ${cy + 10} ${cx + 20} ${cy - 20} ${cx + 18} ${cy - 70}Z`, { fill: "#C8743C" }));
  out.push(path(`M${cx + 34} ${cy - 50}l40 40M${cx + 48} ${cy - 62}l36 36`, { stroke: "#9A5226", sw: 4 }));
  out.push(path(`M${cx - 70} ${cy + 30}C${cx - 40} ${cy + 96} ${cx + 40} ${cy + 100} ${cx + 74} ${cy + 40}C${cx + 30} ${cy + 20} ${cx - 30} ${cy + 18} ${cx - 70} ${cy + 30}Z`, { fill: "#F7EBD3" }));
  // scan corners
  const k = 168, L = 44;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) =>
    out.push(path(`M${cx + sx * k} ${cy + sy * (k - L)}V${cy + sy * k}H${cx + sx * (k - L)}`, { stroke: C.amber, sw: 6 })));
  // detection tags
  [["Salad", cx - 156, cy - 150], ["Chicken", cx + 20, cy - 140], ["Rice", cx - 70, cy + 120]].forEach(([t, x, y]) =>
    out.push(chipSvg(x, y, t, { s: 14, h: 34, padX: 12, dot: "#4ADE80", fill: C.white, color: C.ink })));
  // bottom sheet
  const by = s.y + 520;
  out.push(rect(s.x, by, s.w, s.h - (by - s.y), { r: 40, fill: C.white }));
  out.push(rect(cx - 30, by + 14, 60, 6, { r: 3, fill: C.line }));
  out.push(text(s.x + 28, by + 66, "Meal detected", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(text(s.x + 28, by + 112, "590 kcal", { s: 40, w: 800, ls: -0.02 }));
  [["Protein", 0.62, C.accent], ["Carbs", 0.48, C.amber], ["Fat", 0.3, C.violet]].forEach(([t, p, c], i) => {
    const yy = by + 150 + i * 44;
    out.push(text(s.x + 28, yy + 14, t, { s: 16, w: 600, fill: C.ink2 }));
    out.push(bar(s.x + 120, yy + 4, s.w - 150, p, { h: 12, fill: c }));
  });

  // daily ring
  const rx = 500, ry = 110, rw = 330, rh = 360;
  out.push(card(rx, ry, rw, rh, { r: 30, shadow: 3 }));
  out.push(text(rx + 28, ry + 52, "Today", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(ring(rx + rw / 2, ry + 200, 100, 0.68, { sw: 22 }));
  out.push(icon("flame", rx + rw / 2 - 18, ry + 150, 36, C.accent, 2.2));
  out.push(text(rx + rw / 2, ry + 226, "1,420", { s: 34, w: 800, anchor: "middle" }));
  out.push(text(rx + rw / 2, ry + 252, "of 2,100 kcal", { s: 15, mono: true, fill: C.ink3, anchor: "middle", ls: 0 }));
  // insight
  const ix = 862, iy = 110, iw = 318, ih = 360;
  out.push(card(ix, iy, iw, ih, { dark: true, r: 30, shadow: 3 }));
  out.push(iconTile("sparkles", ix + 26, iy + 28, 56, { fill: brand("d"), color: C.white, r: 18 }));
  out.push(text(ix + 26, iy + 132, "Personalised insight", { s: 15, mono: true, fill: C.amber, up: true }));
  out.push(text(ix + 26, iy + 176, ["Add a protein-rich", "snack this afternoon", "to stay on track."], { s: 23, w: 700, fill: C.white, lh: 32 }));
  out.push(chipSvg(ix + 26, iy + ih - 62, "GenAI coach", { s: 14, h: 36, padX: 12, fill: C.night2, color: C.white, dot: "#4ADE80" }));
  // weekly
  const wx = 500, wy = 506, ww = 680, wh = 250;
  out.push(card(wx, wy, ww, wh, { r: 30, shadow: 2 }));
  out.push(text(wx + 28, wy + 50, "This week", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(chipSvg(wx + ww - 198, wy + 26, "5-day streak", { s: 14, h: 34, padX: 12, icon: "flame", fill: C.soft, color: C.accent }));
  ["M", "T", "W", "T", "F", "S", "S"].forEach((d, i) => {
    const h = [0.7, 0.85, 0.6, 0.9, 0.75, 0.5, 0.3][i];
    const x = wx + 40 + i * 90;
    out.push(rect(x, wy + 200 - h * 120, 48, h * 120, { r: 12, fill: i === 4 ? brand("v") : C.soft }));
    out.push(text(x + 24, wy + 230, d, { s: 15, mono: true, fill: C.ink3, anchor: "middle" }));
  });
  out.push(metric(500, 800, 330, { icon: "camera", value: "Photo", label: "Calorie estimate" }));
  out.push(chipSvg(862, 820, "Computer vision", { icon: "scan", shadow: 1 }));
  return out;
}

/* 11 · SleepBleep: Drowsy Driving Detection System */
export function drowsy() {
  const out = [];
  const px = 72, py = 80, pw = 380, ph = 860;
  out.push(phone(px, py, pw, ph, { screen: "#1E1B24" }));
  const s = screenOf(px, py, pw, ph);
  out.push(chipSvg(s.x + 28, s.y + 70, "Monitoring", { s: 14, h: 34, padX: 12, dot: "#4ADE80", fill: C.night3, color: C.white }));
  const cx = s.x + s.w / 2, cy = s.y + 330;
  // face
  out.push(ellipse(cx, cy, 104, 134, { fill: "#2C2833", stroke: C.night3, sw: 3 }));
  out.push(path(`M${cx - 70} ${cy - 30}q22 14 44 0M${cx + 26} ${cy - 30}q22 14 44 0`, { stroke: C.white, sw: 5 }));
  out.push(path(`M${cx} ${cy - 6}v34`, { stroke: C.nightInk, sw: 3, so: 0.5 }));
  out.push(path(`M${cx - 30} ${cy + 66}q30 14 60 0`, { stroke: C.nightInk, sw: 4, so: 0.7 }));
  // landmarks
  const pts = [];
  for (let i = 0; i <= 12; i++) { const a = Math.PI * (0.1 + 0.8 * (i / 12)); pts.push([cx - Math.cos(a) * 100, cy + Math.sin(a) * 128]); }
  [[-74, -30], [-48, -22], [-26, -30], [26, -30], [48, -22], [70, -30], [-60, -44], [-40, -44], [40, -44], [60, -44], [0, 26], [-30, 66], [30, 66], [0, 74]].forEach(([dx, dy]) => pts.push([cx + dx, cy + dy]));
  pts.forEach(([x, y]) => out.push(circle(x, y, 4, { fill: C.amber })));
  // eye boxes
  out.push(rect(cx - 86, cy - 54, 74, 44, { r: 8, stroke: C.red, sw: 3 }));
  out.push(rect(cx + 14, cy - 54, 74, 44, { r: 8, stroke: C.red, sw: 3 }));
  // scan frame
  const k = 160, L = 40;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) =>
    out.push(path(`M${cx + sx * k} ${cy + sy * (k - L)}V${cy + sy * k}H${cx + sx * (k - L)}`, { stroke: C.accent, sw: 6 })));
  // alert banner
  const ay = s.y + s.h - 220;
  out.push(rect(s.x + 18, ay, s.w - 36, 190, { r: 30, fill: C.red, shadow: 2 }));
  out.push(icon("alert", s.x + 44, ay + 30, 40, C.white, 2.4));
  out.push(text(s.x + 44, ay + 112, ["Drowsiness", "detected"], { s: 30, w: 800, fill: C.white, lh: 36, ls: -0.02 }));
  out.push(text(s.x + 44, ay + 172, "Take a break", { s: 17, mono: true, fill: "#FFE3E3", ls: 0 }));

  // gauge
  const gx = 500, gy = 100, gw = 380, gh = 330;
  out.push(card(gx, gy, gw, gh, { r: 30, shadow: 3 }));
  out.push(text(gx + 28, gy + 50, "Fatigue score", { s: 16, mono: true, fill: C.accent, up: true }));
  const ccx = gx + gw / 2, ccy = gy + 250, R = 120;
  const arc = (a0, a1, col) => {
    const p = (a) => [ccx + R * Math.cos(Math.PI * (1 - a)), ccy - R * Math.sin(Math.PI * (1 - a))];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return path(`M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`, { stroke: col, sw: 26, cap: "butt" });
  };
  out.push(arc(0, 0.32, C.green), arc(0.34, 0.64, C.amber), arc(0.66, 1, C.red));
  const na = Math.PI * (1 - 0.82);
  out.push(line(ccx, ccy, ccx + 96 * Math.cos(na), ccy - 96 * Math.sin(na), { stroke: C.ink, sw: 7 }));
  out.push(circle(ccx, ccy, 14, { fill: C.ink }));
  out.push(text(ccx, ccy + 54, "High", { s: 26, w: 800, fill: C.red, anchor: "middle" }));
  // event log
  const ex = 910, ey = 100, ew = 270, eh = 330;
  out.push(card(ex, ey, ew, eh, { dark: true, r: 30, shadow: 3 }));
  out.push(text(ex + 24, ey + 50, "Live events", { s: 16, mono: true, fill: C.amber, up: true }));
  [["eye", "Eyes closed", C.amber], ["moon", "Yawn detected", C.amber], ["bell", "Alarm sounded", "#FF7A7A"], ["phone", "Contact alerted", "#4ADE80"]].forEach(([ic, t, c], i) => {
    const y = ey + 84 + i * 60;
    out.push(iconTile(ic, ex + 20, y, 44, { fill: C.night3, color: c, r: 13 }));
    out.push(text(ex + 76, y + 28, t, { s: 17, w: 700, fill: C.white }));
  });
  // map
  const mx = 500, my = 470, mw = 680, mh = 330;
  out.push(card(mx, my, mw, mh, { r: 30, shadow: 2 }));
  out.push(rect(mx + 16, my + 16, mw - 32, mh - 32, { r: 20, fill: "#F3EEE8" }));
  out.push(path(`M${mx + 16} ${my + 230}C${mx + 160} ${my + 210} ${mx + 210} ${my + 90} ${mx + 360} ${my + 110}S${mx + 560} ${my + 250} ${mx + mw - 16} ${my + 200}`, { stroke: C.white, sw: 30 }));
  out.push(path(`M${mx + 16} ${my + 230}C${mx + 160} ${my + 210} ${mx + 210} ${my + 90} ${mx + 360} ${my + 110}S${mx + 560} ${my + 250} ${mx + mw - 16} ${my + 200}`, { stroke: C.accent, sw: 6, dash: "14 12" }));
  out.push(circle(mx + 230, my + 140, 24, { fill: C.night, shadow: 2 }));
  out.push(icon("car", mx + 216, my + 126, 28, C.white, 2));
  out.push(circle(mx + 520, my + 196, 28, { fill: brand("d"), shadow: "glow" }));
  out.push(icon("coffee", mx + 506, my + 182, 28, C.white, 2));
  out.push(chipSvg(mx + 420, my + 76, "Rest stop ahead", { s: 14, h: 36, padX: 12, icon: "pin", shadow: 1 }));
  out.push(chipSvg(mx + 36, my + 36, "GPS · contextual", { s: 14, h: 36, padX: 12, icon: "globe", shadow: 1 }));
  out.push(metric(500, 840, 330, { icon: "zap", value: "Instant", label: "Driver alerts" }));
  out.push(chipSvg(862, 860, "Edge AI · OpenCV", { icon: "camera", shadow: 1 }));
  return out;
}

/* 12 · Blockchain Browser: Earn Crypto Effortlessly (Proof-of-Attention ads) */
export function adPlatform() {
  const out = [];
  const bx = 64, by = 96, bw = 640, bh = 540;
  out.push(browser(bx, by, bw, bh, { url: "news · article" }));
  const ix = bx + 32, iy = by + 84;
  out.push(rect(ix, iy, 360, 22, { r: 11, fill: C.ink, op: 0.85 }));
  out.push(skel(ix, iy + 50, [380, 340, 360, 300], { h: 12, gap: 26 }));
  out.push(rect(ix, iy + 170, 260, 180, { r: 18, fill: C.surface }));
  out.push(skel(ix, iy + 380, [260, 220], { h: 12, gap: 26 }));
  // ad slot
  const ax = ix + 290, ay = iy + 160, aw = 258, ah = 250;
  out.push(rect(ax - 8, ay - 8, aw + 16, ah + 16, { r: 24, stroke: C.accent, sw: 3, dash: "10 8" }));
  out.push(rect(ax, ay, aw, ah, { r: 18, fill: grad([[C.violet, 0], [C.accent, 1]], "d") }));
  out.push(text(ax + 24, ay + 48, "Sponsored", { s: 14, mono: true, fill: C.white, up: true, op: 0.85 }));
  out.push(text(ax + 24, ay + 92, ["Your ad", "here"], { s: 30, w: 800, fill: C.white, lh: 36 }));
  out.push(rect(ax + 24, ay + ah - 70, 130, 46, { r: 23, fill: C.white }));
  out.push(text(ax + 89, ay + ah - 40, "Learn more", { s: 15, w: 700, fill: C.accent, anchor: "middle" }));
  out.push(chipSvg(ax - 20, ay - 46, "Viewing 00:30", { s: 14, h: 36, padX: 12, icon: "eye", fill: C.night, color: C.white, ic: C.amber }));

  // proof of attention
  const px = 740, py = 96, pw = 440, ph = 470;
  out.push(card(px, py, pw, ph, { r: 32, shadow: 3 }));
  out.push(text(px + 30, py + 52, "Proof-of-Attention", { s: 16, mono: true, fill: C.accent, up: true }));
  const st = [["eye", "Ad viewed", "Real engagement"], ["shieldCheck", "Attention verified", "ZK proof · Groth16"], ["coin", "Tokens minted", "On-chain"], ["wallet", "Reward paid", "To your wallet"]];
  out.push(line(px + 60, py + 108, px + 60, py + 108 + 3 * 90, { stroke: C.accent, sw: 3, so: 0.35 }));
  st.forEach(([ic, t, s2], i) => {
    const y = py + 108 + i * 90;
    out.push(circle(px + 60, y, 28, { fill: i === 3 ? brand("d") : C.soft }));
    out.push(icon(ic, px + 46, y - 14, 28, i === 3 ? C.white : C.accent, 2));
    out.push(text(px + 106, y - 2, t, { s: 21, w: 800 }));
    out.push(text(px + 106, y + 24, s2, { s: 15, mono: true, fill: C.ink3, ls: 0 }));
  });
  // coins
  [[720, 640, 34], [668, 720, 24], [760, 740, 18]].forEach(([x, y, r]) => {
    out.push(circle(x, y, r, { fill: brand("d"), shadow: "glow" }));
    out.push(circle(x, y, r * 0.7, { stroke: C.white, sw: 2, so: 0.7 }));
    if (r > 30) out.push(icon("coin", x - 16, y - 16, 32, C.white, 2.2));
  });
  // wallet
  const wx = 64, wy = 680, ww = 520, wh = 220;
  out.push(card(wx, wy, ww, wh, { dark: true, r: 30, shadow: 3 }));
  out.push(text(wx + 30, wy + 52, "Rewards wallet", { s: 16, mono: true, fill: C.amber, up: true }));
  out.push(text(wx + 30, wy + 110, "+24 tokens", { s: 40, w: 800, fill: C.white, ls: -0.02 }));
  out.push(text(wx + 30, wy + 146, "earned automatically", { s: 17, w: 500, fill: C.nightInk }));
  [0.3, 0.5, 0.4, 0.7, 0.6, 0.9].forEach((h, i) => out.push(rect(wx + 330 + i * 28, wy + 180 - h * 110, 16, h * 110, { r: 6, fill: i === 5 ? brand("v") : C.night3 })));
  // affiliate graph
  const gx = 800, gy = 600, gw = 380, gh = 300;
  out.push(card(gx, gy, gw, gh, { r: 30, shadow: 2 }));
  out.push(text(gx + 26, gy + 50, "Affiliate graph", { s: 16, mono: true, fill: C.accent, up: true }));
  const c0 = [gx + gw / 2, gy + 170];
  const nodes = [[-120, -40, 16], [-90, 70, 13], [0, -80, 14], [110, -50, 18], [130, 60, 12], [30, 90, 15], [-150, 20, 10]];
  nodes.forEach(([dx, dy]) => out.push(line(c0[0], c0[1], c0[0] + dx, c0[1] + dy, { stroke: C.ink3, sw: 2, so: 0.4 })));
  nodes.forEach(([dx, dy, r], i) => out.push(circle(c0[0] + dx, c0[1] + dy, r, { fill: [C.violet, C.amber, C.green, C.accent][i % 4] })));
  out.push(circle(c0[0], c0[1], 30, { fill: brand("d"), shadow: "glow" }));
  out.push(icon("users", c0[0] - 15, c0[1] - 15, 30, C.white, 2));
  out.push(chipSvg(800, 920, "NFT ad registry", { icon: "cube", shadow: 1 }));
  return out;
}

/* 13 · Automated Call Quality Check */
export function callQuality() {
  const out = [];
  const bx = 64, by = 96, bw = 720, bh = 600;
  out.push(browser(bx, by, bw, bh, { url: "call review" }));
  const ix = bx + 30, iy = by + 82;
  out.push(text(ix, iy + 30, "Call #1042 · Billing", { s: 26, w: 800, ls: -0.02 }));
  out.push(chipSvg(ix + 470, iy + 2, "Auto-scored", { s: 14, h: 34, padX: 12, icon: "sparkles", fill: C.soft, color: C.accent }));
  // waveform
  const r = [18, 30, 46, 26, 60, 38, 70, 50, 32, 64, 40, 74, 52, 30, 58, 34, 48, 26, 44, 20, 34, 52, 66, 40, 28, 56, 36, 62, 44, 24, 50, 30, 42, 22, 36, 18, 28, 46, 58, 34, 24, 40, 30, 20];
  r.forEach((h, i) => out.push(rect(ix + i * 15, iy + 110 - h / 2, 8, h, { r: 4, fill: i % 14 < 7 ? C.accent : C.violet, op: i > 30 ? 0.35 : 1 })));
  out.push(line(ix + 30 * 15 + 4, iy + 60, ix + 30 * 15 + 4, iy + 160, { stroke: C.ink, sw: 3 }));
  // transcript
  const lines = [
    [false, "Thanks for calling. Can I verify", "your account first?", "Verification"],
    [true, "Sure, it's under my email.", null, null],
    [false, "Done. I've applied the refund", "to your card today.", "Resolution"],
  ];
  let ty = iy + 190;
  lines.forEach(([cust, a, b, tag]) => {
    const w = cust ? 330 : 470;
    const h = b ? 92 : 60;
    const x = cust ? ix + bw - 60 - w : ix;
    out.push(rect(x, ty, w, h, { r: 20, fill: cust ? C.violetSoft : C.surface }));
    out.push(text(x + 22, ty + 36, b ? [a, b] : a, { s: 19, w: 500, lh: 28 }));
    if (tag) out.push(chipSvg(x + w - 168, ty - 16, tag, { s: 13, h: 32, padX: 10, icon: "check", fill: C.greenSoft, color: C.green, ic: C.green }));
    ty += h + 26;
  });

  // scorecard
  const sx = 816, sy = 96, sw = 364, shh = 440;
  out.push(card(sx, sy, sw, shh, { r: 32, shadow: 3 }));
  out.push(text(sx + 28, sy + 52, "Agent scorecard", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(ring(sx + 96, sy + 150, 62, 0.92, { sw: 16 }));
  out.push(text(sx + 96, sy + 164, "92", { s: 38, w: 800, anchor: "middle" }));
  out.push(text(sx + 186, sy + 140, "Overall", { s: 22, w: 800 }));
  out.push(text(sx + 186, sy + 168, "quality score", { s: 15, mono: true, fill: C.ink3, ls: 0 }));
  [["Greeting", 0.95], ["Compliance", 1], ["Empathy", 0.82], ["Resolution", 0.9]].forEach(([t, p], i) => {
    const y = sy + 252 + i * 46;
    out.push(text(sx + 28, y + 12, t, { s: 17, w: 600, fill: C.ink2 }));
    out.push(bar(sx + 160, y, sw - 190, p, { h: 12 }));
  });
  // coaching
  const cx = 816, cy = 566, cw = 364, ch = 230;
  out.push(card(cx, cy, cw, ch, { dark: true, r: 30, shadow: 3 }));
  out.push(iconTile("sparkles", cx + 26, cy + 28, 50, { fill: brand("d"), color: C.white, r: 15 }));
  out.push(text(cx + 92, cy + 60, "Coaching tip", { s: 16, mono: true, fill: C.amber, up: true }));
  out.push(text(cx + 26, cy + 124, ["Confirm next steps before", "closing the call."], { s: 21, w: 700, fill: C.white, lh: 30 }));
  // bottom
  out.push(metric(64, 740, 360, { icon: "shieldCheck", value: "All calls", label: "Complete coverage" }));
  ["EN", "ES", "HI", "FR"].forEach((t, i) => out.push(chipSvg(470 + i * 82, 768, t, { s: 15, h: 40, padX: 18, shadow: 1 })));
  out.push(chipSvg(470, 828, "Multilingual · Whisper STT", { icon: "globe", shadow: 1 }));
  return out;
}

/* 14 · AI-Guided Yoga Sessions */
export function yoga() {
  const out = [];
  const px = 72, py = 80, pw = 380, ph = 860;
  out.push(phone(px, py, pw, ph, { screen: grad([["#F6EAF6", 0], ["#FDEEE8", 1]], "v") }));
  const s = screenOf(px, py, pw, ph);
  out.push(chipSvg(s.x + 28, s.y + 70, "Warrior II", { s: 15, h: 38, padX: 14, dot: C.accent, fill: C.white, color: C.ink }));
  out.push(text(s.x + s.w - 28, s.y + 96, "00:24", { s: 18, mono: true, fill: C.ink2, anchor: "end" }));
  const cx = s.x + s.w / 2, by = s.y + 560;
  const P = {
    head: [0, -330], neck: [0, -284], ls: [-58, -276], rs: [58, -276], lh: [-150, -282], rh: [150, -282],
    le: [-104, -280], re: [104, -280], hip: [0, -150], lhip: [-26, -150], rhip: [26, -150],
    rk: [112, -136], ra: [118, -16], lk: [-82, -86], la: [-142, -16],
  };
  const at = (k) => [cx + P[k][0], by + P[k][1]];
  const bones = [["neck", "hip"], ["ls", "rs"], ["ls", "le"], ["le", "lh"], ["rs", "re"], ["re", "rh"], ["lhip", "rhip"], ["rhip", "rk"], ["rk", "ra"], ["lhip", "lk"], ["lk", "la"]];
  bones.forEach(([a, b]) => { const [x1, y1] = at(a), [x2, y2] = at(b); out.push(line(x1, y1, x2, y2, { stroke: C.violet, sw: 22, so: 0.18 })); });
  bones.forEach(([a, b]) => { const [x1, y1] = at(a), [x2, y2] = at(b); out.push(line(x1, y1, x2, y2, { stroke: C.violet, sw: 5 })); });
  const [hx, hy] = at("head");
  out.push(circle(hx, hy, 30, { fill: C.violet, op: 0.18 }));
  out.push(circle(hx, hy, 22, { stroke: C.violet, sw: 5 }));
  ["neck", "ls", "rs", "le", "re", "lh", "rh", "hip", "lhip", "rhip", "rk", "ra", "lk", "la"].forEach((k) => {
    const [x, y] = at(k);
    out.push(circle(x, y, 9, { fill: C.white, stroke: k === "rk" ? C.accent : C.violet, sw: 4 }));
  });
  const [kx, ky] = at("rk");
  out.push(path(`M${kx - 40} ${ky}A40 40 0 0 0 ${kx + 2} ${ky + 40}`, { stroke: C.accent, sw: 4 }));
  out.push(chipSvg(kx - 136, ky + 30, "90°", { s: 14, h: 32, padX: 10, fill: C.accent, color: C.white }));
  out.push(line(s.x + 30, by + 12, s.x + s.w - 30, by + 12, { stroke: C.violet, sw: 3, so: 0.3 }));
  // toast
  const ty = s.y + s.h - 170;
  out.push(rect(s.x + 18, ty, s.w - 36, 140, { r: 28, fill: C.white, shadow: 2 }));
  out.push(checkDot(s.x + 66, ty + 52, 20));
  out.push(text(s.x + 100, ty + 60, "Great form!", { s: 22, w: 800 }));
  out.push(text(s.x + 40, ty + 108, "Hold for 10 more seconds", { s: 16, mono: true, fill: C.ink3, ls: 0 }));

  // corrections
  const fx = 500, fy = 110, fw = 380, fh = 330;
  out.push(card(fx, fy, fw, fh, { r: 30, shadow: 3 }));
  out.push(text(fx + 28, fy + 52, "Real-time feedback", { s: 16, mono: true, fill: C.accent, up: true }));
  [["Back leg straight", true], ["Shoulders relaxed", true], ["Front knee at 90°", false]].forEach(([t, ok], i) => {
    const y = fy + 86 + i * 76;
    out.push(rect(fx + 20, y, fw - 40, 62, { r: 18, fill: ok ? C.surface : C.soft }));
    if (ok) out.push(checkDot(fx + 52, y + 31, 14));
    else out.push(circle(fx + 52, y + 31, 14, { fill: C.white, stroke: C.accent, sw: 4 }));
    out.push(text(fx + 82, y + 38, t, { s: 19, w: 700, fill: ok ? C.ink : C.accent }));
  });
  // session
  const sx = 500, sy = 476, sw = 364, shh = 300;
  out.push(card(sx, sy, sw, shh, { r: 30, shadow: 2 }));
  out.push(text(sx + 28, sy + 52, "Today's flow", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(ring(sx + 100, sy + 170, 66, 0.6, { sw: 16 }));
  out.push(text(sx + 100, sy + 182, "3/5", { s: 30, w: 800, anchor: "middle" }));
  [["Sun salutation", 1], ["Warrior II", 0.6], ["Tree pose", 0]].forEach(([t, p], i) => {
    const y = sy + 112 + i * 56;
    out.push(text(sx + 192, y, t, { s: 16, w: 700 }));
    out.push(bar(sx + 192, y + 14, 144, p, { h: 8 }));
  });
  // privacy
  const vx = 912, vy = 110, vw = 268, vh = 330;
  out.push(card(vx, vy, vw, vh, { dark: true, r: 30, shadow: 3 }));
  out.push(iconTile("lock", vx + 24, vy + 28, 56, { fill: C.night3, color: C.amber, r: 18 }));
  out.push(text(vx + 24, vy + 136, "On-device AI", { s: 15, mono: true, fill: C.amber, up: true }));
  out.push(text(vx + 24, vy + 178, ["Camera video", "never leaves", "your phone."], { s: 22, w: 700, fill: C.white, lh: 30 }));
  out.push(metric(912, 476, 268, { icon: "target", value: "Precise", label: "Posture checks" }));
  out.push(chipSvg(912, 640, "MediaPipe", { icon: "scan", shadow: 1 }));
  out.push(chipSvg(912, 700, "Flutter", { icon: "phoneDev", shadow: 1 }));
  out.push(metric(500, 816, 330, { icon: "heart", value: "Safer", label: "Practice anywhere" }));
  return out;
}

export const PAGES_B = [
  { slug: "ai-powered-review-management", title: "AI-Powered Review Engagement Platform", draw: reviews },
  { slug: "ai-powered-asset-management-platform", title: "AI-Powered Multi-Asset Portfolio Platform", draw: portfolio },
  { slug: "ai-powered-calorie-counter-app", title: "AI-Powered Meal Tracking for Calorie Counting", draw: calorie },
  { slug: "ai-powered-drowsy-driving-detection-system", title: "SleepBleep: Drowsy Driving Detection System", draw: drowsy },
  { slug: "decentralized-advertising-platform", title: "Blockchain Browser: Earn Crypto Effortlessly", draw: adPlatform },
  { slug: "ai-automated-call-quality-monitoring", title: "Automated Call Quality Check", draw: callQuality },
  { slug: "ai-powered-personal-yoga-instructor-app", title: "AI-Guided Yoga Sessions", draw: yoga },
];
