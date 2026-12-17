import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PRODUCTS = [
  { name: 'Chocolate Candy Bar', kind: 'candy', a: '4g protein', b: '250 cal', cal: 250, protein: 4, fails: ['preset:Cutting'] },
  { name: 'Chips Ahoy! Cookies', kind: 'ahoy', a: '2g protein', b: '160 cal', cal: 160, protein: 2, fails: ['preset:Cutting'] },
  { name: 'Quest Hero Bar', kind: 'qbar', a: '18g protein', b: '150 cal', cal: 150, protein: 18 },
  { name: 'Nature Valley Protein', kind: 'nvgran', a: '10g protein', b: '190 cal', cal: 190, protein: 10 },
];
const DETAIL = { name: 'Quest Hero Bar', kind: 'qbar', sub: '150 cal · 18g protein · 1g sugar', extra: 'Crispy Cookies & Cream', verdict: 'Meets every filter' };
const PHONE = { // Goal Presets → Cutting, Sort → Protein → Quest Hero Bar
  f0: 365, f1: 582, time: '3:02', sortBar: true,
  macroRows: [['Protein (g) per 100 cal', 0.45, 1.0], ['Calories per serving', 0.0, 0.55]],
  steps: [{ f: 376, filters: true, tab: 'Macros' }, { f: 401, sel: 'preset:Cutting' }, { f: 419, filters: false }, { f: 432, sort: 'Protein' }, { f: 466, hi: 'Quest Hero Bar' }, { f: 480, sheet: true }, { f: 552, verdict: true }],
  taps: [{ f: 373, id: 'filters' }, { f: 399, id: 'preset:Cutting' }, { f: 417, id: 'done' }, { f: 430, id: 'sort:Protein' }, { f: 476, id: 'row:Quest Hero Bar' }],
  products: PRODUCTS, detail: DETAIL,
};
const LOCATOR = { // product sheet: Gulfgate H-E-B row (real DB aisle + price)
  f0: 661, f1: 721, time: '3:03', sortBar: true, steps: [{ f: 0, sel: 'preset:Cutting' }, { f: 0, sort: 'Protein' }, { f: 0, sheet: true }, { f: 0, verdict: true }], taps: [],
  products: PRODUCTS,
  detail: { ...DETAIL, store: { name: 'Gulfgate H-E-B', addr: '3111 Woodridge', aisle: 'Aisle 8', dist: '2.6 mi', price: '$2.82', hiF: 704 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 84, rot = 0) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** infomercial starburst ("NEW!") */
function burst(g, f, f0, f1, x, y, text) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(-0.2 + 0.05 * Math.sin(f * 0.3)); g.scale(k, k);
  g.fillStyle = '#ffd84a'; g.beginPath(); for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 105 : 150; g.lineTo(r * Math.cos(a), r * Math.sin(a)); } g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#e8483f'; g.font = '70px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 6); g.restore(); }
/** "before" footage tag, top-left, flickering like an old tape */
function before(g, f) { g.save(); g.globalAlpha = 0.85 + 0.15 * Math.sin(f * 1.7); g.fillStyle = '#ffffff'; g.font = '56px Archivo'; g.textAlign = 'left'; g.fillText('BEFORE', 70, 250);
  g.fillStyle = '#e8483f'; g.beginPath(); g.arc(365, 232, 14, 0, 7); g.fill(); g.restore(); }
/** scrolling fine print under the payoff */
function finePrint(g, f, f0) { if (f < f0) return; const a = clamp01((f - f0) / 8);
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(0,0,0,0.62)'; g.fillRect(0, 1560, W, 120);
  g.fillStyle = '#ffffff'; g.font = '600 30px Manrope'; g.textAlign = 'left'; g.textBaseline = 'middle';
  const t = '*Side effects may include: telling every coworker about it, forwarding the app to the group chat, saying "macros" at lunch.   ';
  g.fillText(t, W - (f - f0) * 9, 1620); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.set === 'bw') before(g, f);
  if (st.shot === 3) chip(g, f, 152, 181, 'MEET CARMEN', '#7b5cd6');
  if (st.shot === 4) callout(g, f, 214, 294, proj(-0.2, 1.62, -0.75), '250 CAL · 4G PROTEIN', { dx: 40, dy: -300, accent: '#e8483f', size: 50 });
  if (st.shot === 5) burst(g, f, 300, 364, W - 230, 420, 'NEW!');
  if (st.shot === 6) drawPhone(g, f, PHONE);
  if (st.shot === 7) chip(g, f, 597, 640, 'NOT SOLD IN STORES!', '#e8483f', 340, 76, -0.05);
  if (st.shot === 7) chip(g, f, 641, 660, 'JUST KIDDING', '#2a9d8f', 340, 86, 0.05);
  if (st.shot === 8) drawPhone(g, f, LOCATOR);
  if (st.shot === 9) finePrint(g, f, 736);
  captions(g, f);
  if (f >= 110 && f <= 121) { g.fillStyle = `rgba(0,0,0,${Math.min(1, (6 - Math.abs(f - 115.5)) / 3)})`; g.fillRect(0, 0, W, H); }
}
