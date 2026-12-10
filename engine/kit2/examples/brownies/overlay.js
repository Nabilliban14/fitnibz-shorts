import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 532, f1: 828, time: '11:52', sortBar: true,
  macroRows: [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0.0, 0.45]], basis: 'Per 100 Cal',
  steps: [{ f: 586, filters: true, tab: 'Macros' }, { f: 622, sel: 'preset:Cutting' }, { f: 642, filters: false }, { f: 660, sort: 'Protein' }, { f: 688, hi: 'Prime Bites Brownie' }, { f: 712, sheet: true }, { f: 787, verdict: true }],
  taps: [{ f: 584, id: 'filters' }, { f: 620, id: 'preset:Cutting' }, { f: 640, id: 'done' }, { f: 658, id: 'sort:Protein' }, { f: 710, id: 'row:Prime Bites Brownie' }],
  products: [
    { name: 'Fudge Brownie Mix', kind: 'brownie', a: '3g protein', b: '240 cal', protein: 3, fails: ['preset:Cutting'] },
    { name: 'Little Debbie Brownies', kind: 'bakery', a: '2g protein', b: '210 cal', protein: 2, fails: ['preset:Cutting'] },
    { name: 'Elavi Protein Brownie', kind: 'pbar', a: '10g protein', b: '180 cal', protein: 10 },
    { name: 'Prime Bites Brownie', kind: 'pbrown', a: '19g protein', b: '220 cal', protein: 19 },
  ],
  detail: { name: 'Prime Bites Brownie', kind: 'pbrown', sub: '220 cal · 19g protein', extra: 'Chocolate Glazed Donut · 6g sugar', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 74) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -60, w, 120, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function board(g, f, rows, y0 = 300) { rows.forEach(([l, v, t, col], i) => { if (f < t) return; const k = backOut((f - t) / 7, 2);
  g.save(); g.translate(W / 2, y0 + i * 140); g.scale(k, k); g.fillStyle = col; rr(g, -330, -60, 660, 120, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.font = '52px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(l, -295, 6); g.textAlign = 'right'; g.font = '72px Archivo'; g.fillText(v, 295, 6); g.restore(); }); }
function days(g, f) { const D = ['MON', 'TUE', 'WED', 'THU']; const i = Math.min(3, Math.floor((f - 194) / 13)); if (f < 194) return; chip(g, f, 194 + i * 13, 250, D[i] + ' NIGHT', ['#4f8fd6', '#e8833a', '#c39be0', '#e8483f'][i], 330, 80); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) banner(g, f, 6, 97, 'CUTTING', { y: 330, size: 84, bg: '#2a9d8f' });
  if (st.shot === 2) chip(g, f, 100, 145, 'FINALS WEEK', '#e8483f');
  if (st.shot === 3 && f >= 152) stamp(g, f, 152, 190, W / 2, 330, 'BROWNIES', { size: 120, fill: '#ffd84a' });
  if (st.shot === 4) days(g, f);
  if (st.shot === 5) board(g, f, [['CALORIES', '240', 262, '#6b3e22'], ['PROTEIN', '3g', 330, '#e8483f']]);
  if (st.shot === 7) chip(g, f, 423, 455, '+ A CORNER', '#e8833a');
  if (st.shot === 8) chip(g, f, 458, 520, '+ ANOTHER CORNER', '#e8483f', 330, 66);
  if (st.shot === 10 && f >= 846) stamp(g, f, 846, 888, W / 2, 330, '19G PROTEIN', { size: 100, fill: '#ffffff', box: '#56a85e' });
  if (st.shot === 11 && f >= 905) stamp(g, f, 905, 945, W / 2, 330, 'NOT THRILLED', { size: 96, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 12) chip(g, f, 950, 999, '2 MORE FINALS', '#e8483f');
  drawPhone(g, f, PHONE);
  captions(g, f);
}
