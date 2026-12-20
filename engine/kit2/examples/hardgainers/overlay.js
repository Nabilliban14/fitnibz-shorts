import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { TX, TZ } from './story.js';
import { PLATE, CAKES } from './world.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 20): Kind 20g Protein Max Bars, Crispy Chocolate Peanut Butter, 4 ct — 250 cal, 20 g protein per bar
// (424 cal / 100 g, 34 g protein / 100 g); Bee Cave H-E-B: Aisle 10, B15, $7.28. Kind 12g Protein Bar Crunchy PB 250 cal, 12 g.
// The chewy granola bar (90 cal, 1 g protein) and rice cakes (35 cal) are generic, unnamed.
const PRODUCTS = [
  { name: 'Chewy Granola Bar', kind: 'granb', a: '90 cal', b: '1g protein', cal: 90, protein: 1, fails: ['preset:Bulking'] },
  { name: 'Kind Protein Bar', kind: 'pnbar', a: '250 cal', b: '12g protein', cal: 250, protein: 12 },
  { name: 'Plain Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, protein: 1, fails: ['preset:Bulking'] },
  { name: 'Kind Protein Max Bar', kind: 'kindmax', a: '250 cal', b: '20g protein', cal: 251, protein: 20 },
];
const PHONE = {
  f0: 410, f1: 712, time: '6:14', sortBar: true, products: PRODUCTS,
  macroRows: [['Calories (kcal) per 100g', 0.5, 1.0], ['Protein (g) per 100g', 0.25, 0.9]], basis: 'Per 100g',
  steps: [{ f: 445, filters: true, tab: 'Macros' }, { f: 475, sel: 'preset:Bulking' }, { f: 494, filters: false }, { f: 514, sort: 'Calories' }, { f: 545, hi: 'Kind Protein Max Bar' }, { f: 582, sheet: true }, { f: 600, verdict: true }],
  taps: [{ f: 442, id: 'filters' }, { f: 472, id: 'preset:Bulking' }, { f: 491, id: 'done' }, { f: 511, id: 'sort:Calories' }, { f: 579, id: 'row:Kind Protein Max Bar' }],
  detail: { name: 'Kind Protein Max Bar', kind: 'kindmax', sub: '250 cal · 20g protein', extra: 'Crispy Choc PB · 4 ct', verdict: 'Meets every filter',
    store: { name: 'Bee Cave H-E-B', addr: 'Bee Cave, TX', aisle: 'Aisle 10, B15', dist: '', price: '$7.28', hiF: 690 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** HELLO my name is sticker (top of frame) */
function nameTag(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 330); g.rotate(-0.04); g.scale(k, k);
  g.fillStyle = '#d63a3a'; rr(g, -300, -140, 600, 280, 30); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffffff'; g.font = '56px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HELLO', 0, -92); g.font = '700 28px Manrope'; g.fillText('my name is', 0, -48);
  g.fillStyle = '#ffffff'; rr(g, -260, -20, 520, 140, 16); g.fill(); g.fillStyle = '#1f2937'; g.font = 'italic 700 82px Manrope'; g.fillText('Tyrell', 0, 52); g.restore(); }
/** sign-up clipboard: NEXT WEEK'S SNACKS — TYRELL */
function clipboard(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 360); g.rotate(0.03); g.scale(k, k);
  g.fillStyle = '#a87a52'; rr(g, -300, -170, 600, 340, 22); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffffff'; rr(g, -260, -120, 520, 270, 10); g.fill(); g.stroke();
  g.fillStyle = '#9aa3ad'; rr(g, -70, -190, 140, 56, 14); g.fill(); g.stroke();
  g.fillStyle = '#2f4f7a'; g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("NEXT WEEK'S", 0, -70); g.fillText('SNACKS:', 0, -20);
  if (f >= f0 + 14) { const n = Math.min(6, Math.floor((f - f0 - 14) / 2) + 1); g.fillStyle = '#c0392b'; g.font = 'italic 700 70px Manrope'; g.fillText('Tyrell'.slice(0, n), 0, 70); }
  g.restore(); }
/** worried faces on the 3D rice cakes: eyes, a wobbly mouth and a sweat drop at each cake's projected centre */
function worried(g, f, proj) { CAKES.forEach(([dx, dy, dz], i) => { const p = proj(PLATE[0] + dx, 0.77 + dy + 0.02, PLATE[2] + dz + 0.072), q = proj(PLATE[0] + dx + 0.07, 0.77 + dy, PLATE[2] + dz);
  const r = Math.abs(q.x - p.x) * 0.9, k = backOut(clamp01((f - 846 - i * 3) / 6), 2); if (k <= 0) return;
  g.save(); g.translate(p.x, p.y + Math.sin(f * 0.9 + i) * 2); g.scale(k, k); g.fillStyle = PLUM;
  g.beginPath(); g.arc(-r * 0.32, -r * 0.08, r * 0.1, 0, 7); g.arc(r * 0.32, -r * 0.08, r * 0.1, 0, 7); g.fill();
  g.lineWidth = r * 0.07; g.strokeStyle = PLUM; g.beginPath(); g.moveTo(-r * 0.5, -r * 0.3); g.lineTo(-r * 0.2, -r * 0.24); g.moveTo(r * 0.5, -r * 0.3); g.lineTo(r * 0.2, -r * 0.24); g.stroke();
  g.beginPath(); for (let j = 0; j <= 8; j++) { const x = -r * 0.25 + j * r * 0.0625, y = r * 0.18 + Math.sin(j * 1.6) * r * 0.04; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  const t = ((f - 846) * 0.05 + i * 0.3) % 1; g.fillStyle = '#9fd4ff'; g.lineWidth = r * 0.04; g.beginPath(); g.ellipse(r * 0.62, -r * 0.2 + t * r * 0.4, r * 0.08, r * 0.12, 0, 0, 7); g.fill(); g.stroke();
  g.restore(); }); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { nameTag(g, f, 18, 105); }
  if (st.shot === 2) chip(g, f, 112, 230, 'BULKING', '#e8833a', 300, 64, -0.04);
  if (st.shot === 3) stamp(g, f, 236, 280, W / 2, 1130, '90 CAL', { size: 140, fill: '#ffffff', box: '#d63a3a' });
  if (st.shot === 4) stamp(g, f, 296, 325, W / 2, 330, 'GASP!', { size: 150, fill: '#ffd84a', rot: -0.08 });
  if (st.shot === 5) callout(g, f, 340, 412, proj(-0.5, 1.75, -1.3), 'BIG LOU', { dx: -60, dy: -300, accent: '#2f4f7a', size: 60 });
  if (st.shot === 6) drawPhone(g, f, PHONE);
  if (st.shot === 7) stamp(g, f, 744, 767, W / 2, 330, 'BOUGHT THE BOX', { size: 80, fill: '#ffffff', box: '#2a1630' });
  if (st.shot === 8) clipboard(g, f, 772, 842);
  if (st.shot === 9) { worried(g, f, proj); stamp(g, f, 860, 891, W / 2, 330, 'WORRIED', { size: 110, fill: '#f3e3c3', box: '#7a4a2f' }); }
  captions(g, f);
}
