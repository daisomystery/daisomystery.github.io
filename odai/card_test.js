// 今月のお題：回答後のカード（F案、2026-12-07 決定）。横 1500×1000 が標準、size:"tall" で 1080×1440
// ── F案（E案を元に、参考にした画像と似ないように骨格を変えたもの）2026-12-07
// 地：月ごとの単色＋うすい斜線、季節の模様は右上に大きく1つだけ／左上：文字だけの小見出し、左に太い差し色の線を引いたお題の見出し
// 本：棚板の上に立て、順位は表紙の上から垂れる「しおり」で示す／下：細い線の下にハッシュタグと回答の案内（飾りの枠は使わない）
function drawOdaiCardF(cv, o) {
  const TALL = o.size === "tall", W = TALL ? 1080 : 1500, H = TALL ? 1440 : 1000; cv.width = W; cv.height = H;
  const g = cv.getContext("2d");
  const MIN = '"Shippori Mincho B1", "Noto Serif CJK JP", "Hiragino Mincho ProN", "Yu Mincho", serif';
  const SANS = '"Noto Sans JP", "Noto Sans CJK JP", "Hiragino Sans", sans-serif';
  const SEASON = {
    1: ["#2b2a5a", "#ffffff", "#ffd66b", "snow"], 2: ["#7c3046", "#ffd1dc", "#ffe08a", "heart"], 3: ["#9d5a73", "#ffe3ec", "#fff2a8", "petal"],
    4: ["#466f55", "#ffd9e4", "#fff2a8", "petal"], 5: ["#2f6b5a", "#cde8b5", "#ffe08a", "leaf"], 6: ["#3b4f7a", "#bcd4ef", "#ffe08a", "rain"],
    7: ["#1d3b6b", "#fff3b0", "#ffd166", "star"], 8: ["#26305e", "#ffcf6e", "#ff8fab", "star"], 9: ["#463b66", "#f6e7b0", "#ffd166", "star"],
    10: ["#553628", "#ffb26b", "#ffd166", "leaf"], 11: ["#703726", "#ffb07a", "#ffe08a", "leaf"], 12: ["#1f4a4a", "#ffffff", "#ffd66b", "snow"],
  };
  const [BG, MO, ACC, KIND0] = o.palette || SEASON[o.month] || SEASON[1], KIND = o.motif || KIND0;   // motif：お題に合わせて模様を変える（crown 王冠・laurel 月桂樹など）
  const INK = "#ffffff", SUB = "rgba(255,255,255,.8)", M = TALL ? 72 : 80;
  const text = (s, x, y, font, col, align) => { g.font = font; g.fillStyle = col; g.textAlign = align || "left"; g.fillText(s, x, y) };
  const fit = (s, maxW, size, weight, fam) => { let z = size; do { g.font = `${weight} ${z}px ${fam}`; if (g.measureText(s).width <= maxW) break; z -= 2 } while (z > 14); return z };
  const rr = (x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h) };

  // ── 地
  g.fillStyle = BG; g.fillRect(0, 0, W, H);
  g.save(); g.strokeStyle = "rgba(255,255,255,.035)"; g.lineWidth = 6; for (let x = -H; x < W; x += 26) { g.beginPath(); g.moveTo(x, H); g.lineTo(x + H, 0); g.stroke() } g.restore();
  // 季節の模様：右下に大きく1つ
  const motif = (x, y, s, a) => {
    g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(.25); g.strokeStyle = MO; g.fillStyle = MO; g.lineWidth = s / 14; g.lineCap = "round";
    if (KIND === "snow") { for (let k = 0; k < 6; k++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s); for (const t of [.45, .72]) { g.moveTo(0, -s * t); g.lineTo(-s * .22, -s * (t + .18)); g.moveTo(0, -s * t); g.lineTo(s * .22, -s * (t + .18)) } g.stroke() } }
    else if (KIND === "heart") { g.beginPath(); g.moveTo(0, s * .45); g.bezierCurveTo(-s * 1.1, -s * .3, -s * .5, -s * 1.05, 0, -s * .45); g.bezierCurveTo(s * .5, -s * 1.05, s * 1.1, -s * .3, 0, s * .45); g.fill() }
    else if (KIND === "petal") { for (let k = 0; k < 5; k++) { g.rotate(Math.PI * 2 / 5); g.beginPath(); g.ellipse(0, -s * .45, s * .3, s * .5, 0, 0, Math.PI * 2); g.fill() } }
    else if (KIND === "leaf") { g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * .75, 0, 0, s); g.quadraticCurveTo(-s * .75, 0, 0, -s); g.fill() }
    else if (KIND === "rain") { g.rotate(-.25); g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * .6, s * .15, 0, s * .55); g.quadraticCurveTo(-s * .6, s * .15, 0, -s); g.fill() }
    else if (KIND === "crown") { g.rotate(-.25); g.beginPath(); g.moveTo(-s, s * .45); g.lineTo(-s, -s * .45); g.lineTo(-s * .5, s * .05); g.lineTo(0, -s * .75); g.lineTo(s * .5, s * .05); g.lineTo(s, -s * .45); g.lineTo(s, s * .45); g.closePath(); g.fill(); g.fillRect(-s, s * .58, s * 2, s * .2);
      for (const [cx, cy] of [[-s, -s * .45], [0, -s * .75], [s, -s * .45]]) { g.beginPath(); g.arc(cx, cy - s * .1, s * .13, 0, Math.PI * 2); g.fill() } }
    else if (KIND === "laurel") { g.rotate(-.25); for (const sg of [-1, 1]) for (let k = 0; k < 7; k++) { const t = -Math.PI * .85 + k * .26, r = s * .85, x = Math.cos(t) * r * sg * -1, y = Math.sin(t) * r * -1;
      g.save(); g.translate(sg < 0 ? -Math.abs(x) : Math.abs(x), -y + s * .1); g.rotate(sg * (t + Math.PI / 2) * -1); g.beginPath(); g.ellipse(0, 0, s * .1, s * .24, 0, 0, Math.PI * 2); g.fill(); g.restore() }
      g.beginPath(); g.arc(0, s * .1, s * .85, Math.PI * .15, Math.PI * .85, true); g.stroke() }
    else { g.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? s * .42 : s; g.lineTo(Math.sin(k * Math.PI / 5) * r, -Math.cos(k * Math.PI / 5) * r) } g.closePath(); g.fill() }
    g.restore();
  };
  motif(W - (TALL ? 120 : 150), TALL ? 250 : 170, TALL ? 210 : 230, .14);

  // ── 左上：小見出し（文字だけ。月のお題を差し色、サイト名を控えめに）
  const sy = TALL ? 96 : 84;
  try { g.letterSpacing = "2px" } catch (e) {}
  text(`${o.month}月のお題`, M, sy, `700 26px ${SANS}`, ACC); g.font = `700 26px ${SANS}`; const mw = g.measureText(`${o.month}月のお題`).width;
  g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(M + mw + 18, sy - 20, 2, 24);
  text("謎本診断", M + mw + 38, sy, `500 24px ${SANS}`, SUB);
  // お題の見出し（左に太い差し色の線）
  const lines = (o.br || o.title).split("\n"); const hx = M + 28;
  let ts = TALL ? 66 : 58; lines.forEach(l => ts = Math.min(ts, fit(l, TALL ? W - hx - M : W * .62, TALL ? 66 : 58, 900, MIN)));
  const hy = sy + (TALL ? 92 : 80), lh = ts * 1.28;
  g.fillStyle = ACC; g.fillRect(M, hy - ts * .95, 10, lines.length * lh - ts * .1);
  lines.forEach((l, i) => text(l, hx, hy + i * lh, `900 ${ts}px ${MIN}`, INK));
  const n = o.picks.length, R = o.ranked && n > 1;
  const sub = n === 1 ? "わたしの1冊" : R ? `わたしのTOP${n}` : `わたしの${n}冊（順不同）`;
  text(sub, W - M, sy, `700 26px ${SANS}`, SUB, "right");   // 右上に文字だけで
  try { g.letterSpacing = "0px" } catch (e) {}

  // ── 本の場所
  const P = o.picks, headB = TALL ? hy + lines.length * lh + 30 : hy + lines.length * lh + 40, footT = H - (TALL ? 150 : 132), capH = 92;
  let boxes;
  if (TALL && R) {
    const avail = footT - headB - 20, rows0 = n - 1, GAP = 78;   // 右の2冊のあいだは、しおりが突き出す分あける
    const sh = Math.min((n === 3 ? 228 : 290) * 1.45, (avail - rows0 * capH - (rows0 - 1) * GAP - 40) / rows0), sw = sh / 1.45;
    let bw = Math.min(450, W - 2 * M - sw - 70), bh = bw * 1.45; if (bh + capH > avail) { bh = avail - capH; bw = bh / 1.45 }
    const lx = (W - (bw + 70 + sw)) / 2, rx = lx + bw + 70, by = headB + (avail - bh - capH) / 2;
    const rows = n - 1, rhh = rows * (sh + capH) + (rows - 1) * GAP, ry = headB + 40 + (avail - 40 - rhh) / 2;
    boxes = [{ x: lx, y: by, w: bw, h: bh }].concat(P.slice(1).map((p, k) => ({ x: rx, y: ry + k * (sh + capH + GAP), w: sw, h: sh })));
  } else {
    const avail = footT - headB - 20;
    let w = TALL ? (n === 1 ? 460 : n === 2 ? 390 : 285) : (n === 1 ? 380 : n === 2 ? 350 : 320), h = w * 1.45;
    if (h + capH > avail) { h = avail - capH; w = h / 1.45 }
    const gap = n === 1 ? 0 : Math.min(TALL ? 40 : 110, (W - 2 * M - w * n) / (n - 1)), x0 = (W - (w * n + gap * (n - 1))) / 2, y = headB + (avail - h - capH) / 2;
    boxes = P.map((p, i) => ({ x: x0 + i * (w + gap), y, w, h }));
  }
  // 棚板（同じ高さの本はまとめて1枚）
  const shelves = {}; boxes.forEach(b => { const k = Math.round(b.y + b.h); (shelves[k] = shelves[k] || []).push(b) });
  Object.keys(shelves).forEach(k => { const L = shelves[k], x1 = Math.min(...L.map(b => b.x)) - 36, x2 = Math.max(...L.map(b => b.x + b.w)) + 36, y = +k;
    g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(x1, y, x2 - x1, 12); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(x1, y + 12, x2 - x1, 6) });
  // 本・しおり・書名
  P.forEach((p, i) => {
    const { x, y, w, h } = boxes[i];
    g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(x + 8, y + 8, w, h - 8);
    if (p.im) { const s = Math.max(w / p.im.width, h / p.im.height); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.drawImage(p.im, x + (w - p.im.width * s) / 2, y + (h - p.im.height * s) / 2, p.im.width * s, p.im.height * s); g.restore() }
    else { g.fillStyle = "#f3eee4"; g.fillRect(x, y, w, h); g.strokeStyle = BG; g.lineWidth = 3; g.strokeRect(x + 14, y + 14, w - 28, h - 28);
      const cs = [...p.t].slice(0, 10), fs = Math.min(w * .2, (h * .66) / Math.max(cs.length, 4)); g.fillStyle = BG; g.font = `800 ${fs}px ${MIN}`; g.textAlign = "center"; cs.forEach((c, k) => g.fillText(c, x + w / 2, y + h * .12 + fs * (k + 1))) }
    if (R) {   // しおり：表紙の上から垂れるリボン
      const rw = i === 0 ? 58 : 46, rh = i === 0 ? 112 : 88, rx = x + w - rw - (i === 0 ? 26 : 18), ry = y - rh * .7;   // 本の上に突き出す（表紙の書名にかからないように）
      g.fillStyle = "rgba(0,0,0,.25)"; g.beginPath(); g.moveTo(rx + 4, ry + 4); g.lineTo(rx + rw + 4, ry + 4); g.lineTo(rx + rw + 4, ry + rh + 4); g.lineTo(rx + rw / 2 + 4, ry + rh - rw * .38 + 4); g.lineTo(rx + 4, ry + rh + 4); g.fill();
      g.fillStyle = i === 0 ? ACC : i === 1 ? "#e9edf5" : "#e8b48a"; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx + rw, ry); g.lineTo(rx + rw, ry + rh); g.lineTo(rx + rw / 2, ry + rh - rw * .38); g.lineTo(rx, ry + rh); g.closePath(); g.fill();
      text(String(i + 1), rx + rw / 2, ry + rh * .5, `900 ${i === 0 ? 46 : 36}px ${MIN}`, BG, "center"); text("位", rx + rw / 2, ry + rh * .5 + (i === 0 ? 26 : 21), `800 ${i === 0 ? 20 : 16}px ${SANS}`, BG, "center");
    }
    const cy = y + h + 62, z = fit(p.t, Math.max(w + 40, TALL && R ? 300 : w + 40), 28, 800, SANS);
    text(p.t, x + w / 2, cy, `800 ${z}px ${SANS}`, INK, "center");
    if (p.a) text(p.a, x + w / 2, cy + 34, `500 21px ${SANS}`, SUB, "center");
  });
  // ── 下：細い線の下に、ハッシュタグと案内を文字だけで
  const tag = o.tag || "#わたしの推しミステリー", ly = H - (TALL ? 124 : 108);
  g.fillStyle = "rgba(255,255,255,.22)"; g.fillRect(M, ly, W - 2 * M, 2);
  text(tag, W / 2, ly + 48, `800 30px ${SANS}`, INK, "center");
  text("謎本診断で回答受付中　daisomystery.github.io/odai", W / 2, ly + 86, `500 21px ${SANS}`, SUB, "center");
}
if (typeof module !== "undefined") module.exports.drawOdaiCardF = drawOdaiCardF;
