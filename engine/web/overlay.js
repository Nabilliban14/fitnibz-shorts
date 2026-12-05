// 2D layer over the 3D frame: captions, heist timestamps, stamps, sparkles, speech bubble, the Fitnibz phone screen.
import { clamp01, smooth, easeOut, backOut } from './story.js';

const W = 1080, H = 1920, PLUM = '#2a1630';
const img = (src) => { const i = new Image(); i.src = src; return i; };
const ICON = img('assets/icon.png');
export const fontsReady = Promise.all([
  new FontFace('Archivo', 'url(assets/ArchivoBlack-Regular.ttf)').load(),
  new FontFace('InterB', 'url(assets/Inter-Black.ttf)').load(),
  new FontFace('Manrope', 'url(assets/Manrope-Bold.ttf)', { weight: '700' }).load(),
  new FontFace('Manrope', 'url(assets/Manrope-SemiBold.ttf)', { weight: '600' }).load(),
  new Promise((r) => { ICON.onload = r; }),
]).then((fs) => { fs.slice(0, 4).forEach((f) => document.fonts.add(f)); });

// ---------------- captions ----------------
let WORDS = [];
export const setWords = (w) => { WORDS = w; };
// display chunks; tokens a.m./p.m. use two alignment tokens
const CHUNKS = [
  ["There's", 'a', 'box'], ['of', 'donuts'], ['in', 'the', 'break', 'room.'],
  ['And', 'Dana', 'has', 'to'], ['walk', 'past', 'it'], ['eleven', 'times', 'today.'],
  ['Nine', 'a.m.'], ['Coffee', 'run.'], ['She', "doesn't"], ['even', 'look.'],
  ['Eleven', "o'clock."], ['The', 'box', 'opens.'], ['Someone', 'says,'], ['"Just', 'one'], ["won't", 'hurt."'],
  ['Two', 'p.m.'], ['The', 'glaze'], ['is', 'calling'], ['her', 'name.'], ['But', 'Dana'], ['came', 'prepared.'],
  ['Last', 'night,'], ['she', 'opened', 'Fitnibz,'], ['sorted', 'by', 'protein,'], ['and', 'packed'], ['a', 'snack'], ['that', 'actually'], ['fits', 'her', 'cut.'],
  ['Mission'], ['complete.'], ['And', 'the', 'one'], ['caught', 'with'], ['frosting'], ['on', 'his', 'face?'], ['The', 'boss.'],
];
let CAP = null;
function buildCaptions() {
  CAP = []; let ti = 0;
  for (const ch of CHUNKS) {
    const ws = [];
    for (const w of ch) { const n = /^[ap]\.m\.$/.test(w) ? 2 : 1; const t0 = WORDS[ti], t1 = WORDS[ti + n - 1]; ws.push({ w, s: Math.round(t0.s * 30), e: Math.round(t1.e * 30) }); ti += n; }
    CAP.push({ ws, s: ws[0].s, e: ws[ws.length - 1].e });
  }
  for (let i = 0; i < CAP.length; i++) { const nx = CAP[i + 1]; CAP[i].hide = nx ? Math.min(nx.s, CAP[i].e + 12) : CAP[i].e + 15; }
}
function captions(g, f) {
  if (!CAP) buildCaptions();
  const c = CAP.find((c) => f >= c.s - 1 && f < c.hide);
  if (!c) return;
  const pop = backOut((f - c.s + 1) / 5, 2.2), sc = 0.72 + 0.28 * pop;
  g.save(); g.translate(W / 2, 1365); g.scale(sc, sc);
  g.font = '86px Archivo'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const parts = c.ws.map((w) => w.w), widths = parts.map((p) => g.measureText(p).width), gap = 24;
  let tot = widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let k = 1; if (tot > 940) { k = 940 / tot; g.scale(k, k); }
  let x = -tot / 2;
  c.ws.forEach((w, i) => {
    const cur = f >= w.s && (i === c.ws.length - 1 || f < c.ws[i + 1].s);
    g.lineWidth = 18; g.strokeStyle = '#120b14'; g.strokeText(w.w, x, 0);
    g.fillStyle = cur ? '#ffd84a' : '#ffffff'; g.fillText(w.w, x, 0);
    x += widths[i] + gap;
  });
  g.restore();
}

