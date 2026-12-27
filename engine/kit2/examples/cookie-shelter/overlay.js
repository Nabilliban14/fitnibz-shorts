import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
const WM = new Image(); WM.src = 'assets/walmart.png';
export const fontsReady = Promise.all([uiFonts, WM.decode()]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Filters → Macros → Goal Presets: Cutting → Sort by: Protein → Atkins Protein Cookie (DB: Atkins Soft & Chewy Protein Cookie, 190 cal, 10 g protein, 1 g sugar; Walmart)
const AK = 'Atkins Protein Cookie';
const PHONE = {
  f0: 446, f1: 712, time: '9:14', sortBar: true, basis: 'Per Serving',
  macroRows: [['Protein (g) per 100 cal', 0.4, 1.0], ['Calories per serving', 0, 0.5]],
  steps: [{ f: 476, filters: true, tab: 'Macros' }, { f: 534, sel: 'preset:Cutting' }, { f: 550, filters: false }, { f: 566, sort: 'Protein' },
    { f: 598, hi: AK }, { f: 624, sheet: true }, { f: 684, verdict: true }],
  taps: [{ f: 474, id: 'filters' }, { f: 532, id: 'preset:Cutting' }, { f: 548, id: 'done' }, { f: 564, id: 'sort:Protein' }, { f: 620, id: 'row:' + AK }],
  products: [
    { name: 'Iced Sugar Cookies', kind: 'sugartin', a: '1g protein', b: '160 cal', protein: 1, fails: ['preset:Cutting'] },
    { name: "Lenny & Larry's Cookie", kind: 'llcookie', a: '8g protein', b: '220 cal', protein: 8, fails: ['preset:Cutting'] },
    { name: AK, kind: 'atkcookie', a: '10g protein', b: '190 cal', protein: 10 },
    { name: 'Butter Shortbread', kind: 'shortb', a: '2g protein', b: '140 cal', protein: 2, fails: ['preset:Cutting'] },
  ],
  detail: { name: AK, kind: 'atkcookie', sub: '190 cal · 10g protein · 1g sugar', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
export const PH = { cx: 305, top: 96, s: 0.74 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** drifting dust motes in the fruitcake shot */
function dust(g, f) { g.save(); for (let i = 0; i < 26; i++) { const x = (i * 211 + f * (0.6 + (i % 5) * 0.2)) % 880 + 100, y = 500 + ((i * 337) % 700) + 30 * Math.sin(f / 30 + i);
  g.globalAlpha = 0.35 + 0.25 * Math.sin(f / 12 + i); g.fillStyle = '#fff6dc'; g.beginPath(); g.arc(x, y, 3 + (i % 3), 0, 7); g.fill(); } g.restore(); }
export function drawOverlay(g, f, st) {
  if (st.shot === 1) chip(g, f, 6, 90, 'DEC 28', '#c0392b', 200, 74);
  if (st.shot === 4) { chip(g, f, 296, 358, '4 DAYS OLD', '#4f8fd6', 200, 64, -0.03); chip(g, f, 330, 358, 'GOOD WITH KIDS ✓', '#2a9d8f', 340, 58, 0.03); }
  if (st.shot === 5) chip(g, f, 378, 439, 'CUTTING', '#e8833a', 200, 72);
  if (st.shot === 6) phone(g, f, PHONE);
  if (st.shot === 8) { dust(g, f); chip(g, f, 782, 862, 'LONGEST RESIDENT', '#5a2e1a', 200, 60); if (f >= 866) stamp(g, f, 866, 903, W / 2, 260, 'SINCE 2019', { size: 110, fill: '#ffd84a', rot: -0.07 }); }
  captions(g, f);
}
