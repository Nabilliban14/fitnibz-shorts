import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { CANDY, RACK } from './world.js';
const DXc = 0.1;
export { fontsReady, setWords };
const PHONE = {
  f0: 421, f1: 738, time: '5:41', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 474, filters: true, tab: 'Macros' }, { f: 513, sel: 'preset:Cutting' }, { f: 528, filters: false }, { f: 546, sort: 'Protein' },
    { f: 578, hi: 'Greek Yogurt' }, { f: 609, hi: 'Tuna Pouch' }, { f: 643, hi: 'String Cheese' }, { f: 668, sheet: true }, { f: 690, verdict: true }],
  taps: [{ f: 472, id: 'filters' }, { f: 511, id: 'preset:Cutting' }, { f: 526, id: 'done' }, { f: 544, id: 'sort:Protein' }, { f: 666, id: 'row:String Cheese' }],
  macroRows: [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0, 0.35]],
  products: [
    { name: 'Chocolate Bar', kind: 'candy', a: '3g protein', b: '240 cal', protein: 3, fails: ['preset:Cutting'] },
    { name: 'String Cheese', kind: 'scheese', a: '7g protein', b: '80 cal', protein: 7 },
    { name: 'Gummy Worms', kind: 'gummy', a: '0g protein', b: '140 cal', protein: 0, fails: ['preset:Cutting'] },
    { name: 'Tuna Pouch', kind: 'tuna', a: '17g protein', b: '80 cal', protein: 17 },
    { name: 'Greek Yogurt', kind: 'yogurt', a: '18g protein', b: '100 cal', protein: 18 },
  ],
  detail: { name: 'String Cheese', kind: 'scheese', sub: '7g protein · 80 cal', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
function check(g, p, f, f0) { const k = backOut((f - f0) / 7, 2.2); if (k <= 0) return; g.save(); g.translate(p.x, p.y); g.scale(k, k); g.fillStyle = '#56a85e'; g.strokeStyle = PLUM; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 34, 0, 7); g.fill(); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-14, 0); g.lineTo(-3, 12); g.lineTo(16, -12); g.stroke(); g.restore(); }
// candy face + arm (same overlay every shot the hero bar is seen in)
function candy(g, proj, f, wave, scale = 1) {
  const c = proj(CANDY[0], CANDY[1] + 0.13, CANDY[2] + 0.02), top = proj(CANDY[0], CANDY[1] + 0.2, CANDY[2] + 0.02);
  const r = Math.max(5, Math.abs(c.y - top.y) * 0.28);
  const happy = wave >= 1;
  for (const d of [-1, 1]) { const ex = c.x + d * r * 1.15; g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = r * 0.22; g.beginPath(); g.arc(ex, c.y, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = PLUM; g.beginPath(); g.arc(ex + (wave === 2 ? r * 0.35 : 0), c.y + r * 0.1, r * 0.45, 0, 7); g.fill(); }
  g.strokeStyle = PLUM; g.lineWidth = r * 0.26; g.lineCap = 'round'; g.beginPath();
  if (happy) g.arc(c.x, c.y + r * 1.2, r * 0.8, 0.3, Math.PI - 0.3); else g.arc(c.x, c.y + r * 2.4, r * 0.7, Math.PI + 0.4, -0.4); g.stroke();
  // arm from the bar's side: waving (up, swinging) or hanging down
  const sx = c.x + r * 2.6, sy = c.y + r * 1.5, dir = 1;
  const ang = wave ? -1.2 + 0.45 * Math.sin(f * 0.5) : 1.2;
  const L = r * 4.2, ex = sx + dir * L * Math.cos(ang), ey = sy + L * Math.sin(ang);
  g.strokeStyle = PLUM; g.lineWidth = r * 0.9; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.stroke();
  g.strokeStyle = '#ffd24a'; g.lineWidth = r * 0.5; g.stroke();
  g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = r * 0.22; g.beginPath(); g.arc(ex, ey, r * 0.8, 0, 7); g.fill(); g.stroke();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) {
    check(g, proj(DXc - 0.11, 0.86, -0.6), f, 67); check(g, proj(DXc + 0.13, 1.08, -0.7), f, 94); check(g, proj(DXc - 0.04, 0.86, -0.24), f, 125);
  }
  if (st.shot === 2) banner(g, f, 160, 217, 'THE CHECKOUT LANE', { y: 300, size: 76, bg: '#d64545' });
  if (st.shot === 3) {
    if (f >= 220) callout(g, f, 220, 316, proj(-1.15, RACK.rows[3] + 0.12, -1.7), 'EYE LEVEL', { dx: 230, dy: -120, size: 50 });
    if (f >= 271) callout(g, f, 271, 316, proj(-1.15, RACK.rows[1] + 0.12, -1.7), 'KID LEVEL', { dx: 230, dy: 140, size: 50 });
  }
  if (st.shot === 4 || st.shot === 8 || st.shot === 9) candy(g, proj, f, st.wave);
  if (st.shot === 8 && f >= 830) stamp(g, f, 830, 875, W / 2, 330, 'IGNORED', { size: 110, fill: '#ffffff', box: '#4a4f5c' });
  if (st.shot === 5 && f >= 382) { for (const sd of [-1, 1]) { const q = proj(0.1 + sd * 0.17, 1.02, -0.95), p = { x: q.x, y: q.y + 30 }, dx = 0; g.save(); g.strokeStyle = PLUM; g.lineWidth = 8; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + (i - 1) * 0.5; g.beginPath(); g.moveTo(p.x + dx + 40 * Math.cos(a), p.y - 30 + 40 * Math.sin(a)); g.lineTo(p.x + dx + 70 * Math.cos(a), p.y - 30 + 70 * Math.sin(a)); g.stroke(); } g.restore(); } }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
