import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 286, f1: 708, time: '6:30', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 340, filters: true, tab: 'Macros' }, { f: 360, tab: 'Tags' }, { f: 408, sel: 'diet:Vegan' }, { f: 466, sel: 'attr:Plant Protein' }, { f: 490, filters: false }, { f: 506, sort: 'Protein' },
    { f: 552, hi: 'Tempeh' }, { f: 578, hi: 'Lentil Pasta' }, { f: 619, hi: 'Seitan' }, { f: 646, sheet: true }, { f: 666, verdict: true }],
  taps: [{ f: 338, id: 'filters' }, { f: 358, id: 'tab:Tags' }, { f: 406, id: 'diet:Vegan' }, { f: 464, id: 'attr:Plant Protein' }, { f: 488, id: 'done' }, { f: 504, id: 'sort:Protein' }, { f: 644, id: 'row:Seitan' }],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free'], attributes: ['No Added Sugar', 'Low Sodium', 'Plant Protein', 'High Satiety', 'Whole Food'],
  products: [
    { name: 'Whey Protein Bar', kind: 'pbar', a: '20g protein', b: 'contains milk', protein: 20, fails: ['diet:Vegan'] },
    { name: 'Tempeh', kind: 'tofu', a: '18g protein', b: 'per serving', protein: 18 },
    { name: 'Beef Jerky', kind: 'jerky', a: '15g protein', b: 'per serving', protein: 15, fails: ['diet:Vegan'] },
    { name: 'Lentil Pasta', kind: 'pasta', a: '13g protein', b: 'per serving', protein: 13 },
    { name: 'Seitan', kind: 'lentil', a: '21g protein', b: 'per serving', protein: 21 },
  ],
  detail: { name: 'Seitan', kind: 'lentil', sub: '21g protein per serving', extra: 'Vegan ✓  Plant Protein ✓', verdict: 'Meets every filter' },
};
function tally(g, f, n, f0) {
  g.save(); g.fillStyle = 'rgba(18,11,20,0.84)'; rr(g, W / 2 - 350, 170, 700, 120, 28); g.fill();
  g.font = '56px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('TIMES ASKED:', W / 2 - 315, 232);
  const k = backOut((f - f0) / 6, 2.4); g.save(); g.translate(W / 2 + 235, 232); g.scale(k, k); g.textAlign = 'center'; g.font = '72px Archivo'; g.fillStyle = '#ffd84a'; g.fillText(String(n), 0, 2); g.restore();
  g.restore();
}
function bubble(g, x, y, k, lines, size = 52, tailLeft = false) {
  if (k <= 0) return;
  g.save(); g.translate(x, y); g.scale(k, k); g.font = `${size}px Archivo`;
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 80, h = lines.length * size * 1.2 + 50;
  g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = 8; rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.stroke();
  const tx = tailLeft ? -60 : 40; g.beginPath(); g.moveTo(tx, h / 2 - 4); g.lineTo(tx + (tailLeft ? -40 : 50), h / 2 + 60); g.lineTo(tx + 55, h / 2 - 4); g.closePath(); g.fill(); g.stroke(); g.fillRect(tx - 4, h / 2 - 14, 64, 14);
  g.fillStyle = PLUM; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, 0, -((lines.length - 1) * size * 0.6) + i * size * 1.2 + 4)); g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 4, 75, 'VEGAN: 2 YEARS', { y: 330, size: 80, bg: '#56a85e' }); if (f >= 82) tally(g, f, 412, 82); }
  if (st.shot === 2) {
    tally(g, f, f < 232 ? 412 : 413, f < 232 ? -99 : 232);
    bubble(g, W / 2 + 150, 470, backOut((f - 156) / 8, 1.8), ['But where do you', 'get your protein?'], 50, true);
  }
  if (st.shot === 4 && f >= 724) callout(g, f, 724, 793, proj(st.wrap[0], st.wrap[1] + 0.05, st.wrap[2]), 'seitan wrap', { dx: 60, dy: 230, size: 48, accent: '#56a85e' });
  if (st.shot === 5 && f >= 812 && f < 838) stamp(g, f, 812, 838, W / 2, 330, 'HUH.', { size: 120, fill: '#ffffff', box: '#4f8fd6' });
  if (st.shot === 6) {
    tally(g, f, 414, 890);
    if (f >= 945) { bubble(g, W / 2 - 150, 480, backOut((f - 945) / 8, 1.8), ['Seconds?'], 64); }
  }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
