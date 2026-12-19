import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner, sparkle, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// real DB numbers: Club Extra Buttery Crackers 70 cal, 1g protein, 0g fiber; Ritz Bits Cheese 150 cal, 0g fiber;
// Mary's Gone Crackers Super Seed Classic 150 cal, 5g protein, 3g fiber (cholesterol_friendly); Mary's Gone Crackers Original 140 cal, 3g fiber;
// North Hills H-E-B (store 269), 10710 Research Blvd, Austin: Aisle 9, A21, $4.08 (4 oz)
const PRODUCTS = [
  { name: 'Club Extra Buttery', kind: 'clubcr', a: '0g fiber', b: '70 cal', fails: ['health:Cholesterol'] },
  { name: 'Ritz Bits Cheese', kind: 'ritzb', a: '0g fiber', b: '150 cal', fails: ['health:Cholesterol'] },
  { name: "Mary's Super Seed", kind: 'marys', a: '3g fiber', b: '150 cal' },
  { name: "Mary's Gone Original", kind: 'marys2', a: '3g fiber', b: '140 cal' },
];
const PHONE = { // Filters → Health → Cholesterol → Mary's Super Seed + product locator
  f0: 520, f1: 784, time: '1:12', sortBar: false,
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Triglycerides', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut', 'Acid Reflux', 'Kidneys', 'Sleep'],
  steps: [{ f: 547, filters: true, tab: 'Macros' }, { f: 563, tab: 'Health' }, { f: 586, sel: 'health:Cholesterol' }, { f: 606, filters: false }, { f: 619, hi: "Mary's Super Seed" }, { f: 642, sheet: true }, { f: 666, verdict: true }],
  taps: [{ f: 544, id: 'filters' }, { f: 560, id: 'tab:Health' }, { f: 583, id: 'health:Cholesterol' }, { f: 603, id: 'done' }, { f: 638, id: "row:Mary's Super Seed" }],
  products: PRODUCTS,
  detail: { name: "Mary's Super Seed", kind: 'marys', sub: '150 cal · 5g protein · 3g fiber', extra: 'Classic · 4 oz', verdict: 'Meets every filter',
    store: { name: 'North Hills H-E-B', addr: '10710 Research Blvd, Austin', aisle: 'Aisle 9, A21', dist: '', price: '$4.08', hiF: 735 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** real-estate listing card (top of frame): red header JUST LISTED + specs line */
function listing(g, f, f0, f1) { if (f < f0 || f > f1) return; const a = easeOut((f - f0) / 9), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2 + (1 - a) * W, 0); const w = 860, x = -w / 2, y = 190;
  g.fillStyle = '#ffffff'; rr(g, x, y, w, 230, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#d63a3a'; rr(g, x + 4, y + 4, w - 8, 100, 26); g.fill(); g.fillRect(x + 4, y + 60, w - 8, 44);
  g.fillStyle = '#ffffff'; g.font = '66px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('JUST LISTED', 0, y + 56);
  g.fillStyle = '#1f2937'; g.font = '52px Archivo'; g.fillText('1 PANTRY · 0 FIBER', 0, y + 166); g.restore(); }
function shine(g, f, x, y) { for (let i = 0; i < 5; i++) { const t = ((f * 0.05) + i * 0.2) % 1, r = 18 + 26 * Math.sin(Math.PI * t); g.save(); g.globalAlpha = Math.sin(Math.PI * t); sparkle(g, x + 230 * Math.cos(i * 2.1), y + 200 * Math.sin(i * 1.7), r); g.restore(); } }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 26, 86, 'HIGH CHOLESTEROL', '#e8483f', 330, 60, -0.03); listing(g, f, 90, 115); }
  if (st.shot === 2) banner(g, f, 118, 149, 'OPEN HOUSE', { bg: '#2a9d8f', size: 84, y: 320 });
  if (st.shot === 3) { const p = proj(2.1, 1.55, -3.34); shine(g, f, p.x, p.y); callout(g, f, 156, 183, proj(1.8, 1.75, -3.34), 'NATURAL LIGHT', { dx: -120, dy: -260, accent: '#f2a02c', size: 54 }); }
  if (st.shot === 4) { if (f >= 200 && f <= 229) { const p = proj(-0.25, 1.245, -3.0); for (let i = 0; i < 3; i++) { const t = ((f - 200) * 0.06 + i / 3) % 1; g.save(); g.globalAlpha = Math.sin(Math.PI * t); sparkle(g, p.x - 260 + i * 240, p.y - 30 - 40 * t, 16 + 14 * Math.sin(Math.PI * t)); g.restore(); } } } if (st.shot === 4) callout(g, f, 192, 229, proj(-0.25, 1.245, -3.0), 'CRUMBS: INCLUDED', { dx: 40, dy: 330, accent: '#c98a4a', size: 54 });
  if (st.shot === 5) { chip(g, f, 250, 300, 'OPEN-CONCEPT', '#2a9d8f', 330, 58, 0.03); callout(g, f, 306, 344, proj(-0.25, 1.38, -3.06), 'BUTTERY CRACKERS', { dx: 60, dy: -430, accent: '#d63a3a', size: 52 }); }
  if (st.shot === 6) callout(g, f, 364, 416, proj(-0.15, 1.83, -3.06), 'EXTRA BUTTERY', { dx: 80, dy: -330, accent: '#f2b632', size: 56 });
  if (st.shot === 7) { chip(g, f, 422, 495, '☎ CARDIOLOGIST', '#4f8fd6', 330, 56, -0.03); stamp(g, f, 461, 495, 460, 540, 'FIXER-UPPER', { size: 92, fill: '#ffd84a', rot: -0.1 }); }
  if (st.shot === 8) drawPhone(g, f, PHONE);
  if (st.shot === 9) { timestamp(g, f, [[799, 836, '1:00', 'PM'], [837, 864, '5:00', 'PM']], 190); chip(g, f, 846, 864, 'NEW: 3g FIBER', '#56a85e', 400, 56, 0.03); }
  if (st.shot === 10) stamp(g, f, 904, 928, W / 2, 470, 'SOLD!', { size: 150, fill: '#ffd84a', rot: -0.08 });
  if (st.shot === 11) chip(g, f, 936, 959, 'BUYER: THE NEIGHBOR', '#8a5ab8', 330, 56, -0.03);
  captions(g, f);
}
