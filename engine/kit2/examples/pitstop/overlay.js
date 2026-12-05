import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, fontsReady, setWords, captions, timestamp, stamp, callout, banner, sparkle, wiggle, rr } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 578, f1: 845, cx: W / 2 + 160, time: '3:47', sortBar: false,
  steps: [{ f: 623, filters: true, tab: 'Tags' }, { f: 660, sel: 'diet:Vegan' }, { f: 710, sel: 'attr:Plant Protein' }, { f: 728, filters: false },
    { f: 750, hi: 'Roasted Chickpeas' }, { f: 791, hi: 'Peanut Butter Pretzels' }, { f: 833, hi: 'Trail Mix' }],
  taps: [{ f: 621, id: 'filters' }, { f: 658, id: 'diet:Vegan' }, { f: 708, id: 'attr:Plant Protein' }, { f: 726, id: 'done' }],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Nut-Free'],
  attributes: ['Sugar-Free', 'Low Sodium', 'Plant Protein', 'High Satiety', 'Whole Food', 'No Seed Oils'],
  products: [
    { name: 'Gummy Bears', kind: 'gummy', a: '0g protein', b: '140 cal', fails: ['diet:Vegan'] },
    { name: 'Roasted Chickpeas', kind: 'chickpea', a: '6g protein', b: '130 cal' },
    { name: 'Cheese Crackers', kind: 'cracker', a: '3g protein', b: '150 cal', fails: ['diet:Vegan'] },
    { name: 'Peanut Butter Pretzels', kind: 'pretzel', a: '5g protein', b: '140 cal' },
    { name: 'BBQ Potato Chips', kind: 'chips', a: '2g protein', b: '150 cal', fails: ['diet:Vegan'] },
    { name: 'Pita Chips', kind: 'cracker', a: '3g protein', b: '130 cal', fails: ['attr:Plant Protein'] },
    { name: 'Trail Mix', kind: 'trail', a: '6g protein', b: '160 cal' },
  ],
};
// countdown keys: [frame, seconds left]
const CD = [[35, 600], [535, 360], [575, 350], [870, 60], [1060, 40]];
function countdown(g, f) {
  if (f < 35) return;
  let s = CD[CD.length - 1][1];
  for (let i = 0; i < CD.length - 1; i++) if (f >= CD[i][0] && f < CD[i + 1][0]) { const t = (f - CD[i][0]) / (CD[i + 1][0] - CD[i][0]); s = CD[i][1] + (CD[i + 1][1] - CD[i][1]) * t; }
  s = Math.max(0, Math.round(s)); const txt = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const big = f >= 531 && f < 576 ? backOut((f - 531) / 8, 2) : 0, sc = 1 + 0.9 * big * (f < 576 ? 1 : 0);
  const warn = s <= 360;
  g.save(); g.translate(W - 190 - (W / 2 - 190) * big, 150 + 1000 * big); g.scale(sc, sc);
  g.fillStyle = warn ? '#d64545' : 'rgba(18,11,20,0.85)'; rr(g, -140, -56, 280, 112, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffffff'; g.font = '76px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 6);
  g.restore();
}
function card(g, f, f0, f1, kind, name, verdict, vf) {
  if (f < f0 || f > f1) return;
  const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2 - 60, 285); g.scale(k * 0.6, k * 0.6); g.rotate(-0.03);
  g.fillStyle = '#ffffff'; rr(g, -260, -200, 520, 400, 40); g.fill(); g.lineWidth = 12; g.strokeStyle = PLUM; g.stroke();
  productIcon(g, kind, 0, -40, 3.2);
  g.fillStyle = '#111827'; g.font = '46px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, 0, 150);
  g.restore();
  stamp(g, f, vf, f1, W / 2 - 20, 475, verdict, { size: 78, fill: '#ffffff', stroke: PLUM, rot: -0.14, box: '#d64545' });
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 2) stamp(g, f, 108, 131, W / 2, 330, 'VEGAN', { size: 120, fill: '#ffffff', rot: -0.06, box: '#56a85e' });
  if (st.shot === 3) {
    if (f >= 150) { const p = proj(0, 2.05, -1.95); stamp(g, f, 150, 210, W / 2, Math.max(330, p.y - 90), 'STARVING', { size: 110, fill: '#ffd84a', rot: -0.05 }); }
    if (f >= 214) { const p = proj(0.62, 1.9, -1.75); callout(g, f, 214, 275, p, '"not vegan, but whatever"', { dx: -250, dy: -260, size: 44, col: '#ffffff', txt: PLUM, accent: '#c39be0' }); }
  }
  if (st.shot === 4) card(g, f, 280, 345, 'gummy', 'Gummy Bears', 'GELATIN', 320);
  if (st.shot === 5) card(g, f, 350, 435, 'cracker', 'Cheese Crackers', 'OBVIOUSLY NO', 392);
  if (st.shot === 6) card(g, f, 438, 530, 'chips', 'BBQ Chips', 'MILK?!', 502);
  if (st.shot === 9) stamp(g, f, 872, 925, W / 2, 400, 'DONE!', { size: 150, fill: '#ffd84a', rot: -0.08 });
  if (st.shot === 10) stamp(g, f, 1001, 1060, W / 2, 380, 'ALL GONE', { size: 130, fill: '#ffffff', rot: -0.06, box: '#f2a02c' });
  drawPhone(g, f, PHONE);
  countdown(g, f);
  captions(g, f);
}
