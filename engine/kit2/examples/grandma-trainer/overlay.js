// Grandma Is My Personal Trainer — overlays: rep chips, Grandma's speech bubbles, the Fitnibz phone (one layer), ONE-HANDED stamp, captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Goal Presets → Bulking → Sort by: Calories → Perfect Bar Peanut Butter (340 cal, 17 g protein; Fitnibz DB, H-E-B)
const PB = 'Perfect Bar Peanut Butter';
const PHONE = {
  f0: 398, f1: 636, time: '7:15', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 422, filters: true, tab: 'Macros' }, { f: 458, sel: 'preset:Bulking' }, { f: 476, filters: false }, { f: 496, sort: 'Calories' },
    { f: 524, hi: PB }, { f: 540, sheet: true }, { f: 596, verdict: true }],
  taps: [{ f: 420, id: 'filters' }, { f: 456, id: 'preset:Bulking' }, { f: 474, id: 'done' }, { f: 494, id: 'sort:Calories' }, { f: 536, id: 'row:' + PB }],
  products: [
    { name: 'Rice Cakes, Lightly Salted', kind: 'rcake', a: '35 cal', b: '1g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: 'Banana', kind: 'banana', a: '105 cal', b: '1g protein', cal: 105, fails: ['preset:Bulking'] },
    { name: PB, kind: 'perfb', a: '340 cal', b: '17g protein', cal: 340 },
    { name: 'Chewy Granola Bar', kind: 'nvbar', a: '190 cal', b: '3g protein', cal: 190, fails: ['preset:Bulking'] },
  ],
  detail: { name: PB, kind: 'perfb', sub: '340 cal · 17g protein', extra: 'Peanut Butter · 2.5 oz', verdict: 'Meets every filter' },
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
/** speech bubble: lines of text centred at (x, y), tail pointing toward (tx, ty) */
function bubble(g, f, f0, f1, x, y, lines, tx, ty, size = 54) { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 7, 1.6)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 80, h = lines.length * size * 1.2 + 50;
  g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 9;
  g.beginPath(); g.moveTo(-30, h / 2 - 6); g.lineTo((tx - x) / k, (ty - y) / k); g.lineTo(30, h / 2 - 6); g.closePath(); g.fill(); g.stroke();
  rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-26, h / 2 - 4); g.lineTo(26, h / 2 - 4); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.stroke();
  g.fillStyle = '#1f2937'; lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.2 + 4));
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 8, 146, 'BULKING', '#e8833a', 200, 74);
  if (st.shot === 2) { chip(g, f, 152, 218, 'REP 1', '#2f6fb3', 200, 74); chip(g, f, 221, 318, 'REP 2', '#2f6fb3', 200, 74);
    const gh = proj(st.actors[1].x, 1.75, st.actors[1].z);
    bubble(g, f, 180, 218, 640, 470, ['Did you eat', 'breakfast?'], gh.x - 30, gh.y - 70);
    bubble(g, f, 248, 316, 600, 470, ['Half a banana', 'is NOT breakfast.'], gh.x - 30, gh.y - 70, 52); }
  if (st.shot === 3) chip(g, f, 323, 392, 'REP 3', '#2f6fb3', 200, 74);
  if (st.shot === 4) phone(g, f, PHONE);
  if (st.shot === 5) chip(g, f, 653, 722, 'REP 4', '#2f6fb3', 200, 74);
  if (st.shot === 6) { chip(g, f, 728, 812, 'REP 5', '#2f6fb3', 200, 74); stamp(g, f, 815, 842, W / 2, 250, 'ONE-HANDED', { size: 88, fill: '#ffd84a', rot: -0.06 }); }
  captions(g, f);
}
