// Bulking on a Twelve-Hour Shift — overlays: chips, shift chip, phone (Bulking preset + Sort by Calories), countdown cards, HOUR 12, calorie counter, twist stamp.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, timestamp, sparkle } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
import { BANANA } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 224, f1: 426, time: '1:15', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories (kcal) per 100 g', 0.45, 0.95], ['Protein (g) per 100 g', 0.25, 0.9]],
  steps: [{ f: 264, filters: true, tab: 'Macros' }, { f: 301, sel: 'preset:Bulking' }, { f: 320, filters: false }, { f: 342, sort: 'Calories' },
    { f: 376, hi: "Lenny & Larry's Cookie" }, { f: 394, hi: 'Clif Builders Bar' }, { f: 412, hi: "Jack Link's Jerky" }],
  taps: [{ f: 262, id: 'filters' }, { f: 299, id: 'preset:Bulking' }, { f: 318, id: 'done' }, { f: 340, id: 'sort:Calories' }],
  products: [
    { name: 'Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: "Jack Link's Jerky", kind: 'jerky', a: '80 cal', b: '12g protein', cal: 80 },
    { name: 'Fiber One 70 Calorie Bar', kind: 'fbar', a: '70 cal', b: '2g protein', cal: 70, fails: ['preset:Bulking'] },
    { name: 'Clif Builders Bar', kind: 'clif', a: '290 cal', b: '20g protein', cal: 290 },
    { name: "Lenny & Larry's Cookie", kind: 'cookie', a: '440 cal', b: '16g protein', cal: 440 },
  ],
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** countdown card: "#n" disc, product icon, short name, numbers */
function countCard(g, f, f0, f1, n, kind, name, line) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 330); g.scale(k, k); g.rotate(-0.025);
  g.fillStyle = '#ffffff'; rr(g, -430, -120, 860, 240, 44); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#e8833a'; g.beginPath(); g.arc(-330, 0, 78, 0, 7); g.fill(); g.lineWidth = 8; g.stroke();
  g.fillStyle = '#fff'; g.font = '84px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), -330, 6);
  productIcon(g, kind, -185, 0, 1.55);
  g.textAlign = 'left'; g.fillStyle = PLUM; let fs = 52; g.font = fs + 'px Archivo'; while (g.measureText(name).width > 500 && fs > 30) { fs -= 2; g.font = fs + 'px Archivo'; } g.fillText(name, -110, -36);
  g.fillStyle = '#c2410c'; g.font = '700 40px Manrope'; g.fillText(line, -110, 42);
  g.restore(); }
/** calorie counter pill that counts up */
function counter(g, f, f0, f1, to) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5), v = Math.round(to * smooth((f - f0) / 16));
  g.save(); g.globalAlpha = out; g.translate(W / 2, 1190); g.scale(k, k); g.rotate(-0.05); g.font = '96px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const t = '+' + v + ' CAL', w = g.measureText('+810 CAL').width + 90; g.fillStyle = '#e8833a'; rr(g, -w / 2, -76, w, 152, 76); g.fill(); g.lineWidth = 12; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 14; g.lineJoin = 'round'; g.strokeText(t, 0, 6); g.fillStyle = '#fff'; g.fillText(t, 0, 6); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 8, 58, 'NURSE', '#2f7fd8'); banner(g, f, 62, 92, 'BULKING', { y: 330, size: 110, bg: '#e8833a' }); }
  if (st.shot === 2) { chip(g, f, 116, 162, 'SHIFT: 7 AM – 7 PM', '#3b3f52', 330, 66); if (f >= 164) stamp(g, f, 164, 218, W / 2, 330, '0 LUNCH BREAKS', { size: 92, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 3 && f < 228) chip(g, f, 219, 228, 'FITNIBZ', '#ea580c');
  countCard(g, f, 446, 590, 1, 'clif', 'Clif Builders Bar', '290 cal · 20g protein');
  countCard(g, f, 598, 694, 2, 'cookie', "Lenny & Larry's Cookie", '440 cal · 16g protein');
  countCard(g, f, 702, 764, 3, 'jerky', "Jack Link's Jerky", '80 cal · 12g protein');
  if (st.shot === 7 || st.shot === 8) { timestamp(g, f, [[770, 902, 'HOUR 12', '7:00 PM']]); counter(g, f, 836, 902, 810); }
  if (st.shot === 9) {
    if (f >= 911 && f < 950) { const p = proj(100.75, 0.95, -1.25); for (let i = 0; i < 5; i++) { const a = f * 0.08 + i * 1.26; sparkle(g, p.x + Math.cos(a) * 250, p.y - 80 + Math.sin(a) * 120, 22 + 6 * Math.sin(f * 0.3 + i)); } }
    if (f >= 958) callout(g, f, 958, 1006, proj(...BANANA), 'LAST BANANA', { dx: -170, dy: -230, size: 50, accent: '#ffd84a' });
    if (f >= 972) stamp(g, f, 972, 1006, W / 2, 250, 'OUT-STOCKED', { size: 104, fill: '#ffffff', box: '#e8833a' });
  }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
