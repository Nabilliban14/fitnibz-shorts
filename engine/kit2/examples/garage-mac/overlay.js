// Garage Mac — overlays: BULKING / SATURDAY chips, the half-box numbers card, "1 SERVING" callout on the box, the Fitnibz phone (one layer),
// SAME BOWL / SAME FORK pills, ≈2× PROTEIN stamp + 9g → 16g card, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { KX, KZ } from './story.js';
import { BENCH, BOXPOS, BXH, TBL } from './world.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const GOOD = 'Goodles Ched Over Heels';
// Real DB numbers (Dec 31 read): Goodles 16g Protein Ched Over Heels Mac & Cheese 9 oz (id 179005, H-E-B 13736011) 320 cal, 16 g protein / 1 cup (104 g dry);
// Annie's 15g Protein Super Mac! 280 / 15; Banza 16g Protein Cheddar Shells 260 / 16; Kraft Macaroni & Cheese Dinner 5.5 oz (id 161205) 250 / 9 per 70 g dry.
// SoCo H-E-B (2400 S. Congress Ave., Austin) $3.13, Aisle 7, B12.
const PHONE = {
  f0: 434, f1: 706, time: '12:31', sortBar: true, basis: 'Per Serving', search: { a: 455, b: 470, text: 'mac and cheese' },
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 478, filters: true, tab: 'Macros' }, { f: 516, sel: 'preset:Bulking' }, { f: 532, filters: false }, { f: 552, sort: 'Calories' },
    { f: 572, hi: GOOD }, { f: 584, sheet: true }, { f: 640, verdict: true }],
  taps: [{ f: 452, id: 'search' }, { f: 476, id: 'filters' }, { f: 490, id: 'tab:Macros' }, { f: 514, id: 'preset:Bulking' }, { f: 530, id: 'done' }, { f: 550, id: 'sort:Calories' }, { f: 580, id: 'row:' + GOOD }],
  products: [
    { name: 'Kraft Mac & Cheese', kind: 'kraftm', a: '250 cal', b: '9g protein', cal: 250, from: 471 },
    { name: 'Banza Cheddar Shells', kind: 'banzam', a: '260 cal', b: '16g protein', cal: 260, from: 471 },
    { name: "Annie's Super Mac", kind: 'anniem', a: '280 cal', b: '15g protein', cal: 280, from: 471 },
    { name: GOOD, kind: 'goodm', a: '320 cal', b: '16g protein', cal: 320, from: 471 },
  ],
  detail: { name: GOOD, kind: 'goodm', sub: '320 cal · 16g protein', extra: '1 serving · 1 cup (104 g)', verdict: 'Meets every filter',
    store: { name: 'SoCo H-E-B', logo: HEB, addr: '2400 S. Congress Ave.', dist: '', price: '$3.13', aisle: 'Aisle 7, B12', hiF: 680 } },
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
  if (st.shot === 1) { chip(g, f, 6, 136, 'BULKING', '#e8833a', 330, 76); chip(g, f, 106, 136, 'SATURDAY', '#2f6fb3', 1640, 66, 0.03); }
  if (st.shot === 2) { chip(g, f, 140, 224, 'HALF A BOX', '#2f6fb3', 1640, 70);
    numbers(g, f, 226, 316, 274, 1650, 'HALF A BOX OF MAC', '250 CAL', '9g PROTEIN', '#2f6fb3'); }
  if (st.shot === 3 && st.held) { const p = st.held.p; pill(g, f, 336, 380, proj(p[0], p[1] - 0.035, p[2] + 0.03), '"1 SERVING"', 330, 1620, 52, '#2f6fb3'); }
  if (st.shot === 4) phone(g, f, PHONE);
  if (st.shot === 5) { const e = st.eat.p; pill(g, f, 733, 781, proj(e[0] - 0.05, e[1] + 0.03, e[2]), 'SAME BOWL', 300, 1640, 50, '#4f8fd6');
    pill(g, f, 762, 781, proj(...st.forkW), 'SAME FORK', 780, 1640, 50, '#e8833a'); }
  if (st.shot === 6) { stamp(g, f, 786, 839, W / 2, 1530, '≈2× PROTEIN', { size: 80, fill: '#ffffff', box: '#e0559a' });
    numbers(g, f, 790, 839, 806, 1725, 'PROTEIN PER SERVING', '9g', '16g', '#e0559a', ' → '); }
  if (st.shot === 7) { for (const [f0, A] of [[861, 0.6], [884, 1]]) { const L = f - f0; if (L < 0 || L > 26) continue; const a = A * clamp01((26 - L) / 10);
      for (const sd of [-1, 1]) { const p = proj(TBL.x + sd * (TBL.w / 2 - 0.02), BENCH.top + 0.06, TBL.z + 0.1); p.x = Math.max(140, Math.min(940, p.x)); g.save(); g.globalAlpha = a; g.strokeStyle = PLUM; g.lineWidth = 8; g.lineCap = 'round';
        for (let i = 0; i < 2; i++) { g.beginPath(); g.arc(p.x + sd * (10 + i * 22), p.y, 26 + i * 18, -0.6, 0.6); if (sd < 0) { g.beginPath(); g.arc(p.x + sd * (10 + i * 22), p.y, 26 + i * 18, Math.PI - 0.6, Math.PI + 0.6); } g.stroke(); } g.restore(); } } }
  captions(g, f);
}
