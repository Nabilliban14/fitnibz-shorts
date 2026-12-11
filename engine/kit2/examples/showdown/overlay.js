import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
import { DZ } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 534, f1: 774, time: '12:00', sortBar: true, basis: 'Per Serving',
  macroRows: [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0, 0.45]],
  steps: [{ f: 556, filters: true, tab: 'Macros' }, { f: 589, sel: 'preset:Cutting' }, { f: 606, filters: false }, { f: 625, sort: 'Protein' }, { f: 654, hi: 'Quest Tortilla Chips' }, { f: 682, sheet: true }, { f: 739, verdict: true }],
  taps: [{ f: 554, id: 'filters' }, { f: 587, id: 'preset:Cutting' }, { f: 604, id: 'done' }, { f: 623, id: 'sort:Protein' }, { f: 680, id: 'row:Quest Tortilla Chips' }],
  products: [
    { name: 'Great Value Nacho Chips', kind: 'nacho', a: '140 cal', b: '2g protein', protein: 2, fails: ['preset:Cutting'] },
    { name: "Lay's Classic Chips", kind: 'lays', a: '160 cal', b: '2g protein', protein: 2, fails: ['preset:Cutting'] },
    { name: 'Quest Tortilla Ranch', kind: 'qtort', a: '19g protein', b: '140 cal', protein: 19 },
    { name: 'Quest Tortilla Chips', kind: 'qtort', a: '20g protein', b: '140 cal', protein: 20 },
  ],
  detail: { name: 'Quest Tortilla Chips', kind: 'qtort', sub: '140 cal · 20g protein', extra: 'Chili Lime · Goal: Cutting ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** cinematic letterbox for the stare-down */
function bars(g, f, f0, f1) { const k = Math.min(smooth((f - f0) / 6), smooth((f1 - f) / 6)); if (k <= 0) return; g.fillStyle = '#0d0a10'; g.fillRect(0, 0, W, 210 * k); g.fillRect(0, H - 210 * k, W, 210 * k); }
/** angry eyes on the front bags of the display (looking toward lx) */
function glare(g, f, f0, proj, lx = 0, s = 1) { if (f < f0) return; const k = backOut((f - f0) / 6, 2.2);
  for (const bx of [-0.28, 0, 0.28]) { const p = proj(bx, 0.73, DZ + 0.2); const r = 26 * s * k;
    g.save(); g.translate(p.x, p.y);
    for (const dx of [-1, 1]) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(dx * r * 1.15, 0, r, r * 0.85, 0, 0, 7); g.fill(); g.lineWidth = 5 * s; g.strokeStyle = PLUM; g.stroke();
      g.fillStyle = PLUM; g.beginPath(); g.arc(dx * r * 1.15 + lx * r * 0.4, r * 0.15, r * 0.42, 0, 7); g.fill();
      g.lineWidth = 8 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(dx * r * 2.1, -r * 1.25); g.lineTo(dx * r * 0.35, -r * 0.65); g.stroke(); }
    g.restore(); } }
function counter(g, f) { if (f < 253) return; const n = Math.min(12, Math.floor((f - 253) / 2.4) + 1); const k = backOut((f - 253) / 7, 2);
  g.save(); g.translate(W / 2, 330); g.scale(k, k); g.fillStyle = '#ffffff'; rr(g, -380, -110, 760, 220, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  for (let i = 0; i < n; i++) { const x = -300 + (i % 6) * 84, y = -40 + Math.floor(i / 6) * 72, kk = backOut(clamp01((f - 253 - i * 2.4) / 5), 2.4);
    g.save(); g.translate(x, y); g.scale(kk, kk); g.rotate(i * 0.7); g.fillStyle = '#f2a02c'; g.beginPath(); g.moveTo(0, -28); g.lineTo(26, 18); g.lineTo(-26, 18); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke(); g.restore(); }
  g.fillStyle = PLUM; g.font = '54px Archivo'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(n >= 12 ? '140 CAL' : String(n), 350, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 4, 34, 'AISLE 7', '#2a9d8f'); if (f >= 37) stamp(g, f, 37, 75, W / 2, 330, 'HIGH NOON', { size: 120, fill: '#ffd84a' }); }
  if (st.shot === 2) { if (f >= 90) banner(g, f, 90, 150, 'CUTTING', { y: 330, size: 110, bg: '#2a9d8f' }); if (f >= 160) stamp(g, f, 160, 187, W / 2, 330, 'OLD ENEMY', { size: 110, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 3) { if (f >= 204) stamp(g, f, 204, 252, W / 2, 330, 'PARTY-SIZE', { size: 120, fill: '#ffd84a' }); }
  if (st.shot === 4) { if (f < 336) counter(g, f); else stamp(g, f, 338, 389, W / 2, 330, 'NOBODY STOPS AT 12', { size: 78, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 5) { bars(g, f, 388, 466); glare(g, f, 396, proj, 0, 1.4); }
  if (st.shot === 6) bars(g, f, 388, 466);
  if (st.shot === 7 && f >= 492) stamp(g, f, 492, 523, W / 2, 330, 'DRAW!', { size: 150, fill: '#ffd84a' });
  if (st.shot === 9 && f >= 794) stamp(g, f, 794, 861, W / 2, 330, 'HOLSTERED', { size: 110, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 10) { glare(g, f, 866, proj, 0.6); if (f >= 887) chip(g, f, 887, 925, 'STILL ON THE SHELF', '#e8483f', 330, 68); }
  if (st.shot === 11) { glare(g, f, 926, proj, 0.2, 0.55); if (f >= 950) stamp(g, f, 950, 975, W / 2, 330, 'NEXT COWBOY?', { size: 96, fill: '#ffd84a' }); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
