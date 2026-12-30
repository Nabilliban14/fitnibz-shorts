// His Peanut Butter Is a Powder — overlays: BULKING chip, PB POWDER / 60 CAL callouts, ALL DAY, MOSTLY BREAD, the Fitnibz phone
// (one layer, left of Isaac), 3x THE CALORIES, THICK NOW, HEAVIER, captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { IX, IZ, CX, CZ } from './story.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Fitnibz: Filters → Macros → Goal Presets → Bulking → Done → Sort by: Calories → Jif Creamy Peanut Butter (190 cal, 7 g protein; Fitnibz DB)
const JIF = 'Jif Creamy Peanut Butter';
const PHONE = {
  f0: 410, f1: 772, time: '12:41', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 440, filters: true, tab: 'Macros' }, { f: 494, sel: 'preset:Bulking' }, { f: 514, filters: false }, { f: 534, sort: 'Calories' },
    { f: 562, hi: JIF }, { f: 592, sheet: true }, { f: 690, verdict: true }],
  taps: [{ f: 438, id: 'filters' }, { f: 492, id: 'preset:Bulking' }, { f: 512, id: 'done' }, { f: 532, id: 'sort:Calories' }, { f: 590, id: 'row:' + JIF }],
  products: [
    { name: 'PB2 Powdered Peanut Butter', kind: 'pb2', a: '60 cal', b: '6g protein', cal: 60, protein: 6, fails: ['preset:Bulking'] },
    { name: 'PB2 Cocoa Peanut Powder', kind: 'pb2c', a: '50 cal', b: '4g protein', cal: 50, protein: 4, fails: ['preset:Bulking'] },
    { name: "Justin's Honey PB Squeeze Pack", kind: 'justin', a: '190 cal', b: '6g protein', cal: 189, protein: 6 },
    { name: JIF, kind: 'jif', a: '190 cal', b: '7g protein', cal: 190, protein: 7 },
  ],
  detail: { name: JIF, kind: 'jif', sub: '190 cal · 7g protein', extra: '2 tbsp · 16 oz jar', verdict: 'Meets every filter' },
};
export const PH = { cx: 330, top: 110, s: 0.74 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 6, 100, 'BULKING', '#ea580c', 230, 80); callout(g, f, 62, 100, proj(IX + 0.14, 1.25, IZ), 'PB POWDER', { dx: -220, dy: 230, size: 52 }); }
  if (st.shot === 2) { callout(g, f, 136, 205, proj(IX + 0.14, 1.42, IZ), '2 TBSP PB2', { dx: 150, dy: 240, size: 54 });
    chip(g, f, 166, 205, '60 CAL', '#e8483f', 260, 90, -0.05); }
  if (st.shot === 3) chip(g, f, 222, 264, 'DELIVERIES ALL DAY', '#2f6fb3', 230, 64);
  if (st.shot === 4) { chip(g, f, 270, 330, 'LUNCH BREAK', '#2a9d8f', 230, 70);
    if (st.sandW) callout(g, f, 336, 378, proj(...st.sandW), 'MOSTLY BREAD', { dx: -300, dy: 150, size: 56, accent: '#e9c78a' }); }
  if (st.shot === 5) { phone(g, f, PHONE); chip(g, f, 716, 784, '3× THE CALORIES', '#ea580c', 1110, 44, -0.04, 360); }
  if (st.shot === 6) chip(g, f, 790, 836, 'THICK NOW', '#9a5a2a', 230, 76);
  if (st.shot === 7) chip(g, f, 868, 915, 'HEAVIER', '#e8483f', 260, 88, -0.05);
  captions(g, f);
}
