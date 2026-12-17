import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { TOP, BOWL, EGGS } from './world.js';
import { RX, RZ } from './story.js';
export { fontsReady, setWords };
const REAL = { name: "Hellmann's Real Mayo", kind: 'pnutl', sub: '100 cal · 1 tbsp', extra: 'Made with whole eggs', verdict: 'Contains Eggs, which you avoid', bad: true };
const PLANT = { name: "Hellmann's Plant Based Mayo", kind: 'pnutu', sub: '70 cal · 1 tbsp', extra: 'Vegan · made without eggs', verdict: 'Meets every filter' };
const PHONE = { // Scan tab → real mayo: "Contains Eggs, which you avoid" → Tags → Avoid allergens: Eggs → Hellmann's Plant Based Mayo
  f0: 432, f1: 718, time: '12:20', sortBar: false, nav: true, navActive: 'Home',
  allergens: ['Dairy', 'Eggs', 'Peanuts', 'Tree Nuts', 'Wheat', 'Soy', 'Sesame', 'Gluten'],
  screens: [{ f: 0, screen: 'list' }, { f: 448, screen: 'scan' }, { f: 486, screen: 'list' }],
  scan: { a: 448, hit: 478, pack: '#ffffff', band: '#2f6fb3', code: '0 48001 21345 2' },
  steps: [{ f: 488, sheet: true }, { f: 494, verdict: true }, { f: 548, sheet: false }, { f: 566, filters: true, tab: 'Tags' }, { f: 622, sel: 'allg:Eggs' }, { f: 638, filters: false }, { f: 650, hi: "Hellmann's Plant Based Mayo" }, { f: 664, sheet: true }, { f: 706, verdict: true }],
  taps: [{ f: 444, id: 'nav:Scan' }, { f: 563, id: 'filters' }, { f: 620, id: 'allg:Eggs' }, { f: 636, id: 'done' }, { f: 660, id: "row:Hellmann's Plant Based Mayo" }],
  products: [
    { name: "Hellmann's Real Mayo", kind: 'pnutl', a: '100 cal', b: 'contains eggs', fails: ['allg:Eggs'] },
    { name: "Sir Kensington's Mayo", kind: 'cashew', a: '100 cal', b: 'contains eggs', fails: ['allg:Eggs'] },
    { name: "Hellmann's Plant Based Mayo", kind: 'pnutu', a: '70 cal', b: 'no eggs' },
    { name: 'Follow Your Heart Vegenaise', kind: 'avocado', a: '80 cal', b: 'no eggs' },
  ],
  detail: (f) => (f < 548 ? REAL : PLANT),
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 80) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** cabin-sign style banner (seat-belt sign look, no real marks) */
function cabin(g, f, f0, f1, text) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(0, (1 - k) * -240);
  g.fillStyle = '#1d2230'; rr(g, 90, 200, W - 180, 150, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffb000'; g.beginPath(); g.arc(190, 275, 42, 0, 7); g.fill(); g.fillStyle = '#1d2230'; g.font = '56px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 190, 279);
  g.fillStyle = '#ffffff'; g.font = '58px Archivo'; g.textAlign = 'left'; g.fillText(text, 260, 279); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) cabin(g, f, 6, 70, "AUNT RITA'S PICNIC");
  if (st.shot === 2) chip(g, f, 98, 158, 'EGG ALLERGY', '#d64545');
  if (st.shot === 4) callout(g, f, 190, 265, proj(BOWL[0], TOP + 0.12, BOWL[1]), 'POTATO SALAD = MAYO', { dx: -30, dy: -360, accent: '#2f6fb3', size: 50 });
  if (st.shot === 5) callout(g, f, 270, 333, proj(RX + 0.26, 1.32, RZ - 0.03), 'MAYO = EGGS', { dx: 170, dy: -280, accent: '#d64545', size: 56 });
  if (st.shot === 6 && f < 368) callout(g, f, 338, 367, proj(EGGS[0], TOP + 0.05, EGGS[1]), 'DEVILED EGGS = EGGS', { dx: 0, dy: -380, accent: '#d64545', size: 52 });
  if (st.shot === 7 || st.shot === 8) drawPhone(g, f, PHONE);
  if (st.shot === 9) chip(g, f, 737, 780, 'ALWAYS READ THE LABEL', '#2a9d8f', 330, 66);
  if (st.shot === 10) cabin(g, f, 786, 854, 'NOW PLANT-BASED');
  captions(g, f);
}
