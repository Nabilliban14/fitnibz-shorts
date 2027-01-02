// The Pouch Has Two — overlays: CUTTING chip, Pop-Tarts numbers card, "1 POUCH = 1 BREAKFAST?" pill, 8:05 AM timestamp + bell ring lines +
// stomach rumble, the Fitnibz phone (one opaque layer that slides), NEXT MORNING chip + SAME STRAWBERRY pill, PER BREAKFAST 370 → 180 CAL card, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, timestamp, wiggle } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
// Real DB numbers (PlanetScale read-only, Jan 2): Pop-Tarts Frosted Strawberry 2 ct pouch (id 832912, H-E-B 1586863) 370 cal / 4 g protein / 31 g sugar;
// Legendary Foods 20g Protein Tasty Pastry Strawberry 2.2 oz (id 164549, H-E-B 6532001) 180 / 20 / 0; H-E-B Frosted Strawberry Toaster Pastries (120503) 390 / 3;
// Nature's Path Organic Frosted Strawberry (167624) 420 / 6. Bee Cave H-E-B (store 404, 12400 W Highway 71): Aisle 2, B3, $2.98, in stock.
const LEG = 'Legendary Protein Pastry';
const PHONE = {
  f0: 438, f1: 730, time: '8:06', sortBar: true, basis: 'Per Serving', search: { a: 454, b: 476, text: 'toaster pastries' },
  macroRows: [['Calories per serving', 0.2, 0.5], ['Protein (g) per serving', 0.5, 1.0]],
  steps: [{ f: 490, filters: true, tab: 'Macros' }, { f: 526, sel: 'preset:Cutting' }, { f: 542, filters: false }, { f: 560, sort: 'Protein' },
    { f: 590, hi: LEG }, { f: 606, sheet: true }, { f: 652, verdict: true }],
  taps: [{ f: 450, id: 'search' }, { f: 488, id: 'filters' }, { f: 508, id: 'tab:Macros' }, { f: 524, id: 'preset:Cutting' }, { f: 540, id: 'done' }, { f: 558, id: 'sort:Protein' }, { f: 602, id: 'row:' + LEG }],
  products: [
    { name: 'Pop-Tarts Frosted Strawberry', kind: 'ptpouch', a: '370 cal', b: '4g protein', cal: 370, protein: 4, from: 477 },
    { name: 'H-E-B Frosted Strawberry', kind: 'hebtp', a: '390 cal', b: '3g protein', cal: 390, protein: 3, from: 477 },
    { name: LEG, kind: 'legp', a: '180 cal', b: '20g protein', cal: 180, protein: 20, from: 477 },
    { name: "Nature's Path Frosted Strawberry", kind: 'nptp', a: '420 cal', b: '6g protein', cal: 420, protein: 6, from: 477 },
  ],
  detail: { name: 'Legendary Protein Pastry, Strawberry', kind: 'legp', sub: '180 cal · 20g protein', extra: '1 pastry · 2.2 oz (62 g)', verdict: 'Meets every filter',
    store: { name: 'Bee Cave H-E-B', logo: HEB, addr: '12400 W Hwy 71 · In stock', dist: '', price: '$2.98', aisle: 'Aisle 2, B3', hiF: 700 } },
};
const PH = { cx: 305, top: 96, s: 0.74 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  // one opaque layer that pops up from the hand side and shrinks back (never crosses the frame edge); drawPhone's own slide is cancelled
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = Math.max(0.02, backOut((f - P.f0) / 10, 1.2) * (1 - down)), s = PH.s * k;
  if (k <= 0.03) return;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  const cy = PH.top + 790 * PH.s; // phone centre on screen
  o.save(); o.translate(PH.cx, cy); o.scale(s, s); o.translate(-W / 2, -(250 + 540));
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.drawImage(PH_OFF, 0, 0); }   // one opaque layer that slides in/out (no alpha fade)
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** numbers card: accent header + one line; parts appear at their own frames [[text, f, colour]] */
function card(g, f, f0, f1, y, head, parts, accent, sep = ' · ') {
  if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 8, 2)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 900, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '48px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; const full = parts.map((p) => p[0]).join(sep), tw = g.measureText(full).width, sc = Math.min(1, (w - 60) / tw);
  g.save(); g.scale(sc, sc); let x = -tw / 2; g.textAlign = 'left';
  parts.forEach(([t, fp, col], i) => { const pw = g.measureText(t).width; if (f >= fp) { const kb = Math.min(1.05, backOut((f - fp) / 7, 2.2)); g.save(); g.translate(x + pw / 2, 46); g.scale(kb, kb); g.fillStyle = col || PLUM; g.textAlign = 'center'; g.fillText(t, 0, 0); g.restore(); }
    x += pw; if (i < parts.length - 1) { if (f >= parts[i + 1][1]) { g.fillStyle = PLUM; g.fillText(sep, x, 46); } x += g.measureText(sep).width; } });
  g.restore(); g.restore();
}
function pill(g, f, f0, f1, text, x, y, size = 50, bg = '#ffffff', fg = '#1f2937') { const L = f - f0; if (L < 0 || f > f1) return; const k = Math.min(1.03, backOut(L / 8, 2)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 64, h = size * 1.55;
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = bg; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = fg; g.fillText(text, 0, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 21, 110, 'CUTTING', '#2a9d8f', 300, 80);
  if (st.shot === 2) card(g, f, 150, 239, 1650, 'POP-TARTS · 2 PASTRIES', [['370 CAL', 150, '#e8483f'], ['4g PROTEIN', 196, PLUM]], '#e0457b');
  if (st.shot === 3) { chip(g, f, 263, 284, 'THE POUCH HAS 2', '#e0457b', 300, 44, -0.03, 330); pill(g, f, 288, 339, '1 POUCH = 1 BREAKFAST?', W / 2, 1640, 54); }
  if (st.shot === 4) { timestamp(g, f, [[342, 434, '8:05', 'AM']], 200);
    if (st.bell) { const p = proj(-7.6, 3.07, -19.3); wiggle(g, f, p.x, p.y, 40, 6, '#ffd84a'); }
    if (f >= 404 && f < 428 && st.belly) { const p = proj(...st.belly); wiggle(g, f, p.x, p.y, 70, 5, '#ffffff'); } }
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) { chip(g, f, 747, 763, 'NEXT MORNING', '#2f6fb3', 300, 66); pill(g, f, 764, 820, 'SAME STRAWBERRY', W / 2, 300, 56, '#e0457b', '#ffffff'); }
  if (st.shot === 7) card(g, f, 893, 960, 1650, 'PER BREAKFAST', [['370', 893, '#e8483f'], ['180 CAL', 903, '#2a9d8f']], '#2a9d8f', ' → ');
  captions(g, f);
}
