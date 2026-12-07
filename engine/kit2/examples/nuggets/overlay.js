import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { DOORX, SHELVES } from './freezerset.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 473, f1: 733, time: '6:15', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 520, filters: true, tab: 'Macros' }, { f: 532, tab: 'Tags' }, { f: 563, sel: 'diet:Halal' }, { f: 579, filters: false }, { f: 605, sort: 'Protein' },
    { f: 640, hi: 'Al Safa Halal Nuggets' }, { f: 690, sheet: true }, { f: 712, verdict: true }],
  taps: [{ f: 518, id: 'filters' }, { f: 530, id: 'tab:Tags' }, { f: 561, id: 'diet:Halal' }, { f: 577, id: 'done' }, { f: 603, id: 'sort:Protein' }, { f: 688, id: 'row:Al Safa Halal Nuggets' }],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Keto'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'High Satiety', 'Whole Food'],
  products: [
    { name: 'Classic Chicken Nuggets', kind: 'nug', a: '13g protein', b: '190 cal', protein: 13, fails: ['diet:Halal'] },
    { name: 'Crescent Halal Nuggets', kind: 'nugc', a: '11g protein', b: '180 cal', protein: 11 },
    { name: 'Dino Nuggets', kind: 'nugb', a: '12g protein', b: '220 cal', protein: 12, fails: ['diet:Halal'] },
    { name: 'Al Safa Halal Nuggets', kind: 'nugh', a: '14g protein', b: '180 cal', protein: 14 },
  ],
  detail: { name: 'Al Safa Halal Nuggets', kind: 'nugh', sub: '14g protein · 180 cal', extra: 'Dietary: Halal ✓', verdict: 'Meets every filter' },
};
function chat(g, f) {
  const msgs = [[20, 'game night 8pm 🎮', false], [100, 'NUGGETS', true], [118, 'NUGGETS.', true], [134, 'nuggets or i riot', true]];
  let y = 170;
  for (const [f0, t, loud] of msgs) {
    if (f < f0) break;
    const k = backOut((f - f0) / 7, 2), out = clamp01((169 - f) / 6);
    g.save(); g.globalAlpha = out; g.font = (loud ? '54px Archivo' : '600 44px Manrope'); g.textBaseline = 'middle';
    const w = g.measureText(t).width + 70, left = !loud, x = left ? 90 : W - 90 - w;
    g.translate(x + (left ? 0 : w), y + 45); g.scale(k, k); g.translate(-(left ? 0 : w), -45);
    g.fillStyle = left ? '#ffffff' : '#2f6fb3'; rr(g, 0, 0, w, 90, 40); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
    g.fillStyle = left ? '#111827' : '#ffffff'; g.textAlign = 'left'; g.fillText(t, 35, 47);
    g.restore(); y += 100;
  }
}
function crosses(g, f, proj) {
  const spots = [[DOORX(2) - 0.1, SHELVES[2]], [DOORX(2) + 0.15, SHELVES[1]], [DOORX(4) - 0.1, SHELVES[1]], [DOORX(4) + 0.12, SHELVES[3]], [DOORX(5), SHELVES[2]], [DOORX(5) + 0.1, SHELVES[0]]];
  spots.forEach(([x, y], i) => { const t0 = 314 + i * 4, k = backOut((f - t0) / 6, 2.2); if (k <= 0) return; const p = proj(100 + x, y + 0.08, -2.66), r = 30 * k;
    g.save(); g.translate(p.x, p.y); g.lineCap = 'round'; for (const [lw, c] of [[22, PLUM], [12, '#e8483f']]) { g.lineWidth = lw; g.strokeStyle = c; g.beginPath(); g.moveTo(-r, -r); g.lineTo(r, r); g.moveTo(r, -r); g.lineTo(-r, r); g.stroke(); } g.restore(); });
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chat(g, f);
  if (st.shot === 2) banner(g, f, 186, 205, 'EATS HALAL', { y: 1180, size: 86, bg: '#2a9d8f' });
  if (st.shot === 3) { if (f >= 259) stamp(g, f, 259, 310, W / 2, 330, '12 KINDS', { size: 110, fill: '#ffffff', box: '#f2a02c' }); crosses(g, f, proj); }
  if (st.shot === 4 && f >= 432) stamp(g, f, 432, 467, W / 2, 330, 'SCHOLAR MODE', { size: 90, fill: '#ffffff', box: '#2f6fb3' });
  if (st.shot === 6 && f >= 772) stamp(g, f, 772, 808, W / 2, 330, 'SAVED', { size: 130, fill: '#ffd84a' });
  if (st.shot === 7 && f >= 905) stamp(g, f, 905, 954, W / 2, 330, 'AL SAFA · HALAL', { size: 84, fill: '#ffffff', box: '#2a9d8f' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
