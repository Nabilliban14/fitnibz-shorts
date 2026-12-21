import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, sparkle, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { BUCKET } from './world.js';
export { fontsReady, setWords };
// Real DB numbers (per ½ cup / 120 mL): H-E-B Egg Nog 210 cal, 24g sugar; Borden Classic Egg Nog 180 cal;
// Califia Farms Holiday Nog Almond Milk 50 cal, 9g sugar ($4.78, Vintage Park Market H-E-B, 10919 Louetta Rd, Houston);
// Blue Diamond Almond Breeze Dairy Free Nog 70 cal.
const ALLG = ['Dairy', 'Eggs', 'Fish', 'Shellfish', 'Peanuts', 'Tree Nuts', 'Wheat', 'Soy', 'Sesame', 'Gluten'];
const PRODUCTS = [
  { name: 'H-E-B Egg Nog', kind: 'hebnog', a: '210 cal', b: '24g sugar', fails: ['allg:Dairy'] },
  { name: 'Borden Classic Egg Nog', kind: 'bordnog', a: '180 cal', b: '22g sugar', fails: ['allg:Dairy'] },
  { name: 'Califia Farms Holiday Nog', kind: 'calinog', a: '50 cal', b: 'Dairy-Free' },
  { name: 'Almond Breeze Nog', kind: 'abnog', a: '70 cal', b: 'Dairy-Free' },
];
const CALI = { name: 'Califia Farms Holiday Nog', kind: 'calinog', sub: '50 cal · 9g sugar · per ½ cup', extra: 'Almond milk · 48 oz', verdict: 'Meets every filter',
  store: { name: 'Vintage Park Market H-E-B', addr: '10919 Louetta Rd, Houston', aisle: 'Holiday Nog · 48 oz', dist: 'In store', price: '$4.78' } };
const PHONE = {
  f0: 500, f1: 784, time: '9:14', sortBar: false, allergens: ALLG,
  steps: [{ f: 520, filters: true }, { f: 538, tab: 'Tags' }, { f: 576, sel: 'allg:Dairy' }, { f: 594, filters: false }, { f: 608, hi: 'Califia Farms Holiday Nog' }, { f: 614, sheet: true }, { f: 704, verdict: true }],
  taps: [{ f: 516, id: 'filters' }, { f: 535, id: 'tab:Tags' }, { f: 575, id: 'allg:Dairy' }, { f: 591, id: 'done' }, { f: 607, id: 'row:Califia Farms Holiday Nog' }],
  products: PRODUCTS, detail: CALI,
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 66, rot = -0.03) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** sommelier tasting card: lines tick in on each word; the last one is a red cross */
function tasting(g, f) {
  if (f < 262 || f > 372) return;
  const k = easeOut((f - 262) / 8), out = clamp01((372 - f) / 6);
  const x0 = 150, y0 = 210, w = 470, h = 300;
  g.save(); g.globalAlpha = out; g.translate(x0 + w / 2, y0 + h / 2); g.rotate(-0.04); g.scale(k, k); g.translate(-w / 2, -h / 2);
  g.fillStyle = '#fbf3e2'; rr(g, 0, 0, w, h, 24); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#7a2632'; g.font = '46px Archivo'; g.textBaseline = 'middle'; g.fillText('TASTING NOTES', 32, 54);
  const rows = [['Nutmeg', 271, true], ['Vanilla', 298, true], ['Dairy', 343, false]];
  rows.forEach(([t, ff, ok], i) => { if (f < ff) return; const a = backOut((f - ff) / 6, 2), y = 122 + i * 62;
    g.save(); g.translate(32, y); g.scale(a, a); g.fillStyle = '#2a1630'; g.font = '44px Archivo'; g.fillText(t, 58, 4);
    g.lineWidth = 9; g.lineCap = 'round'; g.strokeStyle = ok ? '#2f8f6a' : '#d64545'; g.beginPath();
    if (ok) { g.moveTo(4, 2); g.lineTo(16, 16); g.lineTo(38, -14); } else { g.moveTo(4, -14); g.lineTo(36, 16); g.moveTo(36, -14); g.lineTo(4, 16); }
    g.stroke(); g.restore(); });
  g.restore();
}
/** spit arc: a few cream droplets from his mouth into the bucket */
function spitArc(g, f, st, proj) {
  // insert shot: his lips are above the frame; the eggnog comes in from the top edge on the line from his mouth and arcs down into the bucket
  if (!(st.spit >= 0) || !st.mouthW) return;
  const m = proj(...st.mouthW), b = proj(BUCKET[0], BUCKET[1] - 0.03, BUCKET[2]);
  const a = { x: m.x, y: Math.min(m.y, -40) }, peak = { x: (a.x + b.x) / 2 + 60, y: Math.max(a.y, 0) + 80 };
  for (let i = 0; i < 8; i++) {
    const t = clamp01(st.spit * 1.4 - i * 0.06); if (t <= 0 || t >= 1) continue;
    const u = 1 - t, x = u * u * a.x + 2 * u * t * peak.x + t * t * b.x, y = u * u * a.y + 2 * u * t * peak.y + t * t * b.y;
    g.save(); g.fillStyle = '#f3e3b8'; g.strokeStyle = PLUM; g.lineWidth = 6; g.beginPath(); g.ellipse(x, y, 30 - i * 2, 24 - i * 1.5, 0.6, 0, 7); g.fill(); g.stroke(); g.restore();
  }
  if (st.spit > 0.55) { const s = clamp01((st.spit - 0.55) * 2.5); for (let i = 0; i < 6; i++) { const ang = -Math.PI / 2 + (i - 2.5) * 0.45; sparkle(g, b.x + 120 * s * Math.cos(ang), b.y - 20 + 90 * s * Math.sin(ang), 22, '#ffffff'); } }
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 14, 104, 'LACTOSE INTOLERANT', '#d64545', 300, 62);
  if (st.shot === 2) chip(g, f, 116, 150, 'THE SOMMELIER', '#7a2632', 300, 70, 0.03);
  tasting(g, f);
  if (st.shot === 5) { stamp(g, f, 378, 450, W / 2, 380, '210 CAL', { size: 150, fill: '#ffd84a', rot: -0.06 }); chip(g, f, 418, 450, 'PER ½ CUP', '#7a2632', 560, 58, 0.04); }
  if (st.shot === 7) drawPhone(g, f, PHONE);
  if (st.shot === 8) timestamp(g, f, [[800, 852, '10 MIN LATER']]);
  if (st.shot === 9) stamp(g, f, 978, 1012, W / 2, 330, 'MAGNIFICENT', { size: 104, fill: '#ffffff', rot: -0.05 });
  if (st.shot === 12) { spitArc(g, f, st, proj); stamp(g, f, 1180, 1200, W / 2, 420, 'PTOO!', { size: 140, fill: '#ffffff', rot: -0.07 }); }
  captions(g, f);
}
