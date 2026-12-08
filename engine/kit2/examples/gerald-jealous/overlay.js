import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, wiggle } from './ui.js';
import { drawPhone } from './phone.js';
import { JAR, CANS } from './world.js';
import { PX, PZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 388, f1: 720, time: '10:12', sortBar: true, basis: 'Per Serving',
  health: ['Heart', 'Diabetes', 'PCOS', 'Weight Loss', 'Gut', 'Acid Reflux', 'IBD'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Sodium', 'Probiotic', 'Prebiotic', 'Fermented', 'High Satiety'],
  steps: [{ f: 420, filters: true, tab: 'Health' }, { f: 476, sel: 'health:Gut' }, { f: 502, tab: 'Tags' }, { f: 529, sel: 'attr:Prebiotic' }, { f: 548, filters: false },
    { f: 566, hi: 'Olipop Cream Soda' }, { f: 600, sheet: true }, { f: 676, verdict: true }],
  taps: [{ f: 418, id: 'filters' }, { f: 474, id: 'health:Gut' }, { f: 500, id: 'tab:Tags' }, { f: 527, id: 'attr:Prebiotic' }, { f: 546, id: 'done' }, { f: 598, id: 'row:Olipop Cream Soda' }],
  products: [
    { name: 'Coca-Cola Classic', kind: 'cola', a: '39g sugar', b: '140 cal', fails: ['attr:Prebiotic'] },
    { name: 'Sprite', kind: 'sprite', a: '38g sugar', b: '140 cal', fails: ['health:Gut'] },
    { name: 'Olipop Cream Soda', kind: 'olipop', a: '9g fiber', b: '3g sugar · 50 cal' },
    { name: 'poppi Raspberry Rose', kind: 'poppi', a: '3g fiber', b: '5g sugar · 30 cal' },
  ],
  detail: { name: 'Olipop Cream Soda', kind: 'olipop', sub: '50 cal · 3g sugar · 9g fiber', extra: 'Gut ✓   Prebiotic ✓', verdict: 'Meets every filter' },
};
/** Gerald's eyes on the jar: lid 0 open .. 0.6 narrowed; jealous = green-tinged + slanted brows */
function jarEyes(g, proj, f, lid, lookX, jealous = 0) {
  const c = proj(JAR[0], JAR[1] + 0.19, JAR[2] + 0.145), t = proj(JAR[0], JAR[1] + 0.24, JAR[2] + 0.145);
  const r = Math.max(10, Math.abs(c.y - t.y) * 0.62), blink = (f + 11) % 80 < 4;
  for (const d of [-1, 1]) {
    const ex = c.x + d * r * 1.2;
    g.lineWidth = Math.max(2, r * 0.2); g.strokeStyle = PLUM;
    if (blink) { g.beginPath(); g.moveTo(ex - r, c.y); g.lineTo(ex + r, c.y); g.stroke(); continue; }
    g.fillStyle = jealous ? `rgb(${255 - 40 * jealous},255,${255 - 60 * jealous})` : '#fff'; g.beginPath(); g.arc(ex, c.y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(ex + lookX * r * 0.45, c.y + r * 0.15, r * 0.45, 0, 7); g.fill();
    if (lid > 0) { g.save(); g.beginPath(); g.arc(ex, c.y, r, 0, 7); g.clip(); g.fillStyle = '#e0a24a'; g.fillRect(ex - r, c.y - r, 2 * r, 2 * r * lid); g.restore();
      g.beginPath(); g.moveTo(ex - r, c.y - r + 2 * r * lid); g.lineTo(ex + r, c.y - r + 2 * r * lid); g.stroke(); g.beginPath(); g.arc(ex, c.y, r, 0, 7); g.stroke(); }
    if (jealous) { g.lineWidth = r * 0.3; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - d * r * 0.9, c.y - r * 1.25); g.lineTo(ex + d * r * 0.8, c.y - r * 1.55 + r * 0.4 * jealous); g.stroke(); }
  }
}
function bubbles(g, p, f, f0, n = 10) {
  if (f < f0) return;
  for (let i = 0; i < n; i++) { const L = (f - f0 + i * 5) % 30, a = 1 - L / 30, x = p.x + 30 * Math.sin(i * 2.1 + L * 0.2), y = p.y - L * 7;
    g.globalAlpha = a; g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 8 + (i % 3) * 3, 0, 7); g.fill(); g.stroke(); }
  g.globalAlpha = 1;
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) banner(g, f, 8, 150, 'GUT HEALTH', { y: 330, size: 90, bg: '#2a9d8f' });
  if (st.shot === 2) { [157, 171, 183].forEach((t, i) => { if (f >= t) stamp(g, f, t, 211, W / 2 + (i - 1) * 250, 360, String(i + 1), { size: 150, fill: '#ffffff', box: '#d63a3a' }); }); if (f >= 185) stamp(g, f, 185, 211, W / 2, 560, 'A DAY', { size: 90, fill: '#ffd84a' }); }
  if (st.shot === 3) { callout(g, f, 216, 290, proj(PX + 0.2, 1.12 - 0.04, PZ + 0.05), '39g SUGAR', { dx: 200, dy: -330, col: '#ffffff', size: 64 }); if (f >= 265) stamp(g, f, 265, 290, W / 2, 1150, 'EACH', { size: 110, fill: '#ffffff', box: '#d63a3a' }); }
  if (st.shot === 4) { const lid = 0.15 + 0.4 * smooth((f - 345) / 10); jarEyes(g, proj, f, lid, f < 330 ? 0 : f < 355 ? 0.8 : 0.8 * Math.cos((f - 355) / 5)); if (f >= 355) wiggle(g, f, proj(JAR[0], JAR[1] + 0.2, JAR[2] + 0.14).x, proj(JAR[0], JAR[1] + 0.2, JAR[2] + 0.14).y, 230, 8); if (f >= 296) stamp(g, f, 296, 380, W / 2, 360, 'GERALD', { size: 110, fill: '#f0b860' }); }
  if (st.shot === 1 || st.shot === 3 || st.shot === 5 || st.shot === 6) jarEyes(g, proj, f, st.shot === 6 ? 0.45 : 0.3, 0.9);
  if (st.shot === 6) { const hp = proj(-2.0 + 0.17, 1.1, PZ + 0.05); if (f >= 757 && f < 800) bubbles(g, { x: hp.x, y: hp.y - 40 }, f, 757); if (f >= 787 && f < 825) stamp(g, f, 787, 825, W / 2, 360, 'SAME CAN', { size: 90, fill: '#ffffff', box: '#3fb3a3' }); if (f >= 827 && f < 842) wiggle(g, f, hp.x, hp.y - 60, 60, 7); }
  if (st.shot === 7) { jarEyes(g, proj, f, 0.35 + 0.1 * smooth((f - 934) / 8), 1, smooth((f - 934) / 10)); if (f >= 880) stamp(g, f, 880, 930, W / 2, 330, 'THRILLED', { size: 100, fill: '#ffd84a' }); if (f >= 962) stamp(g, f, 962, 986, W / 2, 330, 'JEALOUS', { size: 120, fill: '#c6f0a0' }); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
