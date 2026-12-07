import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { XL } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 478, f1: 735, time: '8:47', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 537, filters: true, tab: 'Macros' }, { f: 568, sel: 'preset:Keto' }, { f: 584, filters: false }, { f: 605, sort: 'Carbs' },
    { f: 630, hi: 'Quest Protein Chips' }, { f: 696, sheet: true }, { f: 712, verdict: true }],
  taps: [{ f: 535, id: 'filters' }, { f: 566, id: 'preset:Keto' }, { f: 582, id: 'done' }, { f: 603, id: 'sort:Carbs' }, { f: 694, id: 'row:Quest Protein Chips' }],
  macroRows: [['Carbs (g) per 100 cal', 0, 0.2], ['Fat (g) per 100 cal', 0.45, 1.0]],
  products: [
    { name: "Lay's Classic", kind: 'chips', a: '15g carbs', b: '160 cal', carbs: 15, fails: ['preset:Keto'] },
    { name: 'Tortilla Chips', kind: 'pchips', a: '18g carbs', b: '140 cal', carbs: 18, fails: ['preset:Keto'] },
    { name: 'Quest Protein Chips', kind: 'qchips', a: '4g net carbs', b: '19g protein', carbs: 4 },
    { name: 'Pretzels', kind: 'pretzel', a: '23g carbs', b: '110 cal', carbs: 23, fails: ['preset:Keto'] },
    { name: 'Veggie Straws', kind: 'chickpea', a: '17g carbs', b: '130 cal', carbs: 17, fails: ['preset:Keto'] },
  ],
  detail: { name: 'Quest Protein Chips', kind: 'qchips', sub: '4g net carbs · 19g protein · 140 cal', extra: 'Goal: Keto ✓', verdict: 'Meets every filter' },
};
function dream(g, f, f0, f1) {
  if (f < f0 || f > f1) return;
  const k = backOut((f - f0) / 10, 1.6), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out;
  for (const [x, y, r] of [[560, 760, 18], [610, 700, 28]]) { g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = 6; g.beginPath(); g.arc(x, y, r * k, 0, 7); g.fill(); g.stroke(); }
  g.translate(720, 470); g.scale(k, k);
  g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 8; g.beginPath();
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; g.moveTo(0, 0); }
  g.beginPath(); g.ellipse(0, 0, 230, 170, 0, 0, 7); g.fill(); g.stroke();
  for (let i = 0; i < 7; i++) { const a = i * 0.9 + f * 0.04, x = 110 * Math.cos(a) * (i % 2 ? 1 : 0.5), y = 70 * Math.sin(a) * (i % 2 ? 1 : 0.5); g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#f2c14e'; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 40, 28, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  g.restore();
}
function hearts(g, f, x, y) {
  for (let i = 0; i < 4; i++) { const t = ((f * 0.03 + i / 4) % 1), hx = x + 60 * Math.sin(i * 2 + f * 0.05), hy = y - 260 * t, s = 26 * (1 - t * 0.4);
    g.save(); g.globalAlpha = 1 - t; g.translate(hx, hy); g.fillStyle = '#f06ea9'; g.strokeStyle = PLUM; g.lineWidth = 5;
    g.beginPath(); g.moveTo(0, s * 0.9); g.bezierCurveTo(-s * 1.6, -s * 0.2, -s * 0.6, -s * 1.3, 0, -s * 0.4); g.bezierCurveTo(s * 0.6, -s * 1.3, s * 1.6, -s * 0.2, 0, s * 0.9); g.fill(); g.stroke(); g.restore(); }
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) banner(g, f, 10, 116, 'KETO · DAY 9', { y: 300, size: 84, bg: '#2a9d8f' });
  if (st.shot === 2) dream(g, f, 120, 175);
  if (st.shot === 3 && st.burst) { const p = proj(XL[0], XL[1] + 0.33, XL[2]); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.4, r = 20 + st.burst * 7; g.save(); g.translate(p.x + r * Math.cos(a), p.y + r * Math.sin(a) + st.burst * st.burst * 0.4); g.rotate(i); g.fillStyle = '#f2c14e'; g.strokeStyle = PLUM; g.lineWidth = 4; g.beginPath(); g.ellipse(0, 0, 16, 11, 0, 0, 7); g.fill(); g.stroke(); g.restore(); } }
  if (st.shot === 4) { const p = proj(XL[0], XL[1] + 0.38, XL[2]); hearts(g, f, p.x, p.y); }
  if (st.shot === 5) callout(g, f, 350, 419, proj(XL[0], XL[1] + 0.2, XL[2] + 0.04), '15g CARBS / SERVING', { dx: 120, dy: 260, col: '#ffd84a', txt: PLUM, size: 56, accent: '#e8483f' });
  if (st.shot === 6 && f >= 444) stamp(g, f, 444, 472, W / 2, 330, 'RESIST', { size: 120, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 8 && f >= 757) stamp(g, f, 757, 803, W / 2, 320, 'CRUNCH', { size: 110, fill: '#ffffff', box: '#c39be0' });
  if (st.shot === 10 && f >= 862) stamp(g, f, 862, 924, W / 2, 320, 'MINE', { size: 130, fill: '#ffd84a' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
