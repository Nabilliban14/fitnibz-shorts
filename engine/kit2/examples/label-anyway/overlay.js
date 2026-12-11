import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
import { KX, KZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 534, f1: 888, time: '6:20', sortBar: false, nav: true, navActive: 'Home',
  allergens: ['Dairy', 'Eggs', 'Peanuts', 'Tree Nuts', 'Wheat', 'Soy', 'Sesame', 'Gluten'],
  screens: [{ f: 598, screen: 'scan' }, { f: 640, screen: 'list' }],
  scan: { a: 598, hit: 624, pack: '#fff1d6', band: '#56a85e', code: '6 87456 21307 4' },
  steps: [{ f: 534, sel: 'allg:Peanuts' }, { f: 534, sel: 'allg:Tree Nuts' }, { f: 642, filters: true, tab: 'Tags' }, { f: 700, filters: false }, { f: 702, hi: 'MadeGood Granola Bar' }, { f: 714, sheet: true }, { f: 853, verdict: true }],
  taps: [{ f: 596, id: 'nav:Scan' }, { f: 698, id: 'done' }],
  products: [
    { name: 'MadeGood Granola Bar', kind: 'mgbar', a: '100 cal', b: 'Nut-Free' },
  ],
  detail: { name: 'MadeGood Granola Bar', kind: 'mgbar', sub: '100 cal · Chocolate Chip', extra: 'Nut-Free ✓ · No peanuts, no tree nuts', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function xMark(g, f, f0, x, y, s = 1) { if (f < f0) return; const k = backOut((f - f0) / 7, 2.2); g.save(); g.translate(x, y); g.scale(k * s, k * s); g.lineCap = 'round';
  for (const [w, c] of [[44, PLUM], [26, '#e8483f']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(-50, -50); g.lineTo(50, 50); g.moveTo(50, -50); g.lineTo(-50, 50); g.stroke(); } g.restore(); }
/** magnified label with microscopic print */
function micro(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 400); g.scale(k, k); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 210, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = PLUM; g.stroke();
  g.save(); g.beginPath(); g.arc(0, 0, 196, 0, 7); g.clip(); g.fillStyle = '#e9c46a'; g.fillRect(-200, -200, 400, 400); g.fillStyle = '#fffbe9'; g.fillRect(-170, -120, 340, 240);
  g.fillStyle = '#5a4a3a'; g.font = '700 26px Manrope'; g.textAlign = 'left'; g.fillText('INGREDIENTS:', -150, -85);
  for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(90,74,58,0.75)'; g.font = '9px Manrope'; g.fillText('oats, honey, rice crisp, may be processed on shared eq... wh', -150, -60 + i * 12); }
  g.restore(); g.lineCap = 'round'; g.lineWidth = 34; g.strokeStyle = PLUM; g.beginPath(); g.moveTo(150, 150); g.lineTo(250, 250); g.stroke(); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 10, 74, 'PEANUT ALLERGY', { y: 330, size: 92, bg: '#e8483f' }); chip(g, f, 78, 131, 'CLASS PARTY: TOMORROW', '#4f8fd6', 330, 64); }
  if (st.shot === 2) chip(g, f, 164, 205, 'SNACK AISLE', '#2a9d8f');
  const hand = proj(KX - 0.32, 1.33, KZ + 0.1);
  if (st.shot === 3) { xMark(g, f, 272, hand.x + 30, hand.y - 30, 0.45); if (f >= 272) stamp(g, f, 272, 306, W / 2, 330, 'MAY CONTAIN PEANUTS', { size: 72, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 4) { xMark(g, f, 382, hand.x + 30, hand.y - 30, 0.45); if (f >= 382) stamp(g, f, 382, 418, W / 2, 330, 'TREE NUTS', { size: 120, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 5) micro(g, f, 466, 518);
  if (st.shot === 7 && f >= 928) stamp(g, f, 928, 964, W / 2, 330, '×24', { size: 170, fill: '#ffd84a' });
  if (st.shot === 8) { chip(g, f, 982, 1030, 'READS IT ANYWAY', '#56a85e'); if (f >= 1034) stamp(g, f, 1034, 1056, W / 2, 330, 'TWICE', { size: 150, fill: '#ffffff', box: '#2a1630' }); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
