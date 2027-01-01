// Fuel for Act Two — overlays: CUTTING / SATURDAY SHOW chips, EVERY INTERMISSION chip + king-size numbers card, FUEL FOR ACT 2 and
// ACT 2 = 40 MIN chips, the Fitnibz phone (one layer), STILL PB CUPS chip + 400 → 200 CAL card, ACT 2 · STILL GOING chip, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const Q = 'Quest Peanut Butter Cups';
// Real DB numbers (PlanetScale, Jan 1): Reese's Peanut Butter Cups King Size 2.8 oz (id 120718, H-E-B 1247932) 1 package 79 g = 400 cal, 8 g protein;
// Reese's Miniatures 6 pieces 260 / 6; SkinnyDipped Dark Chocolate PB Cups 1 cup 80 / 2; Quest Mini PB Cups 4 cups 150 / 8;
// Quest 11g Protein Peanut Butter Cup Twin Packs (id 172046, H-E-B 5208566) 2 cups 42 g = 200 cal, 11 g. Far West H-E-B (7025 Village Center Dr., Austin) $9.72 (4 ct), Aisle 6, A2.
const PHONE = {
  f0: 438, f1: 700, time: '8:12', sortBar: true, basis: 'Per Serving', search: { a: 458, b: 474, text: 'peanut butter cups' },
  macroRows: [['Calories per serving', 0.35, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 482, filters: true, tab: 'Macros' }, { f: 518, sel: 'preset:Cutting' }, { f: 532, filters: false }, { f: 552, sort: 'Protein' },
    { f: 584, hi: Q }, { f: 596, sheet: true }, { f: 662, verdict: true }],
  taps: [{ f: 454, id: 'search' }, { f: 480, id: 'filters' }, { f: 492, id: 'tab:Macros' }, { f: 516, id: 'preset:Cutting' }, { f: 530, id: 'done' }, { f: 550, id: 'sort:Protein' }, { f: 592, id: 'row:' + Q }],
  products: [
    { name: "Reese's Cups King Size", kind: 'reesek', a: '400 cal', b: '8g protein', cal: 400, protein: 8, from: 475, fails: ['preset:Cutting'] },
    { name: "Reese's Miniatures", kind: 'reesem', a: '260 cal', b: '6g protein', cal: 260, protein: 6, from: 475, fails: ['preset:Cutting'] },
    { name: 'SkinnyDipped PB Cups', kind: 'skdip', a: '80 cal', b: '2g protein', cal: 80, protein: 2, from: 475 },
    { name: 'Quest Mini PB Cups', kind: 'qpbm', a: '150 cal', b: '8g protein', cal: 150, protein: 8, from: 475 },
    { name: Q, kind: 'qpbc', a: '200 cal', b: '11g protein', cal: 200, protein: 11, from: 475 },
  ],
  detail: { name: Q, kind: 'qpbc', sub: '200 cal · 11g protein', extra: '1 serving · 2 cups (42 g)', verdict: 'Meets every filter',
    store: { name: 'Far West H-E-B', logo: HEB, addr: '7025 Village Center Dr.', dist: '', price: '$9.72', aisle: 'Aisle 6, A2', hiF: 678 } },
};
const PH = { cx: 300, top: 90, s: 0.72 };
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
export function drawOverlay(g, f, st) {
  if (st.shot === 1) { chip(g, f, 6, 146, 'CUTTING', '#3f8f4f', 330, 76); chip(g, f, 92, 146, 'SATURDAY SHOW', '#7a2a4a', 1640, 64, 0.03); }
  if (st.shot === 2) { chip(g, f, 150, 222, 'EVERY INTERMISSION', '#e5322f', 1640, 62);
    numbers(g, f, 226, 303, 264, 1660, "KING-SIZE REESE'S", '400 CAL', '8g PROTEIN', '#e8833a'); }
  if (st.shot === 3) chip(g, f, 316, 372, 'FUEL FOR ACT 2', '#e8833a', 1680, 66, 0.03);
  if (st.shot === 4) chip(g, f, 376, 425, 'ACT 2 = 40 MIN', '#2f6fb3', 1745, 66);
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) { chip(g, f, 718, 800, 'STILL PB CUPS', '#7a4a2f', 1565, 60, 0.03);
    numbers(g, f, 758, 800, 768, 1745, 'CALORIES PER PACK', '400', '200', '#3f8f4f', ' → '); }
  if (st.shot === 7) chip(g, f, 810, 898, 'ACT 2 · STILL GOING', '#2f6fb3', 1640, 60);
  captions(g, f, st.shot === 5 ? 1720 : st.shot === 4 ? 1585 : st.shot === 3 ? 1495 : st.shot === 2 || st.shot === 6 ? 1440 : 1365);   // below the desk labels, never on her face   // phone shot: Harper sits low under the phone, so the captions go below her face
}
