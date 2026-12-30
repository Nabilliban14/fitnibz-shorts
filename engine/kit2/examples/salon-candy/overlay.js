import * as THREE from 'three';
import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, timestamp, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// DB numbers (PlanetScale, Dec 29): Snickers Fun Size Chocolate Bars 80 cal, 1 g protein; ONE 20g Protein Bars – Peanut Butter Cup
// 220 cal, 20 g protein, 1 g sugar; Barebells Caramel Choco 200 cal, 16 g protein.
const PRODUCTS = [
  { name: 'Fun-Size Snickers', kind: 'funsz', a: '1g protein', b: '80 cal', cal: 80, protein: 1, fails: ['preset:Cutting'] },
  { name: 'Barebells Caramel Choco', kind: 'bbcar', a: '16g protein', b: '200 cal', cal: 200, protein: 16 },
  { name: 'ONE Protein Bar', kind: 'onebar', a: '20g protein', b: '220 cal', cal: 220, protein: 20 },
];
const PHONE = { // Goal Presets → Cutting, Sort → Protein → ONE Protein Bar
  f0: 352, f1: 700, time: '11:52', sortBar: true,
  macroRows: [['Protein (g) per 100 cal', 0.45, 1.0], ['Calories per serving', 0.0, 0.55]],
  steps: [{ f: 412, filters: true, tab: 'Macros' }, { f: 452, sel: 'preset:Cutting' }, { f: 468, filters: false }, { f: 490, sort: 'Protein' }, { f: 524, hi: 'ONE Protein Bar' }, { f: 558, sheet: true }, { f: 640, verdict: true }],
  taps: [{ f: 410, id: 'filters' }, { f: 450, id: 'preset:Cutting' }, { f: 466, id: 'done' }, { f: 488, id: 'sort:Protein' }, { f: 556, id: 'row:ONE Protein Bar' }],
  products: PRODUCTS,
  detail: { name: 'ONE Protein Bar', kind: 'onebar', sub: '220 cal · 20g protein · 1g sugar', extra: 'Peanut Butter Cup', verdict: 'Meets every filter' },
};
// client counter: CLIENT n of 6 with six little chair dots, ticking on each montage beat
function counter(g, f, beat) {
  const a = clamp01((f - 245) / 4) * clamp01((358 - f) / 4); if (a <= 0 || beat < 0) return;
  g.save(); g.globalAlpha = a; g.translate(W / 2, 250);
  const s = beat >= 0 ? 1 + 0.12 * (1 - easeOut(clamp01((f - (244 + beat * 19)) / 6))) : 1; g.scale(s, s);
  g.fillStyle = '#ffffff'; rr(g, -330, -82, 660, 164, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '72px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CLIENT ' + (beat + 1), 0, -18);
  for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-150 + i * 60, 48, 15, 0, Math.PI * 2); g.fillStyle = i <= beat ? '#f2785c' : '#e5e0da'; g.fill(); g.lineWidth = 4; g.strokeStyle = PLUM; g.stroke(); }
  g.restore();
}
// a pill label with no leader line (a line from the candy to the label would cross her face)
function label(g, f, f0, f1, x, y, text, col, size) {
  const L = f - f0; if (L < 0 || f > f1) return;
  const k = backOut(clamp01(L / 8), 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 64, h = size * 1.5;
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03);
  g.fillStyle = col; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.fillText(text, 0, 4); g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) stamp(g, f, 14, 112, W / 2, 250, 'CUTTING', { size: 96, fill: '#7cffc4', rot: -0.05 });
  if (st.shot === 2 && st.snackP) {
    const q = proj(st.snackP.x, st.snackP.y, st.snackP.z);
    label(g, f, 150, 240, 560, 330, '1 FUN-SIZE SNICKERS', '#ffffff', 50);
    label(g, f, 170, 240, 560, 440, '80 CAL · 1g PROTEIN', '#ffd84a', 58);
  }
  if (st.shot === 3) counter(g, f, st.beat);
  if (st.shot === 4 && f >= 366 && f <= 676) { // fades + grows in place from its lower-left corner (next to her phone), no slide through the caption
    const k = clamp01((f - 366) / 8), s = 0.7 * (0.82 + 0.18 * easeOut(k));
    g.save(); g.globalAlpha = smooth(k) * (1 - clamp01((f - 664) / 10)); g.translate(392 + 220 * 0.7, 110 + 1330 * 0.7); g.scale(s, s); g.translate(-220, -1330); drawPhone(g, f, PHONE); g.restore(); }
  if (st.shot === 5) stamp(g, f, 706, 735, 740, 1060, 'ONE BAR', { size: 80, fill: '#7cffc4', rot: 0.05 });
  if (st.shot === 6) { if (f >= 786) for (let i = 0; i < 4; i++) { const t = ((f + i * 8) % 30) / 30; const r = 22 * Math.sin(Math.PI * t); if (r > 2) sparkle(g, 700 + 130 * Math.cos(i * 1.6), 520 + 80 * Math.sin(i * 1.6), r); } }
  timestamp(g, f, [[686, 733, '12:00 PM', 'LUNCH']]);
  captions(g, f);
}
