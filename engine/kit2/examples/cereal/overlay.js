import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { BOXY, BOXZ, FRIDGE_TOP } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 492, f1: 765, time: '8:12', sortBar: false,
  steps: [{ f: 524, filters: true, tab: 'Macros' }, { f: 541, tab: 'Health' }, { f: 561, sel: 'health:Prediabetes' }, { f: 598, tab: 'Tags' }, { f: 634, sel: 'attr:No Added Sugar' }, { f: 652, filters: false },
    { f: 666, hi: 'Special K Zero' }, { f: 700, sheet: true }, { f: 718, verdict: true }],
  taps: [{ f: 522, id: 'filters' }, { f: 539, id: 'tab:Health' }, { f: 559, id: 'health:Prediabetes' }, { f: 596, id: 'tab:Tags' }, { f: 632, id: 'attr:No Added Sugar' }, { f: 650, id: 'done' }, { f: 698, id: 'row:Special K Zero' }],
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Triglycerides', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut', 'Kidneys'],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Gluten-Free', 'Keto'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Glycemic', 'Low Sodium', 'High Satiety', 'Whole Food'],
  products: [
    { name: 'Frosted Flakes', kind: 'cereal', a: '12g added sugar', b: '130 cal', fails: ['health:Prediabetes'] },
    { name: 'Special K Zero', kind: 'cerealz', a: '0g sugar', b: '20g protein' },
    { name: 'Honey Nut Cheerios', kind: 'cereal2', a: '12g added sugar', b: '140 cal', fails: ['health:Prediabetes'] },
    { name: 'Wonderworks Cereal', kind: 'cereal3', a: '1g sugar', b: '19g protein' },
  ],
  detail: { name: 'Special K Zero', kind: 'cerealz', sub: '0g sugar · 20g protein · 150 cal', extra: 'Health: Prediabetes ✓', verdict: 'Meets every filter' },
};
function flakes(g, f, st, proj) {
  if (!st.pour) return;
  const a = proj(...st.pour.top), b = proj(...st.pour.bowl);
  for (let i = 0; i < 14; i++) {
    const t = ((f * 0.09 + i / 14) % 1), x = a.x + (b.x - a.x) * t + 10 * Math.sin(i * 2.1 + f * 0.3), y = a.y + (b.y - a.y) * t * t + 0;
    g.save(); g.translate(x, y); g.rotate(i + f * 0.2); g.fillStyle = i % 3 ? '#f2c14e' : '#e0a24a'; g.strokeStyle = PLUM; g.lineWidth = 3;
    g.beginPath(); g.ellipse(0, 0, 11, 7, 0, 0, 7); g.fill(); g.stroke(); g.restore();
  }
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) {
    banner(g, f, 18, 129, 'PREDIABETES', { y: 300, size: 80, bg: '#2a9d8f' });
    callout(g, f, 98, 129, proj(0.32, BOXY + 0.05, BOXZ + 0.04), 'FROSTED', { dx: 160, dy: -330, size: 56, accent: '#4f8fd6' });
  }
  if (st.shot === 2) callout(g, f, 158, 219, proj(0.32, BOXY + 0.08, BOXZ + 0.04), '12g ADDED SUGAR', { dx: 40, dy: 190, col: '#ffd84a', txt: PLUM, size: 62, accent: '#e8483f' });
  if (st.shot === 3) { flakes(g, f, st, proj); if (f >= 301) stamp(g, f, 301, 334, W / 2, 360, 'A MOUNTAIN', { size: 104, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 4 && f >= 366) stamp(g, f, 366, 384, W / 2, 330, 'HIDDEN', { size: 104, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 5 && f >= 398) stamp(g, f, 398, 411, W / 2, 330, 'FOUND', { size: 110, fill: '#ffd84a' });
  if (st.shot === 6) callout(g, f, 418, 447, proj(1.33, 1.06, -2.08), 'HIDDEN AGAIN', { dx: 60, dy: -560, size: 52, accent: '#2a9d8f' });
  if (st.shot === 7 && f >= 452) stamp(g, f, 452, 486, W / 2, 330, 'FOUND AGAIN', { size: 96, fill: '#ffd84a' });
  if (st.shot === 9 && f >= 789) stamp(g, f, 789, 822, W / 2, 300, 'CRUNCH', { size: 100, fill: '#ffffff', box: '#f2a02c' });
  if (st.shot === 10 && f >= 880) stamp(g, f, 880, 929, W / 2, 330, '0g SUGAR · MINE', { size: 84, fill: '#ffffff', box: '#e8483f' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
