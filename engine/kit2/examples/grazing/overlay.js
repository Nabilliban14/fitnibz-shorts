import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, fontsReady, setWords, captions, timestamp, stamp, callout, banner, sparkle, wiggle, rr } from './ui.js';
import { drawPhone } from './phone.js';
import { MX, MZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 446, f1: 680, time: '6:05', basis: 'Per 100g',
  steps: [
    { f: 467, filters: true, tab: 'Macros' }, { f: 517, sel: 'preset:Bulking' }, { f: 533, filters: false }, { f: 560, sort: 'Calories' },
    { f: 589, hi: 'Peanut Butter' }, { f: 616, hi: 'Trail Mix' }, { f: 643, hi: 'Granola' }, { f: 668, hi: 'Bagels' },
  ],
  taps: [{ f: 465, id: 'filters' }, { f: 515, id: 'preset:Bulking' }, { f: 531, id: 'done' }, { f: 558, id: 'sort:Calories' }],
  macroRows: [['Calories per 100g', 0.42, 1.0], ['Protein (g) per 100g', 0.25, 1.0]],
  products: [
    { name: 'Side Salad Kit', kind: 'salad', a: '35 cal', b: '2g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: 'Rice Cakes', kind: 'ricecake', a: '70 cal', b: '2g protein', cal: 70, fails: ['preset:Bulking'] },
    { name: 'Trail Mix', kind: 'trail', a: '170 cal', b: '5g protein', cal: 170 },
    { name: 'Granola', kind: 'granola', a: '260 cal', b: '6g protein', cal: 260 },
    { name: 'Peanut Butter', kind: 'pb', a: '190 cal', b: '7g protein', cal: 190 },
    { name: 'Bagels', kind: 'bagel', a: '270 cal', b: '10g protein', cal: 270 },
  ],
};
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1 && f >= 24) { // week strip with checks
    const y = 330; g.save(); g.font = '40px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
    DAYS.forEach((d, i) => { const t0 = 24 + i * 4, k = backOut((f - t0) / 6, 2); if (k <= 0) return; const x = W / 2 + (i - 2.5) * 158;
      g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = '#ffffff'; rr(g, -66, -62, 132, 124, 22); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
      g.fillStyle = PLUM; g.fillText(d, 0, -30); g.strokeStyle = '#2a9d8f'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-26, 18); g.lineTo(-6, 38); g.lineTo(30, 2); g.stroke(); g.restore(); });
    g.restore();
  }
  if (st.shot === 2) { const p = proj(MX + 0.33, 1.05, MZ); callout(g, f, 91, 128, p, 'SPAGHETTI', { dx: 120, dy: -420, col: '#ffd84a', txt: PLUM, size: 66 }); }
  if (st.shot === 3) banner(g, f, 130, 190, 'BREAKFAST', { bg: '#f2a02c' });
  if (st.shot === 4) banner(g, f, 193, 240, 'LUNCH', { bg: '#56a85e' });
  if (st.shot === 5) banner(g, f, 242, 300, 'DINNER', { bg: '#4f8fd6' });
  if (st.shot === 6) stamp(g, f, 346, 375, W / 2 + 160, 420, 'MOO.', { size: 150, fill: '#ffffff', rot: 0.1 });
  if (st.shot === 10) {
    if (f >= 800) for (const sd of [-1, 1]) { const p = proj(MX + sd * 0.3, 1.42, MZ); wiggle(g, f, p.x, p.y, 60, 4, '#ffd84a'); }
    stamp(g, f, 836, 860, W / 2 + 170, 1060, 'RIIIP!', { size: 140, fill: '#ffd84a', rot: -0.1 });
  }
  if (st.shot === 11) { const p = proj(100.42, 0.9, 0.05); callout(g, f, 897, 942, p, 'SIDE DISH', { dx: 40, dy: -480, col: '#ffffff', txt: '#2a9d8f', size: 70, accent: '#56a85e' }); }
  drawPhone(g, f, PHONE);
  timestamp(g, f, [[756, 840, '2 MONTHS LATER', '']]);
  captions(g, f);
}
