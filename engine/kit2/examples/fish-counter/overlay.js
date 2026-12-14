import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { CXc, CZc } from './story.js';
export { fontsReady, setWords };
const PHONE = { // Tags → Dietary: Pescatarian → Sort by Protein → H-E-B Keta Salmon → product sheet with the store aisle
  f0: 374, f1: 662, time: '8:58',
  dietary: ['Halal', 'Vegan', 'Vegetarian', 'Pescatarian', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Mediterranean'],
  steps: [{ f: 400, filters: true, tab: 'Macros' }, { f: 418, tab: 'Tags' }, { f: 447, sel: 'diet:Pescatarian' }, { f: 468, filters: false },
    { f: 490, sort: 'Protein' }, { f: 530, hi: 'H-E-B Keta Salmon' }, { f: 552, sheet: true }, { f: 608, verdict: true }],
  taps: [{ f: 398, id: 'filters' }, { f: 416, id: 'tab:Tags' }, { f: 445, id: 'diet:Pescatarian' }, { f: 466, id: 'done' }, { f: 488, id: 'sort:Protein' }, { f: 550, id: 'row:H-E-B Keta Salmon' }],
  products: [
    { name: 'Wild Planet Sardines', kind: 'sard', a: '18g protein', b: '130 cal', protein: 18 },
    { name: "Jack Link's Beef Jerky", kind: 'jerky', a: '15g protein', b: '80 cal', protein: 15, fails: ['diet:Pescatarian'] },
    { name: 'Wild Planet Tuna Cup', kind: 'tcup', a: '20g protein', b: '100 cal', protein: 20 },
    { name: 'H-E-B Keta Salmon', kind: 'ketabox', a: '29g protein', b: '170 cal', protein: 29 },
    { name: 'H-E-B Sockeye Portions', kind: 'sock', a: '24g protein', b: '160 cal', protein: 24 },
  ],
  detail: { name: 'H-E-B Keta Salmon', kind: 'ketabox', sub: '170 cal · 29g protein · 0g sugar', extra: 'Frozen fillets · 10 oz', verdict: 'Meets every filter',
    store: { name: 'H-E-B', addr: 'In stock', dist: 'This store', price: '$8.97', aisle: 'Aisle 7 · B28', hiF: 650 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function qmarks(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 5); [[-70, 0], [0, -40], [70, 0]].forEach(([dx, dy], i) => { const k = backOut(clamp01((f - f0 - i * 4) / 7), 2.4); if (k <= 0) return;
  g.save(); g.globalAlpha = out; g.translate(p.x + dx, p.y + dy + 6 * Math.sin(f * 0.3 + i)); g.scale(k, k); g.font = '90px Archivo'; g.textAlign = 'center'; g.lineWidth = 14; g.strokeStyle = PLUM; g.lineJoin = 'round'; g.strokeText('?', 0, 0); g.fillStyle = '#ffd84a'; g.fillText('?', 0, 0); g.restore(); }); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 68, 98, 'DINNER: MISSED?', '#e8483f');
  if (st.shot === 2) { banner(g, f, 112, 176, 'PESCATARIAN', { y: 330, size: 100, bg: '#2f6fb3' }); }
  timestamp(g, f, [[190, 220, '8:57', 'PM'], [330, 362, '8:58', 'PM'], [735, 767, '9:00', 'PM']]);
  if (st.shot === 3) { const p = proj(CXc, 2.05, CZc); qmarks(g, f, 278, 325, p); }
  if (st.shot === 5) drawPhone(g, f, PHONE);
  if (st.shot === 6 && f >= 690) chip(g, f, 690, 732, 'LEFT THE LINE', '#2a9d8f', 330, 70);
  if (st.shot === 7) { stamp(g, f, 770, 842, W / 2, 385, 'CORRECTION', { size: 132, fill: '#ffffff', box: '#e8483f' });
    if (st.keta) callout(g, f, 852, 898, proj(st.keta[0] + 0.1, st.keta[1] + 0.05, st.keta[2]), '29g PROTEIN', { dx: 300, dy: -60, accent: '#2f6fb3' }); }
  captions(g, f);
}
