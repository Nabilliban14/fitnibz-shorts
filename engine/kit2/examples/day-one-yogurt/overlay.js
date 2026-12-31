// Day One — overlays: CUTTING + JAN 1 · 9:00 AM chips, stomach growl, numbers card (Yoplait 140 CAL · 5g PROTEIN),
// "CLEANING UP" chip + chip counter 1/9 … 9/9, the Fitnibz phone (one layer), ×4 PROTEIN stamp + 5g → 20g card, DECORATIONS pill, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { PX, PZ, chipCount, CHIPS } from './story.js';
import { BX, BZ, TOP, BH } from './world.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const OIK = 'Oikos Pro Strawberry';
const PHONE = {
  f0: 497, f1: 736, time: '9:04', sortBar: true, basis: 'Per Serving', search: { a: 512, b: 526, text: 'yogurt' },
  macroRows: [['Calories per serving', 0.3, 0.55], ['Protein (g) per serving', 0.55, 1.0]],
  steps: [{ f: 536, filters: true, tab: 'Macros' }, { f: 562, sel: 'preset:Cutting' }, { f: 578, filters: false }, { f: 596, sort: 'Protein' },
    { f: 628, hi: OIK }, { f: 644, sheet: true }, { f: 700, verdict: true }],
  taps: [{ f: 509, id: 'search' }, { f: 534, id: 'filters' }, { f: 546, id: 'tab:Macros' }, { f: 560, id: 'preset:Cutting' }, { f: 576, id: 'done' }, { f: 594, id: 'sort:Protein' }, { f: 640, id: 'row:' + OIK }],
  // search "yogurt" (Fitnibz DB rows, H-E-B); Sort by Protein puts 20 g on top, the Yoplait cup (5 g) at the bottom
  products: [
    { name: 'Yoplait Original Strawberry', kind: 'yoplait', a: '140 cal', b: '5g protein', cal: 140, protein: 5, from: 527 },
    { name: 'Chobani Non-Fat Strawberry', kind: 'chobnf', a: '130 cal', b: '13g protein', cal: 130, protein: 13, from: 527 },
    { name: OIK, kind: 'oikos', a: '130 cal', b: '20g protein', cal: 130, protein: 20, from: 527 },
    { name: 'Chobani 20g Strawberry Kiwi', kind: 'chob20', a: '140 cal', b: '20g protein', cal: 140, protein: 20, from: 527 },
  ],
  detail: { name: OIK, kind: 'oikos', sub: '130 cal · 20g protein', extra: '1 cup · 5.3 oz (150 g)', verdict: 'Meets every filter',
    store: { name: 'Westheimer & Kirkwood H-E-B', logo: HEB, addr: '11815 Westheimer Rd', dist: '', price: '$1.66', aisle: 'In Dairy, A6', hiF: 712 } },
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
function numbers(g, f, f0, f1, fB, y, head, a, b, accent = '#d6335c', sep = ' · ') {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 860, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '50px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; g.fillStyle = PLUM; const tw = g.measureText(a + sep + b).width;
  g.textAlign = 'left'; g.fillText(a, -tw / 2, 46);
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xa = -tw / 2 + g.measureText(a + sep).width; g.save(); g.translate(xa, 46); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(b, 0, 0); g.restore();
    g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(a).width, 46); }
  g.restore(); }
function growl(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = a; g.strokeStyle = PLUM; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const side of [-1, 1]) for (let i = 0; i < 2; i++) { const r = 70 + i * 26 + 5 * Math.sin((f - f0) / 2.5 + i); g.beginPath();
    for (let j = 0; j <= 6; j++) { const t = -0.55 + j * 0.18, x = p.x + side * r * Math.cos(t), y = p.y + r * Math.sin(t) + (j % 2 ? 6 : -6); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore(); }
// chip counter: one pip per bowl, the newest pops; big "n/9"
function counter(g, f, f0, f1) { if (f < f0 || f > f1) return; const n = chipCount(f), out = clamp01((f1 - f) / 5), k = backOut((f - f0) / 7, 1.6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 1740); g.scale(k, k);
  const w = 760, h = 150; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  for (let i = 0; i < 9; i++) { const x = -w / 2 + 70 + i * 60, on = i < n, last = i === n - 1 ? backOut(clamp01((f - CHIPS[i] - 5) / 6), 2.5) : 1;
    g.save(); g.translate(x, 0); g.scale(on ? last : 1, on ? last : 1); g.beginPath(); g.ellipse(0, 0, 24, 18, -0.3, 0, 7); g.fillStyle = on ? '#f2c14e' : '#eee7f0'; g.fill(); g.lineWidth = 5; g.strokeStyle = on ? PLUM : '#cfc4d6'; g.stroke(); g.restore(); }
  g.font = '66px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e8483f'; g.fillText(n + '/9', w / 2 - 92, 4);
  g.restore(); }
function pill(g, f, f0, f1, p, text, x, y, size = 42, accent = '#9b6ad6') {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (x - p.x) * k, p.y + (y - h / 2 * Math.sign(y - p.y) - p.y) * k); g.stroke();
  g.fillStyle = accent; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); g.lineWidth = 5; g.stroke();
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 4, 147, 'JAN 1 · 9:00 AM', '#2f6fb3', 1560, 62); chip(g, f, 40, 147, 'CUTTING · DAY 1', '#d6335c', 1700, 58, 0.03);
    growl(g, f, 108, 146, proj(PX, 1.02, PZ)); }
  if (st.shot === 2) numbers(g, f, 220, 294, 270, 1640, '1 YOPLAIT CUP', '140 CAL', '5g PROTEIN');
  if (st.shot === 3) { chip(g, f, 318, 352, '"CLEANING UP"', '#9b6ad6', 1740, 62); counter(g, f, 352, 493); }
  if (st.shot === 4) phone(g, f, PHONE);
  if (st.shot === 5) { stamp(g, f, 785, 839, W / 2, 1560, '×4 PROTEIN', { size: 80, fill: '#ffffff', box: '#3f8f4f' });
    numbers(g, f, 792, 839, 800, 1745, 'PER CUP', '5g', '20g PROTEIN', '#1f2a5a', ' → '); }
  if (st.shot === 6) pill(g, f, 908, 939, proj(BX[2], TOP + BH + 0.1, BZ), 'DECORATIONS', 360, 1640, 50);
  captions(g, f, st.shot === 3 ? 1530 : 1365);
}
