import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone } from './phone.js';
import { cakeFront, CAKE_R } from './world.js';
import { cakeK, TOPPLE } from './story.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 21): Perfect Bar 17g Protein Bar, Peanut Butter — 340 cal, 17 g protein per 71 g bar (479 cal / 100 g,
// 24 g protein / 100 g); Whole Foods Market Domain, Austin: Dairy, $9.99 (4 ct). Purely Elizabeth Protein Granola Cinnamon Toast
// 230 cal / 10 g; Mezcla Peanut Butter Chocolate Snack Bar 150 cal / 11 g (both Whole Foods). Plain rice cake (35 cal, 1 g) is generic.
const PRODUCTS = [
  { name: 'Plain Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, protein: 1, fails: ['preset:Bulking'] },
  { name: 'Mezcla Snack Bar', kind: 'mezcla', a: '150 cal', b: '11g protein', cal: 150, protein: 11 },
  { name: 'Purely Elizabeth Granola', kind: 'pegran', a: '230 cal', b: '10g protein', cal: 230, protein: 10 },
  { name: 'Perfect Bar', kind: 'pfbar', a: '340 cal', b: '17g protein', cal: 340, protein: 17 },
];
const PHONE = {
  f0: 462, f1: 794, time: '7:02', sortBar: true, products: PRODUCTS,
  macroRows: [['Calories (kcal) per 100g', 0.5, 1.0], ['Protein (g) per 100g', 0.25, 0.9]], basis: 'Per 100g',
  steps: [{ f: 508, filters: true, tab: 'Macros' }, { f: 546, sel: 'preset:Bulking' }, { f: 562, filters: false }, { f: 588, sort: 'Calories' }, { f: 614, hi: 'Perfect Bar' }, { f: 640, sheet: true }, { f: 656, verdict: true }],
  taps: [{ f: 505, id: 'filters' }, { f: 543, id: 'preset:Bulking' }, { f: 559, id: 'done' }, { f: 585, id: 'sort:Calories' }, { f: 637, id: 'row:Perfect Bar' }],
  detail: { name: 'Perfect Bar', kind: 'pfbar', sub: '340 cal · 17g protein', extra: 'Peanut Butter · 4 ct', verdict: 'Meets every filter',
    store: { name: 'Whole Foods Domain', addr: 'Austin, TX', aisle: 'Dairy', dist: '', price: '$9.99', hiF: 767 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** fight-poster lower third: name + record */
function tale(g, f, f0, f1, name, line, col) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate((1 - k) * -W, 0);
  g.fillStyle = col; rr(g, 60, 250, 560, 120, 18); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffffff'; g.font = '78px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(name, 92, 314);
  g.fillStyle = '#1f2937'; rr(g, 60, 360, 640, 70, 14); g.fill(); g.stroke(); g.fillStyle = '#ffd84a'; g.font = '700 36px Manrope'; g.fillText(line, 92, 397);
  g.restore(); }
/** ring card: big round card held up (overlay) */
function roundCard(g, f, f0, f1, top, big, y = 400, sc = 1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 9, 1.8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(-0.05 + 0.02 * Math.sin((f - f0) * 0.2)); g.scale(k * sc, k * sc);
  g.fillStyle = '#ffffff'; rr(g, -330, -190, 660, 380, 30); g.fill(); g.lineWidth = 12; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#d64545'; rr(g, -300, -160, 600, 90, 18); g.fill(); g.lineWidth = 6; g.stroke();
  g.fillStyle = '#ffffff'; g.font = '62px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(top, 0, -112);
  g.fillStyle = '#1f2937'; g.font = `${big.length > 6 ? 118 : 160}px Archivo`; g.fillText(big, 0, 52);
  g.restore(); }
/** face on the rice cake's front, drawn in the face's own projected plane (fierce, then dizzy once it is down) */
function cakeFace(g, f, proj) {
  const k = cakeK(f), a = -k * Math.PI / 2, c = cakeFront(k), up = [0, Math.cos(a), Math.sin(a)];
  const P0 = proj(...c), PU = proj(c[0], c[1] + up[1] * CAKE_R, c[2] + up[2] * CAKE_R), PR = proj(c[0] + CAKE_R, c[1], c[2]);
  const ux = (PU.x - P0.x), uy = (PU.y - P0.y), rx = (PR.x - P0.x), ry = (PR.y - P0.y);
  g.save(); g.setTransform(rx / 100, ry / 100, -ux / 100, -uy / 100, P0.x, P0.y);   // local units: radius 100, +y up
  g.fillStyle = PLUM; g.strokeStyle = PLUM; g.lineCap = 'round';
  const down = f >= TOPPLE[1];
  if (!down) {
    for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 30, 14, 9, 11, 0, 0, 7); g.fill(); }
    g.lineWidth = 9; g.beginPath(); g.moveTo(-50, 42); g.lineTo(-14, 30); g.moveTo(50, 42); g.lineTo(14, 30); g.stroke();   // angry brows
    g.lineWidth = 7; g.beginPath(); g.moveTo(-22, -34); g.quadraticCurveTo(0, -26, 22, -34); g.stroke();                   // smug mouth (y up = flipped)
  } else {
    g.lineWidth = 8; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 30 - 11, 3); g.lineTo(s * 30 + 11, 25); g.moveTo(s * 30 + 11, 3); g.lineTo(s * 30 - 11, 25); g.stroke(); }
    g.beginPath(); g.ellipse(0, -30, 12, 9, 0, 0, 7); g.stroke();
  }
  g.restore();
  if (down) { const L = f - TOPPLE[1]; for (let i = 0; i < 3; i++) { const t = L * 0.12 + i * 2.09; const x = P0.x + Math.cos(t) * 90, y = P0.y - 95 + Math.sin(t) * 22;
    g.save(); g.translate(x, y); g.rotate(t); g.fillStyle = '#ffd84a'; g.strokeStyle = PLUM; g.lineWidth = 4; g.beginPath();
    for (let j = 0; j < 10; j++) { const r = j % 2 ? 9 : 22, an = j * Math.PI / 5; j ? g.lineTo(r * Math.cos(an), r * Math.sin(an)) : g.moveTo(r, 0); } g.closePath(); g.fill(); g.stroke(); g.restore(); } }
}
/** growl lines near Dante's belly */
function growl(g, f, p) { if (f < 1004) return; const k = clamp01((f - 1004) / 6); g.save(); g.globalAlpha = k; g.strokeStyle = PLUM; g.lineWidth = 7; g.lineCap = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const r = 60 + i * 26 + 6 * Math.sin(f * 0.6); g.beginPath(); g.arc(p.x, p.y, r, s > 0 ? -0.5 : Math.PI - 0.5, s > 0 ? 0.5 : Math.PI + 0.5); g.stroke(); }
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 3) { chip(g, f, 100, 183, '138 LB', '#2f4f7a', 300, 64, -0.04); chip(g, f, 162, 183, 'BULKING', '#e8833a', 430, 56, 0.04); tale(g, f, 184, 218, 'DANTE', '0 wins · 1 rice cake', '#d64545'); }
  if (st.shot === 4) chip(g, f, 253, 304, 'UNDEFEATED', '#2f6fb3', 320, 72, -0.04);
  if (st.shot === 5 || st.shot === 9) cakeFace(g, f, proj);
  if (st.shot === 5) { tale(g, f, 306, 418, 'BREAKFAST', 'undefeated all week', '#2f6fb3'); stamp(g, f, 372, 418, W / 2, 560, '35 CAL', { size: 140, fill: '#ffffff', box: '#2f6fb3' }); }
  if (st.shot === 6) roundCard(g, f, 421, 456, 'ROUND', '1');
  if (st.shot === 7) drawPhone(g, f, PHONE);
  if (st.shot === 8) { stamp(g, f, 817, 832, 300, 420, 'JAB!', { size: 120, fill: '#ffd84a', rot: -0.12 }); stamp(g, f, 833, 850, 780, 470, 'JAB!', { size: 120, fill: '#ffd84a', rot: 0.1 }); stamp(g, f, 851, 862, W / 2, 330, 'GONE!', { size: 150, fill: '#ffffff', box: '#d64545' }); }
  if (st.shot === 9) stamp(g, f, TOPPLE[1], 918, W / 2, 380, 'DOWN!', { size: 160, fill: '#ffd84a', rot: -0.1 });
  if (st.shot === 10) banner(g, f, 925, 963, 'AND THE WINNER IS…', { y: 235, size: 66, bg: '#1f2a44' });
  if (st.shot === 11) { roundCard(g, f, 987, 1051, 'ROUND 2', 'LUNCH', 255, 0.7); growl(g, f, proj(-0.27 - 0.02, 0.62 + 0.95, -2.45)); }
  captions(g, f);
}
