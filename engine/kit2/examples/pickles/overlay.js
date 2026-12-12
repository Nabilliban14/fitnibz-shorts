import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { JARX, JARZ } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 380, f1: 718, time: '7:12', sortBar: false, nav: true, navActive: 'Home',
  dietary: ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Keto', 'Paleo', 'Mediterranean'],
  screens: [{ f: 527, screen: 'scan' }, { f: 584, screen: 'list' }],
  scan: { a: 527, hit: 558, pack: '#f2a02c', band: '#7a3b1f', code: '7 87692 83510 4' },
  steps: [{ f: 420, filters: true }, { f: 442, tab: 'Tags' }, { f: 487, sel: 'diet:Kosher' }, { f: 502, filters: false }, { f: 588, sheet: true }, { f: 690, verdict: true }],
  taps: [{ f: 418, id: 'filters' }, { f: 440, id: 'tab:Tags' }, { f: 485, id: 'diet:Kosher' }, { f: 500, id: 'done' }, { f: 512, id: 'nav:Scan' }],
  products: [{ name: 'Chocolate Sandwich Cookies', kind: 'oreo', a: '160 cal' }, { name: 'Chocolate Chip Cookies', kind: 'ahoy', a: '160 cal' }],
  detail: { name: "Lenny & Larry's Cookie", kind: 'llcookie', sub: '230 cal · Double Chocolate', extra: 'Dietary: Kosher ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 74) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  if (w > 1000) { g.scale(1000 / w, 1000 / w); }
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** numbered badge popping over each jar */
function badge(g, f, f0, x, y, n) { if (f < f0) return; const k = backOut((f - f0) / 6, 2.4); g.save(); g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(0, 0, 34, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 0, 3); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 12, 92, 'HER PARENTS KEEP KOSHER', '#4f8fd6', 330, 64); chip(g, f, 122, 150, 'DESSERT: ELI', '#e8833a'); }
  if (st.shot === 2) {
    JARX.forEach((x, i) => { const p = proj(x, 0.77 + 0.34, JARZ); badge(g, f, 206 + i * 6, p.x, p.y, i + 1); });
    if (f >= 240) stamp(g, f, 240, 267, W / 2, 330, 'KOSHER DILL ×6', { size: 92, fill: '#ffffff', box: '#3f8f4f' });
  }
  if (st.shot === 3 && f >= 299) stamp(g, f, 299, 325, W / 2, 300, 'DESSERT?', { size: 110, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 7) chip(g, f, 742, 780, 'DINNER: GREAT', '#2a9d8f');
  if (st.shot === 8 && f >= 833) stamp(g, f, 833, 852, W / 2, 330, 'PICKLES FIRST', { size: 110, fill: '#ffffff', box: '#3f8f4f' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
