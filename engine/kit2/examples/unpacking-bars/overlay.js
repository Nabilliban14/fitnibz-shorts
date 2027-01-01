// Thirty Boxes — overlays: CUTTING chip, EMPTY ✓ stamp, REWARD pill, numbers card (Magnum 240 CAL · 4g PROTEIN), 30 BOXES chip,
// box tally 3/30 → 4/30 + IT COUNTED, the Fitnibz phone (one layer), SAME REWARD SYSTEM pill + 240 → 100 CAL card, 26 TO GO chip, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { tally, MX, MZ, FX, FZ } from './story.js';
import { HB } from './world.js';
export { fontsReady, setWords };
const EN = 'Enlightened Chocolate PB Swirl';
const PHONE = {
  f0: 431, f1: 708, time: '10:12', sortBar: true, basis: 'Per Serving', search: { a: 448, b: 462, text: 'ice cream bars' },
  macroRows: [['Calories per serving', 0.3, 0.55], ['Protein (g) per serving', 0.55, 1.0]],
  steps: [{ f: 474, filters: true, tab: 'Macros' }, { f: 520, sel: 'preset:Cutting' }, { f: 534, filters: false }, { f: 556, sort: 'Protein' },
    { f: 590, hi: EN }, { f: 604, sheet: true }, { f: 662, verdict: true }],
  taps: [{ f: 445, id: 'search' }, { f: 472, id: 'filters' }, { f: 484, id: 'tab:Macros' }, { f: 518, id: 'preset:Cutting' }, { f: 532, id: 'done' }, { f: 554, id: 'sort:Protein' }, { f: 600, id: 'row:' + EN }],
  // search "ice cream bars" (Fitnibz DB rows, H-E-B); Sort by Protein puts Enlightened's 7 g on top, the Magnum (4 g) at the bottom
  products: [
    { name: 'Magnum Double Chocolate', kind: 'magnb', a: '240 cal', b: '4g protein', cal: 240, protein: 4, from: 463 },
    { name: 'Yasso Chocolate Fudge', kind: 'yassof', a: '80 cal', b: '5g protein', cal: 80, protein: 5, from: 463 },
    { name: EN, kind: 'enlpb', a: '100 cal', b: '7g protein', cal: 100, protein: 7, from: 463 },
    { name: 'Enlightened Fudge Brownie', kind: 'enlfb', a: '80 cal', b: '6g protein', cal: 80, protein: 6, from: 463 },
  ],
  detail: { name: EN, kind: 'enlpb', sub: '100 cal · 7g protein', extra: '1 bar · 64 g', verdict: 'Meets every filter' },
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
function numbers(g, f, f0, f1, fB, y, head, a, b, accent = '#d6335c', sep = ' · ') {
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
function pill(g, f, f0, f1, p, text, x, y, size = 42, accent = '#9b6ad6') {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  if (p) { g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (x - p.x) * k, p.y + (y - h / 2 * Math.sign(y - p.y) - p.y) * k); g.stroke();
    g.fillStyle = accent; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); }
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
// box tally: "BOXES DONE" + big n/30, the number pops when it changes
function tallyCard(g, f, f0, f1, y) { if (f < f0 || f > f1) return; const n = tally(f), out = clamp01((f1 - f) / 5), k = backOut((f - f0) / 7, 1.6);
  const pop = f >= 404 ? backOut(clamp01((f - 404) / 6), 2.6) : 1;
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(0.02);
  const w = 640, h = 150; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.font = '50px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#1f2937'; g.fillText('BOXES DONE', -w / 2 + 44, 4);
  g.save(); g.translate(w / 2 - 120, 4); g.scale(pop, pop); g.font = '72px Archivo'; g.textAlign = 'center'; g.fillStyle = '#e8483f'; g.fillText(n + '/30', 0, 0); g.restore();
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 6, 109, 'CUTTING', '#d6335c', 1560, 66);
  if (st.shot === 2) stamp(g, f, 134, 149, W / 2, 1500, 'EMPTY ✓', { size: 84, fill: '#ffffff', box: '#3f8f4f' });
  if (st.shot === 3) pill(g, f, 178, 196, null, 'REWARD', 360, 1560, 56, '#d4af37');
  if (st.shot === 4) numbers(g, f, 200, 286, 240, 1640, '1 MAGNUM BAR', '240 CAL', '4g PROTEIN');
  if (st.shot === 5) chip(g, f, 296, 341, '30 BOXES', '#2f6fb3', 1600, 84);
  if (st.shot === 6) { tallyCard(g, f, 360, 427, 1620); pill(g, f, 404, 427, null, 'IT COUNTED', W / 2, 1450, 56, '#3f8f4f'); }
  if (st.shot === 7) phone(g, f, PHONE);
  if (st.shot === 8) { pill(g, f, 724, 813, null, 'SAME REWARD SYSTEM', W / 2, 1480, 52, '#9b6ad6');
    numbers(g, f, 762, 813, 770, 1690, 'PER BAR', '240', '100 CAL', '#1f2a5a', ' → '); }
  if (st.shot === 9) chip(g, f, 816, 905, '26 TO GO', '#e8833a', 1580, 80, 0.03);
  captions(g, f, st.shot === 6 || st.shot === 4 || st.shot === 8 ? 1290 : 1365);
}
