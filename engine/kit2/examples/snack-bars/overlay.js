import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
import { TX, TZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 340, f1: 630, time: '6:45', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories (kcal) per 100 g', 0.45, 0.95], ['Protein (g) per 100 g', 0.25, 0.9]],
  steps: [{ f: 384, filters: true, tab: 'Macros' }, { f: 434, sel: 'preset:Bulking' }, { f: 455, filters: false }, { f: 475, sort: 'Calories' }, { f: 503, hi: 'Clif Builders Protein Bar' }, { f: 540, sheet: true }, { f: 580, verdict: true }],
  taps: [{ f: 382, id: 'filters' }, { f: 432, id: 'preset:Bulking' }, { f: 453, id: 'done' }, { f: 473, id: 'sort:Calories' }, { f: 538, id: 'row:Clif Builders Protein Bar' }],
  products: [
    { name: 'Fiber One 70 Calorie Bar', kind: 'fbar', a: '70 cal', b: '2g protein', cal: 70, fails: ['preset:Bulking'] },
    { name: 'RXBAR Chocolate Sea Salt', kind: 'pbar', a: '210 cal', b: '12g protein', cal: 210 },
    { name: 'Quest Protein Bar', kind: 'qbar', a: '190 cal', b: '21g protein', cal: 190 },
    { name: 'Clif Builders Protein Bar', kind: 'clif', a: '280 cal', b: '20g protein', cal: 280 },
  ],
  detail: { name: 'Clif Builders Protein Bar', kind: 'clif', sub: '280 cal · 20g protein', extra: 'Chocolate · Goal: Bulking ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** 46 little green bars pop into a grid under "3,200 CAL / DAY" */
function bars(g, f) { if (f < 212) return; const k = backOut((f - 212) / 7, 2);
  g.save(); g.translate(W / 2, 360); g.scale(k, k); g.fillStyle = '#ffffff'; rr(g, -420, -190, 840, 380, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('3,200 CAL / DAY', 0, -130);
  const n = f < 276 ? 0 : Math.min(46, Math.floor((f - 276) / 0.6));
  for (let i = 0; i < n; i++) { const x = -370 + (i % 16) * 49, y = -60 + Math.floor(i / 16) * 70; g.fillStyle = '#7cc36a'; rr(g, x, y, 34, 58, 6); g.fill(); g.lineWidth = 4; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(x + 3, y + 22, 28, 10); }
  if (f >= 303) { const kk = backOut((f - 303) / 6, 2.4); g.save(); g.translate(250, 140); g.scale(kk, kk); g.fillStyle = '#e8483f'; rr(g, -150, -42, 300, 84, 42); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.font = '52px Archivo'; g.fillText('46 BARS', 0, 4); g.restore(); }
  g.restore(); }
function tag(g, f, f0, p, text, bg) { if (f < f0) return; const k = backOut((f - f0) / 7, 2); g.save(); g.translate(p.x, p.y); g.scale(k, k); g.font = '56px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 50;
  g.fillStyle = bg; rr(g, -w / 2, -42, w, 84, 42); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 14, 78, 'BULKING', { y: 330, size: 110, bg: '#e8833a' }); if (f >= 80) stamp(g, f, 80, 104, W / 2, 330, 'ON A DIET', { size: 110, fill: '#ffffff', box: '#7cc36a' }); }
  if (st.shot === 2 && st.box70) { if (f >= 116) callout(g, f, 116, 199, proj(st.box70[0], st.box70[1] + 0.08, st.box70[2] + 0.03), '70 CAL EACH', { dx: 300, dy: 60, size: 56 }); }
  if (st.shot === 3) bars(g, f);
  if (st.shot === 5 && st.barA) { const a = proj(st.barA[0], st.barA[1] + 0.2, st.barA[2]), b = proj(st.barB[0], st.barB[1] + 0.2, st.barB[2]);
    tag(g, f, 656, { x: a.x, y: a.y - 60 }, '70', '#7cc36a'); tag(g, f, 664, { x: b.x, y: b.y - 60 }, '280', '#e8833a'); if (f >= 690) stamp(g, f, 690, 744, W / 2, 330, '4× THE CALORIES', { size: 96, fill: '#ffd84a' }); }
  if (st.shot === 6 && f >= 764) stamp(g, f, 764, 828, W / 2, 330, 'READS THE BOX', { size: 96, fill: '#ffffff', box: '#3b3f52' });
  if (st.shot === 7) { chip(g, f, 874, 914, 'GYM BUDDY', '#4f8fd6'); if (f >= 917) stamp(g, f, 917, 941, W / 2, 330, "HE'S CUTTING", { size: 100, fill: '#ffffff', box: '#2a9d8f' }); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
