import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { BX, BZ, LX, LZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 388, f1: 682, time: '10:12', sortBar: true,
  steps: [{ f: 437, filters: true, tab: 'Macros' }, { f: 471, sel: 'preset:Cutting' }, { f: 490, filters: false }, { f: 510, sort: 'Protein' },
    { f: 543, hi: 'David Protein Bar' }, { f: 558, sheet: true }, { f: 640, verdict: true }],
  taps: [{ f: 434, id: 'filters' }, { f: 469, id: 'preset:Cutting' }, { f: 488, id: 'done' }, { f: 508, id: 'sort:Protein' }, { f: 556, id: 'row:David Protein Bar' }],
  macroRows: [['Protein (g) per 100 cal', 0.45, 1.0], ['Calories per serving', 0.0, 0.55]],
  products: [
    { name: 'Nature Valley Protein', kind: 'nvbar', a: '10g protein', b: '190 cal', cal: 190, protein: 10, fails: ['preset:Cutting'] },
    { name: 'Barebells Bar', kind: 'bbar', a: '20g protein', b: '200 cal', cal: 200, protein: 20 },
    { name: 'Clif Builders', kind: 'clif', a: '20g protein', b: '290 cal', cal: 290, protein: 19.5, fails: ['preset:Cutting'] },
    { name: 'Quest Bar', kind: 'qbar', a: '20g protein', b: '190 cal', cal: 190, protein: 20 },
    { name: 'David Protein Bar', kind: 'dvbar', a: '28g protein', b: '150 cal', cal: 150, protein: 28 },
  ],
  detail: { name: 'David Protein Bar', kind: 'dvbar', sub: '150 cal · 28g protein / serving', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 96, 'CUTTING', { y: 330, size: 104, bg: '#2a9d8f' }); }
  if (st.shot === 2) { chip(g, f, 111, 175, 'GRANDMA LUPE', '#b48fd6'); if (f >= 180) stamp(g, f, 180, 225, W / 2, 330, '"CUTTING SNACK"', { size: 84, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 3) { const bar = proj(BX + 0.3, 1.5, BZ); callout(g, f, 228, 335, bar, '10g PROTEIN', { dx: 250, dy: -260, size: 60 }); callout(g, f, 275, 335, bar, '190 CAL', { dx: 250, dy: 160, size: 60, accent: '#ea580c' }); }
  if (st.shot === 6 && f >= 735) stamp(g, f, 735, 770, W / 2, 240, '6 YEARS', { size: 120, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 7 && f >= 815) stamp(g, f, 815, 851, W / 2, 240, '6 MINUTES', { size: 115, fill: '#ffd84a' });
  if (st.shot === 8 && f >= 866) stamp(g, f, 866, 891, W / 2, 250, 'COACH LUPE', { size: 110, fill: '#ffffff', box: '#2a9d8f' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
