import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { CUP } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 502, f1: 778, time: '12:06', sortBar: false,
  steps: [{ f: 537, filters: true, tab: 'Macros' }, { f: 563, tab: 'Health' }, { f: 591, sel: 'health:Blood Pressure' }, { f: 617, tab: 'Tags' }, { f: 651, sel: 'attr:Low Sodium' }, { f: 668, filters: false },
    { f: 684, hi: "Campbell's Heart Healthy" }, { f: 745, sheet: true }, { f: 763, verdict: true }],
  taps: [{ f: 535, id: 'filters' }, { f: 561, id: 'tab:Health' }, { f: 589, id: 'health:Blood Pressure' }, { f: 615, id: 'tab:Tags' }, { f: 649, id: 'attr:Low Sodium' }, { f: 666, id: 'done' }, { f: 743, id: "row:Campbell's Heart Healthy" }],
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Triglycerides', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut', 'Kidneys'],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Gluten-Free', 'Keto'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Glycemic', 'Low Sodium', 'High Satiety', 'Omega-3'],
  products: [
    { name: 'Maruchan Noodle Cup', kind: 'noodle', a: '1,190mg sodium', b: '290 cal', fails: ['health:Blood Pressure'] },
    { name: "Campbell's Heart Healthy", kind: 'soupc', a: '410mg sodium', b: 'chicken noodle' },
    { name: 'Top Ramen Bowl', kind: 'noodle2', a: '1,590mg sodium', b: '400 cal', fails: ['health:Blood Pressure'] },
    { name: 'Progresso Reduced Sodium', kind: 'soupc2', a: '460mg sodium', b: 'chicken noodle' },
  ],
  detail: { name: "Campbell's Heart Healthy", kind: 'soupc', sub: 'Chicken noodle · 410mg sodium', extra: 'Health: Blood Pressure ✓', verdict: 'Meets every filter' },
};
function meter(g, f, f0, f1) {
  if (f < f0 || f > f1) return;
  const k = easeOut((f - f0) / 10), out = clamp01((f1 - f) / 6), fill = 0.52 * smooth((f - f0 - 8) / 22);
  g.save(); g.globalAlpha = out; const x0 = 110, y0 = 260 - (1 - k) * 300, w = W - 220, h = 210;
  g.fillStyle = 'rgba(255,255,255,0.95)'; rr(g, x0, y0, w, h, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '46px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('DAILY SODIUM', x0 + 40, y0 + 55);
  g.fillStyle = '#e5e7eb'; rr(g, x0 + 40, y0 + 105, w - 80, 60, 30); g.fill(); g.stroke();
  g.fillStyle = '#e8483f'; rr(g, x0 + 40, y0 + 105, (w - 80) * fill, 60, 30); g.fill();
  g.fillStyle = '#e8483f'; g.textAlign = 'right'; g.fillText(Math.round(fill * 100) + '%', x0 + w - 40, y0 + 55);
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) banner(g, f, 64, 101, 'BLOOD PRESSURE', { y: 300, size: 74, bg: '#e8483f' });
  if (st.shot === 3 && f >= 200) callout(g, f, 200, 285, proj(CUP[0], CUP[1] + 0.07, CUP[2] + 0.06), '1,190mg SODIUM', { dx: 60, dy: 210, col: '#ffd84a', txt: PLUM, size: 60, accent: '#e8483f' });
  if (st.shot === 4) { meter(g, f, 292, 378); if (f >= 339) stamp(g, f, 339, 378, W / 2, 1180, 'BEFORE DINNER', { size: 80, fill: '#ffffff', box: '#2a9d8f' }); }
  if (st.shot === 5 && f >= 404) stamp(g, f, 404, 435, W / 2, 1180, '"LIGHT SNACK"', { size: 84, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 6 && f >= 465) stamp(g, f, 465, 496, W / 2, 330, 'SALT LICK', { size: 110, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 8 && f >= 742 + 60) callout(g, f, 802, 867, proj(0, 0.9, -0.15), '410mg SODIUM', { dx: 60, dy: 230, col: '#ffffff', txt: '#15803d', size: 58, accent: '#56a85e' });
  if (st.shot === 9 && f >= 930) stamp(g, f, 930, 969, W / 2, 330, 'IN A CUP?', { size: 110, fill: '#ffffff', box: '#e8483f' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