// ---------------- heist timestamp ----------------
const STAMPS = [[176, 239, '09:00', 'AM'], [296, 374, '11:00', 'AM'], [458, 559, '02:00', 'PM'], [612, 668, 'LAST NIGHT', '']];
function timestamp(g, f) {
  const t = STAMPS.find(([a, b]) => f >= a && f <= b); if (!t) return;
  const [a, b, txt, ap] = t, L = f - a, out = clamp01((b - f) / 5);
  const n = Math.min(txt.length, Math.floor(L / 1.6) + 1), shown = txt.slice(0, n);
  g.save(); g.globalAlpha = out;
  g.font = '78px Archivo'; const tw = g.measureText(txt).width; g.font = '40px Archivo'; const aw = ap ? g.measureText(ap).width + 16 : 0;
  const bw = tw + aw + 130, x0 = W / 2 - bw / 2, y0 = 168;
  g.fillStyle = 'rgba(18,11,20,0.82)'; rr(g, x0, y0, bw, 112, 26); g.fill();
  const on = Math.floor(L / 10) % 2 === 0;
  g.fillStyle = on ? '#ff3b3b' : 'rgba(255,59,59,0.3)'; g.beginPath(); g.arc(x0 + 48, y0 + 56, 15, 0, 7); g.fill();
  g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '78px Archivo'; g.fillText(shown, x0 + 82, y0 + 60);
  if (ap && n >= txt.length) { g.font = '40px Archivo'; g.fillStyle = '#ffd84a'; g.fillText(ap, x0 + 82 + tw + 16, y0 + 72); }
  g.restore();
}
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };

// ---------------- stamps, sparkles, bubble ----------------
function sparkle(g, x, y, r, col = '#fff3b0') {
  const w = r * 0.24; g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + w, y - w); g.lineTo(x + r, y); g.lineTo(x + w, y + w); g.lineTo(x, y + r); g.lineTo(x - w, y + w); g.lineTo(x - r, y); g.lineTo(x - w, y - w); g.closePath();
  g.fillStyle = col; g.fill(); g.lineWidth = Math.max(2, r * 0.12); g.strokeStyle = PLUM; g.stroke();
}
function bigStamp(g, f, f0, x, y, text, col, size, rot) {
  const L = f - f0; if (L < 0) return;
  const k = backOut(L / 7, 2.4), sc = 1.7 - 0.7 * k;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp01(L / 3);
  g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  return g;
}

