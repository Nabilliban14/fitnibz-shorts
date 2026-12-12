import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { SHELFBOX } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 472, f1: 711, time: '6:48', sortBar: false, nav: true, navActive: 'Search',
  dietary: ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo'],
  steps: [{ f: 478, filters: true, tab: 'Macros' }, { f: 488, tab: 'Tags' }, { f: 512, sel: 'diet:Gluten-Free' }, { f: 534, filters: false }, { f: 548, hi: 'Against the Grain Pizza' }, { f: 562, sheet: true }, { f: 594, verdict: true }],
  taps: [{ f: 476, id: 'filters' }, { f: 486, id: 'tab:Tags' }, { f: 510, id: 'diet:Gluten-Free' }, { f: 532, id: 'done' }, { f: 560, id: 'row:Against the Grain Pizza' }],
  products: [
    { name: 'Classic Cheese Pizza', kind: 'pizza', a: '380 cal', b: 'Contains wheat', fails: ['diet:Gluten-Free'] },
    { name: 'Against the Grain Pizza', kind: 'gfpizza', a: '460 cal', b: 'Gluten-Free' },
    { name: 'Garlic Breadsticks', kind: 'bread', a: '150 cal', b: 'Contains wheat', fails: ['diet:Gluten-Free'] },
    { name: 'Veggie Supreme Pizza', kind: 'pizza2', a: '320 cal', b: 'Contains wheat', fails: ['diet:Gluten-Free'] },
  ],
  detail: { name: 'Against the Grain Pizza', kind: 'gfpizza', sub: '460 cal · Three Cheese, thin crust', extra: 'Gluten-Free ✓', verdict: 'Meets every filter',
    store: { name: 'Sienna H-E-B', addr: 'In stock', dist: '40 mi', price: '$8.98', aisle: 'Aisle 26 · A2', hiF: 683 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** odometer chip counting miles up */
function miles(g, f, f0, f1) { if (f < f0 || f > f1) return; const n = Math.round(40 * smooth((f - f0 - 4) / 34)); chip(g, f, f0, f1, n >= 40 ? '40 MILES LATER' : `${n} MILES`, '#c39be0'); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 8, 70, 'CELIAC DISEASE', { y: 330, size: 88, bg: '#e8483f' }); chip(g, f, 74, 113, 'FRIDAY: PIZZA NIGHT', '#f2a02c', 330, 70); }
  if (st.shot === 2) { chip(g, f, 117, 203, 'STORE 1', '#2a9d8f', 220, 64); if (f >= 158) stamp(g, f, 158, 203, W / 2, 730, 'NO GF PIZZA', { size: 104, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 3) { chip(g, f, 207, 289, 'STORE 2', '#4f8fd6', 220, 64); if (f >= 258) stamp(g, f, 258, 289, W / 2, 730, 'CRUSHED', { size: 130, fill: '#ffd84a' }); }
  if (st.shot === 4) chip(g, f, 293, 370, 'STORE 3', '#c0567a', 220, 64);
  if (st.shot === 5) miles(g, f, 374, 440);
  if (st.shot === 7) { chip(g, f, 728, 790, 'STORE 1 · AISLE 26', '#4f8fd6', 190, 58); if (f >= 742) callout(g, f, 742, 790, proj(SHELFBOX[0] + 0.05, SHELFBOX[1], SHELFBOX[2]), 'THE PIZZA', { dx: 150, dy: -230, accent: '#56a85e' }); }
  if (st.shot === 8) stamp(g, f, 794, 811, W / 2, 400, 'RIGHT PAST IT', { size: 96, fill: '#ffffff', box: '#2a1630' });
  if (st.shot === 9 && f >= 829) stamp(g, f, 829, 866, W / 2, 760, 'PIZZA NIGHT: ON', { size: 100, fill: '#ffd84a' });
  if (st.shot === 10) chip(g, f, 874, 919, 'THE LONG WAY HOME', '#2a9d8f', 330, 66);
  PHONE.y = f > 640 ? 250 + 6 * Math.sin((f - 640) * 0.11) * smooth((f - 640) / 20) : 250;
  drawPhone(g, f, PHONE);
  captions(g, f);
}
