import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, fontsReady, setWords, captions, timestamp, stamp, callout, banner, sparkle, wiggle, rr } from './ui.js';
import { drawPhone } from './phone.js';
import { CANDY, CHIPS } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 470, f1: 742, time: '7:12',
  steps: [
    { f: 527, filters: true, tab: 'Macros' },
    { f: 567, sel: 'preset:Cutting' },
    { f: 585, filters: false },
    { f: 603, sort: 'Protein' },
    { f: 640, hi: 'Beef Jerky Stick' },
    { f: 658, sheet: true },
    { f: 700, verdict: true },
  ],
  taps: [{ f: 525, id: 'filters' }, { f: 566, id: 'preset:Cutting' }, { f: 583, id: 'done' }, { f: 602, id: 'sort:Protein' }, { f: 656, id: 'row:Beef Jerky Stick' }],
  macroRows: [['Protein (g) per 100 cal', 0.45, 0.95], ['Fat (g) per 100 cal', 0.0, 0.32]],
  products: [
    { name: 'Cheesy Chips', kind: 'chips', a: '2g protein', b: '160 cal', protein: 2, cal: 160, fails: ['preset:Cutting'] },
    { name: 'Rice Cakes', kind: 'ricecake', a: '2g protein', b: '70 cal', protein: 2, cal: 70 },
    { name: 'King-Size Candy Bar', kind: 'candy', a: '4g protein', b: '440 cal', protein: 4, cal: 440, fails: ['preset:Cutting'] },
    { name: 'Light String Cheese', kind: 'cheese', a: '7g protein', b: '80 cal', protein: 7, cal: 80 },
    { name: 'Beef Jerky Stick', kind: 'jerky', a: '12g protein', b: '80 cal', protein: 12, cal: 80 },
    { name: 'Edamame Snack Pack', kind: 'edamame', a: '9g protein', b: '100 cal', protein: 9, cal: 100 },
  ],
  detail: { name: 'Beef Jerky Stick', kind: 'jerky', sub: '12g protein · 80 cal', extra: '15g protein per 100 cal', verdict: 'Meets every filter' },
};
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) {
    const d = proj(4.4, 2.0, -1.05), m = proj(5.6, 2.05, -2.4);
    stamp(g, f, 47, 100, (d.x + m.x) / 2, Math.min(d.y, m.y) - 40, 'VS', { size: 150, fill: '#ffd84a', rot: -0.1 });
  }
  if (st.shot === 2) {
    banner(g, f, 102, 165, 'ROUND 1', { bg: '#d64545' });
    const c = proj(CANDY.x, CANDY.y, CANDY.z);
    for (let i = 0; i < 5; i++) { const t = ((f + i * 9) % 40) / 40, a = i * 1.3; const r = 26 * Math.sin(Math.PI * t); if (r > 2 && f > 140) sparkle(g, c.x + 150 * Math.cos(a), c.y + 120 * Math.sin(a), r); }
    callout(g, f, 184, 247, c, '440 CAL', { dx: 0, dy: -330, accent: '#e8483f', col: '#ffd84a', txt: PLUM, size: 72 });
  }
  if (st.shot === 3) { const p = proj(4.4, 1.98, -1.05); wiggle(g, f, p.x, p.y, 120, 7, '#ffd84a'); }
  if (st.shot === 4) {
    banner(g, f, 302, 365, 'ROUND 2', { bg: '#f08a2c' });
    const c = proj(CHIPS.x, CHIPS.y, CHIPS.z);
    if (f > 332) for (let i = 0; i < 6; i++) { const t = ((f + i * 7) % 36) / 36, a = i * 1.05; const r = 28 * Math.sin(Math.PI * t); if (r > 2) sparkle(g, c.x + 150 * Math.cos(a), c.y + 130 * Math.sin(a), r, '#ffe14d'); }
  }
  if (st.shot === 5) {
    const b = proj(4.4, 0.95, -1.05);
    stamp(g, f, 387, 420, b.x + 210, b.y + 10, 'GRRR', { size: 96, fill: '#f2a02c', rot: 0.12 });
    if (f >= 387 && f < 420) wiggle(g, f, b.x, b.y, 70, 5);
  }
  if (st.shot === 8) stamp(g, f, 813, 846, W / 2, 330, 'K.O.!', { size: 190, fill: '#ffd84a', rot: -0.1 });
  if (st.shot === 7 && f >= 790) { const j = proj(-0.45, 1.25, 3.42); for (let i = 0; i < 4; i++) { const t = ((f + i * 8) % 30) / 30; const r = 24 * Math.sin(Math.PI * t); if (r > 2) sparkle(g, j.x + 150 * Math.cos(i * 1.6), j.y + 120 * Math.sin(i * 1.6), r); } }
  drawPhone(g, f, PHONE);
  timestamp(g, f, [[4, 100, '03:00', 'PM'], [455, 485, 'SUNDAY', '']]);
  captions(g, f);
}
