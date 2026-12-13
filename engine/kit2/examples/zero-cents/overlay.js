import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// Real prices from the Fitnibz DB (Dec 13): Bumble Bee Solid White Albacore 5 oz, stores within 5 mi of the University of Houston.
const PHONE = {
  f0: 296, f1: 730, time: '4:12', nav: true, navActive: 'Search', sortBar: false, products: [],
  screens: [{ f: 296, screen: 'list' }, { f: 356, screen: 'where' }],
  taps: [{ f: 352, id: 'nav:Search' }, { f: 396, id: 'radius:5' }, { f: 428, id: 'input' }, { f: 458, id: 'search' }, { f: 470, id: 'match:0' }, { f: 486, id: 'sort:Cheapest' }],
  where: {
    radius: 5, radiusF: 398, typeA: 432, typeB: 454, text: 'albacore tuna', submitF: 460, matchHi: 468, storesF: 474, sortF: 488, hi: [516, 572, 'Houston S Wayside Supercenter'],
    hi2: [575, 735, 'MacGregor Market H-E-B'],
    product: { name: 'Bumble Bee Albacore, 5 oz', kind: 'tunacan' },
    matches: [{ name: 'Bumble Bee Albacore, 5 oz', kind: 'tunacan', sub: '130 cal · 29g protein' }, { name: 'Chicken of the Sea Tuna, 5 oz', kind: 'tuna', sub: '100 cal · 23g protein' }],
    stores: [
      { name: 'Houston S Wayside Supercenter', addr: '2391 S Wayside Dr', dist: 1.8, price: 1.98, brand: 'Walmart' },
      { name: 'MacGregor Market H-E-B', addr: '6055 South Fwy', dist: 2.1, price: 1.76, aisle: 'Aisle 7, A2', brand: 'H-E-B' },
      { name: 'Gulfgate H-E-B', addr: '3111 Woodridge', dist: 3.2, price: 1.76, aisle: 'Aisle 5, B17', brand: 'H-E-B' },
      { name: 'Montrose Market H-E-B', addr: '1701 W Alabama St', dist: 3.8, price: 1.76, aisle: 'Aisle 6, A2', brand: 'H-E-B' },
      { name: 'Buffalo Heights H-E-B', addr: '3663 Washington Ave', dist: 4.7, price: 1.76, aisle: 'Aisle 5, A22', brand: 'H-E-B' },
    ],
  },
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
  const on = f > f0 + 14 && Math.floor((f - f0) / 6) % 2 === 0; g.fillStyle = on ? '#ff3b30' : '#5b2a2a';
  rr(g, -38, -125, 52, 62, 8); g.fill(); g.fillRect(14, -112, 18, 8); g.fillRect(26, -112, 6, 34); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 70, 'BUDGET MODE', { y: 330, size: 96, bg: '#2a9d8f' }); chip(g, f, 74, 116, 'CHEAPEST PROTEIN HUNT', '#f2a02c', 330, 62); }
  if (st.shot >= 2 && st.shot <= 4) { timestamp(g, f, [[117, 217, 'LAST WEEK']], 170); const n = st.shot - 1; chip(g, f, [117, 151, 184][n - 1] + 2, [150, 183, 217][n - 1], `STORE ${n}`, ['#2a9d8f', '#4f8fd6', '#c0567a'][n - 1], 330, 64); }
  if (st.shot === 5) { gauge(g, f, 220, 260); if (f >= 262) stamp(g, f, 262, 288, W / 2, 380, 'NEVER AGAIN', { size: 110, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 6) { const P = PHONE.where; P.hi = f < 574 ? [516, 572, 'Houston S Wayside Supercenter'] : P.hi2; PHONE.y = 250 + 6 * Math.sin((f - 296) * 0.11); drawPhone(g, f, PHONE); }
  if (st.shot === 7) { chip(g, f, 748, 801, 'MACGREGOR H-E-B · AISLE 7', '#e8483f', 250, 52); if (f >= 772) stamp(g, f, 772, 801, W / 2 + 250, 560, '$1.76', { size: 120, fill: '#ffd84a' }); }
  if (st.shot === 8) { if (f >= 825) stamp(g, f, 825, 896, W / 2, 300, 'STILL BROKE', { size: 104, fill: '#ffffff', box: '#2a1630' }); if (f >= 872) stamp(g, f, 872, 896, W / 2, 470, 'SAVED 22¢ A CAN', { size: 84, fill: '#ffd84a' }); }
  captions(g, f);
}
