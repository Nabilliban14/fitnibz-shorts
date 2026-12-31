// Night Guard Ramen — overlays: BULKING chip, flashlight beam, 10:00 PM / 12:00 AM chips, the old numbers card, growl, painting
// sparkle, the Fitnibz phone (one layer), SAME KETTLE / SAME SLURP pills, ×4 PROTEIN + 7g → 28g card, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { WX, WZ, GX, GZ, CUP0 } from './story.js';
import { PAINT, ARTZ, KET0, POD, kettlePose } from './world.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const IMMI = 'immi Ramen';
const PHONE = {
  f0: 405, f1: 672, time: '12:04', sortBar: true, basis: 'Per Serving', search: { a: 420, b: 436, text: 'ramen' },
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 452, filters: true, tab: 'Macros' }, { f: 493, sel: 'preset:Bulking' }, { f: 508, filters: false }, { f: 524, sort: 'Calories' },
    { f: 548, hi: IMMI }, { f: 560, sheet: true }, { f: 590, verdict: true }],
  taps: [{ f: 416, id: 'search' }, { f: 450, id: 'filters' }, { f: 472, id: 'tab:Macros' }, { f: 491, id: 'preset:Bulking' }, { f: 506, id: 'done' }, { f: 522, id: 'sort:Calories' }, { f: 556, id: 'row:' + IMMI }],
  // search "ramen" (Fitnibz DB rows, per serving); Sort by Calories puts immi (350 cal) on top
  products: [
    { name: 'Maruchan Ramen', kind: 'mpack', a: '190 cal', b: '4g protein', cal: 190, from: 437 },
    { name: 'Maruchan Instant Lunch', kind: 'noodle', a: '290 cal', b: '7g protein', cal: 290, from: 437 },
    { name: 'immi Ramen Cup', kind: 'immic', a: '300 cal', b: '18g protein', cal: 300, from: 437 },
    { name: IMMI, kind: 'immi', a: '350 cal', b: '28g protein', cal: 350, from: 437 },
  ],
  detail: { name: IMMI, kind: 'immi', sub: '350 cal · 28g protein', extra: '1 packet · 2.6 oz (68 g)', verdict: 'Meets every filter',
    store: { name: 'SoCo H-E-B', logo: HEB, addr: '2400 S Congress Ave', dist: '', price: '$3.27', aisle: 'Aisle 6, A13', hiF: 625 } },
};
const PH = { cx: 330, top: 96, s: 0.76 };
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
  g.restore(); }
function growl(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = a; g.strokeStyle = '#ffffff'; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const side of [-1, 1]) for (let i = 0; i < 2; i++) { const r = 95 + i * 34 + 6 * Math.sin((f - f0) / 2.5 + i); g.beginPath();
    for (let j = 0; j <= 6; j++) { const t = -0.55 + j * 0.18, x = p.x + side * r * Math.cos(t), y = p.y + r * Math.sin(t) + (j % 2 ? 7 : -7); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore(); }
// four-point sparkles around the painting (never on the face)
function sparkles(g, f, f0, f1, c, rx, ry) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 6) * clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = a; for (let i = 0; i < 7; i++) { const t = i * 0.9 + 0.3, x = c.x + rx * Math.cos(t), y = c.y + ry * Math.sin(t), s = 18 + 10 * Math.sin((f - f0) / 3 + i);
    g.fillStyle = '#fff3b0'; g.strokeStyle = PLUM; g.lineWidth = 4; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.28, y - s * 0.28); g.lineTo(x + s, y); g.lineTo(x + s * 0.28, y + s * 0.28); g.lineTo(x, y + s); g.lineTo(x - s * 0.28, y + s * 0.28); g.lineTo(x - s, y); g.lineTo(x - s * 0.28, y - s * 0.28); g.closePath(); g.fill(); g.stroke(); }
  g.restore(); }
function pill(g, f, f0, f1, p, text, x, y, size = 42, accent = '#3f8f4f') {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  if (p) { g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (x - p.x) * k, p.y + (y - h / 2 - p.y) * k); g.stroke();
    g.fillStyle = accent; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); }
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
// flashlight beam: soft cone from the lens to an ellipse on the floor
function beam(g, st, proj) { if (!st.beam) return; const a = proj(st.beam.from.x, st.beam.from.y, st.beam.from.z), b = proj(st.beam.to.x, 0.01, st.beam.to.z);
  const l = proj(st.beam.to.x - 0.28, 0.01, st.beam.to.z), r = proj(st.beam.to.x + 0.28, 0.01, st.beam.to.z), rx = Math.abs(r.x - l.x) / 2, ry = rx * 0.32;
  g.save(); g.globalCompositeOperation = 'lighter';
  const gr = g.createLinearGradient(a.x, a.y, b.x, b.y); gr.addColorStop(0, 'rgba(255,240,170,0.32)'); gr.addColorStop(1, 'rgba(255,240,170,0.08)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(a.x - 6, a.y); g.lineTo(b.x - rx, b.y); g.lineTo(b.x + rx, b.y); g.lineTo(a.x + 6, a.y); g.closePath(); g.fill();
  const rg = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, rx); rg.addColorStop(0, 'rgba(255,240,170,0.35)'); rg.addColorStop(1, 'rgba(255,240,170,0)');
  g.fillStyle = rg; g.beginPath(); g.ellipse(b.x, b.y, rx, ry, 0, 0, 7); g.fill(); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { beam(g, st, proj); chip(g, f, 6, 112, 'BULKING', '#e8833a', 300, 76); }
  if (st.shot === 2) chip(g, f, 116, 198, '10:00 PM', '#2f6fb3', 300, 62, 0.03, 270);
  if (st.shot === 3) numbers(g, f, 201, 296, 245, 1640, '1 RAMEN CUP', '290 CAL', '7g PROTEIN');
  if (st.shot === 4) { chip(g, f, 300, 400, '12:00 AM', '#6a3fb3', 300, 66, 0.03); growl(g, f, 338, 362, proj(GX, 1.02, GZ));
    const a = PAINT.bowl; sparkles(g, f, 372, 400, proj(a.x, a.y, ARTZ), 230, 200); }
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) { pill(g, f, 692, 752, null, 'SAME KETTLE', 740, 1570, 46, '#2f6fb3'); // no leader lines (review: read as a rod through the kettle)
    pill(g, f, 735, 752, null, 'SAME SLURP', 340, 1700, 46, '#e8833a'); }
  if (st.shot === 7) { stamp(g, f, 755, 804, W / 2, 1520, '×4 PROTEIN', { size: 84, fill: '#ffffff', box: '#e8833a' });
    numbers(g, f, 763, 804, 772, 1725, 'PER SERVING', '7g', '28g PROTEIN', '#e8833a', ' → '); }
  captions(g, f);
}
