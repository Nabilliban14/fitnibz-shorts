import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { TUB, LBOX, SHELVES } from './world.js';
export { fontsReady, setWords };
const ATTR = ['Sugar-Free', 'No Added Sugar', 'Low Glycemic', 'High Satiety', 'Plant Protein', 'Whole Food'];
const PHONE = {
  f0: 351, f1: 742, time: '12:30', sortBar: true,
  steps: [{ f: 444, sort: 'Protein' }, { f: 470, filters: true, tab: 'Tags' }, { f: 503, sel: 'attr:High Satiety' }, { f: 526, filters: false },
    { f: 544, hi: 'Cottage Cheese Cup' }, { f: 594, hi: 'Hard-Boiled Eggs' }, { f: 640, hi: 'Greek Yogurt Cup' }, { f: 676, sheet: true }, { f: 696, verdict: true }],
  taps: [{ f: 442, id: 'sort:Protein' }, { f: 468, id: 'filters' }, { f: 501, id: 'attr:High Satiety' }, { f: 524, id: 'done' }, { f: 674, id: 'row:Greek Yogurt Cup' }],
  attributes: ATTR,
  products: [
    { name: 'Family-Size Chips', kind: 'chips', a: '2g protein', b: '160 cal', protein: 2, fails: ['attr:High Satiety'] },
    { name: 'Cottage Cheese Cup', kind: 'cottage', a: '13g protein', b: '110 cal', protein: 13 },
    { name: 'Family-Size Cookies', kind: 'cookie', a: '1g protein', b: '160 cal', protein: 1, fails: ['attr:High Satiety'] },
    { name: 'Hard-Boiled Eggs', kind: 'eggs', a: '12g protein', b: '140 cal', protein: 12 },
    { name: 'Greek Yogurt Cup', kind: 'yogurt', a: '15g protein', b: '90 cal', protein: 15 },
    { name: 'Party Tub Cheese Puffs', kind: 'mallow', a: '2g protein', b: '150 cal', protein: 2, fails: ['attr:High Satiety'] },
  ],
  detail: { name: 'Greek Yogurt Cup', kind: 'yogurt', sub: '15g protein · 90 cal', extra: 'High Satiety ✓', verdict: 'A good fit for you' },
};
function paper(g, x, y, s, rot, title, lines, col = '#d64545') {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = '#fffdf6'; g.strokeStyle = PLUM; g.lineWidth = 7; rr(g, -170, -150, 340, 300, 14); g.fill(); g.stroke();
  g.fillStyle = col; rr(g, -170, -150, 340, 70, 14); g.fill(); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '36px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, 0, -113);
  g.fillStyle = PLUM; g.font = '32px Archivo'; lines.forEach((l, i) => g.fillText(l, 0, -35 + i * 52)); g.restore();
}
function sadFace(g, p, r) {
  for (const d of [-1, 1]) { const ex = p.x + d * r * 1.15; g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = r * 0.22; g.beginPath(); g.arc(ex, p.y, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = PLUM; g.beginPath(); g.arc(ex, p.y + r * 0.25, r * 0.45, 0, 7); g.fill(); g.lineWidth = r * 0.28; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - r * 0.8 * d, p.y - r * 1.2); g.lineTo(ex + r * 0.7 * d, p.y - r * 1.65); g.stroke(); }
  g.strokeStyle = PLUM; g.lineWidth = r * 0.26; g.beginPath(); g.arc(p.x, p.y + r * 2.3, r * 0.7, Math.PI + 0.4, -0.4); g.stroke();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1 && f >= 40) stamp(g, f, 40, 78, W - 225, 300, 'FULL!', { size: 100, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 2 && f >= 112) banner(g, f, 112, 165, 'MEMO: NOT RECEIVED', { y: 300, size: 70, bg: '#2a1630' });
  if (st.shot === 3) {
    callout(g, f, 168, 270, proj(2.62, SHELVES[2] + 0.3, -3.1), 'FAMILY SIZE', { dx: 120, dy: -230, size: 50 });
    callout(g, f, 218, 270, proj(2.95, SHELVES[1] + 0.2, -3.1), 'ALSO FAMILY SIZE', { dx: -60, dy: 260, size: 50, accent: '#7a3b1f' });
  }
  if (st.shot === 4) stamp(g, f, 300, 347, W / 2, 820, 'PARTY TUB?!', { size: 100, fill: '#ffd84a' });
  if (st.shot === 6 && f >= 790) stamp(g, f, 790, 831, W / 2, 330, 'BIG PROTEIN', { size: 110, fill: '#ffffff', box: '#e07a9a' });
  if (st.shot === 7) stamp(g, f, 845, 906, W / 2, 330, 'SO MUCH ROOM', { size: 100, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 8) {
    for (let i = 0; i < 3; i++) { const p = proj(LBOX[0] - 0.27 + i * 0.27, LBOX[1] + 0.33, LBOX[2] + 0.05); const r = Math.max(8, Math.abs(proj(LBOX[0], LBOX[1] + 0.3, LBOX[2]).x - proj(LBOX[0] + 0.025, LBOX[1] + 0.3, LBOX[2]).x)); sadFace(g, p, r); }
    if (f >= 930) paper(g, W / 2, 470, 0.95 * backOut((f - 930) / 9, 1.8), -0.06, 'NOTICE', ['Chips:', 'you are laid off.']);
  }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
