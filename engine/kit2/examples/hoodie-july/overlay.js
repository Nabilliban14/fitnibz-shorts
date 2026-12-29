// Hoodie in July — overlays: JULY banner + 98°F chip, HOODIE callout, sweat drops, 1 YEAR / TIMES ASKED stamps, a month of
// ticked workout days, rice-cake callouts, the Fitnibz phone (one layer), EVERY MORNING, HOODIE: OFF, captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp, callout, banner } from './ui.js';
import { drawPhone } from './phone.js';
import { MX, MZ, HX } from './story.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Goal Presets → Bulking → Sort by: Calories → Clif Builders Bar (280 cal, 20 g protein; Fitnibz DB)
const CB = 'Clif Builders Bar';
const PHONE = {
  f0: 418, f1: 696, time: '7:05', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 470, filters: true, tab: 'Macros' }, { f: 505, sel: 'preset:Bulking' }, { f: 524, filters: false }, { f: 546, sort: 'Calories' },
    { f: 576, hi: CB }, { f: 600, sheet: true }, { f: 648, verdict: true }],
  taps: [{ f: 468, id: 'filters' }, { f: 503, id: 'preset:Bulking' }, { f: 522, id: 'done' }, { f: 544, id: 'sort:Calories' }, { f: 596, id: 'row:' + CB }],
  products: [
    { name: 'Rice Cakes, Butter Popcorn', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: 'Eggo Protein Waffles', kind: 'kwaffle', a: '180 cal', b: '10g protein', cal: 180 },
    { name: CB, kind: 'clifb', a: '280 cal', b: '20g protein', cal: 280 },
    { name: 'Clif Builders Minis', kind: 'clifb', a: '140 cal', b: '10g protein', cal: 140 },
  ],
  detail: { name: CB, kind: 'clifb', sub: '280 cal · 20g protein', extra: 'Chocolate · 2.4 oz bar', verdict: 'Meets every filter' },
};
export const PH = { cx: 330, top: 96, s: 0.78 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
// sweat drops beside Marcus's head (never on the face): little blue teardrops that slide down and fade, alternating sides
function sweat(g, f, head, r) { for (let i = 0; i < 3; i++) { const L = (f + i * 13) % 39; const side = i % 2 ? 1 : -1, x = head.x + side * r * (1.05 + 0.1 * i), y = head.y - r * 0.4 + L * 2.2;
  g.save(); g.globalAlpha = clamp01(L / 4) * clamp01((39 - L) / 8); g.translate(x, y); g.fillStyle = '#7cc7f2'; g.strokeStyle = PLUM; g.lineWidth = 4;
  g.beginPath(); g.moveTo(0, -18); g.quadraticCurveTo(12, 2, 0, 10); g.quadraticCurveTo(-12, 2, 0, -18); g.fill(); g.stroke(); g.restore(); } }
// a month of workout days, every one ticked
function calendar(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 8, 1.4)), out = clamp01((f1 - f) / 5);
  const cw = 560, ch = 340, x = W / 2, y = 280; g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 10; rr(g, -cw / 2, -ch / 2, cw, ch, 34); g.fill(); g.stroke();
  g.fillStyle = '#e8483f'; rr(g, -cw / 2 + 5, -ch / 2 + 5, cw - 10, 84, 30); g.fill(); g.fillStyle = '#fff'; g.font = '52px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WORKOUTS', 0, -ch / 2 + 50);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { const i = r * 6 + c, cx = -cw / 2 + 64 + c * 86, cy = -ch / 2 + 128 + r * 56, on = f >= f0 + 4 + i * 1.2;
    g.fillStyle = '#f4f1ea'; rr(g, cx - 30, cy - 24, 60, 48, 10); g.fill(); g.lineWidth = 4; g.strokeStyle = '#c9c2d0'; g.stroke();
    if (on) { g.strokeStyle = '#2a9d8f'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx - 14, cy + 1); g.lineTo(cx - 3, cy + 12); g.lineTo(cx + 16, cy - 12); g.stroke(); } }
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const mh = st.set === 'gym' ? proj(MX, 1.74, MZ) : proj(HX, 1.43, -0.62), mr = Math.abs(proj(MX + 0.18, 1.74, MZ).x - proj(MX, 1.74, MZ).x);
  if (st.shot === 1) { chip(g, f, 6, 107, 'JULY', '#e8833a', 220, 84); chip(g, f, 26, 107, '98°F', '#e8483f', 400, 62, 0.04);
    callout(g, f, 68, 107, proj(MX + 0.2, 1.22, MZ), 'HOODIE', { dx: 110, dy: 250, size: 58, accent: '#8a93a3' }); }
  if ((st.shot === 1 && f > 60) || st.shot === 2 || st.shot === 3 || st.shot === 7) sweat(g, f, mh, mr);
  if (st.shot === 2) { chip(g, f, 114, 165, '1 YEAR OF LIFTING', '#2f6fb3', 230, 66); chip(g, f, 188, 229, 'TIMES ASKED: 0', '#e8833a', 250, 78, -0.05); }
  if (st.shot === 3) calendar(g, f, 233, 287);
  if (st.shot === 4) { chip(g, f, 290, 340, 'BREAKFAST', '#e8833a', 230, 76);
    callout(g, f, 332, 366, proj(HX, 0.82, -0.18), '1 RICE CAKE', { dx: 250, dy: -90, size: 56 });
    callout(g, f, 368, 411, proj(HX, 0.82, -0.18), '35 CAL', { dx: 250, dy: -90, size: 72, accent: '#e8483f' }); }
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) chip(g, f, 712, 772, 'EVERY MORNING', '#2a9d8f', 230, 74);
  if (st.shot === 7) chip(g, f, 786, 822, 'TIMES ASKED: 0', '#e8833a', 250, 78, -0.05);
  if (st.shot === 8) { chip(g, f, 834, 870, 'HOODIE: OFF', '#2a9d8f', 280, 84, -0.05);
    chip(g, f, 872, 914, 'IT WAS 98°F', '#e8483f', 300, 74); }
  captions(g, f);
}
