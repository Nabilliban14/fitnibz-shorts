import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { DBOX } from './world.js';
export { fontsReady, setWords };
const PHONE = { // Goal Presets → Cutting, Sort → Protein → Legendary protein donut
  f0: 345, f1: 606, time: '9:52', sortBar: true, basis: 'Per 100 Cal',
  macroRows: [['Protein (g) per 100 cal', 0.35, 0.95], ['Calories (kcal) per serving', 0.05, 0.5]],
  steps: [{ f: 381, filters: true, tab: 'Macros' }, { f: 417, sel: 'preset:Cutting' }, { f: 432, filters: false }, { f: 454, sort: 'Protein' }, { f: 486, hi: 'Legendary Protein Donut' }, { f: 500, sheet: true }, { f: 580, verdict: true }],
  taps: [{ f: 379, id: 'filters' }, { f: 415, id: 'preset:Cutting' }, { f: 430, id: 'done' }, { f: 452, id: 'sort:Protein' }, { f: 498, id: 'row:Legendary Protein Donut' }],
  products: [
    { name: 'Powdered Donettes', kind: 'hdonut', a: '250 cal', b: '2g protein', cal: 250, protein: 2, fails: ['preset:Cutting'] },
    { name: 'Kodiak Protein Muffin', kind: 'kodiak', a: '270 cal', b: '12g protein', cal: 270, protein: 12, fails: ['preset:Cutting'] },
    { name: 'Quest Protein Muffin', kind: 'qcookie', a: '200 cal', b: '10g protein', cal: 200, protein: 10 },
    { name: 'Legendary Protein Donut', kind: 'ldonut', a: '160 cal', b: '20g protein', cal: 160, protein: 20 },
  ],
  detail: { name: 'Legendary Protein Donut', kind: 'ldonut', sub: '160 cal · 20g protein', extra: 'Vanilla Glaze · 0g sugar', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 8, 56, 'CUTTING', '#2a9d8f', 330, 92); chip(g, f, 60, 113, 'SNACK DUTY', '#e8483f', 330, 92); }
  if (st.shot === 2 && f >= 182) { const p = proj(DBOX[0], DBOX[1] + 0.12, DBOX[2]); callout(g, f, 182, 265, p, '250 CAL · 2G PROTEIN', { dy: -300, accent: '#4f8fd6', size: 50 }); }
  if (st.shot === 3) chip(g, f, 270, 330, 'THE STAREDOWN', '#7a4a2f', 330, 80);
  if (st.shot === 4) drawPhone(g, f, PHONE);
  if (st.shot === 5) stamp(g, f, 624, 668, W / 2, 330, '20G PROTEIN', { size: 110, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 6) chip(g, f, 672, 746, 'HALFTIME', '#4f8fd6', 330, 92);
  if (st.shot === 7 && f >= 760) stamp(g, f, 760, 869, W / 2, 330, 'LINE STARTS HERE', { size: 90, fill: '#ffffff', box: '#e8483f' });
  captions(g, f);
}
