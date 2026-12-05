import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, fontsReady, setWords, captions, timestamp, stamp, callout, banner, sparkle, wiggle, rr } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 395, f1: 708, time: '9:58', sortBar: false,
  steps: [{ f: 456, filters: true, tab: 'Macros' }, { f: 463, tab: 'Health' }, { f: 478, sel: 'health:Diabetes' }, { f: 506, tab: 'Tags' }, { f: 535, sel: 'attr:No Added Sugar' }, { f: 561, filters: false },
    { f: 578, hi: 'Plain Greek Yogurt' }, { f: 621, hi: 'Sparkling Water' }, { f: 656, hi: 'Pasta Sauce, No Sugar Added' }, { f: 684, sheet: true }, { f: 700, verdict: true }],
  taps: [{ f: 454, id: 'filters' }, { f: 461, id: 'tab:Health' }, { f: 476, id: 'health:Diabetes' }, { f: 504, id: 'tab:Tags' }, { f: 533, id: 'attr:No Added Sugar' }, { f: 559, id: 'done' }, { f: 682, id: 'row:Pasta Sauce, No Sugar Added' }],
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Triglycerides', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut', 'Kidneys'],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Gluten-Free', 'Keto'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Glycemic', 'Low Sodium', 'High Satiety', 'Whole Food'],
  products: [
    { name: 'Orange Juice', kind: 'juice', a: '36g sugar', b: '170 cal', fails: ['health:Diabetes'] },
    { name: 'Plain Greek Yogurt', kind: 'yogurt', a: '0g added sugar', b: '100 cal' },
    { name: 'Honey Granola Bar', kind: 'gbar', a: '12g sugar', b: '190 cal', fails: ['health:Diabetes'] },
    { name: 'Sparkling Water', kind: 'water', a: '0g sugar', b: '0 cal' },
    { name: 'Classic Pasta Sauce', kind: 'sauce2', a: '10g added sugar', b: '90 cal', fails: ['attr:No Added Sugar'] },
    { name: 'Pasta Sauce, No Sugar Added', kind: 'sauce', a: '0g added sugar', b: '60 cal' },
  ],
  detail: { name: 'Pasta Sauce, No Sugar Added', kind: 'sauce', sub: '0g added sugar · 60 cal', extra: 'Health: Diabetes ✓', verdict: 'Meets every filter' },
};
function lineup(g, f, f0, f1) {
  if (f < f0 || f > f1) return;
  const k = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out;
  const x0 = 70, y0 = 230 + (1 - k) * -500, w = W - 140, h = 560;
  g.fillStyle = '#2b2440'; rr(g, x0, y0, w, h, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; g.font = '28px Archivo'; g.fillStyle = 'rgba(255,255,255,0.6)'; g.textAlign = 'left';
  for (let i = 0; i < 5; i++) { const y = y0 + 110 + i * 85; g.beginPath(); g.moveTo(x0 + 70, y); g.lineTo(x0 + w - 30, y); g.stroke(); g.fillText(`${6 - i}'`, x0 + 22, y + 10); }
  g.font = '52px Archivo'; g.fillStyle = '#ffd84a'; g.textAlign = 'center'; g.fillText('SUSPECTS', W / 2, y0 + 62);
  [['juice', '1'], ['gbar', '2'], ['sauce2', '3']].forEach(([kind, n], i) => {
    const x = x0 + w / 2 + (i - 1) * 300, t = backOut((f - f0 - 6 - i * 6) / 8, 2); if (t <= 0) return;
    g.save(); g.translate(x, y0 + 330); g.scale(t, t); productIcon(g, kind, 0, 0, 3); g.restore();
    g.fillStyle = '#ffffff'; rr(g, x - 42, y0 + 470, 84, 60, 12); g.fill(); g.fillStyle = PLUM; g.font = '44px Archivo'; g.fillText(n, x, y0 + 515);
  });
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { const p = proj(100 - 1.35, 1.3, -2.35); callout(g, f, 101, 160, p, '36g SUGAR', { dx: 220, dy: -380, col: '#ffd84a', txt: PLUM, size: 70, accent: '#f7a23a' }); }
  if (st.shot === 2) { const p = proj(100 - 1.35, 1.3, -2.35); callout(g, f, 196, 232, p, '+12g MORE', { dx: 230, dy: -380, col: '#ffd84a', txt: PLUM, size: 70, accent: '#c0392b' }); }
  if (st.shot === 3) { const p = proj(100 - 2.35, 1.15, -3.0); callout(g, f, 283, 307, p, 'SUGAR?!', { dx: 120, dy: -420, col: '#ffffff', txt: '#d64545', size: 80 }); }
  if (st.shot === 4) lineup(g, f, 310, 385);
  if (st.shot === 6) stamp(g, f, 737, 772, W / 2, 400, 'CASE CLOSED', { size: 110, fill: '#ffffff', rot: -0.08, box: '#d64545' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
