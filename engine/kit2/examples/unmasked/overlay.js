import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, sparkle, wiggle } from './ui.js';
import { drawPhone } from './phone.js';
import { foodTop, SWAP1, SWAP2 } from './story.js';
export { fontsReady, setWords };
// phone 1: filter for Low Sugar (Macros → Other Filters); the smoothie row collapses, OWYN stays
const PHONE1 = {
  f0: 314, f1: 418, time: '7:42', sortBar: false, nav: true, navActive: 'Search', basis: 'Per 100 Cal',
  other: ['Lean Protein', 'Low Fat', 'High Fiber', 'Low Sugar', 'High Volume'], otherNote: 'Sugar ≤3g per 100 cal',
  steps: [{ f: 342, filters: true, tab: 'Macros' }, { f: 401, sel: 'lbl:Low Sugar' }, { f: 409, filters: false }],
  taps: [{ f: 340, id: 'filters' }, { f: 399, id: 'lbl:Low Sugar' }, { f: 407, id: 'done' }],
  products: [
    { name: 'Green Smoothie', kind: 'gsm', a: '49g sugar', b: '240 cal', fails: ['lbl:Low Sugar'] },
    { name: 'OWYN Protein Shake', kind: 'owyn', a: '1g sugar', b: '170 cal' },
  ],
};
// phone 2: the OWYN product sheet + verdict
const PHONE2 = {
  f0: 556, f1: 700, time: '7:44', sortBar: false, nav: true, navActive: 'Search',
  steps: [{ f: 556, sel: 'lbl:Low Sugar' }, { f: 588, hi: 'OWYN Protein Shake' }, { f: 592, sheet: true }, { f: 656, verdict: true }],
  taps: [{ f: 586, id: 'row:OWYN Protein Shake' }],
  products: [{ name: 'OWYN Protein Shake', kind: 'owyn', a: '1g sugar', b: '170 cal' }],
  detail: { name: 'OWYN Protein Shake', kind: 'owyn', sub: '170 cal · 20g protein · 1g sugar', extra: 'Low Sugar ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, x, y, size = 64, rot = -0.04) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 70;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.78, w, size * 1.56, size * 0.78); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** cartoon puff cloud + speed lines where a mask comes off */
function puff(g, f, f0, p, scale = 1) {
  const L = f - f0; if (L < -1 || L > 16) return;
  const k = easeOut(L / 10), a = 1 - smooth((L - 6) / 10);
  g.save(); g.globalAlpha = a; g.translate(p.x, p.y);
  for (let i = 0; i < 9; i++) { const an = i * 0.7 + 0.2, r = (70 + 60 * k) * scale, x = Math.cos(an) * r * 0.9, y = Math.sin(an) * r * 0.6, rr2 = (48 + 26 * k) * scale * (0.8 + 0.3 * ((i * 5) % 3) / 2);
    g.beginPath(); g.arc(x, y, rr2, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke(); }
  g.beginPath(); g.arc(0, 0, (90 + 40 * k) * scale, 0, 7); g.fillStyle = '#ffffff'; g.fill();
  g.restore();
  if (L > 3) for (let i = 0; i < 5; i++) { const an = i * 1.25 + 0.5, r = 200 * scale + L * 9; sparkle(g, p.x + Math.cos(an) * r, p.y + Math.sin(an) * r * 0.8, 26 * (1 - L / 18), '#fff3b0'); }
}
/** question marks floating over a point */
function qmarks(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 6);
  g.save(); g.font = '110px Archivo'; g.textAlign = 'center'; g.lineJoin = 'round';
  [[-90, -10, 0], [0, -60, 6], [90, -20, 12]].forEach(([dx, dy, d]) => { const k = backOut((f - f0 - d) / 8, 2.2); if (k <= 0) return;
    g.save(); g.globalAlpha = out; g.translate(p.x + dx, p.y + dy + 6 * Math.sin((f + d * 3) / 6)); g.scale(k, k); g.rotate(0.15 * Math.sin((f + d) / 9));
    g.lineWidth = 16; g.strokeStyle = PLUM; g.strokeText('?', 0, 0); g.fillStyle = '#ffd84a'; g.fillText('?', 0, 0); g.restore(); });
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const P = (ly) => { const v = foodTop(st, ly); return proj(v.x, v.y, v.z); };
  if (st.shot === 1) {
    chip(g, f, 66, 123, 'MON', '#f2a02c', W / 2 - 270, 230, 58, -0.08); chip(g, f, 78, 123, 'TUE', '#56a85e', W / 2, 210, 58, 0.03); chip(g, f, 91, 123, 'WED', '#4f8fd6', W / 2 + 270, 230, 58, 0.08);
  }
  if (st.shot === 2) qmarks(g, f, 166, 210, P(-62));
  if (st.shot === 3 && f >= 242) stamp(g, f, 242, 297, W / 2, 215, '49g SUGAR', { size: 104, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 5) { puff(g, f, SWAP1 - 1, P(-22), 0.9); if (f >= 488) stamp(g, f, 488, 552, W / 2, 215, 'A MILKSHAKE?!', { size: 96, fill: '#ffffff', box: '#f06ea9' }); if (f >= 486 && f < 500) wiggle(g, f, P(-20).x, P(-20).y, 170, 8); }
  if (st.shot === 7 && f >= 738) stamp(g, f, 738, 767, W / 2, 215, 'MYSTERY SOLVED', { size: 88, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 8) { puff(g, f, SWAP2 - 1, P(-22), 0.9); if (f >= 882) stamp(g, f, 882, 924, W / 2, 215, 'A CANDY BAR?!', { size: 100, fill: '#ffd84a' }); if (f >= 882 && f < 896) wiggle(g, f, P(-20).x, P(-20).y, 160, 8); }
  drawPhone(g, f, PHONE1); drawPhone(g, f, PHONE2);
  captions(g, f, 1560);
}
