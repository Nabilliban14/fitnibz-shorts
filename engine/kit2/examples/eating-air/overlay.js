import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, wiggle } from './ui.js';
import { drawPhone } from './phone.js';
import { BOWL } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 440, f1: 738, time: '8:05', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 476, filters: true, tab: 'Macros' }, { f: 510, sel: 'preset:Bulking' }, { f: 530, filters: false }, { f: 552, sort: 'Calories' },
    { f: 584, hi: 'Premier Protein Granola' }, { f: 615, sheet: true }, { f: 690, verdict: true }],
  taps: [{ f: 474, id: 'filters' }, { f: 508, id: 'preset:Bulking' }, { f: 528, id: 'done' }, { f: 550, id: 'sort:Calories' }, { f: 613, id: 'row:Premier Protein Granola' }],
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.4, 1.0]],
  products: [
    { name: 'Frosted Rice Krispies', kind: 'krisp', a: '1g protein', b: '120 cal', cal: 120, protein: 1, fails: ['preset:Bulking'] },
    { name: 'Corn Flakes', kind: 'cereal2', a: '2g protein', b: '100 cal', cal: 100, protein: 2, fails: ['preset:Bulking'] },
    { name: 'Premier Protein Granola', kind: 'pgran', a: '17g protein', b: '290 cal', cal: 290, protein: 17 },
    { name: 'Nature Valley Granola', kind: 'nvgran', a: '13g protein', b: '300 cal', cal: 300, protein: 13 },
  ],
  detail: { name: 'Premier Protein Granola', kind: 'pgran', sub: '290 cal · 17g protein / serving', extra: 'Goal: Bulking ✓', verdict: 'Meets every filter' },
};
function puffs(g, p, f, f0) { // little "air" clouds out of the box
  if (f < f0) return;
  for (let i = 0; i < 4; i++) { const L = f - f0 - i * 4; if (L < 0) continue; const k = clamp01(L / 10), x = p.x + (i - 1.5) * 70 * k, y = p.y - 60 - L * 4;
    g.globalAlpha = clamp01(1 - (L - 14) / 10); g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 5;
    for (const [dx, dy, r] of [[-22, 0, 24], [0, -12, 30], [24, 0, 24]]) { g.beginPath(); g.arc(x + dx * k, y + dy * k, r * k, 0, 7); g.fill(); g.stroke(); } }
  g.globalAlpha = 1;
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 85, 'BULKING', { y: 330, size: 100, bg: '#ea580c' }); if (f >= 90) { puffs(g, proj(0.36, 1.08, -0.3), f, 90); stamp(g, f, 92, 113, W / 2, 330, 'MOSTLY AIR', { size: 100, fill: '#ffffff', box: '#4f8fd6' }); } }
  if (st.shot === 2) { callout(g, f, 146, 232, proj(BOWL[0], 0.87, BOWL[1]), '120 CAL', { dx: -260, dy: 230, size: 64 }); if (f >= 207) stamp(g, f, 207, 232, W / 2, 1160, '1g PROTEIN', { size: 92, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 3) { [248, 258, 266].forEach((t, i) => { if (f >= t) stamp(g, f, t, 284, W / 2 + (i - 1) * 230, 340, String(i + 1), { size: 130, fill: '#ffffff', box: '#4f8fd6' }); }); if (f >= 290) stamp(g, f, 290, 326, W / 2, 340, 'SCALE: +0', { size: 110, fill: '#ffd84a' }); }
  if (st.shot === 4) { if (f >= 359) stamp(g, f, 359, 413, W / 2, 330, 'OVERTIME', { size: 112, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 6) { if (f >= 756) stamp(g, f, 756, 782, W / 2, 330, 'SAME BOWL', { size: 96, fill: '#ffffff', box: '#2a1630' }); if (f >= 783) stamp(g, f, 783, 817, W / 2, 330, 'SAME SPOON', { size: 96, fill: '#ffffff', box: '#2a1630' }); if (f >= 755) callout(g, f, 760, 817, proj(BOWL[0], 0.9, BOWL[1]), '290 CAL · 17g', { dx: -230, dy: 230, size: 54, accent: '#ea580c' }); }
  if (st.shot === 7) { if (f >= 850) stamp(g, f, 850, 876, W / 2, 330, 'REST DAY', { size: 120, fill: '#ffd84a' }); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
