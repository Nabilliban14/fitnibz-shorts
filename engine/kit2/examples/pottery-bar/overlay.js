// Big Bowls, Small Bar — overlays: BULKING chip, numbers card (CHEWY GRANOLA BAR · 100 CAL · 1g PROTEIN), timestamp 7:00 → 9:00 PM,
// BIG BOWLS pill, BOWLS MADE 23 · BOWLS FILLED 0 counter, the Fitnibz phone (one opaque sliding layer), NEXT CLASS chip + PER BAR card
// (100 → 220 CAL · 1 → 16g PROTEIN), BOWL #24 chip, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const NV = 'Nature Valley Protein';
// search "chewy bars" (Fitnibz DB rows, PlanetScale read-only Jan 2); Goal Presets → Bulking, Sort by Protein puts Nature Valley's 16 g on top,
// the Quaker chewy bar (1 g) at the bottom; product sheet: Meets every filter + Clear Lake Marketplace H-E-B (store 713) Aisle 7, A1, $6.78 (5 ct)
const PHONE = {
  f0: 454, f1: 742, time: '9:04', sortBar: true, basis: 'Per Serving', search: { a: 466, b: 480, text: 'chewy bars' },
  macroRows: [['Calories per serving', 0.35, 0.85], ['Protein (g) per serving', 0.4, 1.0]],
  steps: [{ f: 494, filters: true, tab: 'Macros' }, { f: 531, sel: 'preset:Bulking' }, { f: 546, filters: false }, { f: 566, sort: 'Protein' },
    { f: 598, hi: NV }, { f: 610, sheet: true }, { f: 640, verdict: true }],
  taps: [{ f: 462, id: 'search' }, { f: 492, id: 'filters' }, { f: 504, id: 'tab:Macros' }, { f: 529, id: 'preset:Bulking' }, { f: 544, id: 'done' }, { f: 564, id: 'sort:Protein' }, { f: 606, id: 'row:' + NV }],
  products: [
    { name: 'Quaker Chewy Bar', kind: 'qchewy', a: '100 cal', b: '1g protein', cal: 100, protein: 1, from: 481 },
    { name: 'Special K Protein', kind: 'skbar', a: '180 cal', b: '12g protein', cal: 180, protein: 12, from: 483 },
    { name: NV, kind: 'nvprot', a: '220 cal', b: '16g protein', cal: 220, protein: 16, from: 485 },
    { name: 'Ratio Chewy Protein', kind: 'ratio', a: '190 cal', b: '11g protein', cal: 190, protein: 11, from: 487 },
  ],
  detail: { name: 'Nature Valley Protein Layered Bar', kind: 'nvprot', sub: '220 cal · 16g protein', extra: 'PB Dark Chocolate · 1 bar', verdict: 'Meets every filter',
    store: { logo: HEB, name: 'Clear Lake H-E-B', addr: 'Clear Lake Marketplace · 5 ct', aisle: 'Aisle 7, A1', dist: 'In stock', price: '$6.78', hiF: 690 } },
};
const PH = { cx: 750, top: 96, s: 0.76 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.drawImage(PH_OFF, 0, 0); }   // one opaque layer that slides in/out (no alpha fade: nothing ghosts through it)
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function numbers(g, f, f0, f1, fB, y, head, a, b, accent = '#d6335c', sep = ' · ') {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 820, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '50px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; g.fillStyle = PLUM; const tw = g.measureText(a + sep + b).width;
  g.textAlign = 'left'; g.fillText(a, -tw / 2, 46);
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xa = -tw / 2 + g.measureText(a + sep).width; g.save(); g.translate(xa, 46); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(b, 0, 0); g.restore();
    g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(a).width, 46); }
  g.restore(); }
function pill(g, f, f0, f1, text, x, y, size = 42) {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
// two-row counter: BOWLS MADE 23 / BOWLS FILLED 0 (the 0 pops on "filled")
function counter(g, f, f0, f1, fB, y) { if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 5), k = backOut((f - f0) / 7, 1.6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(0.02);
  const w = 700, h = 250; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = '#e5e7eb'; g.lineWidth = 4; g.beginPath(); g.moveTo(-w / 2 + 40, 0); g.lineTo(w / 2 - 40, 0); g.stroke();
  g.font = '54px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#1f2937'; g.fillText('BOWLS MADE', -w / 2 + 44, -58); g.fillText('BOWLS FILLED', -w / 2 + 44, 62);
  g.textAlign = 'center'; g.font = '76px Archivo'; g.fillStyle = '#2f7f86'; g.fillText('23', w / 2 - 95, -56);
  if (f >= fB) { const p = backOut(clamp01((f - fB) / 6), 2.6); g.save(); g.translate(w / 2 - 95, 64); g.scale(p, p); g.fillStyle = '#e8483f'; g.fillText('0', 0, 0); g.restore(); }
  g.restore(); }
// per-bar swap card: two rows, old → new
function swapCard(g, f, f0, f1, fB, y) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.02);
  const w = 800, h = 280; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2a5a'; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 72, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '48px Archivo'; g.fillText('PER BAR', 0, -h / 2 + 51);
  const row = (yy, a, b, unit, ff) => { g.font = '58px Archivo'; const s1 = a + ' → ', full = s1 + b + unit, tw = g.measureText(full).width, x0 = -tw / 2;
    g.textAlign = 'left'; g.fillStyle = '#9ca3af'; g.fillText(a, x0, yy); g.fillStyle = PLUM; g.fillText(' → ', x0 + g.measureText(a).width, yy);
    if (f >= ff) { const kb = backOut((f - ff) / 7, 2.2); g.save(); g.translate(x0 + g.measureText(s1).width, yy); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(b, 0, 0); g.fillStyle = PLUM; g.fillText(unit, g.measureText(b).width, 0); g.restore(); } };
  row(12, '100', '220', ' CAL', fB); row(90, '1', '16g', ' PROTEIN', fB + 8);
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 6, 150, 'BULKING', '#2f6fb3', 1560, 70);
  if (st.shot === 2) numbers(g, f, 164, 244, 197, 1660, 'CHEWY GRANOLA BAR', '100 CAL', '1g PROTEIN');
  if (st.shot === 3) timestamp(g, f, [[200, 277, '7:00', 'PM'], [250, 312, '9:00', 'PM']], 168)   /* starts long before the shot: drawn whole, no half digits (reviewer fix) */;
  if (st.shot === 4) pill(g, f, 318, 352, 'BIG BOWLS', W / 2, 1560, 64);
  if (st.shot === 5) counter(g, f, 358, 418, 392, 1620);
  if (st.shot === 6) phone(g, f, PHONE);
  if (st.shot === 7) { chip(g, f, 760, 800, 'NEXT CLASS', '#e8833a', 200, 60, 0.02); swapCard(g, f, 784, 843, 792, 1650); }
  if (st.shot === 8) chip(g, f, 858, 940, 'BOWL #24', '#2f7f86', 1580, 70, 0.03);
  captions(g, f, st.shot === 3 ? 1560 : st.shot === 2 || st.shot === 5 || st.shot === 7 ? 1300 : 1365);
}
