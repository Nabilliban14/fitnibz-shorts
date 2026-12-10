import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 403, f1: 778, time: '6:12', sortBar: true,
  macroRows: [['Calories (kcal) per 100 g', 0.45, 0.95], ['Protein (g) per 100 g', 0.25, 0.9]], basis: 'Per 100g',
  steps: [{ f: 462, filters: true, tab: 'Macros' }, { f: 495, sel: 'preset:Bulking' }, { f: 518, filters: false }, { f: 537, sort: 'Calories' }, { f: 566, hi: 'Catalina Crunch Granola' }, { f: 600, sheet: true }, { f: 690, verdict: true }],
  taps: [{ f: 460, id: 'filters' }, { f: 493, id: 'preset:Bulking' }, { f: 516, id: 'done' }, { f: 535, id: 'sort:Calories' }, { f: 598, id: 'row:Catalina Crunch Granola' }],
  products: [
    { name: 'Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: 'Nature Valley Granola', kind: 'nvgran', a: '190 cal', b: '4g protein', cal: 190 },
    { name: 'Catalina Crunch Granola', kind: 'ccgran', a: '280 cal', b: '13g protein', cal: 280 },
    { name: 'Puffed Wheat Cereal', kind: 'cereal', a: '50 cal', b: '2g protein', cal: 50, fails: ['preset:Bulking'] },
  ],
  detail: { name: 'Catalina Crunch Granola', kind: 'ccgran', sub: '280 cal · 13g protein', extra: 'Peanut Butter · Goal: Bulking ✓', verdict: 'Meets every filter',
    store: { name: 'Riverpark H-E-B', addr: 'In stock', dist: '1.2 mi', price: '$6.97', aisle: 'Aisle 8 · A19', hiF: 772 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -60, w, 120, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function think(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; const x = Math.min(W - 230, p.x + 230), y = Math.max(360, p.y - 250);
  for (const [dx, dy, r] of [[-130, 150, 16], [-90, 110, 24]]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + dx, y + dy, r * k, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); }
  g.translate(x, y); g.scale(k, k); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 170, 110, 0, 0, 7); g.fill(); g.lineWidth = 8; g.stroke(); productIcon(g, 'ccgran', 0, 0, 1.7);
  g.fillStyle = '#e0457b'; g.font = '50px Archivo'; g.textAlign = 'center'; g.fillText('♥', 95, -50); g.restore(); }
function bananas(g, f) { if (f < 330) return; const k = backOut((f - 330) / 7, 2), n = Math.min(4, 1 + Math.floor((f - 334) / 7));
  g.save(); g.translate(W / 2, 330); g.scale(k, k); g.fillStyle = '#ffffff'; rr(g, -380, -80, 760, 160, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '46px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('BANANAS PASSED', -350, 4);
  for (let i = 0; i < n; i++) { g.save(); g.translate(170 + i * 48, -18); g.lineCap = 'round'; g.lineWidth = 30; g.strokeStyle = PLUM; g.beginPath(); g.arc(0, 0, 40, 0.5, 2.6); g.stroke(); g.lineWidth = 18; g.strokeStyle = '#ffd84a'; g.beginPath(); g.arc(0, 0, 40, 0.5, 2.6); g.stroke(); g.restore(); }
  g.restore(); }
function speed(g, f, f0, f1) { if (f < f0 || f > f1) return; g.save(); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const y = 420 + ((i * 137) % 900), x0 = (i % 2 ? 80 : W - 80) , len = 120 + (i * 53) % 140, ph = ((f * 40 + i * 70) % 300) / 300; g.lineWidth = 8; g.globalAlpha = 0.6 * (1 - ph);
    g.beginPath(); g.moveTo(x0 + (i % 2 ? 1 : -1) * ph * 60, y); g.lineTo(x0 + (i % 2 ? 1 : -1) * (ph * 60 + len), y); g.stroke(); } g.restore(); }
function qmarks(g, f, f0, x, y) { if (f < f0) return; [[-90, 0], [0, -50], [90, 0]].forEach(([dx, dy], i) => { const k = backOut(clamp01((f - f0 - i * 4) / 7), 2.4); if (k <= 0) return;
  g.save(); g.translate(x + dx, y + dy + 6 * Math.sin(f * 0.3 + i)); g.scale(k, k); g.font = '100px Archivo'; g.textAlign = 'center'; g.lineWidth = 14; g.strokeStyle = PLUM; g.lineJoin = 'round'; g.strokeText('?', 0, 0); g.fillStyle = '#ffd84a'; g.fillText('?', 0, 0); g.restore(); }); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 8, 107, 'BULKING', { y: 330, size: 84, bg: '#4f8fd6' }); }
  if (st.shot === 2) { think(g, f, 140, 200, proj(0.0, 1.5, -2.02)); }
  if (st.shot === 3) chip(g, f, 203, 272, '20 MINUTES LATER', '#c39be0');
  if (st.shot === 4) chip(g, f, 275, 305, 'STILL LOOKING', '#e8833a');
  if (st.shot === 5) bananas(g, f);
  if (st.shot === 7) { speed(g, f, 791, 835); if (f >= 795) stamp(g, f, 795, 835, W / 2, 1150, 'AISLE 8!', { size: 110, fill: '#ffd84a' }); }
  if (st.shot === 8 && f >= 838) stamp(g, f, 838, 865, W / 2, 1150, 'WRONG WAY', { size: 110, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 9 && f >= 884) stamp(g, f, 884, 907, W / 2, 330, 'FOUND IT', { size: 110, fill: '#ffffff', box: '#56a85e' });
  if (st.shot === 10) { if (f >= 920) qmarks(g, f, 920, W / 2, 560); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
