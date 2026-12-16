import { clamp01, backOut } from './kit.js';
import { W, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { SALAD } from './world.js';
export { fontsReady, setWords };
const PHONE = { // Goal Presets → Bulking, Sort → Calories → Kodiak Protein Granola → H-E-B aisle
  f0: 413, f1: 793, time: '10:14', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories (kcal) per serving', 0.45, 0.95], ['Protein (g) per serving', 0.3, 0.9]],
  steps: [{ f: 446, filters: true, tab: 'Macros' }, { f: 486, sel: 'preset:Bulking' }, { f: 500, filters: false }, { f: 511, sort: 'Calories' }, { f: 556, hi: 'Kodiak Protein Granola' }, { f: 610, sheet: true }, { f: 700, verdict: true }],
  taps: [{ f: 444, id: 'filters' }, { f: 484, id: 'preset:Bulking' }, { f: 498, id: 'done' }, { f: 509, id: 'sort:Calories' }, { f: 606, id: 'row:Kodiak Protein Granola' }],
  products: [
    { name: 'Garden Salad Kit', kind: 'salad', a: '90 cal', b: '3g protein', cal: 90, protein: 3, fails: ['preset:Bulking'] },
    { name: 'Plain Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, protein: 1, fails: ['preset:Bulking'] },
    { name: 'Greek Yogurt Cup', kind: 'yogurt', a: '120 cal', b: '12g protein', cal: 120, protein: 12 },
    { name: 'Kodiak Protein Granola', kind: 'granola', a: '270 cal', b: '17g protein', cal: 270, protein: 17 },
  ],
  detail: { name: 'Kodiak Protein Granola', kind: 'granola', sub: '270 cal · 17g protein', extra: 'Cookie Butter · one small bowl', verdict: 'Meets every filter',
    store: { name: 'Westlake H-E-B', addr: '701 S Capital of TX Hwy', aisle: 'Aisle 13, A21', dist: '2.4 mi', price: '$5.26', hiF: 750 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 16, 69, 'BULKING 101', '#2f5a45', 330, 96);
  if (st.shot === 2) { banner(g, f, 72, 172, 'LESSON 1', { y: 330, bg: '#2f5a45', size: 92 }); chip(g, f, 104, 172, 'A SALAD IS NOT A BULK', '#e8483f', 500, 62); }
  if (st.shot === 3) { const p = proj(SALAD[0], SALAD[1] + 0.2, SALAD[2]); callout(g, f, 236, 296, p, 'SALAD #3', { dx: 300, dy: 330, accent: '#56a85e', size: 56 }); stamp(g, f, 288, 329, W / 2, 330, '+0 LB', { size: 120, fill: '#ffffff', box: '#3b3f52' }); }
  if (st.shot === 4) { banner(g, f, 332, 409, 'LESSON 2', { y: 330, bg: '#2f5a45', size: 92 }); chip(g, f, 362, 409, 'CALORIES PER BITE', '#f2a02c', 500, 66); }
  if (st.shot === 5) drawPhone(g, f, PHONE);
  if (st.shot === 6) banner(g, f, 810, 867, 'LESSON 3', { y: 330, bg: '#2f5a45', size: 92 });
  if (st.shot === 7) stamp(g, f, 892, 924, W / 2, 330, 'LEFT THE BUILDING', { size: 78, fill: '#ffffff', box: '#e8483f' });
  captions(g, f);
}
