import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, timestamp, wiggle } from './ui.js';
import { drawPhone } from './phone.js';
import { SERV } from './story.js';
export { fontsReady, setWords };
const WM = new Image(); WM.src = 'assets/walmart.png';
// Phone (real DB rows, PlanetScale main, read-only, Dec 31): search "pretzels" → Filters → Macros → Goal Presets → Cutting
// (Rold Gold Tiny Twists 120 cal / 3 g fails and collapses) → Done → Sort by Protein: Crisp Power 28 g, Fitzels 20 g,
// Utz Protein Mini Twists 10 g, Kindling 9 g → tap Crisp Power → product sheet (220 cal · 28 g, Walmart, $32.90 for 6 bags) → Meets every filter.
const PHONE = {
  f0: 553, f1: 856, time: '5:12', sortBar: true, basis: 'Per Serving',
  search: { a: 566, b: 588, text: 'pretzels' },
  steps: [{ f: 600, filters: true, tab: 'Macros' }, { f: 636, sel: 'preset:Cutting' }, { f: 654, filters: false }, { f: 672, sort: 'Protein' },
    { f: 703, hi: 'Crisp Power Protein Pretzels' }, { f: 718, sheet: true }, { f: 770, verdict: true }],
  taps: [{ f: 562, id: 'search' }, { f: 598, id: 'filters' }, { f: 634, id: 'preset:Cutting' }, { f: 652, id: 'done' }, { f: 670, id: 'sort:Protein' }, { f: 716, id: 'row:Crisp Power Protein Pretzels' }],
  macroRows: [['Protein (g) per 100 cal', 0.4, 1.0], ['Calories per serving', 0, 0.5]],
  products: [
    { name: 'Rold Gold Tiny Twists', kind: 'rpretz', a: '3g protein', b: '120 cal', protein: 3, from: 590, fails: ['preset:Cutting'] },
    { name: 'Kindling Protein Pretzels', kind: 'pretzel', a: '9g protein', b: '120 cal', protein: 9, from: 592 },
    { name: 'Utz Protein Mini Twists', kind: 'gfpretz', a: '10g protein', b: '120 cal', protein: 10, from: 594 },
    { name: 'Fitzels Protein Pretzels', kind: 'pretzel2', a: '20g protein', b: '310 cal', protein: 20, from: 596 },
    { name: 'Crisp Power Protein Pretzels', kind: 'legch', a: '28g protein', b: '220 cal', protein: 28, from: 598 },
  ],
  detail: { name: 'Crisp Power Protein Pretzels', kind: 'legch', sub: '1 bag · 220 cal · 28g protein', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter',
    store: { logo: WM, name: 'Walmart Supercenter', addr: '2391 S Wayside Dr, Houston', aisle: '6 bags · 1.75 oz each', dist: 'In stock', price: '$32.90' } },
};
const PH = { cx: 335, top: 120, s: 0.76 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
/** two-line info card (pops in, fades out); l2 may be a function of f */
function card(g, f, f0, f1, y, l1, l2, accent = '#e8483f') {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  const t2 = typeof l2 === 'function' ? l2(f) : l2;
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.03);
  let fs = 62; g.font = fs + 'px Archivo'; while (g.measureText(t2).width > 740) { fs -= 2; g.font = fs + 'px Archivo'; } const w = 820, h = 210;
  g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 78, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '54px Archivo'; g.fillText(l1, 0, -h / 2 + 55);
  g.fillStyle = PLUM; g.font = fs + 'px Archivo'; g.fillText(t2, 0, 48); g.restore();
}
/** speech bubble with a short tail pointing down-right toward the speaker */
function bubble(g, f, f0, f1, x, y, text, tail) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k);
  g.font = '58px Archivo'; const lines = text.split('\n'), w = Math.max(...lines.map((l) => g.measureText(l).width)) + 90, h = lines.length * 72 + 56;
  g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 10;
  g.beginPath(); g.moveTo(tail[0] - 40, h / 2 - 4); g.lineTo(tail[0] + tail[1], h / 2 + tail[2]); g.lineTo(tail[0] + 30, h / 2 - 4); g.closePath(); g.fill(); g.stroke();
  rr(g, -w / 2, -h / 2, w, h, 44); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(tail[0] - 34, h / 2 - 5); g.lineTo(tail[0] + 24, h / 2 - 5); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.stroke();
  g.fillStyle = PLUM; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * 72 + 4));
  g.restore();
}
/** serving counter: four bag tiles pop in at SERV, label under */
function servings(g, f, f0, f1, y) {
  if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 5);
  const n = SERV.filter((t) => f >= t).length;
  g.save(); g.globalAlpha = out;
  const w = 4 * 150 + 3 * 20 + 80; g.fillStyle = 'rgba(255,255,255,0.95)'; rr(g, W / 2 - w / 2, y - 110, w, 300, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  for (let i = 0; i < 4; i++) { const cx = W / 2 - 1.5 * 170 + i * 170, cy = y - 10;
    if (f < SERV[i]) { g.setLineDash([14, 12]); g.lineWidth = 6; g.strokeStyle = 'rgba(42,22,48,0.3)'; rr(g, cx - 60, cy - 70, 120, 140, 18); g.stroke(); g.setLineDash([]); continue; }
    const k = backOut((f - SERV[i]) / 7, 2.4); g.save(); g.translate(cx, cy); g.scale(k, k); g.rotate((i % 2 ? 1 : -1) * 0.06);
    g.fillStyle = '#2f6fb3'; g.beginPath(); g.moveTo(-52, -66); g.lineTo(52, -66); g.lineTo(58, 66); g.lineTo(-58, 66); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
    g.fillStyle = '#ffd23a'; g.fillRect(-55, -30, 110, 34); g.strokeRect(-55, -30, 110, 34);
    g.fillStyle = '#ffffff'; g.font = '56px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 8; g.strokeStyle = PLUM; g.strokeText(String(i + 1), 0, 34); g.fillText(String(i + 1), 0, 34);
    g.restore(); }
  g.font = '50px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = PLUM; g.fillText(n === 0 ? 'SERVINGS' : n === 1 ? '1 SERVING' : n + ' SERVINGS', W / 2, y + 128);
  g.restore();
}
/** water splashes: droplet arcs flying up from a projected point */
function splash(g, f, sp, proj) {
  if (!sp) return; const base = proj(sp.x, sp.y, sp.z);
  const n = sp.kind === 'flail' ? 9 : 4, amp = sp.kind === 'flail' ? 1 : 0.55;
  for (let i = 0; i < n; i++) { const per = 14, ph = ((sp.t + i * 5) % per) / per, a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.32;
    const r = 30 + 120 * amp * ph, x = base.x + Math.cos(a) * r * 1.2 + (i - n / 2) * 8, y = base.y + Math.sin(a) * r + 160 * amp * ph * ph;
    const s = (10 + 6 * amp) * (1 - 0.5 * ph); g.save(); g.globalAlpha = 1 - ph * ph;
    g.fillStyle = '#ffffff'; g.strokeStyle = '#1f5f8f'; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, s * 0.8, s, a + Math.PI / 2, 0, 7); g.fill(); g.stroke(); g.restore(); }
  // foam ring at the waterline
  g.save(); g.globalAlpha = 0.85; g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.ellipse(base.x, base.y + 6, 70 * amp + 30, 14, 0, 0, 7); g.stroke(); g.restore();
}
export function drawOverlay(g, f, st, proj) {
  const S = st.shot;
  if (S === 1) stamp(g, f, 14, 64, W / 2, 300, 'CUTTING', { size: 96, fill: '#ffffff', box: '#7a45c9' });
  if (S === 2) card(g, f, 134, 226, 300, 'PER SERVING', (f) => (f < 190 ? '120 CAL' : '120 CAL · 3g PROTEIN'));
  if (S === 3) stamp(g, f, 252, 289, 620, 690, '45 MIN', { size: 120, fill: '#ffd84a', rot: -0.06 });
  if (S === 4) bubble(g, f, 294, 352, W / 2 - 40, 330, 'Pretzels are\nbasically air.', [150, 70, 90]);
  if (S === 52) servings(g, f, 399, 460, 330);
  if (S === 52) card(g, f, 461, 492, 330, '4 SERVINGS', '480 CAL · 12g PROTEIN');
  if (S === 6 && f >= 510 && f < 534) { const p = proj(st.actors[0].x + 0.12, 1.0, st.actors[0].z); wiggle(g, f, p.x, p.y, 48, 6, '#ffd84a'); }
  if (S === 6) stamp(g, f, 511, 546, W / 2, 330, 'HUNGRY', { size: 100, fill: '#ffffff', box: '#e8483f' });
  if (S === 8) { timestamp(g, f, [[871, 926, 'NEXT LESSON']], 168); stamp(g, f, 892, 926, 640, 700, 'ONE BAG', { size: 110, fill: '#ffd84a', rot: -0.05 }); }
  if (S === 51 || S === 91) splash(g, f, st.splash, proj);
  if (S === 92) card(g, f, 1003, 1040, 380, 'ONE THING', 'AT A TIME', '#2f9d8f');
  phone(g, f, PHONE);
  captions(g, f, S === 3 || S === 7 ? 1770 : 1365); // shots 3 + 7: the caption sits under the bag label
}
