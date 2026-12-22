import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { TOP, FORM, PRINTER } from './world.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 22 lookup): Clif Builders 20g Protein Bars, Chocolate Peanut Butter, 6 ct — 290 cal, 20 g protein
// (426 cal / 100 g, 29 g protein / 100 g). Quaker Lightly Salted Rice Cakes — 35 cal, 1 g protein. Kind 12g Protein Bar
// Crunchy PB 250 cal, 12 g; Kind Protein Max Bar 250 cal, 20 g (Dec 20 lookup).
const PRODUCTS = [
  { name: 'Quaker Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, protein: 1, fails: ['preset:Bulking'] },
  { name: 'Kind Protein Bar', kind: 'pnbar', a: '250 cal', b: '12g protein', cal: 250, protein: 12 },
  { name: 'Clif Builders Bar', kind: 'clif', a: '290 cal', b: '20g protein', cal: 290, protein: 20 },
  { name: 'Kind Protein Max Bar', kind: 'kindmax', a: '250 cal', b: '20g protein', cal: 251, protein: 20 },
];
const PHONE = {
  f0: 500, f1: 722, time: '11:48', sortBar: true, products: PRODUCTS,
  macroRows: [['Calories (kcal) per 100g', 0.5, 1.0], ['Protein (g) per 100g', 0.25, 0.9]], basis: 'Per 100g',
  steps: [{ f: 512, filters: true, tab: 'Macros' }, { f: 544, sel: 'preset:Bulking' }, { f: 566, filters: false }, { f: 585, sort: 'Calories' }, { f: 614, hi: 'Clif Builders Bar' }, { f: 634, sheet: true }, { f: 660, verdict: true }],
  taps: [{ f: 509, id: 'filters' }, { f: 541, id: 'preset:Bulking' }, { f: 563, id: 'done' }, { f: 582, id: 'sort:Calories' }, { f: 631, id: 'row:Clif Builders Bar' }],
  detail: { name: 'Clif Builders Bar', kind: 'clif', sub: '290 cal · 20g protein', extra: 'Chocolate Peanut Butter · 6 ct', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** ticket stub (top): "YOUR NUMBER 48" */
function ticket(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 330); g.rotate(0.05); g.scale(k, k);
  g.fillStyle = '#fbf6e9'; rr(g, -220, -120, 440, 240, 18); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.setLineDash([14, 10]); g.lineWidth = 4; g.strokeStyle = '#d63a3a'; g.beginPath(); g.moveTo(-190, -54); g.lineTo(190, -54); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#d63a3a'; g.font = '40px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('YOUR NUMBER', 0, -86);
  g.fillStyle = '#1f2937'; g.font = '120px Archivo'; g.fillText('48', 0, 34); g.restore(); }
/** highlight ring around a form line on the 3D form (projected) */
function ringOn(g, f, f0, f1, proj, v) { if (f < f0 || f > f1) return; // v: fraction down the form (0 top .. 1 bottom)
  const z = FORM.z - FORM.h / 2 + v * FORM.h, a = proj(FORM.x - FORM.w * 0.42, TOP, z), b = proj(FORM.x + FORM.w * 0.2, TOP, z + FORM.h * 0.2);
  const k = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.lineWidth = 12; g.strokeStyle = '#f2c14e'; const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2, rx = Math.abs(b.x - a.x) / 2 + 40, ry = Math.abs(b.y - a.y) / 2 + 30;
  g.beginPath(); g.ellipse(cx, cy, rx, ry, -0.04, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * k); g.stroke();
  if (k >= 1) { g.globalAlpha = out * (0.12 + 0.12 * Math.sin((f - f0 - 8) * 0.35)); g.fillStyle = '#f2c14e'; g.beginPath(); g.ellipse(cx, cy, rx, ry, -0.04, 0, 7); g.fill(); } g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 2) ticket(g, f, 60, 76);
  if (st.shot === 3) chip(g, f, 111, 142, 'BULKING', '#e8833a', 300, 70, -0.04);
  if (st.shot === 5) { ringOn(g, f, 200, 250, proj, 0.3); ringOn(g, f, 256, 292, proj, 0.3); chip(g, f, 258, 292, '35 CAL', '#d63a3a', 330, 76, 0.03); }
  if (st.shot === 6) stamp(g, f, 300, 326, W / 2, 380, 'DENIED', { size: 170, fill: '#ffffff', box: '#d0302a', rot: -0.1 });
  if (st.shot === 7) { ringOn(g, f, 334, 384, proj, 0.62); chip(g, f, 340, 384, 'AGAIN?', '#d63a3a', 330, 76, -0.03); }
  if (st.shot === 8) stamp(g, f, 391, 416, W / 2, 380, 'DENIED', { size: 170, fill: '#ffffff', box: '#d0302a', rot: 0.08 });
  if (st.shot === 10) { const bob = (a, b) => (f > a && f < b ? 12 * Math.sin(Math.PI * (f - a) / (b - a)) : 0); g.save(); g.translate(0, bob(516, 550) + bob(670, 708)); drawPhone(g, f, PHONE); g.restore(); }
  if (st.shot === 11) stamp(g, f, 748, 775, W / 2, 380, 'APPROVED', { size: 150, fill: '#ffffff', box: '#2e9a4a', rot: -0.06 });
  if (st.shot === 13) chip(g, f, 838, 889, 'ETA: 6-8 WEEKS', '#2f4f7a', 330, 70, -0.03);
  captions(g, f);
}
