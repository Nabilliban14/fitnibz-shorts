// The Seagull Eats Better Than Him — overlays: BULKING / SATURDAY · SUNRISE chips, the diet-bread numbers card, "7:00 AM" chip,
// the Fitnibz phone (one layer), SAME TURKEY / SAME PIER pills + 90 → 220 CAL card, STILL NO FISH chip, KEEPER stamp, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const DKB = "Dave's Killer 21 Whole Grains";
// Real DB numbers (PlanetScale read-only, Jan 1): Sara Lee Delightful White Bread 15 oz (id 43993, H-E-B 4395003) 2 slices (43 g) = 90 cal, 5 g protein;
// Dave's Killer Bread 21 Whole Grains & Seeds 27 oz (id 32895, H-E-B 1964062) 1 slice (45 g) = 110 cal, 6 g protein → 2 slices 220 cal, 12 g;
// Dave's Killer Bread Thin Sliced 21 Whole Grain 60 / 3 per slice; Nature's Own Life 40 Calorie Honey Wheat 2 slices = 80 / 4.
// Brook Hollow H-E-B (San Antonio) $6.42, Aisle 1, A6.
const PHONE = {
  f0: 490, f1: 800, time: '7:12', sortBar: true, basis: 'Per Serving', search: { a: 506, b: 516, text: 'bread' },
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 530, filters: true, tab: 'Macros' }, { f: 570, sel: 'preset:Bulking' }, { f: 586, filters: false },
    { f: 596, hi: DKB }, { f: 606, sheet: true }, { f: 744, verdict: true }],
  taps: [{ f: 503, id: 'search' }, { f: 528, id: 'filters' }, { f: 542, id: 'tab:Macros' }, { f: 568, id: 'preset:Bulking' }, { f: 584, id: 'done' }, { f: 601, id: 'row:' + DKB }],
  products: [
    { name: 'Sara Lee Delightful White', kind: 'delight', a: '90 cal', b: '5g protein', cal: 90, from: 517 },
    { name: DKB, kind: 'dkb', a: '110 cal', b: '6g protein', cal: 110, from: 517 },
    { name: 'DKB Thin-Sliced 21 Grains', kind: 'dkbthin', a: '60 cal', b: '3g protein', cal: 60, from: 517 },
    { name: "Nature's Own Life Honey Wheat", kind: 'nolife', a: '80 cal', b: '4g protein', cal: 80, from: 517 },
  ],
  detail: { name: "Dave's Killer Bread 21 Whole Grains", kind: 'dkb', sub: '2 slices · 220 cal · 12g protein', extra: '1 slice (45 g) · 110 cal · 6g protein', verdict: 'Meets every filter',
    store: { name: 'Brook Hollow H-E-B', logo: HEB, addr: 'San Antonio', dist: '', price: '$6.42', aisle: 'Aisle 1, A6', hiF: 772 } },
};
const PH = { cx: 300, top: 90, s: 0.72 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function numbers(g, f, f0, f1, fB, y, head, a, b, accent = '#3f8f4f', sep = ' · ') {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 860, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '50px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; g.fillStyle = PLUM; const tw = g.measureText(a + sep + b).width;
  g.textAlign = 'left'; g.fillText(a, -tw / 2, 46);
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xa = -tw / 2 + g.measureText(a + sep).width; g.save(); g.translate(xa, 46); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(b, 0, 0); g.restore();
    g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(a).width, 46); }
  g.restore();
}
function pill(g, f, f0, f1, p, text, x, y, size = 42, accent = '#3f8f4f') {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (x - p.x) * k, p.y + (y - h / 2 * Math.sign(y - p.y) - p.y) * k); g.stroke();
  g.fillStyle = accent; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); g.lineWidth = 5; g.stroke();
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 6, 145, 'BULKING', '#e8833a', 330, 76); chip(g, f, 96, 145, 'SATURDAY · SUNRISE', '#d9557a', 1640, 62, 0.03); }
  if (st.shot === 2) { chip(g, f, 152, 226, 'DIET BREAD', '#2f6fb3', 1640, 70);
    numbers(g, f, 229, 338, 291, 1660, 'DIET BREAD · 2 SLICES', '90 CAL', '5g PROTEIN', '#2f6fb3'); }
  if (st.shot === 3) chip(g, f, 359, 392, '7:00 AM', '#e8833a', 330, 80);
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) { if (st.sandW) pill(g, f, 818, 870, proj(...st.sandW), 'SAME TURKEY', 330, 1560, 48, '#e8833a');
    pill(g, f, 842, 870, proj(0.98, 1.04, -1.2), 'SAME PIER', 770, 1560, 48, '#4f8fd6');
    numbers(g, f, 814, 870, 832, 1740, 'TWO SLICES OF BREAD', '90 cal', '220 CAL', '#3f8f4f', ' → '); }
  if (st.shot === 7) { chip(g, f, 875, 912, 'STILL NO FISH', '#3b3f52', 330, 72); stamp(g, f, 958, 982, W / 2, 1600, 'KEEPER ✓', { size: 110, fill: '#ffffff', box: '#3f8f4f' }); }
  captions(g, f);
}
