import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
import { MX, MZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 324, f1: 686, time: '8:51', sortBar: true,
  health: ['Heart', 'Diabetes', 'Prediabetes', 'PCOS', 'Gut', 'Weight Loss', 'Menopause'],
  attributes: ['Low Glycemic', 'No Added Sugar', 'Sugar-Free', 'High Satiety', 'Plant Protein'],
  steps: [{ f: 366, filters: true, tab: 'Macros' }, { f: 380, tab: 'Health' }, { f: 403, sel: 'health:PCOS' }, { f: 444, tab: 'Tags' }, { f: 478, sel: 'attr:Low Glycemic' }, { f: 500, filters: false },
    { f: 526, sort: 'Protein' }, { f: 561, hi: 'Premier Protein Café Latte' }, { f: 590, sheet: true }, { f: 629, verdict: true }],
  taps: [{ f: 364, id: 'filters' }, { f: 378, id: 'tab:Health' }, { f: 401, id: 'health:PCOS' }, { f: 442, id: 'tab:Tags' }, { f: 476, id: 'attr:Low Glycemic' }, { f: 498, id: 'done' }, { f: 524, id: 'sort:Protein' }, { f: 588, id: 'row:Premier Protein Café Latte' }],
  products: [
    { name: 'Frappuccino Mocha', kind: 'frap', a: '46g sugar', b: '270 cal', protein: 10, fails: ['attr:Low Glycemic'] },
    { name: 'Premier Protein Coffee', kind: 'ppcafe', a: '20g protein', b: '5g sugar', protein: 20 },
    { name: 'Frappuccino Mocha 9.5 oz', kind: 'frap', a: '31g sugar', b: '180 cal', protein: 4, fails: ['health:PCOS'] },
    { name: 'Premier Protein Café Latte', kind: 'ppcafe', a: '30g protein', b: '1g sugar', protein: 30 },
  ],
  detail: { name: 'Premier Protein Café Latte', kind: 'ppcafe', sub: '160 cal · 30g protein · 1g sugar', extra: 'Health: PCOS ✓ · Low Glycemic ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 12, 66, 'PCOS', { y: 330, size: 120, bg: '#c39be0' }); if (f >= 88) stamp(g, f, 88, 145, W / 2, 330, 'MORNING COFFEE', { size: 90, fill: '#ffd84a' }); }
  if (st.shot === 2) { chip(g, f, 148, 188, 'FRAPPUCCINO MOCHA', '#6b3e22', 330, 64); if (f >= 192) stamp(g, f, 192, 258, W / 2, 330, '46g SUGAR', { size: 120, fill: '#ffffff', box: '#e8483f' }); chip(g, f, 263, 311, 'BEFORE 9 A.M.', '#4f8fd6', 330, 70); }
  if (st.shot === 4 && f >= 722) chip(g, f, 722, 760, 'STILL COFFEE', '#7a4a2f'), f >= 786 && stamp(g, f, 786, 839, W / 2, 330, 'COLD BOTTLE ✓', { size: 96, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 5 && f >= 868) stamp(g, f, 868, 897, W / 2, 330, 'UH OH', { size: 130, fill: '#ffd84a' });
  if (st.shot === 6 && f >= 944) stamp(g, f, 944, 977, W / 2, 330, 'BEHIND THE BROCCOLI', { size: 76, fill: '#ffffff', box: '#3f8f4f' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
