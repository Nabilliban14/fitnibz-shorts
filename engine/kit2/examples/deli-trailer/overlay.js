import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { TRAYS } from './world.js';
export { fontsReady, setWords };
const PHONE = { // Filters → Macros → Other Filters: Low Fat → smoked turkey breast
  f0: 431, f1: 618, time: '11:42', sortBar: false, basis: 'Per 100 Cal',
  macroRows: [['Fat (g) per 100 cal', 0.0, 0.3]],
  macroLabels: [['Protein Focused', ['Lean Protein', 'Protein-Dense Foods']], ['Other Filters', ['Low Fat', 'High Fiber', 'Low Sugar', 'High Volume']]],
  steps: [{ f: 440, filters: true, tab: 'Macros' }, { f: 464, sel: 'mlab:Low Fat' }, { f: 538, filters: false }, { f: 556, hi: 'H-E-B Smoked Turkey Breast' }, { f: 566, sheet: true }, { f: 606, verdict: true }],
  taps: [{ f: 437, id: 'filters' }, { f: 462, id: 'mlab:Low Fat' }, { f: 536, id: 'done' }, { f: 562, id: 'row:H-E-B Smoked Turkey Breast' }],
  products: [
    { name: "Boar's Head Beef Salami", kind: 'jerky', a: '120 cal', b: '9g fat', fails: ['mlab:Low Fat'] },
    { name: 'Hebrew National Salami', kind: 'jerky', a: '150 cal', b: '13g fat', fails: ['mlab:Low Fat'] },
    { name: 'H-E-B Smoked Turkey Breast', kind: 'tuna', a: '70 cal', b: '1g fat' },
    { name: 'H-E-B Angus Pastrami', kind: 'salmon', a: '70 cal', b: '1.5g fat' },
  ],
  detail: { name: 'H-E-B Smoked Turkey Breast', kind: 'tuna', sub: '70 cal · 1g fat · 13g protein', extra: 'Post Oak-Smoked · 2 oz', verdict: 'Meets every filter' },
};
const bars = (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, W, 120); g.fillRect(0, H - 120, W, 120); };
/** trailer title card: white text on black, fades in/out; full = covers the whole frame */
function title(g, f, f0, f1, lines, full = false, y = 360) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 6) * clamp01((f1 - f) / 6);
  g.save(); if (full) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
  g.globalAlpha = a; if (!full) { g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(0, y - 80, W, lines.length * 110 + 50); } g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '92px Archivo'; g.shadowColor = 'rgba(0,0,0,0.8)'; g.shadowBlur = 24;
  const z = 1 + 0.08 * clamp01((f - f0) / (f1 - f0)); g.translate(W / 2, full ? H / 2 - 60 : y); g.scale(z, z);
  lines.forEach((t, i) => g.fillText(t, 0, i * 110)); g.restore(); }
/** MPAA-style green rating card (parody, no real marks) */
function rating(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.6), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 400); g.scale(k, k);
  g.fillStyle = '#1f7a3f'; rr(g, -380, -170, 760, 340, 30); g.fill(); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.stroke();
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '62px Archivo'; g.fillText('RATED D', 0, -80);
  g.font = '700 46px Manrope'; g.fillText('for DELICIOUS', 0, 0); g.font = '600 34px Manrope'; g.fillText('1g fat · may contain extra pickles', 0, 80); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 84) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 4) callout(g, f, 270, 360, proj(TRAYS.salami[0] - 0.08, 0.86, TRAYS.salami[1]), 'BEEF SALAMI · 9G FAT', { dx: 60, dy: -420, accent: '#e8483f', size: 50 });
  if (st.shot === 3) chip(g, f, 226, 262, 'TICKET #42', '#e8483f', 330, 80);
  if (st.shot === 6) drawPhone(g, f, PHONE);
  if (st.shot === 7) rating(g, f, 636, 689);
  if (st.shot === 9) chip(g, f, 790, 869, 'TICKET #43 · STILL WAITING', '#f2a02c', 1620, 58);
  bars(g);
  title(g, f, 0, 52, ['IN A WORLD...'], true);
  title(g, f, 56, 106, ['EVERY SANDWICH', 'HAS A SECRET'], false, 300);
  title(g, f, 186, 222, ['MARLON'], false, 300);
  title(g, f, 361, 428, ['THIS SUMMER'], false, 300);
  title(g, f, 692, 766, ['COMING SOON'], false, 300);
  captions(g, f);
}
