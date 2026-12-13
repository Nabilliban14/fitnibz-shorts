import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 532, f1: 836, time: '4:12', nav: true, navActive: 'Search',
  macroRows: [], macroLabels: [['Protein Focused', ['Lean Protein', 'Protein-Dense Foods']], ['Other Filters', ['Low Fat', 'High Fiber', 'Low Sugar']]],
  steps: [{ f: 550, filters: true, tab: 'Macros' }, { f: 578, sel: 'mlab:Lean Protein' }, { f: 598, filters: false }, { f: 621, sort: 'Price' }, { f: 652, hi: 'Hill Country Tuna' }, { f: 664, sheet: true }, { f: 744, verdict: true }],
  taps: [{ f: 548, id: 'filters' }, { f: 576, id: 'mlab:Lean Protein' }, { f: 596, id: 'done' }, { f: 619, id: 'sort:Price' }, { f: 662, id: 'row:Hill Country Tuna' }],
  products: [
    { name: 'Creamy Peanut Butter', kind: 'pb', a: '$1.59', b: '180 cal · 7g protein', price: 1.59, fails: ['mlab:Lean Protein'] },
    { name: "Jack Link's Jerky", kind: 'jerky', a: '$12.28', b: '10g protein', price: 12.28 },
    { name: 'H-E-B Omega-3 Eggs', kind: 'eggs', a: '$3.46', b: '6g protein', price: 3.46 },
    { name: 'Hill Country Tuna', kind: 'tunacan', a: '$0.94', b: '20g protein', price: 0.94 },
  ],
  detail: { name: 'Hill Country Tuna', kind: 'tunacan', sub: '90 cal · 20g protein · 5 oz can', extra: 'Lean Protein ✓', verdict: 'Meets every filter',
    store: { name: 'H-E-B · near campus', addr: 'In stock', dist: '0.4 mi', price: '$0.94', aisle: 'Aisle 8 · B2', hiF: 776 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** fuel gauge: needle sinks to E, pump light blinks red */
function gauge(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 5), x = W / 2, y = 400;
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#1d2230'; rr(g, -230, -170, 460, 250, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 14; g.strokeStyle = '#f4f1ea'; g.beginPath(); g.arc(0, 30, 150, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  g.strokeStyle = '#e8483f'; g.beginPath(); g.arc(0, 30, 150, Math.PI * 1.1, Math.PI * 1.25); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '54px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('E', -150, 62); g.fillText('F', 150, 62);
  const a = Math.PI * (1.62 - 0.47 * smooth((f - f0 - 4) / 16)); g.strokeStyle = '#ffd84a'; g.lineWidth = 10; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, 30); g.lineTo(Math.cos(a) * 125, 30 + Math.sin(a) * 125); g.stroke(); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(0, 30, 16, 0, 7); g.fill();
  const on = f > f0 + 18 && Math.floor((f - f0) / 6) % 2 === 0; g.fillStyle = on ? '#ff3b30' : '#5b2a2a';
  rr(g, -38, -125, 52, 62, 8); g.fill(); g.fillRect(14, -112, 18, 8); g.fillRect(26, -112, 6, 34); g.restore(); }
/** receipt: GAS $12.00 / SAVED $0.00 */
function receipt(g, f, f0) { if (f < f0) return; const k = easeOut((f - f0) / 10), x = W / 2, y = 330 - (1 - k) * 700;
  g.save(); g.translate(x, y); g.rotate(-0.04);
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30; g.fillStyle = '#fffdf4'; g.beginPath(); g.moveTo(-300, -210);
  for (let i = 0; i <= 12; i++) g.lineTo(-300 + i * 50, -210 + (i % 2 ? -14 : 0)); g.lineTo(300, 210); for (let i = 12; i >= 0; i--) g.lineTo(-300 + i * 50, 210 + (i % 2 ? 14 : 0)); g.closePath(); g.fill(); g.shadowBlur = 0;
  g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("JAY'S TUNA RUN", 0, -150);
  g.font = '50px Archivo'; g.textAlign = 'left';
  if (f >= 929) { g.fillText('GAS', -250, -55); g.textAlign = 'right'; g.fillText('$12.00', 250, -55); g.textAlign = 'left'; }
  if (f >= 984) { const p = backOut((f - 984) / 7, 2.2); g.save(); g.translate(0, 70); g.scale(p, p); g.fillStyle = '#e8483f'; g.font = '64px Archivo'; g.fillText('SAVED', -250, 0); g.textAlign = 'right'; g.fillText('$0.00', 250, 0); g.restore(); }
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 70, 'BUDGET MODE', { y: 330, size: 96, bg: '#2a9d8f' }); chip(g, f, 74, 113, 'CHEAPEST PROTEIN HUNT', '#f2a02c', 330, 62); }
  if (st.shot === 2) { chip(g, f, 118, 218, 'STORE 1', '#2a9d8f', 220, 64); stamp(g, f, 177, 218, W / 2 + 260, 560, '94¢', { size: 150, fill: '#ffd84a' }); }
  if (st.shot === 3) { chip(g, f, 222, 289, 'STORE 2', '#4f8fd6', 220, 64); stamp(g, f, 249, 289, W / 2 + 260, 560, '94¢', { size: 150, fill: '#ffd84a' }); }
  if (st.shot === 4) { chip(g, f, 293, 367, 'STORE 3', '#c0567a', 220, 64); stamp(g, f, 321, 367, W / 2 + 260, 560, '94¢', { size: 150, fill: '#ffd84a' }); }
  if (st.shot === 5 && f >= 404) { stamp(g, f, 404, 442, W / 2, 360, 'GENIUS', { size: 130, fill: '#ffd84a' }); if (f > 410) { sparkle(g, W / 2 - 260, 300, 26 + 6 * Math.sin(f * 0.5)); sparkle(g, W / 2 + 270, 440, 22 + 6 * Math.cos(f * 0.5)); } }
  if (st.shot === 6) gauge(g, f, 455, 498);
  if (st.shot === 8) { stamp(g, f, 852, 911, W / 2, 230, 'CORRECTION', { size: 100, fill: '#ffffff', box: '#e8483f' }); if (f >= 878) stamp(g, f, 878, 911, W / 2, 445, 'NOT GENIUS', { size: 80, fill: '#ffd84a' }); }
  if (st.shot === 9) receipt(g, f, 914);
  drawPhone(g, f, PHONE);
  captions(g, f);
}
