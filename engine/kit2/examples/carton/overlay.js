import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { HERO } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 386, f1: 664, time: '6:12', sortBar: false,
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Glycemic', 'Low Sodium', 'High Satiety', 'Plant Protein'],
  steps: [{ f: 420, filters: true, tab: 'Macros' }, { f: 436, tab: 'Health' }, { f: 458, sel: 'health:Prediabetes' }, { f: 488, tab: 'Tags' }, { f: 520, sel: 'attr:No Added Sugar' },
    { f: 542, filters: false }, { f: 556, hi: 'Breyers Carb Smart' }, { f: 574, sheet: true }, { f: 606, verdict: true }],
  taps: [{ f: 418, id: 'filters' }, { f: 434, id: 'tab:Health' }, { f: 456, id: 'health:Prediabetes' }, { f: 486, id: 'tab:Tags' }, { f: 518, id: 'attr:No Added Sugar' }, { f: 540, id: 'done' }, { f: 572, id: 'row:Breyers Carb Smart' }],
  products: [
    { name: "Blue Bell Cookies 'n Cream", kind: 'pintcc', a: '23g sugar', b: '240 cal', fails: ['health:Prediabetes'] },
    { name: 'Blue Bell Vanilla', kind: 'pint3', a: '24g sugar', b: '210 cal', fails: ['health:Prediabetes'] },
    { name: 'Enlightened Cookie Dough', kind: 'enl', a: '10g sugar', b: '6g added', fails: ['attr:No Added Sugar'] },
    { name: 'Breyers Carb Smart', kind: 'brey', a: '3g sugar', b: '0g added' },
    { name: 'Breyers Carb Smart Vanilla', kind: 'brey2', a: '4g sugar', b: '0g added' },
  ],
  detail: { name: 'Breyers Carb Smart', kind: 'brey', sub: 'Chocolate · 110 cal · 3g sugar', extra: '0g added sugar ✓', verdict: 'Meets every filter' },
};
function eyes(g, c, r, f, lookX = 0, seed = 0, sad = 0, love = 0) {
  const blink = (f + seed * 13) % 70 < 4;
  for (const d of [-1, 1]) {
    const ex = c.x + d * r * 1.15; g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = Math.max(2, r * 0.22);
    if (blink) { g.beginPath(); g.moveTo(ex - r, c.y); g.lineTo(ex + r, c.y); g.stroke(); continue; }
    g.beginPath(); g.arc(ex, c.y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(ex + lookX * r * 0.4, c.y + r * (0.1 + 0.25 * sad), r * 0.45, 0, 7); g.fill();
    if (sad > 0) { // droopy lid + sad brow (inner end up)
      g.save(); g.beginPath(); g.arc(ex, c.y, r, 0, 7); g.clip(); g.fillStyle = '#e6dccd'; g.fillRect(ex - r, c.y - r, 2 * r, r * 0.75 * sad); g.restore();
      g.beginPath(); g.arc(ex, c.y, r, 0, 7); g.stroke();
      g.lineCap = 'round'; g.lineWidth = r * 0.3; g.beginPath(); g.moveTo(ex - d * r * 0.95, c.y - r * 1.25); g.lineTo(ex + d * r * 0.75, c.y - r * (1.25 + 0.45 * sad)); g.stroke();
    }
  }
  if (love > 0) { g.save(); g.fillStyle = '#e0457b'; g.globalAlpha = love; const hx = c.x, hy = c.y - r * 2.6 - 10 * Math.sin(f * 0.15); g.beginPath(); g.moveTo(hx, hy + r * 0.6); g.bezierCurveTo(hx - r * 1.4, hy - r * 0.4, hx - r * 0.5, hy - r * 1.3, hx, hy - r * 0.5); g.bezierCurveTo(hx + r * 0.5, hy - r * 1.3, hx + r * 1.4, hy - r * 0.4, hx, hy + r * 0.6); g.fill(); g.restore(); }
}
const ccEyes = (g, proj, p, f, lookX, sad = 0, love = 0) => { const c = proj(p[0], p[1] + 0.1, p[2] + 0.075), t = proj(p[0], p[1] + 0.15, p[2] + 0.075); eyes(g, c, Math.max(9, Math.abs(c.y - t.y) * 0.42), f, lookX, 3, sad, love); };
function tear(g, proj, p, f, f0) {
  if (f < f0) return; const c = proj(p[0] + 0.03, p[1] + 0.07, p[2] + 0.08), t = proj(p[0], p[1] + 0.12, p[2] + 0.08), r = Math.abs(c.y - t.y) * 0.22;
  const y = c.y + Math.min(3 * r, (f - f0) * r * 0.12);
  g.save(); g.fillStyle = '#8fd0f2'; g.strokeStyle = PLUM; g.lineWidth = Math.max(2, r * 0.25); g.beginPath(); g.moveTo(c.x, y - r * 1.2); g.quadraticCurveTo(c.x + r, y, c.x, y + r * 0.6); g.quadraticCurveTo(c.x - r, y, c.x, y - r * 1.2); g.fill(); g.stroke(); g.restore();
}
export function drawOverlay(g, f, st, proj) {
  const cc = st.cc;
  if (st.shot === 1) banner(g, f, 8, 100, 'PREDIABETES', { y: 1180, size: 92, bg: '#4f8fd6' });
  if (st.shot === 2) { ccEyes(g, proj, cc, f, -0.7, 0, f > 140 ? clamp01((f - 140) / 8) : 0); if (f >= 145) stamp(g, f, 145, 207, W / 2, 330, 'OLD FRIEND', { size: 104, fill: '#ffffff', box: '#2a1630' }); }
  if (st.shot === 3 || st.shot === 4) ccEyes(g, proj, cc, f, -0.6, 0, st.shot === 4 ? 1 : 0);
  if (st.shot === 3 && f >= 238) callout(g, f, 238, 296, proj(cc[0], cc[1] + 0.12, cc[2] + 0.06), '23g SUGAR / SERVING', { dx: 110, dy: 330, col: '#ffd84a', txt: PLUM, size: 56, accent: '#e8483f' });
  if (st.shot === 4 && f >= 330) stamp(g, f, 330, 372, W / 2, 330, 'SERVING = WHOLE CARTON', { size: 56, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 6 && f >= 682) stamp(g, f, 682, 725, W / 2, 330, '3g SUGAR · 0 ADDED', { size: 76, fill: '#ffffff', box: '#6b3e22' });
  if (st.shot === 7) ccEyes(g, proj, cc, f, f < 750 ? -0.2 : -0.9);
  if (st.shot === 8) { ccEyes(g, proj, cc, f, -0.3, smooth((f - 798) / 10)); tear(g, proj, cc, f, 838);
    if (f >= 806 && f < 828) stamp(g, f, 806, 828, W / 2, 330, 'NOT MAD.', { size: 110, fill: '#ffffff', box: '#2a1630' });
    if (f >= 834) stamp(g, f, 834, 881, W / 2, 330, 'JUST DISAPPOINTED.', { size: 76, fill: '#ffd84a' }); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
