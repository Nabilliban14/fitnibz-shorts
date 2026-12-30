// Taco Truck — overlays: BULKING chip, TACOS ALL DAY, CARB BALANCE callout, 70 CAL EACH, WHY?, 2 YEARS AGO + ONCE, 2 YEARS OF
// LEFTOVERS, the Fitnibz phone (one layer, left of Javi), ×3 TORTILLA, NOT ON THE MENU / ...YET, griddle steam (faint), captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady as uiFonts, setWords, captions, callout, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { CB } from './world.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Fitnibz: search "tortillas" → Filters → Macros → Goal Presets → Bulking → Done → Sort by: Calories → Mission Burrito Size
// (DB: Mission Super Soft Flour Tortillas, Burrito Size, 8 ct — 210 cal, 6 g protein, 71 g; H-E-B 7th Street, $3.48, Aisle 3, A15)
const BZ = 'Mission Burrito Size';
const PHONE = {
  f0: 504, f1: 775, time: '12:14', sortBar: true, basis: 'Per 100g',
  search: { a: 514, b: 538, text: 'tortillas' },
  macroRows: [['Calories per 100g', 0.4, 1.0], ['Protein (g) per 100g', 0.25, 1.0]],
  steps: [{ f: 558, filters: true, tab: 'Macros' }, { f: 594, sel: 'preset:Bulking' }, { f: 610, filters: false }, { f: 624, sort: 'Calories' },
    { f: 662, hi: BZ }, { f: 692, sheet: true }, { f: 738, verdict: true }],
  taps: [{ f: 512, id: 'search' }, { f: 556, id: 'filters' }, { f: 592, id: 'preset:Bulking' }, { f: 608, id: 'done' }, { f: 622, id: 'sort:Calories' }, { f: 690, id: 'row:' + BZ }],
  products: [
    { name: 'Mission Carb Balance', kind: 'cbt', a: '70 cal', b: '6g protein', cal: 70, protein: 6, from: 540 },
    { name: 'Mission Soft & Fluffy', kind: 'sft', a: '200 cal', b: '4g protein', cal: 200, protein: 4, from: 543, fails: ['preset:Bulking'] },
    { name: BZ, kind: 'bzt', a: '210 cal', b: '6g protein', cal: 210, protein: 6, from: 546 },
    { name: 'Mission Homestyle', kind: 'hst', a: '190 cal', b: '5g protein', cal: 190, protein: 5, from: 549, fails: ['preset:Bulking'] },
  ],
  detail: { name: BZ, kind: 'bzt', sub: '1 tortilla · 210 cal · 6g protein', extra: 'Super Soft Flour · 8 ct', verdict: 'Meets every filter',
    store: { logo: img('assets/heb.png'), name: '7th Street H-E-B', addr: '2701 E 7th St, Austin', dist: 'In stock', price: '$3.48', aisle: 'Aisle 3, A15', hiF: 752 } },
};
export const PH = { cx: 280, top: 92, s: 0.68 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
// faint rising steam puffs over the griddle (alpha ≤ 0.2 so it never reads as an overlay on a face)
function steam(g, f, pts, proj) {
  for (const P of pts) for (let i = 0; i < 6; i++) { const ph = ((f + i * 11) % 66) / 66, q = proj(P[0] + 0.07 * Math.sin(i * 2.1 + ph * 3), P[1] + 0.02 + ph * 0.42, P[2] + 0.02 * Math.cos(i));
    const a = 0.2 * Math.sin(ph * Math.PI), r = 18 + 40 * ph; const gr = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, r);
    gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(q.x - r, q.y - r, 2 * r, 2 * r); }
}
export function drawOverlay(g, f, st, proj) {
  if (st.steam) steam(g, f, st.steam.pts, proj);
  const packP = st.cb ? proj(st.cb.p[0], st.cb.p[1] + CB.h * 0.75, st.cb.p[2] + 0.02) : null;
  if (st.shot === 1) chip(g, f, 17, 96, 'BULKING', '#ea580c', 250, 80);
  if (st.shot === 2) chip(g, f, 104, 157, 'TACOS ALL DAY', '#2a9d8f', 250, 70);
  if (st.shot === 3) { if (packP) callout(g, f, 218, 262, packP, 'CARB BALANCE', { dx: 220, dy: -530, size: 46, accent: '#3f9a4f' });
    chip(g, f, 264, 307, '70 CAL EACH', '#e8483f', 150, 70, -0.03); }
  if (st.shot === 4) chip(g, f, 314, 347, 'WHY?', '#7a45c9', 150, 74, -0.04);
  if (st.shot === 5) { chip(g, f, 352, 417, '2 YEARS AGO', '#6b7280', 230, 64, -0.02); stamp(g, f, 398, 417, W / 2, 420, 'ONCE', { size: 120, fill: '#ffd84a' }); }
  if (st.shot === 6) chip(g, f, 424, 497, '2 YEARS OF LEFTOVERS', '#3f9a4f', 140, 58);
  if (st.shot === 7) phone(g, f, PHONE);
  if (st.shot === 8) { chip(g, f, 815, 870, '×3 TORTILLA', '#ea580c', 140, 70, -0.03); chip(g, f, 822, 870, '70 → 210 CAL', '#2a1630', 262, 46, 0.03); }
  if (st.shot === 11) { stamp(g, f, 1000, 1059, W / 2, 300, 'NOT ON THE MENU', { size: 64, fill: '#ffffff', box: '#d6332f', lw: 14 });
    stamp(g, f, 1038, 1059, W / 2, 470, '...YET', { size: 130, fill: '#ffd84a', rot: 0.06 }); }
  captions(g, f);
}
