// This Lunch Cannot Fly — overlays: BULKING chip, agent speech bubbles, item tags, stamps, the Fitnibz phone (one layer), captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Goal Presets → Bulking → Sort by: Calories → Gatorade Recover Bar (Whey Protein Recover Bar, PB Chocolate: 360 cal, 20 g protein; Fitnibz DB)
const GB = 'Gatorade Recover Bar';
const PHONE = {
  f0: 338, f1: 588, time: '12:05', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 374, filters: true, tab: 'Macros' }, { f: 410, sel: 'preset:Bulking' }, { f: 430, filters: false }, { f: 454, sort: 'Calories' },
    { f: 478, hi: GB }, { f: 494, sheet: true }, { f: 540, verdict: true }],
  taps: [{ f: 372, id: 'filters' }, { f: 408, id: 'preset:Bulking' }, { f: 428, id: 'done' }, { f: 452, id: 'sort:Calories' }, { f: 490, id: 'row:' + GB }],
  products: [
    { name: 'Rice Cakes, Lightly Salted', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: 'Cucumber', kind: 'cuke', a: '45 cal', b: '2g protein', cal: 45, fails: ['preset:Bulking'] },
    { name: 'Clif Builders Bar', kind: 'clifb', a: '290 cal', b: '20g protein', cal: 290 },
    { name: GB, kind: 'gator', a: '360 cal', b: '20g protein', cal: 360 },
  ],
  detail: { name: GB, kind: 'gator', sub: '360 cal · 20g protein', extra: 'PB Chocolate · Whey Protein', verdict: 'Meets every filter' },
};
export const PH = { cx: 330, top: 96, s: 0.78 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** speech bubble: lines of text centred at (x, y), tail pointing toward (tx, ty) */
function bubble(g, f, f0, f1, x, y, lines, tx, ty, size = 54, col = '#1f2937') { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 7, 1.6)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 80, h = lines.length * size * 1.2 + 50;
  x = Math.max(w / 2 + 56, Math.min(W - w / 2 - 56, x)); g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 9;
  g.beginPath(); g.moveTo(-30, h / 2 - 6); g.lineTo((tx - x) / k, (ty - y) / k); g.lineTo(30, h / 2 - 6); g.closePath(); g.fill(); g.stroke();
  rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-26, h / 2 - 4); g.lineTo(26, h / 2 - 4); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.stroke();
  g.fillStyle = col; lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.2 + 4));
  g.restore(); }
/** small label tag at a projected point */
function tag(g, f, f0, f1, x, y, text, bg = '#ffd84a', size = 40) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 6, 2)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 36;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.72); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.fillText(text, 0, 3); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const ag = st.actors.find((a) => a.id === 'agent');
  if (st.shot === 1) { chip(g, f, 6, 76, 'BULKING', '#e8833a', 260, 74); if (f >= 88) stamp(g, f, 88, 132, W / 2, 260, 'STOPPED', { size: 104, fill: '#ffffff', box: '#e8483f' }); }
  const say = (f0, f1, lines, col, size = 46) => { const m = proj(ag.x, 1.45, ag.z); bubble(g, f, f0, f1, 270, m.y + 205, lines, m.x - 40, m.y + 112, size, col); };
  if (st.shot === 2) {
    say(135, 194, ['Sir, this bag is', 'UNDERWEIGHT.']);
    if (st.rc) { const q = proj(...st.rc.p); tag(g, f, 200, 236, q.x, q.y + 95, '2 RICE CAKES', '#ffffff', 34); }
    if (st.cu) { const q = proj(...st.cu.p); tag(g, f, 258, 300, q.x, q.y + 95, '1 CUCUMBER', '#ffffff', 34); }
    say(274, 333, ['This lunch', 'CANNOT FLY.'], '#c0392b'); }
  if (st.shot === 3) phone(g, f, PHONE);
  if (st.shot === 4) { chip(g, f, 606, 664, 'AIRPORT SHOP', '#2a9d8f', 250, 66); if (st.stack) { const q = proj(...st.stack.p); tag(g, f, 636, 664, q.x - 40, q.y + 150, 'x4', '#ffd84a', 60); } }
  if (st.shot === 5) {
    if (f >= 706) stamp(g, f, 706, 776, W / 2, 180, 'OVERWEIGHT', { size: 88, fill: '#ffffff', box: '#e8483f' });
    say(733, 779, ['$35 FEE.'], '#c0392b', 60);
    chip(g, f, 784, 849, 'THE LOOPHOLE', '#2a9d8f', 180, 64); }
  if (st.shot === 6) { if (f >= 855) stamp(g, f, 855, 905, W / 2, 260, 'WEIGHT APPROVED', { size: 58, fill: '#ffffff', box: '#2a9d8f' }); }
  captions(g, f);
}
