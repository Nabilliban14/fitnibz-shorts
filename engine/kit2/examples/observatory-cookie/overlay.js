// Faint Stars, Faint Snack — overlays: BULKING chip + 11:58 PM timestamp, the thin-cookie numbers card, SAME WITH HIS SNACK pill,
// the Fitnibz phone (one opaque sliding layer), NEXT NIGHT chip + PER SNACK 140 → 440 CAL card, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
// Product data (PlanetScale read-only, Jan 2): OREO Thins Chocolate Sandwich Cookies 9.2 oz (id 72604190, H-E-B 1910683) = 140 cal / 1 g protein per 4 cookies;
// Lenny & Larry's The Complete Cookie Chocolate Chip 4 oz (id 179858, H-E-B 1496910) = 440 cal / 16 g; Slaughter and Manchaca H-E-B (store 227): Aisle 3, A8, $2.28, in stock.
const LL = "Lenny & Larry's Cookie";
const PHONE = {
  f0: 442, f1: 832, time: '12:04', sortBar: true, basis: 'Per Serving', search: { a: 452, b: 466, text: 'cookies' },
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 490, filters: true, tab: 'Macros' }, { f: 532, sel: 'preset:Bulking' }, { f: 550, filters: false }, { f: 570, sort: 'Calories' },
    { f: 598, hi: LL }, { f: 618, sheet: true }, { f: 736, verdict: true }],
  taps: [{ f: 448, id: 'search' }, { f: 488, id: 'filters' }, { f: 502, id: 'tab:Macros' }, { f: 530, id: 'preset:Bulking' }, { f: 548, id: 'done' }, { f: 568, id: 'sort:Calories' }, { f: 612, id: 'row:' + LL }],
  products: [
    { name: 'Oreo Thins', kind: 'othn', a: '140 cal', b: '1g protein', cal: 140, protein: 1, from: 467 },
    { name: 'Chips Ahoy! Chewy', kind: 'ahoy', a: '140 cal', b: '1g protein', cal: 139, protein: 1, from: 467 },
    { name: 'Quest Protein Cookie', kind: 'qcookie', a: '240 cal', b: '15g protein', cal: 240, protein: 15, from: 467 },
    { name: LL, kind: 'llcc', a: '440 cal', b: '16g protein', cal: 440, protein: 16, from: 467 },
  ],
  detail: { name: "Lenny & Larry's Complete Cookie", kind: 'llcc', sub: '1 cookie · 440 cal · 16g protein', extra: 'Chocolate Chip · 4 oz', verdict: 'Meets every filter',
    store: { name: 'Slaughter and Manchaca H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$2.28', aisle: 'Aisle 3, A8', hiF: 788 } },
};
const PH = { cx: 285, top: 92, s: 0.64 };   // kept clear of Cyrus's head (right half)
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.drawImage(PH_OFF, 0, 0); }   // one opaque layer that slides in/out (no alpha fade: nothing ghosts through it)
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function numbers(g, f, f0, f1, fB, y, head, a, b, accent = '#e8833a', sep = ' · ') {
  if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 8, 2)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 860, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '50px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; g.fillStyle = PLUM; const tw = g.measureText(a + sep + b).width;
  g.textAlign = 'left'; g.fillText(a, -tw / 2, 46);
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xa = -tw / 2 + g.measureText(a + sep).width; g.save(); g.translate(xa, 46); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(b, 0, 0); g.restore();
    g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(a).width, 46); }
  g.restore(); }
function pill(g, f, f0, f1, text, x, y, size = 52) {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 70, h = size * 1.6;
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 4, 112, 'BULKING', '#e8833a', 1650, 76); timestamp(g, f, [[10, 112, '11:58', 'PM']], 150); }
  if (st.shot === 2) numbers(g, f, 172, 258, 212, 1680, '4 THIN COOKIES', '140 CAL', '1g PROTEIN', '#2f4fb3');
  if (st.shot === 4) pill(g, f, 404, 438, 'SAME WITH HIS SNACK', W / 2, 1560, 58);
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) { chip(g, f, 848, 878, 'NEXT NIGHT', '#3b3f8f', 1730, 70);
    numbers(g, f, 880, 969, 900, 1745, 'PER SNACK', '140', '440 CAL', '#e8833a', ' → '); }
  captions(g, f, st.shot === 2 ? 1300 : st.shot === 6 ? 1520 : 1365);
}
