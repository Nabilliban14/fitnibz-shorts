import * as THREE from 'three';
import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, timestamp, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { MX, MZ, cardPoint } from './story.js';
export { fontsReady, setWords };
// DB numbers (PlanetScale, Dec 29): David High Protein Bars, Salted Peanut Butter (4 ct) 150 cal, 28 g protein, 0 g sugar;
// Snickers Share Size 3.29 oz = 2 servings of 220 cal / 4 g protein -> 440 cal, 8 g protein for the whole king-size bar;
// ONE/Built numbers as verified in the Dec 20 batch (ONE 220 cal 20 g, Built Puff 140 cal 17 g).
const PRODUCTS = [
  { name: 'King-Size Candy Bar', kind: 'candyk', a: '8g protein', b: '440 cal', cal: 440, protein: 8, fails: ['preset:Cutting'] },
  { name: 'ONE Bar', kind: 'granb', a: '20g protein', b: '220 cal', cal: 220, protein: 20 },
  { name: 'Built Puff', kind: 'puff', a: '17g protein', b: '140 cal', cal: 140, protein: 17 },
  { name: 'David Bar', kind: 'david', a: '28g protein', b: '150 cal', cal: 150, protein: 28 },
];
const PHONE = { // Goal Presets → Cutting, Sort → Protein → David Bar
  f0: 566, f1: 826, time: '3:04', sortBar: true,
  macroRows: [['Protein (g) per 100 cal', 0.45, 1.0], ['Calories per serving', 0.0, 0.55]],
  steps: [{ f: 614, filters: true, tab: 'Macros' }, { f: 652, sel: 'preset:Cutting' }, { f: 666, filters: false }, { f: 685, sort: 'Protein' }, { f: 712, hi: 'David Bar' }, { f: 722, sheet: true }, { f: 798, verdict: true }],
  taps: [{ f: 612, id: 'filters' }, { f: 650, id: 'preset:Cutting' }, { f: 664, id: 'done' }, { f: 683, id: 'sort:Protein' }, { f: 720, id: 'row:David Bar' }],
  products: PRODUCTS,
  detail: { name: 'David Bar', kind: 'david', sub: '150 cal · 28g protein · 0g sugar', extra: 'Salted Peanut Butter · 4 ct', verdict: 'Meets every filter' },
};
const pop = (f, f0, n = 7) => backOut(clamp01((f - f0) / n), 2);
// ---- calendar card: eleven Mondays, each crossed out in turn ----
function calendar(g, f) {
  const a = clamp01((f - 4) / 6) * clamp01((106 - f) / 5); if (a <= 0) return;
  const s = 0.9 + 0.1 * easeOut((f - 4) / 8);
  g.save(); g.globalAlpha = a; g.translate(W / 2, 520); g.scale(s, s); g.rotate(-0.02);
  const cw = 860, ch = 560;
  g.fillStyle = '#fffaf2'; rr(g, -cw / 2, -ch / 2, cw, ch, 34); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#e8483f'; rr(g, -cw / 2, -ch / 2, cw, 108, 34); g.fill(); g.fillRect(-cw / 2, -ch / 2 + 60, cw, 48);
  g.lineWidth = 10; rr(g, -cw / 2, -ch / 2, cw, ch, 34); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '58px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('DIET STARTS:', 0, -ch / 2 + 56);
  for (const x of [-300, 300]) { g.fillStyle = '#2a2230'; rr(g, x - 14, -ch / 2 - 26, 28, 56, 14); g.fill(); }
  // 11 tiles: 4 + 4 + 3
  const tw = 170, th = 112, gx = 22, gy = 20;
  for (let i = 0; i < 11; i++) {
    const r = Math.floor(i / 4), c = i % 4, n = r < 2 ? 4 : 3;
    const x = (c - (n - 1) / 2) * (tw + gx), y = -ch / 2 + 190 + r * (th + gy);
    g.fillStyle = '#ffffff'; rr(g, x - tw / 2, y - th / 2, tw, th, 16); g.fill(); g.lineWidth = 5; g.strokeStyle = '#d8cfc0'; g.stroke();
    g.fillStyle = '#2a2230'; g.font = '44px Archivo'; g.fillText('MON', x, y + 3);
    const t0 = 50 + i * 4.4, k = clamp01((f - t0) / 4);
    if (k > 0) { g.save(); g.lineCap = 'round'; g.lineWidth = 13; g.strokeStyle = '#e8483f';
      const L = 52; g.beginPath(); g.moveTo(x - L, y - L * 0.7); g.lineTo(x - L + 2 * L * Math.min(1, k * 2), y - L * 0.7 + 1.4 * L * Math.min(1, k * 2)); g.stroke();
      if (k > 0.5) { const q = (k - 0.5) * 2; g.beginPath(); g.moveTo(x + L, y - L * 0.7); g.lineTo(x + L - 2 * L * q, y - L * 0.7 + 1.4 * L * q); g.stroke(); }
      g.restore(); }
  }
  g.restore();
  if (f >= 96) stamp(g, f, 96, 106, W / 2 + 330, 790, 'x11', { size: 100, fill: '#ffd84a', rot: 0.12 });
}
// ---- the meal plan: three meals, a dashed empty 3 P.M. row that gets circled ----
function plan(g, f) {
  const a = clamp01((f - 479) / 6) * clamp01((558 - f) / 4); if (a <= 0) return;
  const s = 0.92 + 0.08 * easeOut((f - 479) / 8);
  g.save(); g.globalAlpha = a; g.translate(W / 2, 760); g.scale(s, s); g.rotate(0.015);
  const cw = 820, ch = 820;
  g.fillStyle = '#fffdf6'; rr(g, -cw / 2, -ch / 2, cw, ch, 26); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = '#cfe0f0'; g.lineWidth = 3; for (let y = -ch / 2 + 150; y < ch / 2 - 20; y += 56) { g.beginPath(); g.moveTo(-cw / 2 + 30, y); g.lineTo(cw / 2 - 30, y); g.stroke(); }
  g.fillStyle = '#2a2230'; g.font = '66px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("DANA'S PLAN", 0, -ch / 2 + 78);
  const rows = [['8 A.M.', 'Oats + eggs'], ['12 P.M.', 'Chicken + rice'], ['3 P.M.', null], ['7 P.M.', 'Salmon + veggies']];
  rows.forEach(([t, m], i) => {
    const y = -ch / 2 + 220 + i * 150;
    g.textAlign = 'left'; g.font = '44px Archivo'; g.fillStyle = '#e8483f'; g.fillText(t, -cw / 2 + 50, y);
    g.font = '700 46px Manrope'; g.fillStyle = '#1f2937';
    if (m) g.fillText(m, -cw / 2 + 290, y);
    else { g.save(); g.setLineDash([18, 14]); g.lineWidth = 6; g.strokeStyle = '#9ca3af'; rr(g, -cw / 2 + 280, y - 44, 460, 88, 18); g.stroke(); g.restore();
      if (f >= 530) { g.font = '700 40px Manrope'; g.fillStyle = '#9ca3af'; g.textAlign = 'center'; g.fillText('(nothing)', -cw / 2 + 510, y + 2); } }
  });
  // red circle drawn around the empty row on "no snack"
  const k = clamp01((f - 520) / 10);
  if (k > 0) { const y = -ch / 2 + 220 + 2 * 150; g.save(); g.lineWidth = 12; g.strokeStyle = '#e8483f'; g.lineCap = 'round';
    g.beginPath(); g.ellipse(140, y, 300, 74, -0.03, -Math.PI * 0.95, -Math.PI * 0.95 + Math.PI * 2.1 * k); g.stroke(); g.restore(); }
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) calendar(g, f);
  if (st.shot === 2) stamp(g, f, 172, 200, W / 2, 470, 'NO SNACKS', { size: 110, fill: '#7cffc4', rot: -0.06 });
  if (st.shot === 3) stamp(g, f, 232, 260, W / 2, 470, 'NO SNACKS', { size: 110, fill: '#7cffc4', rot: 0.05 });
  if (st.shot === 5) {
    // the bar in her hand: card point at the hand rest (0.24 right, 1.12 up), projected
    const p = cardPoint(st.cam, MX, MZ, 0.13, 1.1), q = proj(p.x, p.y, p.z);
    callout(g, f, 368, 424, q, '440 CAL', { dx: 300, dy: 40, accent: '#e8483f', col: '#ffd84a', txt: PLUM, size: 72 });
  }
  if (st.shot === 6) plan(g, f);
  if (st.shot === 7 && f >= 568 && f <= 830) { g.save(); g.globalAlpha = clamp01((f - 566) / 4) * (1 - clamp01((f - 824) / 6)); g.translate(382, 120); g.scale(0.72, 0.72); drawPhone(g, f, PHONE); g.restore(); }
  if (st.shot === 9 && f >= 944) { for (let i = 0; i < 4; i++) { const t = ((f + i * 8) % 30) / 30; const r = 22 * Math.sin(Math.PI * t); if (r > 2) sparkle(g, 760 + 120 * Math.cos(i * 1.6), 560 + 90 * Math.sin(i * 1.6), r); } }
  timestamp(g, f, [[109, 198, 'MONDAY', ''], [203, 258, 'TUESDAY', ''], [263, 350, 'WEDNESDAY', '3 PM'], [880, 951, 'WEDNESDAY', '3 PM'], [957, 1036, 'THURSDAY', '']]);
  captions(g, f);
}
