// 今月のお題の回答カード（横長 1500×1000。ストーリーに貼ってもコメントを書く余白が残る大きさ）
// o = { theme, month, title, br, ranked, picks: [{ t, a, im }] }   im は読み込み済みの Image か null（null なら書名入りの表紙を描く）
// theme：minimal（生成りの紙）／gogai（号外の新聞）／podium（表彰台）／card（図書館の貸出カード）
function drawOdaiCardWide(cv, o) {
  const W = 1500, H = 1000; cv.width = W; cv.height = H;
  const g = cv.getContext("2d");
  const MIN = '"Shippori Mincho B1", "Noto Serif CJK JP", "Hiragino Mincho ProN", "Yu Mincho", serif';
  const SANS = '"Noto Sans JP", "Noto Sans CJK JP", "Hiragino Sans", sans-serif';
  const TH = {
    minimal: { bg: "#f4efe6", ink: "#1f1b17", sub: "#6b6259", acc: "#c2412d", rule: "#d8cfc1", cover: ["#c2412d", "#2f4858", "#8a6d3b"], badge: ["#c2412d", "#6b6259", "#a07a4a"], badgeInk: "#fff" },
    gogai: { bg: "#efe8d8", ink: "#141414", sub: "#4a4a4a", acc: "#c8102e", rule: "#bdb4a1", cover: ["#2b2b2b", "#5a5a5a", "#8c1c13"], badge: ["#141414", "#141414", "#141414"], badgeInk: "#fff" },
    podium: { bg: "#1d2445", ink: "#ffffff", sub: "#c9cde6", acc: "#ffc94d", rule: "#3a4372", cover: ["#ff7a59", "#3fb6a8", "#ffc94d"], badge: ["#ffc94d", "#d7dbe8", "#e39a5c"], badgeInk: "#1d2445" },
    card: { bg: "#efe6cf", ink: "#2b2a26", sub: "#6e6553", acc: "#b5332e", rule: "#c9b98f", cover: ["#2f5d50", "#b5332e", "#3b4a7a"], badge: ["#b5332e", "#2f5d50", "#3b4a7a"], badgeInk: "#fff" },
  };
  const T = TH[o.theme] || TH.minimal, P = o.picks, n = P.length;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.textBaseline = "alphabetic";
  const fit = (s, maxW, size, weight, fam) => { let z = size; do { g.font = `${weight} ${z}px ${fam}`; if (g.measureText(s).width <= maxW) break; z -= 2 } while (z > 14); return z };
  const text = (s, x, y, font, col, align) => { g.font = font; g.fillStyle = col; g.textAlign = align || "left"; g.fillText(s, x, y) };

  // ── 背景
  g.fillStyle = T.bg; g.fillRect(0, 0, W, H);
  if (o.theme === "minimal") {
    g.fillStyle = "rgba(0,0,0,.05)"; for (let y = 30; y < H; y += 30) for (let x = 30; x < W; x += 30) g.fillRect(x, y, 2, 2);
    g.fillStyle = T.acc; g.fillRect(0, 0, 14, H);
  } else if (o.theme === "gogai") {
    g.strokeStyle = "rgba(0,0,0,.08)"; g.lineWidth = 1; for (let x = 680; x < W; x += 72) { g.beginPath(); g.moveTo(x, 150); g.lineTo(x, H - 40); g.stroke() }
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${rnd() * .035})`; g.fillRect(rnd() * W, rnd() * H, 2, 2) }
    g.fillStyle = T.ink; g.fillRect(40, 40, W - 80, 6); g.fillRect(40, 132, W - 80, 2); g.fillRect(40, 138, W - 80, 2);
    text("謎本新聞", 60, 116, `900 62px ${MIN}`, T.ink);
    text(`${o.year || new Date().getFullYear()}年${o.month}月　読者投稿面`, W - 60, 112, `600 26px ${SANS}`, T.sub, "right");
  } else if (o.theme === "podium") {
    const shapes = 46; for (let i = 0; i < shapes; i++) { const x = rnd() * W, y = rnd() * H * .7, c = [T.acc, "#ff7a59", "#3fb6a8", "#ffffff"][i % 4]; g.globalAlpha = .55; g.fillStyle = c; g.save(); g.translate(x, y); g.rotate(rnd() * 3);
      if (i % 3 === 0) { g.beginPath(); g.arc(0, 0, 6 + rnd() * 5, 0, Math.PI * 2); g.fill() } else if (i % 3 === 1) g.fillRect(-10, -4, 20, 8); else { g.beginPath(); g.moveTo(0, -9); g.lineTo(8, 7); g.lineTo(-8, 7); g.fill() } g.restore() }
    g.globalAlpha = 1;
  } else if (o.theme === "card") {
    g.fillStyle = T.acc; g.fillRect(0, 0, W, 18);
    g.strokeStyle = T.rule; g.lineWidth = 2; g.strokeRect(36, 50, W - 72, H - 86);
    g.lineWidth = 1; for (let y = 230; y < H - 60; y += 58) { g.beginPath(); g.moveTo(36, y); g.lineTo(620, y); g.stroke() }
    g.beginPath(); g.moveTo(620, 50); g.lineTo(620, H - 36); g.stroke();
    text("貸 出 カ ー ド", 70, 112, `800 30px ${MIN}`, T.acc);
    // 日付印
    g.save(); g.translate(540, 140); g.rotate(-.12); g.strokeStyle = "rgba(181,51,46,.75)"; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 54, 0, Math.PI * 2); g.stroke();
    text(`${o.month}月`, 0, -6, `800 30px ${MIN}`, "rgba(181,51,46,.85)", "center"); text("のお題", 0, 26, `700 18px ${SANS}`, "rgba(181,51,46,.85)", "center"); g.restore();
  }

  // ── 左：お題と見出し
  const LX = o.theme === "minimal" ? 80 : 70, LW = 540;
  const top0 = o.theme === "gogai" ? 220 : o.theme === "card" ? 200 : 150;
  if (o.theme === "gogai") {
    g.fillStyle = T.acc; g.fillRect(LX, 168, 120, 62); text("号外", LX + 60, 214, `900 40px ${MIN}`, "#fff", "center");
    text(`${o.month}月のお題`, LX + 140, 212, `800 30px ${SANS}`, T.ink);
  } else if (o.theme !== "card") text(`${o.month}月のお題`, LX, top0 - 30, `700 30px ${SANS}`, T.acc);
  const lines = (o.br || o.title).split("\n");
  let ts = 60; lines.forEach(l => ts = Math.min(ts, fit(l, LW, 60, 900, MIN)));
  const ty = (o.theme === "gogai" ? 300 : o.theme === "card" ? 290 : top0 + 50);
  lines.forEach((l, i) => text(l, LX, ty + i * ts * 1.35, `900 ${ts}px ${MIN}`, T.ink));
  const ly = ty + lines.length * ts * 1.35 + 30;
  const label = n === 1 ? "わたしの1冊" : o.ranked ? `わたしのTOP${n}` : `わたしの${n}冊（順不同）`;
  if (o.theme === "podium") { g.fillStyle = T.acc; const lw = g.measureText(label).width; g.font = `800 34px ${SANS}`; const w2 = g.measureText(label).width + 40; g.beginPath(); g.roundRect ? g.roundRect(LX, ly - 40, w2, 56, 28) : g.rect(LX, ly - 40, w2, 56); g.fill(); text(label, LX + 20, ly, `800 34px ${SANS}`, "#1d2445") }
  else { text(label, LX, ly, `800 34px ${SANS}`, T.acc); g.fillStyle = T.acc; g.fillRect(LX, ly + 16, 64, 4) }
  // 左下：誘導
  text("あなたの1冊は？", LX, H - 160, `800 32px ${SANS}`, T.ink);
  text("謎本診断で回答受付中", LX, H - 118, `800 32px ${SANS}`, T.ink);
  text("daisomystery.github.io/odai/", LX, H - 70, `500 22px ${SANS}`, T.sub);
  text("@daiso_mysterylover", LX, H - 40, `500 22px ${SANS}`, T.sub);

  // ── 右：本
  const cover = (p, x, y, w, h, i) => {
    if (o.theme !== "gogai") { g.fillStyle = o.theme === "podium" ? "rgba(0,0,0,.35)" : "rgba(0,0,0,.14)"; g.fillRect(x + 8, y + 10, w, h) }
    if (p.im) { const s = Math.max(w / p.im.width, h / p.im.height); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      if (o.theme === "gogai") g.filter = "grayscale(1) contrast(1.1)";
      g.drawImage(p.im, x + (w - p.im.width * s) / 2, y + (h - p.im.height * s) / 2, p.im.width * s, p.im.height * s); g.filter = "none"; g.restore() }
    else {
      g.fillStyle = T.cover[i % 3]; g.fillRect(x, y, w, h);
      g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2; g.strokeRect(x + w * .08, y + h * .05, w * .84, h * .9);
      const cs = [...p.t].slice(0, 10), fs = Math.min(w * .2, (h * .66) / Math.max(cs.length, 4));
      g.fillStyle = "#fff"; g.font = `800 ${fs}px ${MIN}`; g.textAlign = "center"; cs.forEach((c, k) => g.fillText(c, x + w / 2, y + h * .12 + fs * (k + 1)));
    }
    g.strokeStyle = o.theme === "gogai" ? T.ink : o.theme === "podium" ? "rgba(255,255,255,.9)" : "rgba(0,0,0,.25)"; g.lineWidth = o.theme === "gogai" ? 3 : 2; g.strokeRect(x, y, w, h);
  };
  const badge = (cx, cy, r, rk) => {
    if (o.theme === "gogai") { g.fillStyle = T.ink; g.fillRect(cx - r, cy - r * .75, r * 2, r * 1.5); text(`${rk}位`, cx, cy + r * .32, `900 ${r * .9}px ${MIN}`, "#fff", "center"); return }
    g.fillStyle = T.badge[rk - 1]; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    if (o.theme === "card") { g.strokeStyle = "#fff"; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, r - 6, 0, Math.PI * 2); g.stroke() }
    text(String(rk), cx - r * .14, cy + r * .36, `900 ${r * 1.0}px ${MIN}`, T.badgeInk, "center"); text("位", cx + r * .42, cy + r * .38, `800 ${r * .42}px ${SANS}`, T.badgeInk, "center");
  };
  const cap = (p, cx, y, maxW, big) => { const z = fit(p.t, maxW, big ? 32 : 26, 800, MIN); text(p.t, cx, y, `800 ${z}px ${MIN}`, T.ink, "center"); if (p.a) text(p.a, cx, y + (big ? 36 : 30), `500 ${big ? 22 : 20}px ${SANS}`, T.sub, "center") };
  const RX0 = 650, RX1 = W - 50, base = o.theme === "gogai" ? 770 : 780;   // 本の下の線
  if (o.ranked && n > 1) {
    // 表彰台の並び：2位・1位・3位（2冊なら1位・2位）
    const order = n === 3 ? [1, 0, 2] : [0, 1], ws = { 0: 272, 1: 218, 2: 218 }, gap = 40;
    const total = order.reduce((a, i) => a + ws[i], 0) + gap * (order.length - 1);
    let x = RX0 + (RX1 - RX0 - total) / 2;
    order.forEach(i => {
      const w = ws[i], h = w * 1.45, lift = [60, 0, -24][i], y = base - h - lift;
      if (o.theme === "podium") { const t0 = base - lift + 14, b0 = base + 124; g.fillStyle = ["#ffc94d", "#d7dbe8", "#e39a5c"][i]; g.fillRect(x - 10, t0, w + 20, b0 - t0); text(String(i + 1), x + w / 2, t0 + (b0 - t0) / 2 + 20, `900 56px ${MIN}`, "#1d2445", "center") }
      cover(P[i], x, y, w, h, i); badge(x + 6, y + 6, i === 0 ? 40 : 32, i + 1);
      cap(P[i], x + w / 2, o.theme === "podium" ? base + 168 : base - lift + 52, w + 40, i === 0);
      x += w + gap;
    });
  } else {
    const w = n === 1 ? 330 : n === 2 ? 270 : 232, h = w * 1.45, gap = 44, total = w * n + gap * (n - 1);
    let x = RX0 + (RX1 - RX0 - total) / 2;
    P.forEach((p, i) => { const y = base - h; cover(p, x, y, w, h, i); cap(p, x + w / 2, base + 52, w + 40, n === 1); x += w + gap });
  }
  if (o.theme === "minimal") { g.strokeStyle = T.rule; g.lineWidth = 2; g.beginPath(); g.moveTo(RX0, base + 110); g.lineTo(RX1, base + 110); g.stroke() }
}
if (typeof module !== "undefined") module.exports = { drawOdaiCardWide };

// ── E案：フラット（単色の地に季節の模様。月ごとに色と模様が変わる）2026-12-07
// o = { month, year, title, br, ranked, picks: [{ t, a, im }] }
function drawOdaiCardFlat(cv, o) {
  const W = 1500, H = 1000; cv.width = W; cv.height = H;
  const g = cv.getContext("2d");
  const MIN = '"Shippori Mincho B1", "Noto Serif CJK JP", "Hiragino Mincho ProN", "Yu Mincho", serif';
  const SANS = '"Noto Sans JP", "Noto Sans CJK JP", "Hiragino Sans", sans-serif';
  // 月ごとの色と模様（地の色・模様の色・差し色）
  const SEASON = {
    1: ["#2e5f87", "#ffffff", "#ffd66b", "snow"], 2: ["#8a3a4b", "#ffd1dc", "#ffe08a", "heart"], 3: ["#b5607a", "#ffe3ec", "#fff2a8", "petal"],
    4: ["#4f7a5a", "#ffd9e4", "#fff2a8", "petal"], 5: ["#3f7a62", "#cde8b5", "#ffe08a", "leaf"], 6: ["#3d5a80", "#bcd4ef", "#ffe08a", "rain"],
    7: ["#1f3f73", "#fff3b0", "#ffd166", "star"], 8: ["#1b2f5e", "#ffcf6e", "#ff8fab", "star"], 9: ["#4a3f6b", "#f6e7b0", "#ffd166", "star"],
    10: ["#5a3b2e", "#ffb26b", "#ffd166", "leaf"], 11: ["#7a3b26", "#ffb07a", "#ffe08a", "leaf"], 12: ["#23485e", "#ffffff", "#ffd66b", "snow"],
  };
  const [BG, MO, ACC, KIND] = SEASON[o.month] || SEASON[1];
  const INK = "#ffffff", SUB = "rgba(255,255,255,.78)";
  let seed = 5 + o.month; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = BG; g.fillRect(0, 0, W, H);
  // 模様（本と文字にかからない場所だけに散らす）
  const busy = (x, y) => (y > 300 && y < 900 && x > 120 && x < W - 120) || (y < 300 && x < 900);
  const motif = (x, y, s) => {
    g.save(); g.translate(x, y); g.rotate(rnd() * Math.PI); g.strokeStyle = MO; g.fillStyle = MO; g.lineWidth = Math.max(1.5, s / 9); g.lineCap = "round";
    if (KIND === "snow") { for (let k = 0; k < 6; k++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s); g.moveTo(0, -s * .55); g.lineTo(-s * .25, -s * .8); g.moveTo(0, -s * .55); g.lineTo(s * .25, -s * .8); g.stroke() } }
    else if (KIND === "heart") { g.beginPath(); g.moveTo(0, s * .35); g.bezierCurveTo(-s, -s * .3, -s * .45, -s, 0, -s * .45); g.bezierCurveTo(s * .45, -s, s, -s * .3, 0, s * .35); g.fill() }
    else if (KIND === "petal") { g.beginPath(); g.ellipse(0, 0, s * .45, s * .8, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = BG; g.beginPath(); g.moveTo(0, -s * .8); g.lineTo(-s * .12, -s * .55); g.lineTo(s * .12, -s * .55); g.fill() }
    else if (KIND === "leaf") { g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * .7, 0, 0, s); g.quadraticCurveTo(-s * .7, 0, 0, -s); g.fill(); g.strokeStyle = BG; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -s * .8); g.lineTo(0, s * .8); g.stroke() }
    else if (KIND === "rain") { g.rotate(-g.getTransform().b); g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * .55, s * .1, 0, s * .5); g.quadraticCurveTo(-s * .55, s * .1, 0, -s); g.fill() }
    else { g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? s * .42 : s; g.lineTo(Math.sin(k * Math.PI / 5) * r, -Math.cos(k * Math.PI / 5) * r) } g.closePath(); g.fill() }
    g.restore();
  };
  let placed = 0;
  for (let i = 0; i < 400 && placed < 26; i++) { const x = rnd() * W, y = rnd() * H; if (busy(x, y)) continue; g.globalAlpha = .35 + rnd() * .5; motif(x, y, 8 + rnd() * (rnd() < .2 ? 34 : 16)); placed++ }
  g.globalAlpha = 1;
  for (let i = 0; i < 40; i++) { const x = rnd() * W, y = rnd() * H; if (busy(x, y)) continue; g.fillStyle = "rgba(255,255,255,.5)"; g.beginPath(); g.arc(x, y, 1.5 + rnd() * 2, 0, Math.PI * 2); g.fill() }

  const text = (s, x, y, font, col, align) => { g.font = font; g.fillStyle = col; g.textAlign = align || "left"; g.fillText(s, x, y) };
  const fit = (s, maxW, size, weight, fam) => { let z = size; do { g.font = `${weight} ${z}px ${fam}`; if (g.measureText(s).width <= maxW) break; z -= 2 } while (z > 14); return z };
  // 見出し
  g.fillStyle = INK; [0, 1, 2].forEach(k => g.fillRect(90 + k * 11, 84 + (k === 1 ? -6 : 0), 6, 34 + (k === 1 ? 6 : 0)));
  text(`謎本診断　${o.month}月のお題`, 136, 116, `800 30px ${SANS}`, INK);
  const lines = (o.br || o.title).split("\n"); let ts = 48; lines.forEach(l => ts = Math.min(ts, fit(l, 760, 48, 800, MIN)));
  lines.forEach((l, i) => text(l, 90, 186 + i * ts * 1.3, `800 ${ts}px ${MIN}`, INK));
  const n = o.picks.length;
  const big = n === 1 ? "1冊" : o.ranked ? `TOP${n}` : `${n}冊`;
  g.textAlign = "right"; g.font = `900 132px ${MIN}`; const bw = g.measureText(big).width;
  text(big, W - 90, 236, `900 132px ${MIN}`, INK, "right");
  text("わたしの", W - 100 - bw, 222, `800 44px ${MIN}`, INK, "right");
  if (!o.ranked && n > 1) text("順不同", W - 92, 280, `700 26px ${SANS}`, SUB, "right");
  // 本
  const w = n === 1 ? 300 : n === 2 ? 280 : 262, h = w * 1.45, gap = n === 3 ? 120 : 140, top = 340;
  const x0 = (W - (w * n + gap * (n - 1))) / 2;
  o.picks.forEach((p, i) => {
    const x = x0 + i * (w + gap), y = top + (h < 400 ? 0 : 0);
    g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(x + 10, y + 12, w, h);
    if (p.im) { const s = Math.max(w / p.im.width, h / p.im.height); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(p.im, x + (w - p.im.width * s) / 2, y + (h - p.im.height * s) / 2, p.im.width * s, p.im.height * s); g.restore() }
    else { g.fillStyle = "#f4efe6"; g.fillRect(x, y, w, h); g.strokeStyle = BG; g.lineWidth = 3; g.strokeRect(x + 14, y + 14, w - 28, h - 28);
      const cs = [...p.t].slice(0, 10), fs = Math.min(w * .2, (h * .66) / Math.max(cs.length, 4)); g.fillStyle = BG; g.font = `800 ${fs}px ${MIN}`; g.textAlign = "center"; cs.forEach((c, k) => g.fillText(c, x + w / 2, y + h * .12 + fs * (k + 1))) }
    // 見出し（順位）と書名
    const cy = y + h + 52;
    if (o.ranked && n > 1) { const lab = `${i + 1}位`; g.font = `900 34px ${MIN}`; const lw = g.measureText(lab).width + 26; g.fillStyle = i === 0 ? ACC : INK; g.beginPath(); (g.roundRect ? g.roundRect(x + w / 2 - lw / 2, cy - 34, lw, 46, 23) : g.rect(x + w / 2 - lw / 2, cy - 34, lw, 46)); g.fill(); text(lab, x + w / 2, cy, `900 34px ${MIN}`, BG, "center") }
    const ty = o.ranked && n > 1 ? cy + 50 : cy;
    const z = fit(p.t, w + 90, 30, 800, SANS); text(p.t, x + w / 2, ty, `800 ${z}px ${SANS}`, INK, "center");
    if (p.a) text(p.a, x + w / 2, ty + 34, `500 22px ${SANS}`, SUB, "center");
  });
  // 下の帯
  text("#謎本診断のお題", 90, H - 56, `800 34px ${SANS}`, INK);
  text("daisomystery.github.io/odai", W - 90, H - 56, `800 34px ${SANS}`, INK, "right");
}
if (typeof module !== "undefined") module.exports.drawOdaiCardFlat = drawOdaiCardFlat;
