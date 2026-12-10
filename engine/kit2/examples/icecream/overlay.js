import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 422, f1: 862, time: '9:47', sortBar: false,
  allergens: ['Dairy', 'Eggs', 'Fish', 'Shellfish', 'Tree Nuts', 'Peanuts', 'Wheat', 'Soy', 'Sesame', 'Gluten'],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Keto'],
  steps: [{ f: 476, filters: true, tab: 'Macros' }, { f: 492, tab: 'Tags' }, { f: 564, sel: 'allg:Dairy' }, { f: 624, sel: 'diet:Dairy-Free' }, { f: 650, filters: false }, { f: 668, hi: 'So Delicious Truffle' }, { f: 700, sheet: true }, { f: 830, verdict: true }],
  taps: [{ f: 474, id: 'filters' }, { f: 490, id: 'tab:Tags' }, { f: 562, id: 'allg:Dairy' }, { f: 622, id: 'diet:Dairy-Free' }, { f: 648, id: 'done' }, { f: 698, id: 'row:So Delicious Truffle' }],
  products: [
    { name: 'Cookie Dough Pint', kind: 'cdough', a: 'Contains milk', b: '290 cal', fails: ['allg:Dairy'] },
    { name: 'Rocky Road Pint', kind: 'rroad', a: 'Contains milk', b: '300 cal', fails: ['allg:Dairy'] },
    { name: 'So Delicious Truffle', kind: 'sodel', a: 'Dairy-free', b: '220 cal' },
    { name: 'Triple Cheesecake Pint', kind: 'chcake', a: 'Contains milk', b: '330 cal', fails: ['allg:Dairy'] },
    { name: "Ben & Jerry's Non-Dairy", kind: 'oatd', a: 'Dairy-free', b: '320 cal' },
  ],
  detail: { name: 'So Delicious Truffle', kind: 'sodel', sub: '220 cal · Dark Chocolate Truffle', extra: 'Dietary: Dairy-Free ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 70, icon = null) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const tw = g.measureText(text).width, w = tw + 80 + (icon ? 110 : 0);
  g.fillStyle = bg; rr(g, -w / 2, -60, w, 120, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, icon ? 55 : 0, 5);
  if (icon) { g.fillStyle = '#fff'; g.beginPath(); g.arc(-w / 2 + 75, 0, 46, 0, 7); g.fill(); productIcon(g, icon, -w / 2 + 75, 2, 0.9); }
  g.restore(); }
function seatQ(g, f, p) { if (f < 312) return; const k = backOut((f - 312) / 8, 2.4); g.save(); g.translate(p.x, p.y + 6 * Math.sin(f * 0.2)); g.scale(k, k); g.font = '150px Archivo'; g.textAlign = 'center'; g.lineWidth = 18; g.strokeStyle = PLUM; g.lineJoin = 'round'; g.strokeText('?', 0, 0); g.fillStyle = '#ffd84a'; g.fillText('?', 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 8, 108, 'LACTOSE INTOLERANT', { y: 330, size: 66, bg: '#e0457b' }); chip(g, f, 112, 150, 'ICE CREAM NIGHT!', '#4f8fd6', 330, 74); }
  if (st.shot === 2) { chip(g, f, 158, 188, 'COOKIE DOUGH', '#c98a4a', 1180, 66, 'cdough'); chip(g, f, 190, 228, 'ROCKY ROAD', '#6b3e22', 1180, 66, 'rroad'); chip(g, f, 230, 300, 'TRIPLE CHEESECAKE', '#e8483f', 1180, 56, 'chcake'); }
  if (st.shot === 3) { chip(g, f, 303, 410, 'LAST TIME...', '#7a6fb0', 330, 74); seatQ(g, f, proj(100, 1.25, -1.95)); if (f >= 372) stamp(g, f, 372, 410, W / 2, 1150, 'MISSED THE MOVIE', { size: 78, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 5 && f >= 900) stamp(g, f, 900, 958, W / 2, 330, 'WHOLE MOVIE ✓', { size: 90, fill: '#ffffff', box: '#56a85e' });
  if (st.shot === 6 && f >= 975) stamp(g, f, 975, 1040, W / 2, 330, 'HEY!', { size: 130, fill: '#ffd84a' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
