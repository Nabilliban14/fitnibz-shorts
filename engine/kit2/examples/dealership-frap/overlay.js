// A Milkshake With a Job — overlays: CUTTING chip, numbers card (FRAPPUCCINO MOCHA · 270 CAL · 46g SUGAR), "COFFEE" pill, test-drive tally
// (TEST DRIVES n / BOTTLES n), the Fitnibz phone (one opaque sliding layer: scan → not a fit; search → Cutting → Sort by Protein → Coffee & Protein
// + Westlake H-E-B row), NEXT DAY chip, PER BOTTLE 270 → 150 CAL card + SAME LITTLE BOTTLE pill, JUST ONE chip, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
import { empties } from './story.js';
export { fontsReady, setWords };
const CP = 'Coffee & Protein Mocha', FM = 'Frappuccino Mocha';
const DET_A = { name: 'Starbucks Frappuccino Mocha', kind: 'frapg', sub: '270 cal · 10g protein · 46g sugar', extra: '13.7 fl oz bottle',
  warn: true, verdict: 'Fits 0 of your 2 needs', summary: 'Misses: Lose Weight, No Added Sugar' };
const DET_B = { name: 'Starbucks Coffee & Protein Mocha', kind: 'sbcp', sub: '150 cal · 22g protein · 2g sugar', extra: '12 fl oz bottle', verdict: 'Meets every filter',
  store: { logo: img('assets/heb.png'), name: 'Westlake H-E-B', addr: 'West Lake Hills, TX', dist: 'In stock', price: '$3.28', aisle: 'Aisle 2, A1', hiF: 690 } };
export const PHONE = {
  f0: 416, f1: 728, time: '4:47', nav: true, navActive: 'Search', basis: 'Per 100 Cal',
  macroRows: [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0.0, 0.45]],
  search: { a: 478, b: 492, text: 'bottled coffee' },
  screens: [{ f: 420, screen: 'scan' }, { f: 446, screen: 'list' }],
  scan: { a: 420, hit: 438, pack: '#c89b6d', band: '#f4ecd8', code: '0 12000 16103 7' },
  steps: [{ f: 446, sheet: true }, { f: 452, verdict: true }, { f: 468, sheet: false }, { f: 490, filters: true, tab: 'Macros' }, { f: 519, sel: 'preset:Cutting' },
    { f: 533, filters: false }, { f: 549, sort: 'Protein' }, { f: 578, hi: CP }, { f: 588, sheet: true }, { f: 650, verdict: true }],
  taps: [{ f: 416, id: 'nav:Scan' }, { f: 474, id: 'search' }, { f: 488, id: 'filters' }, { f: 517, id: 'preset:Cutting' }, { f: 531, id: 'done' }, { f: 547, id: 'sort:Protein' }, { f: 584, id: 'row:' + CP }],
  // search "bottled coffee" (Fitnibz DB rows, H-E-B, Jan 2): Cutting drops the three sweet ones; Sort by Protein puts Coffee & Protein on top
  products: [
    { name: FM, kind: 'frapg', a: '270 cal', b: '10g protein', cal: 270, protein: 10, from: 494, fails: ['preset:Cutting'] },
    { name: 'Frappuccino Vanilla', kind: 'frapv', a: '290 cal', b: '9g protein', cal: 290, protein: 9, from: 494, fails: ['preset:Cutting'] },
    { name: 'Doubleshot Zero Sugar', kind: 'dshotz', a: '90 cal', b: '10g protein', cal: 90, protein: 10, from: 494 },
    { name: 'Doubleshot Light', kind: 'dshotl', a: '70 cal', b: '3g protein', cal: 70, protein: 3, from: 494, fails: ['preset:Cutting'] },
    { name: CP, kind: 'sbcp', a: '150 cal', b: '22g protein', cal: 150, protein: 22, from: 494 },
  ],
  detail: (f) => (f < 470 ? DET_A : DET_B),
};
const PH = { cx: 322, top: 100, s: 0.76 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
/** the phone as ONE opaque layer that slides up in and down out (no fade: nothing ghosts through it) */
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), s = PH.s;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.drawImage(PH_OFF, 0, 0); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function numbers(g, f, f0, f1, fB, y, head, a, b, accent = '#d6335c', sep = ' · ', bcol = '#e8483f') {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 820, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '48px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; g.fillStyle = PLUM; const tw = g.measureText(a + sep + b).width;
  g.textAlign = 'left'; g.fillText(a, -tw / 2, 46);
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xa = -tw / 2 + g.measureText(a + sep).width; g.save(); g.translate(xa, 46); g.scale(kb, kb); g.fillStyle = bcol; g.fillText(b, 0, 0); g.restore();
    g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(a).width, 46); }
  g.restore(); }
function pill(g, f, f0, f1, text, x, y, size = 52, quote = false) {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 70, h = size * 1.5;
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  if (quote) { g.fillStyle = '#9b6ad6'; g.beginPath(); g.arc(-w / 2 + 8, -h / 2 + 4, 30, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = '#ffffff'; g.font = `${Math.round(size * 1.1)}px Archivo`; g.fillText('“', -w / 2 + 8, -h / 2 + 18); g.font = `${size}px Archivo`; }
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
/** test-drive tally: two rows, numbers pop when they change */
function tallyCard(g, f, f0, f1, y) { if (f < f0 || f > f1) return; const n = empties(f), out = clamp01((f1 - f) / 5), k = backOut((f - f0) / 6, 1.6);
  const drives = Math.min(4, Math.floor((f - 329) / 17) + 1), lastB = [336, 353, 370, 387].filter((t) => f >= t).pop() ?? -99, lastD = 329 + 17 * (drives - 1);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(0.02);
  const w = 700, h = 230; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#e5e7eb'; g.fillRect(-w / 2 + 30, -2, w - 60, 4);
  g.font = '50px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#1f2937'; g.fillText('TEST DRIVES', -w / 2 + 44, -52); g.fillText('BOTTLES', -w / 2 + 44, 58);
  const num = (v, yy, t0, col) => { const pop = 0.5 + 0.5 * backOut(clamp01((f - t0) / 6), 2.6); g.save(); g.translate(w / 2 - 90, yy); g.scale(pop, pop); g.font = '74px Archivo'; g.textAlign = 'center'; g.fillStyle = col; g.fillText(String(v), 0, 0); g.restore(); };
  num(drives, -52, lastD, '#2f6fb3'); num(n, 58, lastB, '#e8483f');
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 6, 84, 'CUTTING', '#d6335c', 1610, 66);
  if (st.shot === 3) numbers(g, f, 178, 283, 250, 1660, 'FRAPPUCCINO MOCHA', '270 CAL', '46g SUGAR');
  if (st.shot === 4) pill(g, f, 302, 328, 'COFFEE', W / 2, 1610, 62, true);
  if (st.shot >= 5 && st.shot <= 8) tallyCard(g, f, 330, 396, 1640);
  if (st.shot === 9) phone(g, f, PHONE);
  if (st.shot === 10) { chip(g, f, 745, 782, 'NEXT DAY', '#2f6fb3', 230, 56, 0.02);
    numbers(g, f, 752, 807, 760, 1660, 'PER BOTTLE', '270', '150 CAL', '#1f2a5a', ' → ', '#3f8f4f');
    pill(g, f, 776, 807, 'SAME LITTLE BOTTLE', W / 2, 1470, 50); }
  if (st.shot === 12) chip(g, f, 918, 959, 'JUST ONE', '#3f8f4f', 1610, 76, 0.03);
  captions(g, f, st.shot === 3 || st.shot === 10 ? 1290 : 1365);
}
