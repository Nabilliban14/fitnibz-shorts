import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { PX, PZ } from './story.js';
export { fontsReady, setWords };
const PHONE = { // Goal Presets → Bulking, Sort → Calories → Clif Builders (H-E-B aisle 11)
  f0: 370, f1: 642, time: '11:58', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories (kcal) per serving', 0.45, 0.95], ['Protein (g) per serving', 0.25, 0.9]],
  steps: [{ f: 420, filters: true, tab: 'Macros' }, { f: 458, sel: 'preset:Bulking' }, { f: 476, filters: false }, { f: 510, sort: 'Calories' }, { f: 528, hi: 'Clif Builders Bar' }, { f: 546, sheet: true }, { f: 592, verdict: true }],
  taps: [{ f: 418, id: 'filters' }, { f: 456, id: 'preset:Bulking' }, { f: 474, id: 'done' }, { f: 508, id: 'sort:Calories' }, { f: 544, id: 'row:Clif Builders Bar' }],
  products: [
    { name: 'Kodiak Chewy Bar', kind: 'kchewy', a: '140 cal', b: '7g protein', cal: 140, fails: ['preset:Bulking'] },
    { name: 'Kodiak Crunchy Bar', kind: 'kodiak', a: '210 cal', b: '10g protein', cal: 210 },
    { name: 'Clif Builders Bar', kind: 'clif', a: '290 cal', b: '20g protein', cal: 290 },
  ],
  detail: { name: 'Clif Builders Bar', kind: 'clif', sub: '290 cal · 20g protein', extra: 'Chocolate Peanut Butter · 6 ct', verdict: 'Meets every filter',
    store: { name: 'H-E-B', addr: 'In stock', dist: '1.2 mi', price: '$9.98', aisle: 'Aisle 11 · B18', hiF: 616 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) stamp(g, f, 10, 45, W / 2, 330, 'ORDER!', { size: 120, fill: '#ffffff', box: '#7a4524' });
  if (st.shot === 2) { chip(g, f, 60, 112, 'BULKING', '#e8833a', 330, 92); if (f >= 120) stamp(g, f, 120, 170, W / 2, 330, 'ACCUSED', { size: 120, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 3) { chip(g, f, 176, 250, 'EXHIBIT A', '#7a4524', 330, 92); if (f >= 262) { const p = proj(PX + 0.32, 1.3, PZ); callout(g, f, 262, 308, p, '140 CAL', { dy: -220, accent: '#e8483f', size: 64 }); } }
  if (st.shot === 4 && f >= 318) stamp(g, f, 318, 362, W / 2, 330, 'GASP!', { size: 130, fill: '#ffffff', box: '#4f8fd6' });
  if (st.shot === 5) drawPhone(g, f, PHONE);
  if (st.shot === 6 && f >= 660) stamp(g, f, 660, 694, W / 2, 330, 'NOT GUILTY', { size: 120, fill: '#ffd84a' });
  if (st.shot === 7) chip(g, f, 784, 812, 'WHICH AISLE?', '#7a4524', 330, 84);
  if (st.shot === 8) stamp(g, f, 815, 855, W / 2, 330, 'AISLE 11', { size: 130, fill: '#ffffff', box: '#e8833a' });
  if (st.shot === 9) banner(g, f, 860, 899, 'ADJOURNED', { y: 330, size: 100, bg: '#7a4524' });
  captions(g, f);
}