export function drawOverlay(g, f, st, proj) {
  // sparkles around the box (hook + box opens)
  if (st.shot === 1 || st.shot === 5) {
    const b = proj(-0.05, 1.02, -0.02);
    const open = st.shot === 5 ? clamp01((f - 347) / 4) : 0.35;
    const pts = [[-230, -150, 0], [210, -190, 9], [-150, -300, 17], [260, -40, 25], [40, -360, 33], [-300, -30, 41]];
    pts.forEach(([dx, dy, ph], i) => {
      const t = ((f + ph) % 48) / 48, r = (30 + 26 * open) * Math.sin(Math.PI * t);
      if (r > 2) sparkle(g, b.x + dx * (0.8 + 0.4 * open), b.y + dy * (0.8 + 0.4 * open), r);
    });
    if (st.shot === 5 && f >= 347 && f < 362) { // burst rays when the lid flips
      const t = (f - 347) / 15, e = easeOut(t);
      g.save(); g.globalAlpha = 1 - t;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + 0.2, r0 = 120, r1 = 120 + 420 * e;
        g.beginPath(); g.moveTo(b.x + r0 * Math.cos(a + 0.07), b.y - 60 + r0 * Math.sin(a + 0.07)); g.lineTo(b.x + r1 * Math.cos(a), b.y - 60 + r1 * Math.sin(a)); g.lineTo(b.x + r0 * Math.cos(a - 0.07), b.y - 60 + r0 * Math.sin(a - 0.07)); g.closePath();
        g.fillStyle = '#fff3b0'; g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke();
      }
      g.restore();
    }
  }
  // "x11" tally stamp over Dana
  if (st.shot === 2 && f >= 110) {
    const d = st.actors[0], p = proj(d.x, 2.05, d.z);
    const gg = bigStamp(g, f, 110, Math.min(W - 200, Math.max(200, p.x)), Math.max(420, p.y - 40), '', '', 150, -0.12);
    if (gg) { gg.lineWidth = 22; gg.strokeStyle = PLUM; gg.strokeText('×11', 0, 0); gg.fillStyle = '#ffd84a'; gg.fillText('×11', 0, 0); gg.restore(); }
  }
  // the glaze calling her name: bubble from the box
  if (st.shot === 7 && f >= 531) {
    const b = proj(-0.05, 1.04, 0.0), L = f - 531, k = backOut(L / 6, 2);
    g.save(); g.translate(Math.min(W - 260, Math.max(260, b.x + 140)), Math.min(1050, Math.max(560, b.y - 470))); g.scale(k, k); g.rotate(-0.06);
    g.beginPath(); g.ellipse(0, 0, 230, 105, 0, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
    g.beginPath(); g.moveTo(-90, 80); g.lineTo(-150, 190); g.lineTo(-30, 96); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.stroke();
    g.beginPath(); g.ellipse(0, 0, 228, 103, 0, 0, 7); g.fillStyle = '#ffffff'; g.fill();
    g.font = 'italic 76px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e0457b';
    g.fillText('Daanaa~', 0, 4 + 4 * Math.sin(L * 0.5));
    g.restore();
    for (let i = 0; i < 3; i++) { const t = ((L + i * 8) % 24) / 24; note(g, b.x - 120 + i * 80, b.y - 120 - 220 * t, 1 - t); }
  }
  // mission complete stamp
  if (st.shot === 10 && f >= 801) {
    const gg = bigStamp(g, f, 801, W / 2 + 20, 320, '', '', 120, -0.12);
    if (gg) {
      gg.lineWidth = 16; gg.strokeStyle = '#d64545'; rr(gg, -330, -95, 660, 190, 26); gg.stroke();
      gg.fillStyle = 'rgba(255,255,255,0.0)'; gg.fillStyle = '#d64545'; gg.fillText('COMPLETE', 0, 8); gg.restore();
    }
  }
  if (st.shot === 9 && f >= 632) phone(g, f);
  timestamp(g, f);
  captions(g, f);
}
function note(g, x, y, a) {
  g.save(); g.globalAlpha = clamp01(a * 1.5); g.fillStyle = '#e0457b'; g.strokeStyle = PLUM; g.lineWidth = 5;
  g.beginPath(); g.ellipse(x, y, 20, 15, -0.4, 0, 7); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x + 18, y - 4); g.lineTo(x + 18, y - 70); g.lineTo(x + 46, y - 56); g.stroke(); g.restore();
}

