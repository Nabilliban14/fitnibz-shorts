// Namaste, DiGiorno — overlays: CUTTING + SATURDAY chips, DING! at the microwave, numbers card (personal DiGiorno 680 CAL · 26g PROTEIN),
// "LISTEN TO YOUR BODY" chip, stomach growl + pizza thought bubble, the Fitnibz phone (one layer), SAME LITTLE PIZZA pill + 680 → 360 CAL card, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { SX, SZ, LX, LZ } from './story.js';
import { BO, MW, TOP } from './world.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const VP = 'Vital Pursuit Cheese Lovers';
const PHONE = {
  f0: 451, f1: 742, time: '10:16', sortBar: true, basis: 'Per Serving', search: { a: 466, b: 486, text: 'personal pizza' },
  macroRows: [['Calories per serving', 0.3, 0.55], ['Protein (g) per serving', 0.55, 1.0]],
  steps: [{ f: 498, filters: true, tab: 'Macros' }, { f: 528, sel: 'preset:Cutting' }, { f: 542, filters: false }, { f: 560, sort: 'Protein' },
    { f: 594, hi: VP }, { f: 610, sheet: true }, { f: 690, verdict: true }],
  taps: [{ f: 462, id: 'search' }, { f: 496, id: 'filters' }, { f: 510, id: 'tab:Macros' }, { f: 526, id: 'preset:Cutting' }, { f: 540, id: 'done' }, { f: 558, id: 'sort:Protein' }, { f: 606, id: 'row:' + VP }],
  // search "personal pizza" (Fitnibz DB rows, H-E-B); Sort by Protein puts Vital Pursuit (33 g) on top, the DiGiorno hand-tossed four cheese (26 g) last
  products: [
    { name: 'DiGiorno Personal Four Cheese', kind: 'pizza', a: '680 cal', b: '26g protein', cal: 680, protein: 26, from: 487 },
    { name: 'Red Baron 5 Cheese French Bread', kind: 'pizza2', a: '770 cal', b: '28g protein', cal: 770, protein: 28, from: 487 },
    { name: VP, kind: 'gfpizza', a: '360 cal', b: '33g protein', cal: 360, protein: 33, from: 487 },
    { name: 'DiGiorno Stuffed Crust Four Cheese', kind: 'pizza', a: '630 cal', b: '29g protein', cal: 630, protein: 29, from: 487 },
  ],
  detail: { name: VP, kind: 'gfpizza', sub: '360 cal · 33g protein', extra: '1 personal pizza · 6 oz (170 g)', verdict: 'Meets every filter',
    store: { name: 'Lamar and Rundberg H-E-B', logo: HEB, addr: '9414 N Lamar Blvd, Austin', dist: '', price: '$3.98', aisle: 'In Frozen Food', hiF: 712 } },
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
  if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 8, 2)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 860, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '48px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; g.fillStyle = PLUM; const tw = g.measureText(a + sep + b).width;
  g.textAlign = 'left'; g.fillText(a, -tw / 2, 46);
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xa = -tw / 2 + g.measureText(a + sep).width; g.save(); g.translate(xa, 46); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(b, 0, 0); g.restore();
    g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(a).width, 46); }
  g.restore(); }
function growl(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = a; g.strokeStyle = PLUM; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const side of [-1, 1]) for (let i = 0; i < 2; i++) { const r = 80 + i * 26 + 5 * Math.sin((f - f0) / 2.5 + i); g.beginPath();
    for (let j = 0; j <= 6; j++) { const t = -0.55 + j * 0.18, x = p.x + side * r * Math.cos(t), y = p.y + r * Math.sin(t) + (j % 2 ? 6 : -6); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore(); }
// thought bubble with a little pizza, up and to the left of her head (never on the face)
function thought(g, f, f0, f1, head) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 9, 1.8), out = clamp01((f1 - f) / 5);
  const cx = Math.max(290, head.x - 290), cy = Math.max(250, head.y - 350);
  g.save(); g.globalAlpha = out; g.lineWidth = 8; g.strokeStyle = PLUM; g.fillStyle = '#ffffff';
  for (const [t, r] of [[0.25, 18], [0.5, 28]]) { g.beginPath(); g.arc(head.x - 150 + (cx - head.x + 150) * t * 1.2, head.y - 170 + (cy - head.y + 170) * t * 1.2, r * Math.min(1, k), 0, 7); g.fill(); g.stroke(); }
  g.translate(cx, cy); g.scale(k, k);
  g.beginPath(); for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; g.moveTo(Math.cos(a) * 150 + 54, Math.sin(a) * 110); g.arc(Math.cos(a) * 150, Math.sin(a) * 110, 54, 0, 7); } g.fill();
  g.beginPath(); g.ellipse(0, 0, 165, 125, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, 0, 160, 120, 0, 0, 7); g.fill();
  const wob = Math.sin((f - f0) * 0.3) * 0.08; g.rotate(wob);
  g.beginPath(); g.arc(0, 0, 88, 0, 7); g.fillStyle = '#d9a25a'; g.fill(); g.stroke();
  g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fillStyle = '#f5c84c'; g.fill();
  for (const [a, r] of [[0.4, 30], [1.5, 48], [2.5, 22], [3.4, 46], [4.4, 40], [5.6, 50]]) { g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, 10, 0, 7); g.fillStyle = '#e8742f'; g.fill(); }
  g.strokeStyle = 'rgba(42,22,48,0.35)'; g.lineWidth = 4; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(-Math.cos(a) * 70, -Math.sin(a) * 70); g.lineTo(Math.cos(a) * 70, Math.sin(a) * 70); g.stroke(); }
  g.restore(); }
function pill(g, f, f0, f1, p, text, x, y, size = 42, accent = '#2f8f5b') {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  // no leader line (review, Jan 2: it read as a stick running down her body)
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
function ding(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 6, 2.4), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(p.x, p.y); g.scale(k, k); g.rotate(0.08); g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 14; g.strokeStyle = PLUM; g.strokeText('DING!', 0, 0); g.fillStyle = '#ffd84a'; g.fillText('DING!', 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 6, 123, 'CUTTING', '#d6335c', 1560, 66); chip(g, f, 94, 123, 'SATURDAY · 4 CLASSES', '#2a9d8f', 1700, 54, 0.03); }
  if (st.shot === 2) { ding(g, f, 186, 204, proj(BO + MW.x, TOP + MW.h + 0.16, MW.z + 0.1));
    numbers(g, f, 212, 310, 253, 1640, '1 PERSONAL DIGIORNO', '680 CAL', '26g PROTEIN'); }
  if (st.shot === 3) chip(g, f, 336, 387, '"LISTEN TO YOUR BODY"', '#8f6ee0', 1640, 56);
  if (st.shot === 4) { growl(g, f, 402, 424, proj(SX, 1.0, SZ)); thought(g, f, 414, 447, proj(SX - 0.05, 1.72, SZ)); }
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) { pill(g, f, 758, 835, proj(st.plate.p[0], st.plate.p[1] + 0.05, st.plate.p[2]), 'SAME LITTLE PIZZA', 540, 1560, 48);
    numbers(g, f, 794, 835, 802, 1745, 'PER PERSONAL PIZZA', '680 CAL', '360 CAL', '#2f8f5b', ' → '); }
  captions(g, f, 1365);
}
