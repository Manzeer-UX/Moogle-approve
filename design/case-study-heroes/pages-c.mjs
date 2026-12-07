import {
  C, card, chip, chipSvg, circle, connector, icon, iconTile, metric, path, rect, text, brand, grad, checkDot, bar,
  browser, phone, screenOf, skel, lineChart, donut, ring, line, ellipse, g, glow,
} from "./lib.mjs";

const avatar = (cx, cy, r, fill, initials) =>
  circle(cx, cy, r, { fill }) + text(cx, cy + r * 0.34, initials, { s: r * 0.9, w: 700, fill: C.white, anchor: "middle" });

/** Steps in a row, joined by a line: [[icon, label], ...]. */
function pipeline(x, y, w, steps, o = {}) {
  const out = [];
  const pad = o.pad ?? 100;
  const step = (w - pad * 2) / (steps.length - 1);
  out.push(line(x + pad, y, x + pad + step * (steps.length - 1), y, { stroke: C.accent, sw: 4, so: o.dark ? 0.7 : 0.35 }));
  steps.forEach(([ic, t], i) => {
    const cx = x + pad + i * step;
    const last = i === steps.length - 1;
    out.push(circle(cx, y, 34, { fill: last ? brand("d") : o.dark ? C.night2 : C.white, stroke: last ? undefined : o.dark ? C.night3 : C.line, sw: 2, shadow: last ? "glow" : undefined }));
    out.push(icon(ic, cx - 15, y - 15, 30, last ? C.white : o.dark ? C.white : C.accent, 2));
    out.push(text(cx, y + 64, t, { s: 18, w: 700, fill: o.dark ? C.white : C.ink, anchor: "middle" }));
  });
  return out.join("");
}

/* 15 · Personalized Course & Job Recommendations */
export function recommendations() {
  const out = [];
  // profile
  const px = 64, py = 110, pw = 360, ph = 520;
  out.push(card(px, py, pw, ph, { r: 32, shadow: 3 }));
  out.push(circle(px + pw / 2, py + 100, 58, { fill: C.soft }));
  out.push(avatar(px + pw / 2, py + 100, 46, C.violet, "AM"));
  out.push(text(px + pw / 2, py + 196, "Aarav M.", { s: 28, w: 800, anchor: "middle", ls: -0.02 }));
  out.push(text(px + pw / 2, py + 226, "Aspiring data analyst", { s: 16, mono: true, fill: C.ink3, anchor: "middle", ls: 0 }));
  out.push(text(px + 28, py + 286, "Skills", { s: 15, mono: true, fill: C.accent, up: true }));
  [["Python", 0, 0], ["SQL", 1, 0], ["Excel", 0, 1], ["Statistics", 1, 1]].forEach(([t, cx, cy]) =>
    out.push(chipSvg(px + 28 + cx * 140, py + 304 + cy * 52, t, { s: 15, h: 40, padX: 14, fill: C.surface, color: C.ink2 })));
  out.push(rect(px + 20, py + ph - 96, pw - 40, 76, { r: 20, fill: C.greenSoft }));
  out.push(icon("file", px + 44, py + ph - 72, 28, C.green, 2));
  out.push(text(px + 86, py + ph - 52, "Resume parsed", { s: 20, w: 700, fill: C.green }));
  out.push(checkDot(px + pw - 56, py + ph - 58, 15));

  // engine
  const ex = 492, ey = 370;
  out.push(connector(`M424 ${ey}H${ex - 40}`));
  out.push(circle(ex, ey, 54, { stroke: C.accent, sw: 2, so: 0.25, dash: "3 8" }));
  out.push(circle(ex, ey, 38, { fill: brand("d"), shadow: "glow" }));
  out.push(icon("sparkles", ex - 18, ey - 18, 36, C.white, 2.2));
  out.push(connector(`M${ex + 40} ${ey}H560`));

  // recommendations
  const rx = 560, ry = 110, rw = 620, rh = 520;
  out.push(card(rx, ry, rw, rh, { r: 32, shadow: 3 }));
  out.push(text(rx + 30, ry + 54, "Recommended for you", { s: 16, mono: true, fill: C.accent, up: true }));
  const recs = [
    ["briefcase", "Junior Data Analyst", "Job · Remote", "94%"],
    ["cap", "SQL for Analytics", "Course · 6 weeks", "91%"],
    ["briefcase", "BI Developer", "Job · Hybrid", "87%"],
    ["book", "Python for Data", "Course · 4 weeks", "85%"],
  ];
  recs.forEach(([ic, t, s, m], i) => {
    const y = ry + 84 + i * 104;
    out.push(rect(rx + 20, y, rw - 40, 90, { r: 22, fill: i === 0 ? C.soft : C.surface }));
    out.push(iconTile(ic, rx + 36, y + 17, 56, { fill: C.white, r: 16, color: ic === "briefcase" ? C.accent : C.violet }));
    out.push(text(rx + 112, y + 42, t, { s: 21, w: 800 }));
    out.push(text(rx + 112, y + 68, s, { s: 15, mono: true, fill: C.ink3, ls: 0 }));
    out.push(chipSvg(rx + rw - 150, y + 26, `${m} match`, { s: 13, h: 38, padX: 12, fill: i === 0 ? brand() : C.white, color: i === 0 ? C.white : C.ink, stroke: i === 0 ? undefined : C.line }));
  });

  // skill map
  const sx = 64, sy = 670, sw = 560, shh = 250;
  out.push(card(sx, sy, sw, shh, { r: 30, shadow: 2 }));
  out.push(text(sx + 28, sy + 50, "Skill gap", { s: 16, mono: true, fill: C.accent, up: true }));
  [["SQL", 0.85, 0.9], ["Python", 0.6, 0.8], ["BI tools", 0.35, 0.75]].forEach(([t, have, need], i) => {
    const y = sy + 92 + i * 52;
    out.push(text(sx + 28, y + 14, t, { s: 17, w: 700 }));
    out.push(rect(sx + 140, y, (sw - 180) * need, 16, { r: 8, fill: C.line }));
    out.push(rect(sx + 140, y, (sw - 180) * have, 16, { r: 8, fill: brand() }));
  });
  out.push(metric(660, 676, 320, { icon: "target", value: "Placed", label: "Job placement" }));
  out.push(chipSvg(660, 840, "Vector search · FAISS", { icon: "search", shadow: 1 }));
  out.push(card(1010, 670, 170, 250, { r: 28, shadow: 2 }));
  out.push(ring(1095, 770, 52, 0.78, { sw: 13 }));
  out.push(icon("cap", 1077, 752, 36, C.accent, 2));
  out.push(text(1095, 878, "Completion", { s: 17, w: 700, anchor: "middle" }));
  return out;
}

