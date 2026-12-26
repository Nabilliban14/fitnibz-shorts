import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { RX, RZ } from './story.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Goal Presets → Bulking → Sort by: Calories → MET-Rx Big 100 Peanut Butter Pretzel (410 cal, 30 g protein)
const MX = 'MET-Rx Big 100';
const PHONE = {
  f0: 470, f1: 738, time: '4:20', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 494, filters: true, tab: 'Macros' }, { f: 530, sel: 'preset:Bulking' }, { f: 548, filters: false }, { f: 568, sort: 'Calories' },
    { f: 598, hi: MX }, { f: 614, sheet: true }, { f: 630, verdict: true }],
  taps: [{ f: 492, id: 'filters' }, { f: 528, id: 'preset:Bulking' }, { f: 546, id: 'done' }, { f: 566, id: 'sort:Calories' }, { f: 610, id: 'row:' + MX }],
  products: [
    { name: 'Rice Cakes, Lightly Salted', kind: 'rcake', a: '35 cal', b: '1g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: 'Perfect Bar Peanut Butter', kind: 'perfb', a: '340 cal', b: '17g protein', cal: 340 },
    { name: MX, kind: 'metrx', a: '410 cal', b: '30g protein', cal: 410 },
    { name: 'Quest Protein Chips', kind: 'qchip2', a: '140 cal', b: '19g protein', cal: 140, fails: ['preset:Bulking'] },
  ],
  detail: { name: MX, kind: 'metrx', sub: '410 cal · 30g protein', extra: 'Goal: Bulking ✓', verdict: 'Meets every filter' },
};
export const PH = { cx: 330, top: 96, s: 0.78 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 8, 112, 'BULKING', '#e8833a', 200, 74);
  if (st.shot === 2) chip(g, f, 160, 200, 'IN BULK', '#2f6fb3', 200, 74);
  if (st.shot === 3) { const c = st.cart, p = proj(c[0] + 0.3, 0.74, c[1] + 0.12); callout(g, f, 258, 305, p, '35 CAL EACH', { dx: -60, dy: -300, size: 52, accent: '#e8483f' }); }
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) stamp(g, f, 830, 859, W / 2, 230, '48 PACK', { size: 110, fill: '#ffd84a', rot: -0.08 });
  captions(g, f);
}
