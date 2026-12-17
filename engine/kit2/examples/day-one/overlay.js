import { clamp01, easeOut, backOut } from './kit.js';
import { W, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner } from './ui.js';
import { drawPhone } from './phone.js';
import { STUMP } from './world.js';
export { fontsReady, setWords };
const PHONE = { // Goal Presets → Bulking, Sort → Calories → Perfect Bar (keep refrigerated)
  f0: 406, f1: 640, time: '6:12', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories (kcal) per serving', 0.45, 0.95], ['Protein (g) per serving', 0.3, 0.9]],
  steps: [{ f: 418, filters: true, tab: 'Macros' }, { f: 442, sel: 'preset:Bulking' }, { f: 458, filters: false }, { f: 472, sort: 'Calories' }, { f: 508, hi: 'Perfect Bar Peanut Butter' }, { f: 522, sheet: true }, { f: 596, verdict: true }],
  taps: [{ f: 415, id: 'filters' }, { f: 440, id: 'preset:Bulking' }, { f: 456, id: 'done' }, { f: 470, id: 'sort:Calories' }, { f: 518, id: 'row:Perfect Bar Peanut Butter' }],
  products: [
    { name: 'Plain Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, protein: 1, fails: ['preset:Bulking'] },
    { name: 'Light Popcorn Cup', kind: 'spop', a: '90 cal', b: '2g protein', cal: 90, protein: 2, fails: ['preset:Bulking'] },
    { name: 'Beef Jerky', kind: 'jerky', a: '80 cal', b: '11g protein', cal: 80, protein: 11 },
    { name: 'Perfect Bar Peanut Butter', kind: 'honeybar', a: '340 cal', b: '17g protein', cal: 340, protein: 17 },
  ],
  detail: { name: 'Perfect Bar Peanut Butter', kind: 'honeybar', sub: '340 cal · 17g protein', extra: 'Keep refrigerated', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 84) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** survival-show lower third: a field-tape label with a day counter */
function dayCard(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 10), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate((1 - k) * -700, 0);
  g.fillStyle = '#3b3f2a'; rr(g, 70, 230, 560, 190, 26); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#f2c14e'; g.fillRect(70, 230, 26, 190);
  g.fillStyle = '#f2c14e'; g.font = '92px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('DAY 1', 130, 300);
  g.fillStyle = '#ffffff'; g.font = '700 44px Manrope'; g.fillText('THE WILD · 0 SUPPLIES', 132, 372);
  if (Math.floor(f / 12) % 2 === 0) { g.fillStyle = '#e8483f'; g.beginPath(); g.arc(590, 268, 14, 0, 7); g.fill(); }
  g.restore(); }
/** signal meter: one bar out of four, blinking search dots before it */
function signal(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W - 250, 330); g.scale(k, k);
  g.fillStyle = '#ffffff'; rr(g, -170, -95, 340, 190, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  for (let i = 0; i < 4; i++) { const h = 30 + i * 26; g.fillStyle = i === 0 && f > f0 + 18 ? '#2a9d8f' : '#d8dbe2'; rr(g, -120 + i * 62, 60 - h, 44, h, 8); g.fill(); }
  g.fillStyle = PLUM; g.font = '44px Archivo'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(f > f0 + 18 ? '1 BAR' : '...', 150, -55);
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) dayCard(g, f, 8, 104);
  if (st.shot === 2) chip(g, f, 118, 162, 'BULKING', '#e8833a');
  if (st.shot === 3) callout(g, f, 172, 245, proj(STUMP.x, STUMP.top + 0.06, STUMP.z), '2 RICE CAKES · 70 CAL', { dx: -40, dy: -330, accent: '#e8483f', size: 50 });
  if (st.shot === 4) banner(g, f, 262, 300, 'WILL NOT SURVIVE', { y: 330, bg: '#d64545', size: 88 });
  if (st.shot === 5) signal(g, f, 312, 405);
  if (st.shot === 6) drawPhone(g, f, PHONE);
  if (st.shot === 7) chip(g, f, 700, 741, 'KEEP REFRIGERATED', '#4f8fd6', 330, 68);
  if (st.shot === 8) callout(g, f, 760, 808, proj(-9.0, 1.3, 2.55), 'FRIDGE · 20 FT', { dx: 120, dy: -420, accent: '#4f8fd6', size: 52 });
  if (st.shot === 9) stamp(g, f, 832, 857, W / 2, 330, 'DAY 1: SURVIVED', { size: 92, fill: '#ffffff', box: '#2a9d8f' });
  captions(g, f);
}
