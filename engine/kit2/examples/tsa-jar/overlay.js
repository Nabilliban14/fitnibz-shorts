import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { ITEMS, K } from './world.js';
import { POP } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 286, f1: 546, time: '11:52', nav: true, navActive: 'Search', basis: 'Per 100g',
  macroRows: [['Calories (kcal) per 100 g', 0.45, 0.95], ['Protein (g) per 100 g', 0.25, 0.9]],
  steps: [{ f: 330, filters: true, tab: 'Macros' }, { f: 362, sel: 'preset:Bulking' }, { f: 382, filters: false }, { f: 401, sort: 'Calories' }, { f: 430, hi: 'Clif Builders Bar' }, { f: 442, sheet: true }, { f: 500, verdict: true }],
  taps: [{ f: 328, id: 'filters' }, { f: 360, id: 'preset:Bulking' }, { f: 380, id: 'done' }, { f: 399, id: 'sort:Calories' }, { f: 440, id: 'row:Clif Builders Bar' }],
  products: [
    { name: 'Lightly Salted Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: "Jack Link's Jerky", kind: 'jerky', a: '80 cal', b: '10g protein', cal: 80 },
    { name: 'Creamy Peanut Butter', kind: 'pb', a: '180 cal', b: '7g protein', cal: 180 },
    { name: 'Clif Builders Bar', kind: 'clifb', a: '290 cal', b: '20g protein', cal: 290 },
  ],
  detail: { name: 'Clif Builders Bar', kind: 'clifb', sub: '290 cal · 20g protein', extra: 'Chocolate Peanut Butter', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function tag(g, f, f0, p, text, bg = '#ffd84a', size = 42) { if (f < f0) return; const k = backOut((f - f0) / 6, 2.4);
  g.save(); g.translate(p.x, p.y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 34;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.7, w, size * 1.4, size * 0.7); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.fillText(text, 0, 3); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 62, 'BULKING', { y: 330, size: 100, bg: '#e8833a' }); chip(g, f, 68, 130, '5-HOUR FLIGHT', '#4f8fd6', 330, 70); }
  if (st.shot === 2) { stamp(g, f, 172, 226, W / 2 + 250, 360, '$9', { size: 150, fill: '#ffd84a' }); if (f >= 191) stamp(g, f, 191, 226, W / 2 + 120, 560, '6 ALMONDS', { size: 78, fill: '#ffffff', box: '#e8483f' }); if (f >= 228) stamp(g, f, 228, 262, W / 2, 330, 'NOT THIS TIME', { size: 96, fill: '#ffd84a' }); }
  if (st.shot === 3) timestamp(g, f, [[266, 330, 'LAST NIGHT']], 250);
  if (st.shot === 4) { const L = { bar: '290 CAL', jerky: 'JERKY', trail: 'TRAIL MIX', pb: 'PEANUT BUTTER' };
    for (const k of ['bar', 'jerky', 'trail', 'pb']) { const p = ITEMS[k], q = proj(p[0], p[1] + (k === 'bar' ? 0.06 : 0.22), p[2]); tag(g, f, POP[k] + 3, { x: q.x, y: q.y - 40 - (k === 'jerky' || k === 'pb' ? 50 : 0) }, L[k], k === 'pb' ? '#ffd84a' : '#ffffff', 30); } }
  if (st.shot === 5 && f >= 776) stamp(g, f, 776, 798, W / 2, 330, 'A LIQUID?!', { size: 120, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 6 && f >= 826) chip(g, f, 826, 848, 'STAYS IN TEXAS', '#c0567a', 560, 66);
  if (st.shot === 7 && f >= 862) chip(g, f, 862, 905, 'EVERYTHING ELSE ✓', '#2a9d8f', 300, 62);
  drawPhone(g, f, PHONE);
  captions(g, f);
}
