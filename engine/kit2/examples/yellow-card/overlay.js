import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { LX, LZ } from './story.js';
export { setWords };
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Goal Presets → Cutting → Sort by: Protein → Legendary Foods Mini Protein Donuts (240 cal, 19.7 g protein) → Westlake H-E-B, Aisle 6, B8, $2.98
const LG = 'Legendary Protein Donuts';
const PHONE = {
  f0: 476, f1: 795, time: '10:42', sortBar: true, basis: 'Per Serving',
  macroRows: [['Protein (g) per 100 cal', 0.4, 1.0], ['Calories per serving', 0, 0.5]],
  steps: [{ f: 500, filters: true, tab: 'Macros' }, { f: 534, sel: 'preset:Cutting' }, { f: 552, filters: false }, { f: 566, sort: 'Protein' },
    { f: 592, hi: LG }, { f: 610, sheet: true }, { f: 626, verdict: true }],
  taps: [{ f: 498, id: 'filters' }, { f: 532, id: 'preset:Cutting' }, { f: 550, id: 'done' }, { f: 564, id: 'sort:Protein' }, { f: 606, id: 'row:' + LG }],
  products: [
    { name: 'Glazed Donuts (dozen)', kind: 'kkdonut', a: '3g protein', b: '190 cal', protein: 3, fails: ['preset:Cutting'] },
    { name: "Entenmann's Mini Donuts", kind: 'entmini', a: '2g protein', b: '270 cal', protein: 2, fails: ['preset:Cutting'] },
    { name: LG, kind: 'legend', a: '20g protein', b: '240 cal', protein: 20 },
    { name: 'Chocolate Frosted Donut', kind: 'hhdonut', a: '4g protein', b: '300 cal', protein: 4, fails: ['preset:Cutting'] },
  ],
  detail: { name: LG, kind: 'legend', sub: '240 cal · 20g protein · 1g sugar', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter',
    store: { name: 'Westlake H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$2.98', aisle: 'Aisle 6, B8', hiF: 738 } },
};
export const PH = { cx: 750, top: 96, s: 0.78 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 74, rot = -0.03, cx = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(cx, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 8, 88, 'CUTTING', '#2a9d8f', 210, 74);
  if (st.shot === 2) chip(g, f, 94, 150, '24 DONUTS', '#f06ea9', 1180, 74);
  if (st.shot === 5) { stamp(g, f, 198, 222, W / 2, 230, 'TWEET!', { size: 110, fill: '#ffffff', rot: -0.1 }); chip(g, f, 226, 330, 'LILY, AGE 8', '#2a9d8f', 210, 64); chip(g, f, 296, 330, 'PLAYS SOCCER', '#3b3f52', 330, 54, 0.03); stamp(g, f, 338, 360, W / 2, 230, 'YELLOW CARD', { size: 86, fill: '#ffd400', rot: -0.08 }); }
  if (st.shot === 8) phone(g, f, PHONE);
  if (st.shot === 11 && f > 862) chip(g, f, 864, 880, 'GUTTER BALL', '#3b3f52', 1580, 70);
  if (st.shot === 12) stamp(g, f, 888, 939, W / 2, 230, 'RED CARD', { size: 110, fill: '#e0262b', rot: -0.08 });
  captions(g, f);
}