/* 16 · Expert Skill Assessment Questionnaire Creation */
export function questionnaire() {
  const out = [];
  // generator
  const gx = 64, gy = 110, gw = 380, gh = 460;
  out.push(card(gx, gy, gw, gh, { dark: true, r: 32, shadow: 3 }));
  out.push(iconTile("sparkles", gx + 28, gy + 28, 52, { fill: brand("d"), color: C.white, r: 16 }));
  out.push(text(gx + 96, gy + 62, "AI generator", { s: 22, w: 800, fill: C.white }));
  [["Role", "Backend Engineer"], ["Level", "Senior"]].forEach(([k, v], i) => {
    const y = gy + 112 + i * 92;
    out.push(text(gx + 28, y, k, { s: 14, mono: true, fill: C.nightInk, up: true }));
    out.push(rect(gx + 28, y + 14, gw - 56, 56, { r: 16, fill: C.night2, stroke: C.night3 }));
    out.push(text(gx + 48, y + 49, v, { s: 19, w: 700, fill: C.white }));
  });
  out.push(text(gx + 28, gy + 300, "Competencies", { s: 14, mono: true, fill: C.nightInk, up: true }));
  let cx = gx + 28;
  ["APIs", "Databases", "Design"].forEach((t) => {
    const c = chip(cx, gy + 316, t, { s: 13, h: 34, padX: 12, fill: C.night3, color: C.white });
    out.push(c.svg);
    cx += c.w + 8;
  });
  out.push(rect(gx + 24, gy + gh - 84, gw - 48, 60, { r: 30, fill: brand() }));
  out.push(text(gx + gw / 2, gy + gh - 46, "Generate questions", { s: 19, w: 800, fill: C.white, anchor: "middle" }));

  // question
  const qx = 480, qy = 110, qw = 420, qh = 560;
  out.push(connector(`M444 340H480`));
  out.push(card(qx, qy, qw, qh, { r: 32, shadow: 3 }));
  out.push(text(qx + 30, qy + 54, "Q3 · System design", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(chipSvg(qx + qw - 104, qy + 30, "Hard", { s: 13, h: 34, padX: 12, fill: C.redSoft, color: C.red }));
  out.push(text(qx + 30, qy + 108, ["Which pattern stops a", "failing service from", "overloading others?"], { s: 24, w: 700, lh: 34 }));
  ["Retry loop", "Circuit breaker", "Long polling", "Sticky sessions"].forEach((t, i) => {
    const y = qy + 236 + i * 76;
    const ok = i === 1;
    out.push(rect(qx + 20, y, qw - 40, 62, { r: 18, fill: ok ? C.greenSoft : C.surface, stroke: ok ? C.green : undefined, sw: 2 }));
    out.push(text(qx + 44, y + 39, "ABCD"[i], { s: 17, mono: true, w: 700, fill: ok ? C.green : C.ink3 }));
    out.push(text(qx + 80, y + 39, t, { s: 19, w: ok ? 800 : 600, fill: ok ? C.green : C.ink }));
    if (ok) out.push(checkDot(qx + qw - 54, y + 31, 14));
  });

  // validation layers
  [["Accuracy check", "shieldCheck"], ["Bias review", "users"], ["Difficulty scored", "bars"]].forEach(([t, ic], i) => {
    const x = 930, y = 110 + i * 120;
    out.push(card(x, y, 250, 100, { r: 24, shadow: 2 }));
    out.push(iconTile(ic, x + 20, y + 24, 52, { r: 15 }));
    out.push(text(x + 86, y + 48, t.split(" ")[0], { s: 19, w: 800 }));
    out.push(text(x + 86, y + 72, t.split(" ").slice(1).join(" "), { s: 14, mono: true, fill: C.ink3, ls: 0 }));
    out.push(checkDot(x + 222, y + 26, 11));
  });
  out.push(text(930, 488, "Validation layers", { s: 15, mono: true, fill: C.ink2, up: true }));

  // radar
  const rx = 64, ry = 610, rw = 380, rh = 310;
  out.push(card(rx, ry, rw, rh, { r: 30, shadow: 2 }));
  out.push(text(rx + 28, ry + 50, "Competency map", { s: 16, mono: true, fill: C.accent, up: true }));
  const c0 = [rx + rw / 2, ry + 180], R = 100;
  const pt = (i, k) => { const a = -Math.PI / 2 + (i * Math.PI) / 3; return [c0[0] + Math.cos(a) * R * k, c0[1] + Math.sin(a) * R * k]; };
  [1, 0.66, 0.33].forEach((k) => out.push(path(Array.from({ length: 6 }, (_, i) => `${i ? "L" : "M"}${pt(i, k).map((v) => v.toFixed(1)).join(" ")}`).join("") + "Z", { stroke: C.line, sw: 2 })));
  const vals = [0.9, 0.7, 0.85, 0.6, 0.8, 0.65];
  out.push(path(vals.map((v, i) => `${i ? "L" : "M"}${pt(i, v).map((n) => n.toFixed(1)).join(" ")}`).join("") + "Z", { fill: C.accent, fo: 0.2, stroke: C.accent, sw: 3 }));
  vals.forEach((v, i) => { const [x, y] = pt(i, v); out.push(circle(x, y, 6, { fill: C.accent })); });

  // export + metric
  out.push(text(480, 734, "Export", { s: 15, mono: true, fill: C.ink2, up: true }));
  ["PDF", "CSV", "LMS", "JSON"].forEach((t, i) => out.push(chipSvg(480 + i * 104, 752, t, { s: 15, h: 42, padX: 22, icon: "download", shadow: 1 })));
  out.push(metric(480, 830, 330, { icon: "zap", value: "Faster", label: "Question creation" }));
  out.push(card(930, 530, 250, 270, { dark: true, r: 28, shadow: 3 }));
  out.push(text(954, 576, "Expert review", { s: 15, mono: true, fill: C.amber, up: true }));
  [0, 1, 2].forEach((i) => {
    const y = 606 + i * 62;
    out.push(rect(948, y, 214, 50, { r: 14, fill: C.night2 }));
    out.push(rect(966, y + 20, [110, 90, 120][i], 10, { r: 5, fill: C.night3 }));
    out.push(checkDot(1136, y + 25, 12, i === 2 ? C.orange : C.green));
  });
  out.push(chipSvg(930, 840, "Secure storage", { icon: "lock", shadow: 1 }));
  return out;
}

/* 17 · AI-Powered Skill Evaluation Platform for Schools & Offices */
export function skillEval() {
  const out = [];
  [["cap", "Schools", "Students", C.violet, C.violetSoft], ["briefcase", "Offices", "Employees", C.accent, C.soft]].forEach(([ic, t, s, col, soft], i) => {
    const x = 64, y = 120 + i * 270, w = 340, h = 230;
    out.push(card(x, y, w, h, { r: 30, shadow: 2 }));
    out.push(iconTile(ic, x + 26, y + 26, 64, { fill: soft, color: col, r: 20 }));
    out.push(text(x + 110, y + 58, t, { s: 26, w: 800, ls: -0.02 }));
    out.push(text(x + 110, y + 86, s, { s: 15, mono: true, fill: C.ink3, ls: 0 }));
    ["AN", "RK", "PS", "MJ"].forEach((a, k) => out.push(avatar(x + 50 + k * 40, y + 154, 22, [C.violet, C.accent, C.green, C.blue][(k + i) % 4], a)));
    out.push(chipSvg(x + 220, y + 136, "+120", { s: 13, h: 36, padX: 12, fill: C.surface, color: C.ink2 }));
    out.push(connector(`M${x + w} ${y + h / 2}C${x + w + 60} ${y + h / 2} ${x + w + 60} 390 ${x + w + 100} 390`, { op: 0.7 }));
  });
  // engine
  const ex = 560, ey = 390;
  out.push(circle(ex, ey, 132, { stroke: C.accent, sw: 2, so: 0.2, dash: "3 10" }));
  out.push(circle(ex, ey, 98, { stroke: C.accent, sw: 2, so: 0.3 }));
  out.push(circle(ex, ey, 70, { fill: brand("d"), shadow: "glow" }));
  out.push(icon("sparkles", ex - 30, ey - 30, 60, C.white, 2.4));
  out.push(chipSvg(ex - 112, ey + 116, "AI scoring engine", { fill: C.night, color: C.white, dot: "#4ADE80", shadow: 2 }));
  out.push(connector(`M${ex + 72} ${ey}H790`));

  // report
  const rx = 790, ry = 110, rw = 390, rh = 560;
  out.push(card(rx, ry, rw, rh, { r: 32, shadow: 3 }));
  out.push(text(rx + 30, ry + 54, "Skill report", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(ring(rx + 100, ry + 160, 64, 0.86, { sw: 16 }));
  out.push(text(rx + 100, ry + 172, "86", { s: 36, w: 800, anchor: "middle" }));
  out.push(text(rx + 190, ry + 150, "Proficient", { s: 24, w: 800 }));
  out.push(text(rx + 190, ry + 178, "automated score", { s: 15, mono: true, fill: C.ink3, ls: 0 }));
  [["Communication", 0.88, C.accent], ["Problem solving", 0.8, C.violet], ["Technical", 0.92, C.green], ["Teamwork", 0.74, C.amber]].forEach(([t, p, col], i) => {
    const y = ry + 268 + i * 66;
    out.push(text(rx + 30, y, t, { s: 18, w: 700 }));
    out.push(text(rx + rw - 30, y, `${Math.round(p * 100)}`, { s: 17, w: 800, fill: col, anchor: "end" }));
    out.push(bar(rx + 30, y + 16, rw - 60, p, { h: 12, fill: col }));
  });

  // speech
  const sx = 64, sy = 680, sw = 640, shh = 230;
  out.push(card(sx, sy, sw, shh, { dark: true, r: 30, shadow: 3 }));
  out.push(iconTile("mic", sx + 28, sy + 30, 60, { fill: brand("d"), color: C.white, r: 18 }));
  out.push(text(sx + 108, sy + 58, "Spoken answer", { s: 16, mono: true, fill: C.amber, up: true }));
  out.push(text(sx + 108, sy + 86, "Speech-to-text · Whisper", { s: 15, mono: true, fill: C.nightInk, ls: 0 }));
  [18, 34, 50, 28, 62, 40, 72, 52, 30, 60, 44, 70, 48, 26, 56, 36, 50, 24, 40, 30, 46, 22, 34, 54, 40, 28, 48, 32, 20, 36].forEach((h, i) =>
    out.push(rect(sx + 30 + i * 19, sy + 150 - h / 2, 9, h, { r: 4.5, fill: i < 18 ? C.amber : C.night3 })));
  out.push(metric(740, 708, 300, { icon: "target", value: "Consistent", vs: 34, label: "Fair scoring" }));
  out.push(chipSvg(790, 862, "BERT · spaCy", { icon: "code", shadow: 1 }));
  return out;
}

/* 18 · Facial Recognition Attendance Tracking Solution */
export function attendance() {
  const out = [];
  const cx0 = 64, cy0 = 100, cw = 520, ch = 600;
  out.push(card(cx0, cy0, cw, ch, { dark: true, r: 34, shadow: 3 }));
  out.push(chipSvg(cx0 + 26, cy0 + 26, "Camera · entrance", { s: 14, h: 36, padX: 12, dot: "#FF6159", fill: C.night2, color: C.white }));
  out.push(text(cx0 + cw - 30, cy0 + 50, "09:01", { s: 18, mono: true, fill: C.nightInk, anchor: "end" }));
  const fx = cx0 + cw / 2, fy = cy0 + 290;
  out.push(glow(fx, fy, 160, C.accent, 0.25, 60));
  out.push(path(`M${fx - 170} ${cy0 + ch - 110}C${fx - 160} ${fy + 120} ${fx - 90} ${fy + 100} ${fx} ${fy + 100}C${fx + 90} ${fy + 100} ${fx + 160} ${fy + 120} ${fx + 170} ${cy0 + ch - 110}Z`, { fill: C.night3 }));
  out.push(ellipse(fx, fy - 10, 84, 104, { fill: "#3A3542" }));
  // mesh
  const mesh = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    const x = fx - 56 + c * 28 + (r % 2) * 6, y = fy - 76 + r * 34;
    if (Math.hypot((x - fx) / 80, (y - fy + 10) / 100) < 0.95) mesh.push([x, y]);
  }
  mesh.forEach(([x, y], i) => mesh.slice(i + 1).forEach(([x2, y2]) => { if (Math.hypot(x2 - x, y2 - y) < 40) out.push(line(x, y, x2, y2, { stroke: C.amber, sw: 1.5, so: 0.5 })); }));
  mesh.forEach(([x, y]) => out.push(circle(x, y, 4, { fill: C.amber })));
  // corners
  const k = 140, L = 40;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) =>
    out.push(path(`M${fx + sx * k} ${fy - 10 + sy * (k - L)}V${fy - 10 + sy * k}H${fx + sx * (k - L)}`, { stroke: "#4ADE80", sw: 6 })));
  // verified
  const vy = cy0 + ch - 104;
  out.push(rect(cx0 + 24, vy, cw - 48, 80, { r: 24, fill: C.white }));
  out.push(checkDot(cx0 + 70, vy + 40, 20));
  out.push(text(cx0 + 106, vy + 36, "Neha K. · verified", { s: 21, w: 800 }));
  out.push(text(cx0 + 106, vy + 62, "Checked in 09:01 AM", { s: 15, mono: true, fill: C.ink3, ls: 0 }));

  // attendance list
  const lx = 620, ly = 100, lw = 560, lh = 470;
  out.push(card(lx, ly, lw, lh, { r: 32, shadow: 3 }));
  out.push(text(lx + 30, ly + 54, "Today's attendance", { s: 16, mono: true, fill: C.accent, up: true }));
  const people = [["NK", "Neha K.", "09:01", "Present", C.green, C.greenSoft, C.violet], ["RS", "Rahul S.", "09:04", "Present", C.green, C.greenSoft, C.blue], ["AM", "Anita M.", "09:22", "Late", C.orange, C.orangeSoft, C.accent], ["DP", "Dev P.", "08:55", "Present", C.green, C.greenSoft, C.green], ["SJ", "Sara J.", "—", "On leave", C.ink2, C.surface, C.orange]];
  people.forEach(([ini, n, t, st, c, f, av], i) => {
    const y = ly + 84 + i * 74;
    if (i) out.push(line(lx + 30, y - 6, lx + lw - 30, y - 6, { stroke: C.line, sw: 1.5 }));
    out.push(avatar(lx + 60, y + 30, 24, av, ini));
    out.push(text(lx + 100, y + 38, n, { s: 20, w: 700 }));
    out.push(text(lx + 290, y + 38, t, { s: 17, mono: true, fill: C.ink2 }));
    out.push(chipSvg(lx + lw - 30 - chip(0, 0, st, { s: 13, h: 34, padX: 12 }).w, y + 13, st, { s: 13, h: 34, padX: 12, fill: f, color: c }));
  });
  // punctuality
  const px = 620, py = 610, pw = 560, ph = 290;
  out.push(card(px, py, pw, ph, { r: 30, shadow: 2 }));
  out.push(text(px + 30, py + 50, "Punctuality", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(chipSvg(px + pw - 178, py + 26, "Improving", { s: 14, h: 34, padX: 12, icon: "trend", fill: C.greenSoft, color: C.green, ic: C.green }));
  ["Mon", "Tue", "Wed", "Thu", "Fri"].forEach((d, i) => {
    const h = [0.62, 0.7, 0.78, 0.84, 0.92][i];
    const x = px + 50 + i * 100;
    out.push(rect(x, py + 240 - h * 160, 56, h * 160, { r: 14, fill: i === 4 ? brand("v") : C.soft }));
    out.push(text(x + 28, py + 268, d, { s: 15, mono: true, fill: C.ink3, anchor: "middle" }));
  });
  out.push(metric(64, 740, 360, { icon: "lock", value: "AES-256", vs: 36, label: "Encrypted biometrics" }));
  out.push(chipSvg(64, 890, "GDPR compliant", { icon: "shieldCheck", shadow: 1 }));
  return out;
}

/* 19 · Created Production-Grade Scalable Deployments (AWS DevOps & IaC) */
export function awsDevops() {
  const out = [];
  const tx = 64, ty = 96, tw = 1116, th = 200;
  out.push(card(tx, ty, tw, th, { r: 32, shadow: 3 }));
  out.push(text(tx + 32, ty + 50, "GitLab CI/CD", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(chipSvg(tx + tw - 230, ty + 24, "Pipeline passed", { s: 14, h: 36, padX: 12, dot: "#22A06B", fill: C.greenSoft, color: C.green }));
  out.push(pipeline(tx, ty + 104, tw, [["git", "Commit"], ["gear", "Build"], ["check", "Test"], ["cube", "Image → ECR"], ["rocket", "Deploy ECS"]], { pad: 110 }));

  // VPC architecture
  const vx = 64, vy = 336, vw = 700, vh = 560;
  out.push(rect(vx, vy, vw, vh, { r: 32, fill: C.white, fo: 0.6, stroke: C.accent, sw: 2.5, dash: "10 10" }));
  out.push(chipSvg(vx + 26, vy - 20, "AWS · VPC", { s: 15, h: 40, icon: "cloud", fill: C.night, color: C.white, ic: C.amber }));
  const alb = [vx + vw / 2, vy + 100];
  out.push(rect(alb[0] - 150, alb[1] - 38, 300, 76, { r: 24, fill: C.white, stroke: C.line, shadow: 2 }));
  out.push(icon("layers", alb[0] - 124, alb[1] - 15, 30, C.accent, 2));
  out.push(text(alb[0] - 82, alb[1] + 8, "Load balancer", { s: 20, w: 800 }));
  const svcY = vy + 270;
  [-1, 0, 1].forEach((k) => {
    const sx = alb[0] + k * 210;
    out.push(connector(`M${alb[0]} ${alb[1] + 38}C${alb[0]} ${alb[1] + 90} ${sx} ${svcY - 120} ${sx} ${svcY - 64}`, { op: 0.7 }));
    out.push(rect(sx - 90, svcY - 64, 180, 128, { r: 24, fill: k === 0 ? C.soft : C.white, stroke: k === 0 ? C.accent : C.line, sw: 2, shadow: 1 }));
    out.push(iconTile("cube", sx - 28, svcY - 46, 56, { fill: k === 0 ? C.white : C.soft, r: 16 }));
    out.push(text(sx, svcY + 40, "ECS task", { s: 17, w: 700, anchor: "middle" }));
  });
  [["db", "ECR"], ["server", "S3"], ["bars", "CloudWatch"]].forEach(([ic, t], i) => {
    const bx = vx + 40 + i * 215, by = vy + vh - 130;
    out.push(rect(bx, by, 190, 90, { r: 22, fill: C.surface, stroke: C.line }));
    out.push(iconTile(ic, bx + 18, by + 19, 52, { fill: C.white, r: 15 }));
    out.push(text(bx + 84, by + 52, t, { s: 18, w: 700 }));
  });

  // terraform
  const cx = 800, cy = 336, cw = 380, ch = 420;
  out.push(card(cx, cy, cw, ch, { dark: true, r: 30, shadow: 3 }));
  out.push(circle(cx + 28, cy + 28, 6, { fill: "#FF6159" }), circle(cx + 48, cy + 28, 6, { fill: "#FFBD2E" }), circle(cx + 68, cy + 28, 6, { fill: "#29CA42" }));
  out.push(text(cx + cw - 26, cy + 34, "main.tf", { s: 15, mono: true, fill: C.nightInk, anchor: "end", ls: 0 }));
  const code = [
    [["resource ", "#C792EA"], ['"aws_ecs_service"', C.amber]],
    [['"app" {', C.amber]],
    [["  cluster", "#82AAFF"], [" = ", C.nightInk], ["module.ecs", C.white]],
    [["  desired_count", "#82AAFF"], [" = ", C.nightInk], ["3", "#F78C6C"]],
    [["  launch_type", "#82AAFF"], [" = ", C.nightInk], ['"FARGATE"', "#C3E88D"]],
    [["}", C.white]],
    [["", C.white]],
    [["module ", "#C792EA"], ['"vpc" {', C.amber]],
    [["  source", "#82AAFF"], [" = ", C.nightInk], ['"./vpc"', "#C3E88D"]],
    [["}", C.white]],
  ];
  code.forEach((parts, i) => {
    const y = cy + 92 + i * 30;
    out.push(text(cx + 24, y, String(i + 1).padStart(2, " "), { s: 15, mono: true, fill: C.ink2, ls: 0 }));
    let x = cx + 60;
    parts.forEach(([t, col]) => { out.push(text(x, y, t, { s: 16, mono: true, fill: col, ls: 0, w: 500 })); x += t.length * 16 * 0.6; });
  });
  // environments
  const ex = 800, ey = 790, ew = 380, eh = 106;
  out.push(card(ex, ey, ew, eh, { r: 26, shadow: 2 }));
  ["Dev", "Staging", "Prod"].forEach((t, i) => out.push(chipSvg(ex + 22 + [0, 104, 246][i], ey + 32, t, { s: 14, h: 42, padX: 14, icon: "check", fill: i === 2 ? brand() : C.surface, color: i === 2 ? C.white : C.ink, ic: i === 2 ? C.white : C.green })));
  return out;
}

/* 20 · Streamlining Android Update DevOps Services */
export function androidDevops() {
  const out = [];
  const jx = 64, jy = 96, jw = 420, jh = 820;
  out.push(card(jx, jy, jw, jh, { r: 32, shadow: 3 }));
  out.push(text(jx + 30, jy + 54, "Jenkins pipeline", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(chipSvg(jx + jw - 132, jy + 30, "#128", { s: 14, h: 34, padX: 12, fill: C.surface, color: C.ink2 }));
  const steps = [["git", "Fetch code", "GitHub · GitLab"], ["gear", "Gradle build", "Android SDK"], ["android", "APK generated", "app-release.apk"], ["check", "Checks passed", "Lint · tests"], ["rocket", "Deploy", "Play Store · App Center"]];
  out.push(line(jx + 66, jy + 120, jx + 66, jy + 120 + 4 * 140, { stroke: C.accent, sw: 4, so: 0.35 }));
  steps.forEach(([ic, t, s], i) => {
    const y = jy + 120 + i * 140;
    const last = i === 4;
    out.push(circle(jx + 66, y, 32, { fill: last ? brand("d") : C.soft, shadow: last ? "glow" : undefined }));
    out.push(icon(ic, jx + 51, y - 15, 30, last ? C.white : C.accent, 2));
    out.push(text(jx + 116, y - 2, t, { s: 22, w: 800 }));
    out.push(text(jx + 116, y + 26, s, { s: 15, mono: true, fill: C.ink3, ls: 0 }));
    out.push(checkDot(jx + jw - 50, y, 14));
  });

  // phone update
  const px = 530, py = 110, pw = 340, ph = 700;
  out.push(phone(px, py, pw, ph));
  const s = screenOf(px, py, pw, ph);
  out.push(rect(s.x + s.w / 2 - 66, s.y + 100, 132, 132, { r: 34, fill: brand("d"), shadow: "glow" }));
  out.push(icon("android", s.x + s.w / 2 - 38, s.y + 128, 76, C.white, 2.4));
  out.push(text(s.x + s.w / 2, s.y + 290, "Your App", { s: 28, w: 800, anchor: "middle", ls: -0.02 }));
  out.push(text(s.x + s.w / 2, s.y + 322, "Update · v2.4.0", { s: 16, mono: true, fill: C.ink3, anchor: "middle", ls: 0 }));
  out.push(text(s.x + 30, s.y + 392, "Installing…", { s: 17, w: 700 }));
  out.push(text(s.x + s.w - 30, s.y + 392, "72%", { s: 17, w: 800, fill: C.accent, anchor: "end" }));
  out.push(bar(s.x + 30, s.y + 408, s.w - 60, 0.72, { h: 12 }));
  out.push(text(s.x + 30, s.y + 476, "What's new", { s: 15, mono: true, fill: C.accent, up: true }));
  out.push(skel(s.x + 30, s.y + 500, [250, 220, 240, 180], { h: 10, gap: 24 }));
  out.push(rect(s.x + 24, s.y + s.h - 90, s.w - 48, 62, { r: 31, fill: C.night }));
  out.push(text(s.x + s.w / 2, s.y + s.h - 52, "Auto-update on", { s: 19, w: 700, fill: C.white, anchor: "middle" }));

  // apk + log
  const ax = 910, ay = 110, aw = 270, ah = 250;
  out.push(card(ax, ay, aw, ah, { r: 28, shadow: 3 }));
  out.push(path(`M${ax + 90} ${ay + 34}h62l40 40v92a10 10 0 0 1-10 10h-92a10 10 0 0 1-10-10v-122a10 10 0 0 1 10-10z`, { fill: C.soft, stroke: C.accent, sw: 3 }));
  out.push(path(`M${ax + 152} ${ay + 34}v40h40`, { stroke: C.accent, sw: 3 }));
  out.push(text(ax + 136, ay + 140, "APK", { s: 24, w: 800, fill: C.accent, anchor: "middle" }));
  out.push(text(ax + aw / 2, ay + 214, "app-release.apk", { s: 15, mono: true, fill: C.ink2, anchor: "middle", ls: 0 }));
  const lx = 910, ly = 396, lw = 270, lh = 330;
  out.push(card(lx, ly, lw, lh, { dark: true, r: 28, shadow: 3 }));
  out.push(text(lx + 22, ly + 44, "Build log", { s: 15, mono: true, fill: C.amber, up: true }));
  [["$ ./gradlew", C.nightInk], ["  assembleRelease", C.white], ["> Task :app:lint", C.nightInk], ["> Task :app:test", C.nightInk], ["BUILD SUCCESSFUL", "#4ADE80"], ["Uploading…", C.nightInk], ["Published ✓", C.amber]].forEach(([t, col], i) =>
    out.push(text(lx + 22, ly + 88 + i * 34, t, { s: 15, mono: true, fill: col, ls: 0, w: col === "#4ADE80" ? 700 : 500 })));
  out.push(metric(530, 850, 300, { icon: "zap", value: "Faster", label: "Build & release" }));
  out.push(chipSvg(910, 770, "Fewer manual steps", { icon: "check", shadow: 1 }));
  return out;
}

/* 21 · AI-Powered Screen Damage Detection System */
export function screenDamage() {
  const out = [];
  const px = 72, py = 80, pw = 380, ph = 860;
  out.push(phone(px, py, pw, ph, { screen: grad([["#2A3346", 0], ["#1B1F2A", 1]], "v") }));
  const s = screenOf(px, py, pw, ph);
  const ix = s.x + 230, iy = s.y + 300;
  out.push(glow(ix, iy, 90, C.red, 0.45, 40));
  const cracks = [
    [[0, 0], [-60, -40], [-120, -60], [-180, -130]], [[0, 0], [40, -80], [60, -160], [90, -230]], [[0, 0], [80, 20], [100, 90]],
    [[0, 0], [-30, 70], [-90, 130], [-130, 240]], [[0, 0], [20, 110], [0, 200], [30, 300]], [[-60, -40], [-80, 10], [-150, 30]],
    [[40, -80], [100, -100]], [[-30, 70], [30, 120]], [[-90, 130], [-170, 140]],
  ];
  cracks.forEach((pts) => out.push(path(pts.map(([dx, dy], i) => `${i ? "L" : "M"}${ix + dx} ${iy + dy}`).join(""), { stroke: "#E6ECF5", sw: 2.5, op: 0.85 })));
  out.push(circle(ix, iy, 10, { fill: "#E6ECF5" }));
  // detections
  out.push(rect(ix - 110, iy - 110, 210, 220, { r: 10, stroke: C.accent, sw: 4 }));
  out.push(chipSvg(ix - 110, iy - 152, "Crack · 0.97", { s: 13, h: 34, padX: 10, fill: C.accent, color: C.white }));
  out.push(rect(s.x + 40, s.y + 470, 170, 200, { r: 10, stroke: C.amber, sw: 4, dash: "10 6" }));
  out.push(chipSvg(s.x + 40, s.y + 680, "Shatter · 0.91", { s: 13, h: 34, padX: 10, fill: C.amber, color: C.ink }));
  out.push(chipSvg(s.x + 24, s.y + 70, "Scanning", { s: 14, h: 34, padX: 12, dot: "#4ADE80", fill: C.night3, color: C.white }));

  // assessment
  const ax = 500, ay = 110, aw = 380, ah = 360;
  out.push(card(ax, ay, aw, ah, { r: 30, shadow: 3 }));
  out.push(text(ax + 28, ay + 52, "Damage assessment", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(text(ax + 28, ay + 108, "Severe", { s: 40, w: 800, fill: C.red, ls: -0.02 }));
  [C.green, C.amber, C.orange, C.red].forEach((col, i) => out.push(rect(ax + 28 + i * 82, ay + 136, 74, 16, { r: 8, fill: i < 4 ? col : C.line, op: i === 3 ? 1 : 0.35 })));
  [["Crack", true], ["Shatter", true], ["Scratches", false]].forEach(([t, on], i) => {
    const y = ay + 196 + i * 50;
    out.push(text(ax + 28, y + 8, t, { s: 19, w: 700, fill: on ? C.ink : C.ink3 }));
    if (on) out.push(checkDot(ax + aw - 46, y, 13, C.red));
    else out.push(circle(ax + aw - 46, y, 13, { stroke: C.line, sw: 3 }));
  });
  // fraud
  const fx = 910, fy = 110, fw = 270, fh = 360;
  out.push(card(fx, fy, fw, fh, { dark: true, r: 30, shadow: 3 }));
  out.push(iconTile("shieldCheck", fx + 24, fy + 28, 60, { fill: C.night3, color: "#4ADE80", r: 18 }));
  out.push(text(fx + 24, fy + 136, "Fraud validation", { s: 15, mono: true, fill: C.amber, up: true }));
  out.push(text(fx + 24, fy + 178, "Passed", { s: 34, w: 800, fill: C.white, ls: -0.02 }));
  [["Image authentic"], ["Device matched"]].forEach(([t], i) => {
    const y = fy + 232 + i * 52;
    out.push(checkDot(fx + 38, y, 13));
    out.push(text(fx + 62, y + 7, t, { s: 17, w: 600, fill: C.white }));
  });
  // pipeline
  const lx = 500, ly = 510, lw = 680, lh = 210;
  out.push(card(lx, ly, lw, lh, { r: 30, shadow: 2 }));
  out.push(text(lx + 30, ly + 50, "Cloud inference", { s: 16, mono: true, fill: C.accent, up: true }));
  out.push(pipeline(lx, ly + 110, lw, [["upload", "Upload"], ["scan", "YOLOv5"], ["layers", "Classify"], ["file", "Claim"]], { pad: 90 }));
  out.push(metric(500, 770, 330, { icon: "zap", value: "Instant", label: "Damage check" }));
  out.push(chipSvg(870, 790, "AWS Lambda · S3", { icon: "cloud", shadow: 1 }));
  return out;
}

export const PAGES_C = [
  { slug: "ai-job-recommendation-system", title: "Personalized Course & Job Recommendations", draw: recommendations },
  { slug: "ai-skill-assessment-question-generator", title: "Expert Skill Assessment Questionnaire Creation", draw: questionnaire },
  { slug: "ai-skill-evaluation-schools-offices", title: "AI-Powered Skill Evaluation Platform for Schools & Offices", draw: skillEval },
  { slug: "ai-facial-recognition-attendance-system", title: "Facial Recognition Attendance Tracking Solution", draw: attendance },
  { slug: "aws-devops-infrastructure-automation", title: "Created Production-Grade Scalable Deployments", draw: awsDevops },
  { slug: "android-devops-automation", title: "Streamlining Android Update DevOps Services", draw: androidDevops },
  { slug: "ai-powered-screen-damage-detection", title: "AI-Powered Screen Damage Detection System", draw: screenDamage },
];