// ---------------- phone: Fitnibz sort by protein ----------------
const PRODUCTS = [ // name, protein g, calories, kind
  ['Glazed Mini Donuts', 3, 260, 'donut'], ['Edamame Snack Pack', 9, 100, 'edamame'], ['Protein Pudding Cup', 12, 110, 'pudding'],
  ['Cottage Cheese Cup', 13, 100, 'cottage'], ['Greek Yogurt Cup, Vanilla', 15, 110, 'yogurt'],
];
const SORTED = [...PRODUCTS].sort((a, b) => b[1] - a[1]);
function productIcon(g, kind, x, y) {
  g.save(); g.translate(x, y); g.lineWidth = 4; g.strokeStyle = PLUM; g.lineJoin = 'round';
  if (kind === 'donut') { g.fillStyle = '#e0a35c'; g.beginPath(); g.arc(0, 0, 34, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#f48fb1'; g.beginPath(); g.arc(0, -3, 28, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(0, -2, 9, 0, 7); g.fill(); g.stroke(); }
  else if (kind === 'edamame') { g.fillStyle = '#7cc36a'; g.beginPath(); g.ellipse(0, 0, 38, 18, -0.4, 0, 7); g.fill(); g.stroke(); for (const k of [-18, 0, 18]) { g.beginPath(); g.arc(k * 0.92, -k * 0.4, 9, 0, 7); g.fillStyle = '#a5dc8f'; g.fill(); } }
  else if (kind === 'pudding') { g.fillStyle = '#ffffff'; rr(g, -28, -30, 56, 60, 10); g.fill(); g.stroke(); g.fillStyle = '#8a5a3a'; g.fillRect(-26, -14, 52, 18); }
  else if (kind === 'cottage') { g.fillStyle = '#ffffff'; rr(g, -32, -26, 64, 52, 12); g.fill(); g.stroke(); g.fillStyle = '#4f8fd6'; g.fillRect(-30, -6, 60, 12); }
  else { g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-28, -32); g.lineTo(28, -32); g.lineTo(22, 32); g.lineTo(-22, 32); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#5fb3a6'; g.fillRect(-26, -10, 52, 18); }
  g.restore();
}
function phone(g, f) {
  const up = easeOut((f - 632) / 12), down = smooth((f - 776) / 10);
  const pw = 640, ph = 1080, px = W / 2 - pw / 2, py = 250 + (1 - up) * 1500 + down * 1500;
  g.save();
  g.shadowColor = 'rgba(0,0,0,0.45)'; g.shadowBlur = 50; g.fillStyle = '#16171c'; rr(g, px, py, pw, ph, 78); g.fill(); g.shadowBlur = 0;
  const sx = px + 20, sy = py + 20, sw = pw - 40, sh = ph - 40;
  g.save(); rr(g, sx, sy, sw, sh, 60); g.clip();
  g.fillStyle = '#fffaf5'; g.fillRect(sx, sy, sw, sh);
  // status bar + header
  g.fillStyle = '#1f2937'; g.font = '600 26px Manrope'; g.textBaseline = 'middle'; g.fillText('11:48', sx + 50, sy + 40);
  g.lineWidth = 2.5; g.strokeStyle = '#1f2937'; rr(g, sx + sw - 96, sy + 29, 42, 22, 6); g.stroke(); g.fillRect(sx + sw - 52, sy + 36, 4, 8); rr(g, sx + sw - 92, sy + 33, 28, 14, 3); g.fill();
  g.fillStyle = '#16171c'; rr(g, sx + sw / 2 - 70, sy + 22, 140, 36, 18); g.fill();
  g.drawImage(ICON, sx + 34, sy + 80, 70, 70);
  g.fillStyle = '#1f2937'; g.font = '700 40px Manrope'; g.fillText('Fitnibz', sx + 118, sy + 117);
  // Sort by panel (SortOptions.tsx: bg-orange-50, border-orange-200, "Sort by:" text-orange-900, pills orange-100/700, active #ea580c)
  const sorted = f >= 669;
  const bx = sx + 26, by = sy + 180, bw = sw - 52;
  g.fillStyle = '#fff7ed'; rr(g, bx, by, bw, 150, 22); g.fill(); g.lineWidth = 4; g.strokeStyle = '#fed7aa'; g.stroke();
  g.fillStyle = '#7c2d12'; g.font = '600 32px Manrope'; g.fillText('Sort by:', bx + 24, by + 40);
  // five equal pills on one aligned row (cleaner than the app's mixed widths; no icon)
  const pills = ['Calories', 'Protein', 'Carbs', 'Fat', 'Price']; const pillPos = {};
  const gapP = 10, pwid = (bw - 40 - gapP * 4) / 5, ptop = by + 78, phh = 50;
  g.font = '600 21px Manrope'; g.textAlign = 'center';
  pills.forEach((p, i) => {
    const active = sorted && p === 'Protein', x = bx + 20 + i * (pwid + gapP);
    g.fillStyle = active ? '#ea580c' : '#ffedd5'; rr(g, x, ptop, pwid, phh, phh / 2); g.fill();
    g.fillStyle = active ? '#ffffff' : '#c2410c'; g.fillText(p, x + pwid / 2, ptop + phh / 2 + 1);
    pillPos[p] = [x + pwid / 2, ptop + phh / 2];
  });
  g.textAlign = 'left';
  // product list: animate from the unsorted to the sorted order
  const k = smooth((f - 671) / 12);
  const order0 = PRODUCTS.map((p) => p[0]), order1 = SORTED.map((p) => p[0]);
  PRODUCTS.forEach((p) => {
    const i0 = order0.indexOf(p[0]), i1 = order1.indexOf(p[0]), i = i0 + (i1 - i0) * k;
    const cy = sy + 360 + i * 128, cx = sx + 26;
    const hi = f >= 711 && p[3] === 'yogurt';
    g.fillStyle = hi ? '#fff7ed' : '#ffffff'; rr(g, cx, cy, sw - 52, 112, 20); g.fill(); g.lineWidth = hi ? 5 : 3; g.strokeStyle = hi ? '#ea580c' : '#e5e7eb'; g.stroke();
    productIcon(g, p[3], cx + 62, cy + 56);
    g.fillStyle = '#111827'; g.font = '700 27px Manrope'; g.fillText(p[0], cx + 120, cy + 40);
    g.fillStyle = '#ea580c'; g.font = '700 24px Manrope'; g.fillText(`${p[1]}g protein`, cx + 120, cy + 80);
    g.fillStyle = '#6b7280'; g.font = '600 24px Manrope'; g.fillText(`· ${p[2]} cal`, cx + 120 + g.measureText(`${p[1]}g protein`).width + 14, cy + 80);
  });
  // toast
  if (f >= 672 && f < 712) {
    const a = clamp01((f - 672) / 4) * clamp01((712 - f) / 5);
    g.globalAlpha = a; g.fillStyle = '#1f2937'; rr(g, sx + sw / 2 - 190, sy + sh - 140, 380, 76, 38); g.fill();
    g.fillStyle = '#ffffff'; g.font = '700 28px Manrope'; g.textAlign = 'center'; g.fillText('Sorted by Protein', sx + sw / 2, sy + sh - 101); g.textAlign = 'left'; g.globalAlpha = 1;
  }
  // product sheet with the fit verdict (ProductFitPanel: "A good fit for you", green-50 / green-200 / green-900)
  if (f >= 716) {
    const s = easeOut((f - 716) / 10), top = sy + sh - s * 520;
    g.fillStyle = 'rgba(0,0,0,0.25)'; g.globalAlpha = s; g.fillRect(sx, sy, sw, sh); g.globalAlpha = 1;
    g.fillStyle = '#ffffff'; rr(g, sx, top, sw, 600, 44); g.fill();
    g.fillStyle = '#d1d5db'; rr(g, sx + sw / 2 - 40, top + 18, 80, 10, 5); g.fill();
    productIcon(g, 'yogurt', sx + 90, top + 110);
    g.fillStyle = '#111827'; g.font = '700 32px Manrope'; g.fillText('Greek Yogurt Cup, Vanilla', sx + 150, top + 96);
    g.fillStyle = '#6b7280'; g.font = '600 26px Manrope'; g.fillText('15g protein · 110 cal · 0g fat', sx + 150, top + 140);
    if (f >= 754) {
      const a = backOut((f - 754) / 8, 1.8);
      g.save(); g.translate(sx + sw / 2, top + 260); g.scale(a, a);
      g.fillStyle = '#f0fdf4'; rr(g, -(sw - 60) / 2, -56, sw - 60, 112, 22); g.fill(); g.lineWidth = 4; g.strokeStyle = '#bbf7d0'; g.stroke();
      g.fillStyle = '#dcfce7'; g.beginPath(); g.arc(-(sw - 60) / 2 + 60, 0, 26, 0, 7); g.fill();
      g.strokeStyle = '#15803d'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-(sw - 60) / 2 + 48, 0); g.lineTo(-(sw - 60) / 2 + 57, 10); g.lineTo(-(sw - 60) / 2 + 73, -9); g.stroke();
      g.fillStyle = '#14532d'; g.font = '700 32px Manrope'; g.textBaseline = 'middle'; g.fillText('A good fit for you', -(sw - 60) / 2 + 104, 2);
      g.restore();
    }
  }
  // touch dot (screen-recording style)
  const tap = (t0, xy) => ({ t0, xy });
  const taps = [tap(669, pillPos['Protein']), tap(711, [sx + sw / 2, sy + 360 + 56])];
  let dot = null;
  if (f >= 650 && f < 676) { const e = smooth((f - 650) / 16); dot = [sx + sw * 0.6 + (taps[0].xy[0] - sx - sw * 0.6) * e, sy + sh * 0.7 + (taps[0].xy[1] - sy - sh * 0.7) * e, f - 669]; }
  else if (f >= 690 && f < 718) { const e = smooth((f - 690) / 18); dot = [taps[0].xy[0] + (taps[1].xy[0] - taps[0].xy[0]) * e, taps[0].xy[1] + (taps[1].xy[1] - taps[0].xy[1]) * e, f - 711]; }
  if (dot) {
    const press = dot[2] >= 0 && dot[2] < 6 ? 0.8 : 1;
    g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.arc(dot[0], dot[1], 34 * press, 0, 7); g.fill();
    g.lineWidth = 4; g.strokeStyle = 'rgba(60,60,70,0.7)'; g.stroke();
    if (dot[2] >= 0 && dot[2] < 10) { g.strokeStyle = `rgba(60,60,70,${0.6 * (1 - dot[2] / 10)})`; g.beginPath(); g.arc(dot[0], dot[1], 34 + dot[2] * 6, 0, 7); g.stroke(); }
  }
  g.restore(); g.restore();
}
