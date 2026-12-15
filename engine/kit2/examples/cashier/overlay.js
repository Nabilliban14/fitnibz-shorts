import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { BELT } from './story.js';
export { fontsReady, setWords };
const ATTR = ['Anti-Inflammatory', 'No Seed Oils', 'Whole Food', 'Low Sodium', 'No Added Sugar', 'Plant Protein'];
// 1) Scan tab → barcode → the bag she put on the belt: Misses: Anti-Inflammatory
const SCAN = {
  f0: 410, f1: 744, time: '5:12', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 432, screen: 'scan' }, { f: 478, screen: 'list' }],
  scan: { a: 432, hit: 462, pack: '#f2a02c', band: '#e8483f', code: '0 28400 31415 2' },
  taps: [{ f: 430, id: 'nav:Scan' }],
  products: [{ name: 'Cheetos Puffs', kind: 'cheet', a: '160 cal', b: '2g protein' }],
  steps: [{ f: 478, hi: 'Cheetos Puffs' }, { f: 482, sheet: true }, { f: 498, verdict: true }],
  detail: { name: 'Cheetos Puffs', kind: 'cheet', sub: '160 cal · 2g protein', extra: 'Cheese flavored snacks · 8 oz', verdict: 'Misses: Anti-Inflammatory', miss: true },
};
// 2) Filters → Tags → Attributes → Anti-Inflammatory → Siete queso puffs
const FILT = {
  f0: 410, f1: 744, time: '5:13', sortBar: false, attributes: ATTR,
  steps: [{ f: 568, filters: true, tab: 'Macros' }, { f: 582, tab: 'Tags' }, { f: 594, sel: 'attr:Anti-Inflammatory' }, { f: 620, filters: false },
    { f: 640, hi: 'Siete Queso Puffs' }, { f: 652, sheet: true }, { f: 716, verdict: true }],
  taps: [{ f: 566, id: 'filters' }, { f: 580, id: 'tab:Tags' }, { f: 592, id: 'attr:Anti-Inflammatory' }, { f: 618, id: 'done' }, { f: 650, id: 'row:Siete Queso Puffs' }],
  products: [
    { name: 'Cheetos Puffs', kind: 'cheet', a: '160 cal', b: '2g protein', fails: ['attr:Anti-Inflammatory'] },
    { name: 'Siete Queso Puffs', kind: 'sqpuff', a: '140 cal', b: '4g protein' },
    { name: 'Siete Chile Lime Puffs', kind: 'sqpuff', a: '140 cal', b: '3g protein' },
  ],
  detail: { name: 'Siete Queso Puffs', kind: 'sqpuff', sub: '140 cal · 4g protein', extra: 'Grain-free · Anti-Inflammatory ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 24, 147, 'REGISTER 4', '#2a9d8f', 330, 92);
  if (st.shot === 2) { chip(g, f, 150, 208, 'TUESDAY', '#4f8fd6', 330, 84); chip(g, f, 212, 268, 'ANTI-INFLAMMATORY', '#56a85e', 330, 70); }
  if (st.shot === 3 && f >= 312) { const p = proj(BELT[0], BELT[1] + 0.3, BELT[2]); callout(g, f, 312, 350, p, 'CHEESE PUFFS', { dy: -230, accent: '#f2a02c' }); }
  if (st.shot === 4 && f >= 362) stamp(g, f, 362, 403, W / 2, 330, 'THE LOOK', { size: 110, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 5) { if (f <= 562) drawPhone(g, f, SCAN); else drawPhone(g, f, FILT); }
  if (st.shot === 8 && f >= 930) stamp(g, f, 930, 979, W / 2, 330, 'SCAN IT, HONEY', { size: 96, fill: '#ffffff', box: '#e8483f' });
  captions(g, f);
}
