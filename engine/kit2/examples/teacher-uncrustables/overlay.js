// Teacher Uncrustables — overlays: BULKING chip, SAME LUNCH pill (leaders to both sandwiches), the numbers card, AGE 7 / 6'3" chips,
// the Fitnibz phone (one layer), NEXT DAY chip, SAME CRUSTLESS CIRCLE pill, ×2 PROTEIN stamp + 6g → 12g card, TRADE? bubbles, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { KS } from './story.js';
import { KIDX, KZ, SEAT } from './world.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const HERO = 'Uncrustables 12g Protein';
const PHONE = {
  f0: 374, f1: 668, time: '11:52', sortBar: true, basis: 'Per Serving', search: { a: 386, b: 402, text: 'uncrustables' },
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 420, filters: true, tab: 'Macros' }, { f: 458, sel: 'preset:Bulking' }, { f: 476, filters: false }, { f: 500, sort: 'Calories' },
    { f: 532, hi: HERO }, { f: 552, sheet: true }, { f: 640, verdict: true }],
  taps: [{ f: 382, id: 'search' }, { f: 418, id: 'filters' }, { f: 432, id: 'tab:Macros' }, { f: 456, id: 'preset:Bulking' }, { f: 474, id: 'done' }, { f: 498, id: 'sort:Calories' }, { f: 548, id: 'row:' + HERO }],
  // search "uncrustables" (Fitnibz DB rows, per sandwich; the hazelnut one fails the Bulking preset; Sort by Calories puts 320 on top)
  products: [
    { name: 'Uncrustables PB & Grape', kind: 'uncr', a: '210 cal', b: '6g protein', cal: 210, from: 403 },
    { name: 'Uncrustables Choc Hazelnut', kind: 'uncrh', a: '210 cal', b: '4g protein', cal: 209, fails: ['preset:Bulking'], from: 403 },
    { name: 'Uncrustables PB & Strawberry', kind: 'uncrs', a: '210 cal', b: '6g protein', cal: 208, from: 403 },
    { name: HERO, kind: 'uncrp', a: '320 cal', b: '12g protein', cal: 320, from: 403 },
  ],
  detail: { name: HERO, kind: 'uncrp', sub: '320 cal · 12g protein', extra: '1 sandwich (80 g)', verdict: 'Meets every filter',
    store: { name: 'Meyerland Market H-E-B', logo: HEB, addr: '4955 Beechnut St', dist: '', price: '$9.84', aisle: 'Aisle 15, B6', hiF: 655 } },
};
const PH = { cx: 330, top: 96, s: 0.76 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function numbers(g, f, f0, f1, fB, y, head, a, b, anchor, accent = '#3f8f4f', sep = ' · ') {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out;
  if (anchor) { g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(anchor.x, anchor.y); g.lineTo(W / 2 + (anchor.x - W / 2) * 0.3, y + 105); g.stroke();
    g.fillStyle = accent; g.beginPath(); g.arc(anchor.x, anchor.y, 13, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); }
  g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 860, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '50px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; g.fillStyle = PLUM; const tw = g.measureText(a + sep + b).width;
  g.textAlign = 'left'; g.fillText(a, -tw / 2, 46);
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xa = -tw / 2 + g.measureText(a + sep).width; g.save(); g.translate(xa, 46); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(b, 0, 0); g.restore();
    g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(a).width, 46); }
  g.restore();
}
/** fuel gauge insert (dashboard style): needle falls from a quarter tank to E, fuel light blinks */
function bubble(g, f, f0, f1, x, y, text, tail) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 90, h = 120;
  g.translate(x, y); g.scale(k, k); g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 9;
  g.beginPath(); g.moveTo(tail[0] - x + 0, tail[1] - y); g.lineTo(-w / 2 + 50, h / 2 - 6); g.lineTo(-w / 2 + 100, h / 2 - 6); g.closePath(); g.fill(); g.stroke();
  rr(g, -w / 2, -h / 2, w, h, 50); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(-w / 2 + 54, h / 2 - 14, 42, 12);
  g.fillStyle = PLUM; g.fillText(text, 0, 4); g.restore(); }
function pill(g, f, f0, f1, p, text, x, y, size = 42, accent = '#3f8f4f') {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (x - p.x) * k, p.y + (y - h / 2 - p.y) * k); g.stroke();
  g.fillStyle = accent; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); g.lineWidth = 5; g.stroke();
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }// pill with two leaders (one to each sandwich)
function pill2(g, f, f0, f1, pts, text, x, y, size = 46, accent = '#e8833a') {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  for (const p of pts) { g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (x - p.x) * k, p.y + (y - h / 2 - p.y) * k); g.stroke();
    g.fillStyle = accent; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); }
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
/** screen point of an actor's held sandwich (just above the prop hand) */
function sandAt(st, id, proj) { const a = st.actors.find((q) => q.id === id); if (!a || !a.op.hands) return null;
  const hd = a.op.hands[1], sc = a.scale ?? 1, dx = (hd[0] - 300) * 0.00216 * sc, dy = (975 - hd[1]) * 0.00216 * sc + 0.03;
  const c = proj(a.x, a.y + dy, a.z), px = proj(a.x + 0.05, a.y + dy, a.z + 0.05 * 0), ppm = Math.abs(px.x - c.x) / 0.05; return { x: c.x + dx * ppm, y: c.y }; }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 6, 119, 'BULKING', '#e8833a', 330, 76);
  if (st.shot === 2) { const a = sandAt(st, 'caleb', proj), b = sandAt(st, 'kid2', proj); if (a && b) pill2(g, f, 134, 203, [a, b], 'SAME LUNCH', W / 2, 1600, 54); }
  if (st.shot === 3) numbers(g, f, 206, 294, 250, 1640, '1 UNCRUSTABLES', '210 CAL', '6g PROTEIN', null, '#e8833a');
  if (st.shot === 4) chip(g, f, 298, 325, 'AGE: 7', '#2f6fb3', 330, 76);
  if (st.shot === 5) chip(g, f, 334, 369, "6' 3\"", '#e8833a', 330, 80);
  if (st.shot === 6) phone(g, f, PHONE);
  if (st.shot === 7) { chip(g, f, 686, 769, 'NEXT DAY', '#2f6fb3', 330, 72);
    const a = sandAt(st, 'caleb', proj), b = sandAt(st, 'kid2', proj); if (a && b) pill2(g, f, 694, 726, [a, b], 'SAME CRUSTLESS CIRCLE', W / 2, 1600, 44, '#2f6fb3');
    stamp(g, f, 728, 769, W / 2, 1555, '×2 PROTEIN', { size: 84, fill: '#ffffff', box: '#e8833a' });
    numbers(g, f, 738, 769, 744, 1735, 'PER SANDWICH', '6g', '12g PROTEIN', null, '#e8833a', ' → '); }
  if (st.shot === 8) for (let i = 1; i < 3; i++) { const hd = proj(KIDX[i], (SEAT / KS + 1.3) * KS, KZ), bx = Math.max(260, Math.min(820, hd.x + (i === 1 ? 60 : 20))), by = hd.y - (i === 1 ? 170 : 310);
    bubble(g, f, 790 + (i - 1) * 12, 838, bx, by, 'TRADE?', [hd.x + 10, hd.y - 50]); }
  captions(g, f);
}
