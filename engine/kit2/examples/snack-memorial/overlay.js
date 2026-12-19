import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner } from './ui.js';
import { drawPhone } from './phone.js';
import { PED, PORTRAIT, PACK1 } from './world.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 19): H-E-B 100 Calorie Packs Chocolate Chip Cookies 100 cal, 1 g protein; RXBAR High Protein Vanilla Peanut
// Butter Bars 5 ct 270 cal, 18 g protein per bar ($8.96 at Houston H-E-Bs); Clif Builders 290 cal, 20 g. Store aisles from
// product_store_junction (heb 15968513). Distances from a Montrose address (Westheimer & Montrose).
const PRODUCTS = [
  { name: 'H-E-B 100 Cal Cookie Packs', kind: 'hpack', a: '1g protein', b: '100 cal', cal: 100, protein: 1, fails: ['preset:Bulking'] },
  { name: 'RXBAR High Protein', kind: 'rxbar', a: '18g protein', b: '270 cal', cal: 270, protein: 18 },
  { name: 'Clif Builders Bar', kind: 'clifb', a: '20g protein', b: '290 cal', cal: 290, protein: 20 },
];
const PHONE = {
  f0: 338, f1: 708, time: '11:02', nav: true, navActive: 'Search', products: PRODUCTS,
  macroRows: [['Calories (kcal) per serving', 0.45, 0.95], ['Protein (g) per serving', 0.3, 0.9]],
  screens: [{ f: 338, screen: 'list' }, { f: 449, screen: 'where' }],
  steps: [{ f: 388, filters: true, tab: 'Macros' }, { f: 425, sel: 'preset:Bulking' }, { f: 438, filters: false }],
  taps: [{ f: 386, id: 'filters' }, { f: 423, id: 'preset:Bulking' }, { f: 436, id: 'done' }, { f: 446, id: 'nav:Search' }, { f: 456, id: 'radius:5' }, { f: 463, id: 'input' }, { f: 485, id: 'search' }, { f: 632, id: 'match:0' }],
  where: {
    radius: 5, radiusF: 458, typeA: 465, typeB: 482, text: 'RXBAR High Protein', submitF: 487, matchHi: 492, storesF: 637, sortF: 99999, hi: [664, 720, 'Montrose Market H-E-B'],
    product: { name: 'RXBAR High Protein, 5 ct', kind: 'rxbar' },
    matches: [{ name: 'RXBAR High Protein, Vanilla PB', kind: 'rxbar', sub: '270 cal · 18g protein' }, { name: 'RXBAR High Protein, Strawberry PB', kind: 'rxbar', sub: '260 cal · 18g protein' }],
    stores: [
      { name: 'Montrose Market H-E-B', addr: '1701 W Alabama St', dist: 0.6, price: 8.96, aisle: 'Front Edge of Healthy Living, A1', brand: 'H-E-B' },
      { name: 'Buffalo Heights H-E-B', addr: '3663 Washington Ave', dist: 1.6, price: 8.96, aisle: 'In Healthy Living, A1', brand: 'H-E-B' },
      { name: 'Buffalo Market H-E-B', addr: '5225 Buffalo Speedway', dist: 2.2, price: 8.96, aisle: 'Aisle 13, A5', brand: 'H-E-B' },
      { name: 'MacGregor Market H-E-B', addr: '6055 South Fwy', dist: 2.6, price: 8.96, aisle: 'Aisle 3, A6', brand: 'H-E-B' },
      { name: 'The Heights H-E-B', addr: '2300 N Shepherd Dr', dist: 4.2, price: 8.96, aisle: 'In Healthy Living, A1', brand: 'H-E-B' },
    ],
  },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 72, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** memorial title card: dark card with gold rule, "IN LOVING MEMORY" + "THE SNACK PACKS" */
function titleCard(g, f, f0, f1) { if (f < f0 || f > f1) return; const a = backOut((f - f0) / 6, 1.6), out = 1;
  g.save(); g.globalAlpha = out; g.translate(W / 2, 330); g.scale(a, a);
  g.fillStyle = 'rgba(30,18,34,0.88)'; rr(g, -420, -110, 840, 210, 26); g.fill(); g.lineWidth = 6; g.strokeStyle = '#e9c46a'; g.stroke();
  g.fillStyle = '#e9c46a'; g.font = '40px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('IN LOVING MEMORY', 0, -50);
  g.fillStyle = '#ffffff'; g.font = '64px Archivo'; g.fillText('THE SNACK PACKS', 0, 18);
  g.fillStyle = '#c9b8d6'; g.font = '700 28px Manrope'; g.fillText('100 calories each · gone too soon', 0, 72); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) titleCard(g, f, 14, 120);
  if (st.shot === 2) callout(g, f, 132, 151, proj(PACK1[0], PACK1[1] + 0.07, PACK1[2] + 0.013), 'ACTUAL SIZE', { dx: -170, dy: -330, accent: '#8e1f3a', size: 54 });
  if (st.shot === 5) { callout(g, f, 266, 326, proj(PORTRAIT[0] + 0.05, 1.45, -3.03), '1g PROTEIN', { dx: 120, dy: -420, accent: '#e8483f', size: 66 }); stamp(g, f, 292, 326, W / 2, 1150, 'PER PACK', { size: 96, fill: '#ffffff', box: '#2a1630', lw: 10 }); }
  if (st.shot === 6) { drawPhone(g, f, PHONE); chip(g, f, 540, 630, '270 CAL · 18g PROTEIN', '#ea580c', 170, 52, -0.03); }
  if (st.shot === 8) chip(g, f, 818, 860, '×42', '#7a3b1f', 330, 110, -0.06);
  captions(g, f);
}
