// Breakfast at the Bus Stop — overlays: BULKING + 7:42 AM chips, oatmeal callouts on the cup, EMPTY, 10:00 AM + growl lines,
// the Fitnibz phone (one layer), NEXT MORNING, the new cup's numbers, BUS: LATE, captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { NX, NZ, DX, DZ } from './story.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Goal Presets → Bulking → Sort by: Calories → Quaker High Protein Oatmeal (300 cal, 22 g protein; Fitnibz DB)
const QH = 'Quaker High Protein Oatmeal';
const PHONE = {
  f0: 420, f1: 702, time: '10:02', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 472, filters: true, tab: 'Macros' }, { f: 503, sel: 'preset:Bulking' }, { f: 521, filters: false }, { f: 542, sort: 'Calories' },
    { f: 570, hi: QH }, { f: 594, sheet: true }, { f: 655, verdict: true }],
  taps: [{ f: 470, id: 'filters' }, { f: 501, id: 'preset:Bulking' }, { f: 519, id: 'done' }, { f: 540, id: 'sort:Calories' }, { f: 590, id: 'row:' + QH }],
  products: [
    { name: 'Quaker Instant Oatmeal, Original', kind: 'oatpk', a: '100 cal', b: '4g protein', cal: 100, fails: ['preset:Bulking'] },
    { name: 'Quaker Oatmeal Cup, Original', kind: 'oatcup', a: '160 cal', b: '5g protein', cal: 160, fails: ['preset:Bulking'] },
    { name: 'Quaker Protein Oatmeal, Banana Nut', kind: 'oatbn', a: '240 cal', b: '10g protein', cal: 240 },
    { name: QH, kind: 'oathp', a: '300 cal', b: '22g protein', cal: 300 },
  ],
  detail: { name: QH, kind: 'oathp', sub: '300 cal · 22g protein', extra: 'Blueberries & Cream · 1 packet', verdict: 'Meets every filter' },
};
export const PH = { cx: 300, top: 96, s: 0.72 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
// stomach growl: three little zig-zag arcs beside the belly (never on the face)
function growl(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = a; g.strokeStyle = PLUM; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const side of [-1, 1]) for (let i = 0; i < 2; i++) { const r = 70 + i * 34 + 6 * Math.sin((f - f0) / 2.5 + i); g.beginPath();
    for (let j = 0; j <= 6; j++) { const t = -0.55 + j * 0.18, x = p.x + side * r * Math.cos(t), y = p.y + r * Math.sin(t) + (j % 2 ? 7 : -7); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const cupP = st.cup ? proj(st.cup.p[0], st.cup.p[1] + 0.06, st.cup.p[2]) : st.cup2 ? proj(st.cup2.p[0], st.cup2.p[1] + 0.06, st.cup2.p[2]) : null;
  if (st.shot === 1) { chip(g, f, 6, 112, 'BULKING', '#e8833a', 200, 76); chip(g, f, 22, 112, '7:42 AM', '#2f6fb3', 370, 60, 0.03); }
  if (st.shot === 2 && cupP) { callout(g, f, 116, 180, cupP, '1 PACKET PLAIN OATMEAL', { dx: 150, dy: -70, size: 42 });
    callout(g, f, 182, 260, cupP, '100 CAL · 4g PROTEIN', { dx: 150, dy: -70, size: 50, accent: '#e8483f' }); }
  if (st.shot === 3 && cupP) callout(g, f, 314, 344, cupP, 'EMPTY', { dx: -230, dy: 140, size: 62, accent: '#e8483f' });
  if (st.shot === 4) { chip(g, f, 356, 413, '10:00 AM', '#2f6fb3', 210, 70, -0.03, 330); chip(g, f, 386, 413, 'STARVING', '#e8483f', 1150, 64, 0.04);
    growl(g, f, 380, 410, proj(DX, 1.12, DZ)); }
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) { chip(g, f, 716, 775, 'NEXT MORNING', '#2a9d8f', 200, 70);
    if (cupP) callout(g, f, 744, 775, cupP, '300 CAL · 22g PROTEIN', { dx: 150, dy: -70, size: 48, accent: '#2a9d8f' }); }
  if (st.shot === 7) chip(g, f, 804, 844, 'BUS: LATE', '#e8833a', 220, 76, -0.04);
  captions(g, f);
}
