import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { PLATE1 } from './world.js';
export { fontsReady, setWords };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; // whole phone composited with one alpha
// Filters → Macros → Other Filters: High Fiber (Fiber ≥3g per 100 cal) → Dave's Killer Bread Mini Bagels (real DB numbers)
const PHONE = {
  f0: 505, f1: 724, time: '7:41', sortBar: false, basis: 'Per 100 Cal',
  macroRows: [['Fiber (g) per 100 cal', 0.3, 1.0]],
  macroLabels: [['Protein Focused', ['Lean Protein', 'Protein-Dense Foods']], ['Other Filters', ['Low Fat', 'High Fiber', 'Low Sugar', 'High Volume']]],
  steps: [{ f: 524, filters: true, tab: 'Macros' }, { f: 587, sel: 'mlab:High Fiber' }, { f: 603, filters: false }, { f: 617, hi: "Dave's Mini Bagels" }, { f: 628, sheet: true }, { f: 686, verdict: true }],
  taps: [{ f: 520, id: 'filters' }, { f: 585, id: 'mlab:High Fiber' }, { f: 601, id: 'done' }, { f: 624, id: "row:Dave's Mini Bagels" }],
  products: [
    { name: "Thomas' Plain Bagels", kind: 'bagel', a: '2g fiber', b: '270 cal', fails: ['mlab:High Fiber'] },
    { name: "Dave's Mini Bagels", kind: 'bagel', a: '9g fiber', b: '300 cal' },
    { name: "Thomas' Bagel Thins", kind: 'bagel', a: '4g fiber', b: '110 cal' },
    { name: "Thomas' Mini Bagels", kind: 'bagel', a: '3g fiber', b: '240 cal', fails: ['mlab:High Fiber'] },
  ],
  detail: { name: "Dave's Mini Bagels", kind: 'bagel', sub: '300 cal · 9g fiber · 15g protein', extra: "Dave's Killer Bread · Epic Everything", verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 84, rot = 0) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 44, 101, 'ZOE, AGE 10', '#9b6bd6', 1560, 70);
  if (st.shot === 3) callout(g, f, 300, 350, proj(PLATE1[0] + 0.16, PLATE1[1] + 0.04, PLATE1[2]), '270 CAL · 2G FIBER', { dx: 220, dy: 520, accent: '#e8483f', size: 50 });
  timestamp(g, f, [[358, 449, '10:02', 'AM'], [742, 830, '12:00', 'PM · DAY 2']]);
  if (st.shot === 5 && f >= PHONE.f0 && f <= PHONE.f1 + 12) { // fade + settle in place instead of sliding through the frame edge
    const up = easeOut((f - PHONE.f0) / 12), down = smooth((f - PHONE.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down;
    const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
    o.save(); o.translate(300 + 262 * (1 - k), 95 + 443 * (1 - k)); o.scale(0.82 * k, 0.82 * k);
    o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, PHONE); o.restore();
    g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
  if (st.shot === 6) stamp(g, f, 806, 832, W / 2, 420, 'MADE IT TO LUNCH', { size: 64, fill: '#56a85e', rot: -0.06 });
  if (st.shot === 7) stamp(g, f, 851, 872, W / 2, 1600, '1ST PLACE', { size: 120, fill: '#4f8fd6', rot: -0.07 });
  if (st.shot === 8) chip(g, f, 879, 1013, 'CONTROL GROUP', '#e8483f', 330, 80, -0.03);
  if (st.shot === 8) chip(g, f, 960, 1013, 'STEVE · STILL HERE', '#3b3f52', 480, 54, 0.03);
  captions(g, f);
}
