// Weather Cheez-Its — overlays: CUTTING chip, COMMERCIAL BREAK + BACK IN countdown, the serving card (27 squares · 150 cal · 3 g protein),
// the cracker counter (27 → 41), the Fitnibz phone (one layer), NEXT BREAK + SAME ORANGE SQUARES pill + ×2+ PROTEIN stamp, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { BOXP } from './story.js';
import { BOXD } from './world.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const PRO = 'Cheez-It Protein';
const PHONE = {
  f0: 432, f1: 688, time: '5:14', sortBar: true, basis: 'Per Serving', search: { a: 452, b: 468, text: 'cheez-it' },
  macroRows: [['Calories per serving', 0.35, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 476, filters: true, tab: 'Macros' }, { f: 518, sel: 'preset:Cutting' }, { f: 532, filters: false }, { f: 554, sort: 'Protein' },
    { f: 584, hi: PRO }, { f: 594, sheet: true }, { f: 664, verdict: true }],
  taps: [{ f: 448, id: 'search' }, { f: 474, id: 'filters' }, { f: 486, id: 'tab:Macros' }, { f: 516, id: 'preset:Cutting' }, { f: 530, id: 'done' }, { f: 552, id: 'sort:Protein' }, { f: 590, id: 'row:' + PRO }],
  // search "cheez-it" (Fitnibz DB rows, per serving); Sort by Protein puts 7 g on top
  products: [
    { name: 'Cheez-It Original', kind: 'cheez', a: '150 cal', b: '3g protein', cal: 150, protein: 3, from: 469 },
    { name: 'Cheez-It Extra Toasty', kind: 'cheezt', a: '150 cal', b: '3g protein', cal: 150, protein: 3, from: 469 },
    { name: 'Cheez-It Reduced Fat', kind: 'cheezr', a: '140 cal', b: '3g protein', cal: 140, protein: 3, from: 469 },
    { name: PRO, kind: 'cheezp', a: '140 cal', b: '7g protein', cal: 140, protein: 7, from: 469 },
  ],
  detail: { name: PRO, kind: 'cheezp', sub: '140 cal · 7g protein', extra: '1 serving · 29 crackers (30 g)', verdict: 'Meets every filter',
    store: { name: 'San Felipe H-E-B', logo: HEB, addr: '5895 San Felipe St', dist: '', price: '$3.87', aisle: 'Aisle 6, B7', hiF: 676 } },
};
const PH = { cx: 310, top: 96, s: 0.72 };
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
const sq = (g, x, y, s, r = 0, col = '#f08a2c') => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = col; g.strokeStyle = PLUM; g.lineWidth = 4; g.fillRect(-s / 2, -s / 2, s, s); g.strokeRect(-s / 2, -s / 2, s, s);
  g.fillStyle = '#b4541a'; g.beginPath(); g.arc(0, 0, s * 0.1, 0, 7); g.fill(); g.restore(); };
// serving card: header, 27 little squares popping in, then 150 CAL · 3g PROTEIN as said
function serving(g, f, f0, f1, fA, fB, y) {
  if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 8, 1.5)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.02);
  const w = 860, h = 330; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#d63a3a'; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 72, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '46px Archivo'; g.fillText('1 SERVING = 27 CRACKERS', 0, -h / 2 + 51);
  const n = Math.max(0, Math.min(27, Math.floor((f - f0 - 4) / 1.3))); for (let i = 0; i < n; i++) { const c = i % 14, r = Math.floor(i / 14); sq(g, -w / 2 + 70 + c * 57, -20 + r * 52, 40, ((i * 37) % 7 - 3) * 0.05); }
  g.font = '58px Archivo'; const A = '150 CAL', B = '3g PROTEIN', sep = ' · ', tw = g.measureText(A + sep + B).width; g.textAlign = 'left';
  if (f >= fA) { const ka = backOut((f - fA) / 7, 2.2); g.save(); g.translate(-tw / 2, 112); g.scale(ka, ka); g.fillStyle = PLUM; g.fillText(A, 0, 0); g.restore(); }
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xb = -tw / 2 + g.measureText(A + sep).width; g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(A).width, 112);
    g.save(); g.translate(xb, 112); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(B, 0, 0); g.restore(); }
  g.restore();
}
// counter: "CRACKER #27" ticking up to 41
function counter(g, f, f0, f1, y) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  const t = Math.max(0, f - f0 - 6), n = 27 + Math.min(14, Math.floor(t / 5.6));
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(0.03);
  const w = 640, h = 190; g.fillStyle = n > 27 ? '#e8483f' : '#2f6fb3'; rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffffff'; g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n > 27 ? 'PAST 1 SERVING' : '1 SERVING', 0, -46);
  const bump = n < 41 ? 1 + 0.12 * Math.max(0, 1 - (t % 5.6) / 3) : 1; g.save(); g.translate(0, 30); g.scale(bump, bump); g.font = '86px Archivo'; g.fillText('CRACKER #' + n, 0, 0); g.restore();
  g.restore();
}
// pill with a leader to a world point (never over a face)
function pill(g, f, f0, f1, p, text, x, y, size = 42, accent = '#3f8f4f') {
  const L = f - f0; if (L < 0 || f > f1) return; const k = Math.min(1.02, backOut(L / 8, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (x - p.x) * k, p.y + (y - h / 2 - p.y) * k); g.stroke();
  g.fillStyle = accent; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); g.lineWidth = 5; g.stroke();
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 6, 94, 'CUTTING', '#2f7fd8', 230, 76);
  if (st.shot === 2) {
    const sec = 120 - Math.max(0, Math.floor((f - 97) / 30)), t = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`; chip(g, f, 103, 176, 'BACK IN ' + t, '#2b2e36', 1640, 64, 0.02); }
  if (st.shot === 3) serving(g, f, 181, 335, 252, 291, 1660);
  if (st.shot === 4) counter(g, f, 338, 425, 1650);
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) { chip(g, f, 694, 780, 'NEXT BREAK', '#e8a11c', 1800, 52); // full size on the cut frame (701)
    // leader from the box's lower-left corner down to a pill that sits above the captions (never crosses them)
    pill(g, f, 712, 758, proj(BOXP[0] - BOXD.w / 2 - 0.035, BOXP[1] + 0.01, BOXP[2] + BOXD.d / 2), 'SAME ORANGE SQUARES', 375, 1190, 42, '#f08a2c');
    stamp(g, f, 764, 780, W / 2, 1610, '×2+ PROTEIN', { size: 84, fill: '#ffffff', box: '#3f8f4f' }); }
  captions(g, f);
}
