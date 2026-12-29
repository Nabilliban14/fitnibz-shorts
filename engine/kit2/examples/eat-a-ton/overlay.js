import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { STACKP, PLATEP } from './world.js';
import { MX, MZ } from './story.js';
export { fontsReady, setWords };
// Fitnibz: Filters → Macros → Goal Presets → Bulking → Done → Sort by Calories → Perfect Bar → product sheet → "Meets every filter"
const PHONE = {
  f0: 512, f1: 790, time: '5:05', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 532, filters: true, tab: 'Macros' }, { f: 596, sel: 'preset:Bulking' }, { f: 614, filters: false }, { f: 638, sort: 'Calories' },
    { f: 666, hi: 'Perfect Bar' }, { f: 690, sheet: true }, { f: 744, verdict: true }],
  taps: [{ f: 530, id: 'filters' }, { f: 594, id: 'preset:Bulking' }, { f: 612, id: 'done' }, { f: 636, id: 'sort:Calories' }, { f: 688, id: 'row:Perfect Bar' }],
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.4, 1.0]],
  products: [
    { name: 'Rice Cakes', kind: 'ricecake', a: '1g protein', b: '35 cal', cal: 35, protein: 1, fails: ['preset:Bulking'] },
    { name: 'Salad Kit', kind: 'salad', a: '2g protein', b: '35 cal', cal: 35, protein: 2, fails: ['preset:Bulking'] },
    { name: 'Premier Protein Granola', kind: 'pgran', a: '17g protein', b: '290 cal', cal: 290, protein: 17 },
    { name: 'Perfect Bar', kind: 'pnbar', a: '17g protein', b: '340 cal', cal: 340, protein: 17 },
    { name: 'Nature Valley Granola', kind: 'nvgran', a: '13g protein', b: '300 cal', cal: 300, protein: 13 },
  ],
  detail: { name: 'Perfect Bar', kind: 'pnbar', sub: '340 cal · 17g protein / bar', extra: 'Goal: Bulking ✓', verdict: 'Meets every filter' },
};
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { stamp(g, f, 4, 80, W / 2, 300, 'BULKING', { size: 96, fill: '#ffffff', box: '#ea580c', rot: -0.05 }); stamp(g, f, 90, 114, W / 2, 300, '"A TON."', { size: 120, fill: '#ffd84a' }); }
  if (st.shot === 3) { stamp(g, f, 171, 273, W / 2, 300, 'BREAKFAST', { size: 92, fill: '#ffffff', box: '#f2a02c', rot: -0.05 }); callout(g, f, 233, 273, proj(PLATEP[0] - 0.1, PLATEP[1] + 0.06, PLATEP[2]), '70 CAL', { dx: -205, dy: -190, size: 60 }); }
  if (st.shot === 4) stamp(g, f, 276, 326, W / 2, 300, 'LUNCH', { size: 92, fill: '#ffffff', box: '#56a85e', rot: -0.05 });
  if (st.shot === 5) stamp(g, f, 329, 389, W / 2, 300, 'DINNER', { size: 92, fill: '#ffffff', box: '#4f8fd6', rot: -0.05 });
  if (st.shot === 7) stamp(g, f, 462, 494, W / 2, 190, 'MOSTLY BLANK', { size: 88, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 9) {
    const n = f >= 822 ? Math.min(10, Math.floor((f - 822) / 2.6) + 1) : 0, sp = proj(STACKP[0], STACKP[1] + 0.258, STACKP[2]);
    if (n > 0 && f < 858) stamp(g, f, 822, 858, Math.max(150, sp.x), 540, String(n), { size: 110, fill: '#ffffff', box: '#4f8fd6', rot: 0 });
    if (f >= 858) callout(g, f, 858, 870, sp, '≈ 10 RICE CAKES', { dx: Math.max(300, sp.x) - sp.x, dy: 540 - sp.y, size: 52 });
    if (f < 856) { const bp = proj(MX + 0.2, 1.08, MZ); callout(g, f, 806, 856, bp, '340 CAL', { dx: 860 - bp.x, dy: 540 - bp.y, size: 50, accent: '#ea580c' }); }
    stamp(g, f, 872, 899, W / 2, 230, 'IN ONE HAND', { size: 96, fill: '#ffd84a' });
  }
  if (st.shot === 11 && f >= 966) stamp(g, f, 966, 995, W / 2, 190, 'LINE 2!', { size: 120, fill: '#ffd84a' });
  drawPhone(g, f, PHONE);
  captions(g, f, [2, 6, 10].includes(st.shot) ? 300 : 1365);
}
