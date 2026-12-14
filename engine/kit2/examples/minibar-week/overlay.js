import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = { // Goal Presets Cutting → Sort Protein → Barebells → product locator (H-E-B, Aisle 5, A13)
  f0: 380, f1: 686, time: '9:12', nav: true, navActive: 'Search', basis: 'Per 100 Cal',
  macroRows: [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0.0, 0.45]],
  steps: [{ f: 414, filters: true, tab: 'Macros' }, { f: 460, sel: 'preset:Cutting' }, { f: 478, filters: false }, { f: 496, sort: 'Protein' }, { f: 514, hi: 'Barebells Bar' }, { f: 526, sheet: true }, { f: 600, verdict: true }],
  taps: [{ f: 412, id: 'filters' }, { f: 458, id: 'preset:Cutting' }, { f: 476, id: 'done' }, { f: 494, id: 'sort:Protein' }, { f: 524, id: 'row:Barebells Bar' }],
  products: [
    { name: 'Snickers Bar', kind: 'candy', a: '250 cal', b: '5g protein', protein: 5, fails: ['preset:Cutting'] },
    { name: 'Built Puff Bar', kind: 'puff', a: '140 cal', b: '17g protein', protein: 17 },
    { name: 'Nature Valley Crunchy', kind: 'nvgran', a: '190 cal', b: '3g protein', protein: 3, fails: ['preset:Cutting'] },
    { name: 'Barebells Bar', kind: 'bbar', a: '200 cal', b: '20g protein', protein: 20 },
  ],
  detail: { name: 'Barebells Bar', kind: 'bbar', sub: '200 cal · 20g protein · 1g sugar', extra: 'Cookies & Cream', verdict: 'Meets every filter',
    store: { name: 'H-E-B', addr: 'In stock · 4-pack', dist: '1.2 mi', price: '$9.47', aisle: 'Aisle 5, A13', hiF: 664 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** receipt card: title + lines [{f, left, right, col}] — slides down from the top */
function receipt(g, f, f0, x, y, w, title, sub, lines) { if (f < f0) return; const k = easeOut((f - f0) / 10), yy = y - (1 - k) * 700;
  const h = 150 + lines.length * 74;
  g.save(); g.translate(x - w / 2, yy); g.rotate(-0.015);
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30; g.fillStyle = '#fffdf6';
  g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, h); for (let i = 0; i <= 20; i++) g.lineTo(w - i * w / 20, h + (i % 2 ? 0 : 16)); g.closePath(); g.fill(); g.shadowBlur = 0;
  g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '52px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, w / 2, 56);
  g.fillStyle = '#6b7280'; g.font = '700 28px Manrope'; g.fillText(sub, w / 2, 104);
  g.setLineDash([10, 10]); g.strokeStyle = '#c9c2cf'; g.lineWidth = 4; g.beginPath(); g.moveTo(30, 132); g.lineTo(w - 30, 132); g.stroke(); g.setLineDash([]);
  lines.forEach((L, i) => { if (f < L.f) return; const a = backOut((f - L.f) / 7, 2), ly = 172 + i * 74;
    g.save(); g.translate(0, ly); g.globalAlpha = clamp01((f - L.f) / 4); g.font = '700 36px Manrope'; g.textAlign = 'left'; g.fillStyle = '#1f2937'; g.fillText(L.left, 36, 0);
    g.textAlign = 'right'; g.translate(w - 36, 0); g.scale(a, a); g.font = '56px Archivo'; g.fillStyle = L.col; g.fillText(L.right, 0, 2); g.restore(); });
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 91, 'CUTTING', { y: 300, size: 104, bg: '#2a9d8f' }); chip(g, f, 34, 91, '5-NIGHT WORK TRIP', '#4f8fd6', 500, 60); }
  if (st.shot === 2) { chip(g, f, 92, 266, 'MONDAY', '#e8483f', 230, 72); if (f >= 190) stamp(g, f, 190, 266, W / 2, 440, '250 CAL · 5g PROTEIN', { size: 70, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 3) { chip(g, f, 267, 351, 'TUESDAY', '#e8483f', 230, 72); if (f >= 300) stamp(g, f, 300, 351, W / 2, 430, 'AGAIN', { size: 110, fill: '#ffd84a' }); }
  if (st.shot === 4) { chip(g, f, 352, 386, 'WEDNESDAY', '#f2a02c', 230, 72); drawPhone(g, f, PHONE); }
  if (st.shot === 5) { if (f < 721) chip(g, f, 701, 720, 'THURSDAY', '#2a9d8f', 230, 72); else chip(g, f, 721, 774, 'FRIDAY', '#2a9d8f', 230, 72); }
  if (st.shot === 6) {
    chip(g, f, 777, 845, 'CHECKOUT', '#4f8fd6', 230, 72);
    receipt(g, f, 826, W / 2, 150, 780, 'HOTEL BILL', 'Room 1408 · 5 nights', [{ f: 836, left: 'Minibar candy bar', right: '$12', col: '#e8483f' }, { f: 853, left: 'Minibar candy bar', right: '$12', col: '#e8483f' }]);
    receipt(g, f, 892, W / 2, 500, 640, 'H-E-B', 'Aisle 5, A13', [{ f: 930, left: 'Barebells 4-pack', right: '$9.47', col: '#15803d' }]);
  }
  captions(g, f);
}
