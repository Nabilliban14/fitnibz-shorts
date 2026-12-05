import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, fontsReady, setWords, captions, timestamp, stamp, callout, banner, sparkle, wiggle, rr } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 392, f1: 666, time: '12:10',
  steps: [
    { f: 477, sort: 'Protein' }, { f: 497, filters: true, tab: 'Tags' }, { f: 522, sel: 'attr:High Satiety' }, { f: 541, filters: false },
    { f: 555, hi: 'Greek Yogurt Cup' }, { f: 581, hi: 'Cottage Cheese' }, { f: 615, hi: 'Tuna Packet' }, { f: 648, hi: 'Edamame' },
  ],
  taps: [{ f: 475, id: 'sort:Protein' }, { f: 495, id: 'filters' }, { f: 520, id: 'attr:High Satiety' }, { f: 539, id: 'done' }],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Glycemic', 'Low Sodium', 'Plant Protein', 'High Satiety', 'Omega-3', 'Probiotic', 'Whole Food'],
  products: [
    { name: 'Rice Cakes', kind: 'ricecake', a: '2g protein', b: '70 cal', protein: 2, fails: ['attr:High Satiety'] },
    { name: 'Greek Yogurt Cup', kind: 'yogurt', a: '15g protein', b: '110 cal', protein: 15 },
    { name: 'Fruit Snacks', kind: 'gummy', a: '0g protein', b: '80 cal', protein: 0, fails: ['attr:High Satiety'] },
    { name: 'Edamame', kind: 'edamame', a: '9g protein', b: '100 cal', protein: 9 },
    { name: 'Cottage Cheese', kind: 'cottage', a: '13g protein', b: '100 cal', protein: 13 },
    { name: 'Tuna Packet', kind: 'tuna', a: '17g protein', b: '70 cal', protein: 17 },
  ],
};
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1 && f > 30) { const p = proj(100, 0.95, -0.85); callout(g, f, 33, 100, p, 'appetite: quiet mode', { dx: 230, dy: 150, size: 50, col: '#ffffff', txt: '#9a3412', accent: '#e07a9a' }); }
  if (st.shot === 2) {
    [113, 121, 129].forEach((t0, i) => { const k = backOut((f - t0) / 6, 2); if (k <= 0 || f > 160) return; g.save(); g.translate(W / 2 + (i - 1) * 190, 250); g.scale(k, k); g.beginPath(); g.arc(0, 0, 72, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.font = '88px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e07a9a'; g.fillText(String(i + 1), 0, 6); g.restore(); });
    stamp(g, f, 139, 165, W / 2 + 230, 1120, 'DONE!', { size: 140, fill: '#ffffff', rot: -0.08 });
  }
  if (st.shot === 4) {
    stamp(g, f, 293, 375, W / 2, 300, 'EVERY BITE COUNTS', { size: 70, fill: '#ffffff', rot: -0.04, box: '#2a9d8f' });
  }
  if (st.shot === 6) stamp(g, f, 713, 752, W / 2, 360, 'BIG PROTEIN', { size: 120, fill: '#ffd84a', rot: -0.06 });
  if (st.shot === 7) stamp(g, f, 810, 841, W / 2, 360, 'TINY BUT MIGHTY', { size: 96, fill: '#ffffff', rot: -0.06, box: '#e07a9a' });
  if (st.shot === 8) stamp(g, f, 966, 1004, W / 2 + 150, 420, '×3', { size: 220, fill: '#ffd84a', rot: 0.1 });
  drawPhone(g, f, PHONE);
  timestamp(g, f, [[168, 240, 'CHECKUP', '']]);
  captions(g, f);
}
