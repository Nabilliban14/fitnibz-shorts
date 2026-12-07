import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { HERO, DOORX, SHELVES } from './freezerset.js';
import { DX, DZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 536, f1: 843, time: '6:58', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 592, filters: true, tab: 'Macros' }, { f: 626, sel: 'preset:Cutting' }, { f: 642, filters: false }, { f: 663, sort: 'Protein' },
    { f: 690, hi: 'Smearcase Pint' }, { f: 745, sheet: true }, { f: 790, verdict: true }],
  taps: [{ f: 590, id: 'filters' }, { f: 624, id: 'preset:Cutting' }, { f: 640, id: 'done' }, { f: 661, id: 'sort:Protein' }, { f: 743, id: 'row:Smearcase Pint' }],
  macroRows: [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0, 0.35]],
  products: [
    { name: "Ben & Jerry's Pint", kind: 'pint', a: '5g protein', b: '380 cal', protein: 5, fails: ['preset:Cutting'] },
    { name: 'Halo Top Vanilla', kind: 'pint3', a: '5g protein', b: '90 cal', protein: 5 },
    { name: 'Strawberry Gelato', kind: 'pint2', a: '3g protein', b: '250 cal', protein: 3, fails: ['preset:Cutting'] },
    { name: 'Smearcase Pint', kind: 'pintq', a: '40g protein', b: '290 cal', protein: 40 },
  ],
  detail: { name: 'Smearcase Pint', kind: 'pintq', sub: 'Whole pint: 290 cal · 40g protein', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
function eyes(g, c, r, f, lookX = 0, seed = 0) {
  const blink = (f + seed * 13) % 70 < 4;
  for (const d of [-1, 1]) { const ex = c.x + d * r * 1.15; g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = Math.max(2, r * 0.22);
    if (blink) { g.beginPath(); g.moveTo(ex - r, c.y); g.lineTo(ex + r, c.y); g.stroke(); continue; }
    g.beginPath(); g.arc(ex, c.y, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = PLUM; g.beginPath(); g.arc(ex + lookX * r * 0.4, c.y + r * 0.1, r * 0.45, 0, 7); g.fill(); }
}
const pintEyes = (g, proj, p, f, lookX, seed) => { const c = proj(p[0], p[1] + 0.07, p[2] + 0.06), t = proj(p[0], p[1] + 0.12, p[2] + 0.06); eyes(g, c, Math.max(9, Math.abs(c.y - t.y) * 0.45), f, lookX, seed); };
function scoops(g, f, f0, f1) {
  if (f < f0 || f > f1) return;
  const out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out;
  [0, 1, 2].forEach((i) => { const k = backOut((f - f0 - i * 6) / 8, 2); if (k <= 0) return; const x = W / 2 + (i - 1) * 230, y = 300;
    g.save(); g.translate(x, y); g.scale(k, k);
    g.fillStyle = '#e0a35a'; g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(-60, 10); g.lineTo(60, 10); g.lineTo(0, 120); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#6b3e22'; g.beginPath(); g.arc(0, -10, 70, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.font = '56px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeText(String(i + 1), 0, -8); g.fillText(String(i + 1), 0, -8); g.restore(); });
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 10, 103, 'CUTTING', { y: 1180, size: 96, bg: '#2a9d8f' });
    if (f >= 72) [[DOORX(2) + 0.12, SHELVES[2]], [DOORX(3) - 0.1, SHELVES[1]], [DOORX(4), SHELVES[2]], [DOORX(5) + 0.1, SHELVES[2]], [DOORX(6) - 0.12, SHELVES[1]]].forEach(([x, y], i) => pintEyes(g, proj, [x, y, -2.72], f, -0.6, i)); }
  if (st.shot === 2) { pintEyes(g, proj, HERO, f, 0, 9); if (f >= 150) stamp(g, f, 150, 188, W / 2, 330, 'STARING', { size: 100, fill: '#ffffff', box: '#6b3e22' }); }
  if ((st.shot === 3 || st.shot === 4 || st.shot === 6) && st.choc) pintEyes(g, proj, st.choc.p, f, -0.8, 9);
  if (st.shot === 3 && f >= 200) callout(g, f, 200, 283, proj(st.choc.p[0], st.choc.p[1] + 0.06, st.choc.p[2] + 0.06), '380 CAL / SERVING', { dx: 120, dy: 300, col: '#ffd84a', txt: PLUM, size: 58, accent: '#e8483f' });
  if (st.shot === 4) { scoops(g, f, 290, 340); if (f >= 382) stamp(g, f, 382, 421, W / 2, 1180, 'NEVER STOPPED AT ONE', { size: 64, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 6 && st.haze) { g.save(); const gr = g.createRadialGradient(W / 2, H * 0.42, 200, W / 2, H * 0.42, 1100); gr.addColorStop(0, 'rgba(244,251,255,0)'); gr.addColorStop(1, `rgba(244,251,255,${0.85 * st.haze})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
  if (st.shot === 8 && f >= 862) stamp(g, f, 862, 922, W / 2, 330, 'WHOLE PINT: 290 CAL', { size: 76, fill: '#ffffff', box: '#4f8fd6' });
  if (st.shot === 8 && f >= 925) stamp(g, f, 925, 964, W / 2, 330, 'ON PURPOSE', { size: 104, fill: '#ffd84a' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
