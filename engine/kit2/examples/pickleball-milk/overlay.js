// Pickleball Milk — overlays: BULKING / 3 HOURS chips, the milk-box numbers card, TINY STRAW pill, "RECOVERY" chip, the Fitnibz phone
// (one layer), STILL CHOCOLATE pill, 5× PROTEIN stamp + 8g → 42g card, DORIS, 71 chip, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// Real DB numbers (PlanetScale read-only, Jan 1): a2 Milk Hershey's 2% chocolate milk box 8 oz (id 116056, H-E-B 9718031) 150 cal / 8 g;
// fairlife Yup! 1% chocolate 14 oz (352107513) 230 / 16; Core Power 26g chocolate 14 fl oz (352128480) 170 / 26;
// Core Power Elite Chocolate 14 fl oz (352142947, Walmart 51236581) 230 / 42. No store price rows for the Elite chocolate → no store row.
const CPE = 'Core Power Elite Choc';
const PHONE = {
  f0: 428, f1: 726, time: '5:48', sortBar: true, basis: 'Per Serving', search: { a: 446, b: 466, text: 'chocolate milk' },
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 478, filters: true, tab: 'Macros' }, { f: 512, sel: 'preset:Bulking' }, { f: 530, filters: false }, { f: 552, sort: 'Protein' },
    { f: 580, hi: CPE }, { f: 594, sheet: true }, { f: 650, verdict: true }],
  taps: [{ f: 442, id: 'search' }, { f: 476, id: 'filters' }, { f: 490, id: 'tab:Macros' }, { f: 510, id: 'preset:Bulking' }, { f: 528, id: 'done' }, { f: 550, id: 'sort:Protein' }, { f: 590, id: 'row:' + CPE }],
  products: [
    { name: "Hershey's Choc Milk Box", kind: 'mbox', a: '150 cal', b: '8g protein', cal: 150, protein: 8, from: 467 },
    { name: 'fairlife Yup! Chocolate', kind: 'yup', a: '230 cal', b: '16g protein', cal: 230, protein: 16, from: 467 },
    { name: 'Core Power Chocolate', kind: 'cp26', a: '170 cal', b: '26g protein', cal: 170, protein: 26, from: 467 },
    { name: CPE, kind: 'cpe', a: '230 cal', b: '42g protein', cal: 230, protein: 42, from: 467 },
  ],
  detail: { name: 'Core Power Elite Chocolate', kind: 'cpe', sub: '230 cal · 42g protein', extra: '1 bottle · 14 fl oz (414 mL)', verdict: 'Meets every filter' },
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
  if (st.shot === 1) { chip(g, f, 17, 140, 'BULKING', '#e8833a', 300, 76); chip(g, f, 78, 140, '3 HOURS', '#2f6fb3', 1640, 66, 0.03); }
  if (st.shot === 2) { chip(g, f, 168, 228, "KIDS' MILK BOX", '#8a5a36', 1640, 64);
    numbers(g, f, 231, 313, 274, 1650, 'CHOCOLATE MILK BOX', '150 CAL', '8g PROTEIN', '#8a5a36'); }
  if (st.shot === 3 && st.sipPt) { const p = proj(st.sipPt[0] + 0.03, st.sipPt[1] - 0.01, st.sipPt[2]); pill(g, f, 328, 352, p, 'TINY STRAW', 760, 1620, 54, '#e8483f');
    chip(g, f, 384, 420, '"RECOVERY"', '#2a9d8f', 300, 80); }
  if (st.shot === 4) phone(g, f, PHONE);
  if (st.shot === 5 && st.held) { chip(g, f, 746, 790, 'STILL CHOCOLATE', '#8a5a36', 1640, 60);
    stamp(g, f, 780, 837, W / 2, 330, '5× PROTEIN', { size: 96, fill: '#ffffff', box: '#e0559a' });
    numbers(g, f, 792, 837, 800, 1660, 'PROTEIN', '8g', '42g', '#e0559a', ' → '); }
  if (st.shot === 7) chip(g, f, 912, 948, 'DORIS, 71', '#7b4bb3', 300, 84);
  captions(g, f);
}
