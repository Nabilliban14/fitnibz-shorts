import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { BW, BH, BD, lineY, LINES } from './world.js';
export { fontsReady, setWords };
const HEALTH = ['Heart', 'Cholesterol', 'Blood Pressure', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut'];
const ATTR = ['Sugar-Free', 'No Added Sugar', 'Low Glycemic', 'Low Sodium', 'High Satiety', 'Plant Protein'];
const PHONE = {
  f0: 425, f1: 822, time: '7:04', sortBar: false,
  steps: [{ f: 470, filters: true, tab: 'Macros' }, { f: 490, tab: 'Health' }, { f: 522, sel: 'health:PCOS' }, { f: 576, tab: 'Tags' }, { f: 612, sel: 'attr:Low Glycemic' }, { f: 632, filters: false },
    { f: 650, hi: 'Steel-Cut Oats' }, { f: 690, hi: 'Plain Greek Yogurt' }, { f: 738, hi: 'Chia Seeds' }, { f: 768, sheet: true }, { f: 786, verdict: true }],
  taps: [{ f: 468, id: 'filters' }, { f: 488, id: 'tab:Health' }, { f: 520, id: 'health:PCOS' }, { f: 574, id: 'tab:Tags' }, { f: 610, id: 'attr:Low Glycemic' }, { f: 630, id: 'done' }, { f: 766, id: 'row:Chia Seeds' }],
  health: HEALTH, attributes: ATTR,
  products: [
    { name: 'Honey Granola', kind: 'granola', a: '12g added sugar', b: 'per serving', fails: ['health:PCOS', 'attr:Low Glycemic'] },
    { name: 'Steel-Cut Oats', kind: 'oats', a: '0g added sugar', b: '4g fiber' },
    { name: 'Frosted Flakes Cereal', kind: 'cracker', a: '12g added sugar', b: 'per serving', fails: ['health:PCOS', 'attr:Low Glycemic'] },
    { name: 'Plain Greek Yogurt', kind: 'yogurt', a: '0g added sugar', b: '17g protein' },
    { name: 'Chia Seeds', kind: 'nuts', a: '10g fiber per oz', b: '0g added sugar' },
    { name: 'Orange Juice', kind: 'juice', a: '22g sugar', b: 'per cup', fails: ['attr:Low Glycemic'] },
  ],
  detail: { name: 'Chia Seeds', kind: 'nuts', sub: '10g fiber · 0g added sugar per oz', extra: 'PCOS ✓  Low Glycemic ✓', verdict: 'A good fit for you' },
};
function eyes(g, p, r, lookUp) {
  for (const d of [-1, 1]) {
    const ex = p.x + d * r * 1.2;
    g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = r * 0.2; g.beginPath(); g.arc(ex, p.y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(ex, p.y - r * 0.45 * lookUp, r * 0.45, 0, 7); g.fill();
  }
}
export function drawOverlay(g, f, st, proj) {
  const b = st.box, rot = b[3] || 0;
  // local box point -> world (rotation about y)
  const P = (lx, ly, lz) => { const c = Math.cos(rot), s = Math.sin(rot); return proj(b[0] + lx * c + lz * s, b[1] + ly, b[2] - lx * s + lz * c); };
  if (st.shot === 1) timestamp(g, f, [[2, 70, '7:00', 'AM']]);
  if (st.shot === 2) callout(g, f, 118, 180, P(0.08, BH * (1 - 125 / 384), BD / 2), 'very large letters', { dx: 60, dy: -260, size: 50 });
  if (st.shot === 4) {
    const marks = [233, 259, 283, -1, 379];
    marks.forEach((t, i) => {
      if (t < 0 || f < t) return;
      const k = easeOut((f - t) / 7), a = P(0.085, lineY(i), -BD / 2 - 0.002), c = P(-0.085, lineY(i), -BD / 2 - 0.002), hgt = Math.abs(P(0, lineY(i) + 0.02, -BD / 2).y - a.y) * 1.2;
      const x0 = Math.min(a.x, c.x), x1 = Math.max(a.x, c.x);
      g.save(); g.globalAlpha = 0.85; g.strokeStyle = '#e8483f'; g.lineWidth = Math.max(6, hgt * 0.22); g.lineCap = 'round';
      g.beginPath(); g.ellipse((x0 + x1) / 2, a.y, (x1 - x0) / 2 * (0.6 + 0.5 * k) + 10, hgt * 0.9, -0.04, 0, Math.PI * 2 * k); g.stroke(); g.restore();
    });
    if (f >= 381) stamp(g, f, 381, 421, W / 2, 330, 'SUGAR x3', { size: 120, fill: '#ffffff', box: '#d64545' });
  }
  if (st.shot === 7) {
    const fp = P(0, BH * (1 - 252 / 384), BD / 2 + 0.002), r = Math.abs(P(0.02, 0, BD / 2).x - P(0, 0, BD / 2).x);
    if (f >= 912) eyes(g, fp, r, f >= 917 && f < 990 ? 1 : 0.2);
    if (f >= 994) {
      const lp = P(BW / 2 - 0.01, BH * (1 - 128 / 384), BD / 2 + 0.002), s = r * 2.2, k = clamp01((f - 994) / 16);
      g.save(); g.translate(lp.x + s * 0.15, lp.y + s * 0.15); g.rotate(-0.12); g.font = `${Math.round(s * 1.3)}px Archivo`; g.textBaseline = 'middle';
      const txt = '-ish'.slice(0, Math.max(1, Math.ceil(4 * k)));
      g.lineWidth = s * 0.25; g.lineJoin = 'round'; g.strokeStyle = '#ffffff'; g.strokeText(txt, 0, 0); g.fillStyle = '#d64545'; g.fillText(txt, 0, 0); g.restore();
    }
  }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
