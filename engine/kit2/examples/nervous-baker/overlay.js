import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// Phone: Goal Presets -> Cutting, Sort by Protein, Quest Protein Cookie (DB: 240 cal, 15 g protein) on top.
// Rows (DB-verified): Toll House cookie dough 170 cal / 2 g; Chips Ahoy! Original 160 cal / 2 g; Quest Frosted Cookie 90 cal / 5 g.
const PHONE = {
  f0: 466, f1: 736, y: 90, time: '9:41', sortBar: true,
  macroRows: [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0.0, 0.45]], basis: 'Per 100 Cal',
  steps: [{ f: 494, filters: true, tab: 'Macros' }, { f: 548, sel: 'preset:Cutting' }, { f: 564, filters: false }, { f: 582, sort: 'Protein' }, { f: 608, hi: 'Quest Protein Cookie' }, { f: 640, sheet: true }, { f: 700, verdict: true }],
  taps: [{ f: 492, id: 'filters' }, { f: 546, id: 'preset:Cutting' }, { f: 562, id: 'done' }, { f: 580, id: 'sort:Protein' }, { f: 638, id: 'row:Quest Protein Cookie' }],
  products: [
    { name: 'Toll House Cookies', kind: 'cookie', a: '2g protein', b: '170 cal', protein: 2, fails: ['preset:Cutting'] },
    { name: 'Chips Ahoy! Original', kind: 'ahoy', a: '2g protein', b: '160 cal', protein: 2, fails: ['preset:Cutting'] },
    { name: 'Quest Frosted Cookie', kind: 'qcookie', a: '5g protein', b: '90 cal', protein: 5 },
    { name: 'Quest Protein Cookie', kind: 'qcookie', a: '15g protein', b: '240 cal', protein: 15 },
  ],
  detail: { name: 'Quest Protein Cookie', kind: 'qcookie', sub: '240 cal · 15g protein', extra: 'Chocolate Chip · 1g sugar', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 74) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -60, w, 120, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function board(g, f, rows, y0 = 200) { rows.forEach(([l, v, t, col], i) => { if (f < t) return; const k = backOut((f - t) / 7, 2);
  g.save(); g.translate(W / 2, y0 + i * 140); g.scale(k, k); g.fillStyle = col; rr(g, -330, -60, 660, 120, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.font = '52px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(l, -295, 6); g.textAlign = 'right'; g.font = '72px Archivo'; g.fillText(v, 295, 6); g.restore(); }); }
// cookie counter: a round badge with the number of cookies tasted (top right, away from faces)
function counter(g, f, n, f0) { const k = backOut((f - f0) / 6, 2.2);
  g.save(); g.translate(W / 2, 330); g.scale(k, k); g.fillStyle = n >= 4 ? '#e8483f' : '#e8833a'; rr(g, -250, -62, 500, 124, 62); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.font = '72px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COOKIE #' + n, 0, 6); g.restore(); }
const PC = document.createElement('canvas'); PC.width = W; PC.height = H;
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 6, 60, 'CUTTING', '#2a9d8f', 300); chip(g, f, 62, 109, 'STRESS BAKER', '#c39be0', 300); }
  if (st.shot === 2) board(g, f, [['CALORIES', '170', 142, '#b5763a'], ['PROTEIN', '2g', 190, '#e8483f']]);
  if (st.shot === 3) { chip(g, f, 241, 285, 'JUST ONE', '#2a9d8f'); if (f >= 286) counter(g, f, 1, 286); }
  if (st.shot === 4) counter(g, f, 2, 304);
  if (st.shot === 5) counter(g, f, 3, 320);
  if (st.shot === 6) counter(g, f, 4, 335);
  if (st.shot === 7) { chip(g, f, 356, 404, 'INTERVIEW TOMORROW', '#4f8fd6', 300, 56); if (f >= 410) stamp(g, f, 410, 453, W / 2, 300, 'VERY NERVOUS', { size: 76, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 9) chip(g, f, 752, 795, 'QUEST PROTEIN COOKIE', '#3b3f52', 300, 52);
  if (st.shot === 9 && f >= 798) stamp(g, f, 798, 820, W / 2, 300, 'ONE. DONE.', { size: 104, fill: '#ffffff', box: '#56a85e' });
  if (st.shot === 10) { chip(g, f, 821, 860, 'SHE GOT THE JOB!', '#56a85e', 300, 70); if (f >= 866) stamp(g, f, 866, 919, W / 2, 300, 'PARTY BATCH', { size: 82, fill: '#ffffff', box: '#e8833a' }); }
  // phone fades in/out in place as ONE layer (no slide across Andre's face): drawn whole offscreen, composited with one alpha
  if (f >= PHONE.f0 && f <= PHONE.f1 + 10) { const a = smooth((f - PHONE.f0) / 8) * (1 - smooth((f - PHONE.f1) / 8));
    PC.getContext('2d').clearRect(0, 0, W, H); drawPhone(PC.getContext('2d'), Math.min(Math.max(f, PHONE.f0 + 12), PHONE.f1), PHONE);
    g.save(); g.globalAlpha = a; g.drawImage(PC, 0, 0); g.restore(); }
  captions(g, f, st.shot === 8 ? 1730 : 1365);
}
