import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner } from './ui.js';
import { drawPhone } from './phone.js';
import { PTOP, AX, AZ, BX, BZ, SX0 } from './world.js';
import { GA, GB } from './story.js';
export { fontsReady, setWords };
const ATTR = ['Anti-Inflammatory', 'No Seed Oils', 'Whole Food', 'Minimally Processed', 'No Added Sugar', 'Plant Protein'];
// 1) Scan tab → the granola bar: Misses: Whole Food (Quaker Chewy is tagged ultra-processed in the DB)
const SCAN = {
  f0: 414, f1: 596, time: '2:40', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 432, screen: 'scan' }, { f: 470, screen: 'list' }],
  scan: { a: 432, hit: 456, pack: '#e9c46a', band: '#7a3b1f', code: '0 30000 31117 4' },
  taps: [{ f: 430, id: 'nav:Scan' }],
  products: [{ name: 'Quaker Chewy Choc Chip', kind: 'gbar', a: '100 cal', b: '1g protein' }],
  steps: [{ f: 470, hi: 'Quaker Chewy Choc Chip' }, { f: 472, sheet: true }, { f: 478, verdict: true }],
  detail: { name: 'Quaker Chewy Choc Chip', kind: 'gbar', sub: '100 cal · 1g protein · 7g sugar', extra: 'Chewy granola bar', verdict: 'Misses: Whole Food', bad: true },
};
// 2) Filters → Tags → Attributes → Whole Food → Larabar Cashew Cookie (cashews, dates)
const FILT = {
  f0: 414, f1: 596, time: '2:41', sortBar: false, attributes: ATTR,
  steps: [{ f: 524, filters: true, tab: 'Macros' }, { f: 538, tab: 'Tags' }, { f: 571, sel: 'attr:Whole Food' }, { f: 582, filters: false }, { f: 588, hi: 'Larabar Cashew Cookie' }],
  taps: [{ f: 522, id: 'filters' }, { f: 536, id: 'tab:Tags' }, { f: 569, id: 'attr:Whole Food' }, { f: 580, id: 'done' }],
  products: [
    { name: 'Quaker Chewy Choc Chip', kind: 'gbar', a: '100 cal', b: '1g protein', fails: ['attr:Whole Food'] },
    { name: 'Larabar Cashew Cookie', kind: 'lara', a: '230 cal', b: 'cashews, dates' },
    { name: "That's It Apple + Mango", kind: 'thatsit', a: '100 cal', b: 'apples, mangoes' },
  ],
  detail: { name: 'Larabar Cashew Cookie', kind: 'lara', sub: '230 cal · 4g protein', extra: '2 ingredients: cashews, dates', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 74, rot = -0.04) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** audio-guide badge, top-left: headphones + track number */
function guide(g, f, track) { g.save(); g.fillStyle = '#1d2230'; rr(g, 60, 1215, 440, 78, 39); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = '#ffd84a'; g.lineWidth = 7; g.beginPath(); g.arc(108, 1261, 20, Math.PI, 0); g.stroke(); g.fillStyle = '#ffd84a'; rr(g, 84, 1255, 12, 20, 4); g.fill(); rr(g, 120, 1255, 12, 20, 4); g.fill();
  g.fillStyle = '#ffffff'; g.font = '38px Archivo'; g.textBaseline = 'middle'; g.fillText('AUDIO GUIDE ' + track, 148, 1257); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot !== 6) guide(g, f, st.shot <= 5 ? '01' : '02');
  if (st.shot === 1) banner(g, f, 8, 80, 'MUSEUM OF SNACKS', { bg: '#2a1630', fill: '#ffd84a', size: 80, y: 420 });
  if (st.shot === 2) { chip(g, f, 96, 168, 'VISITOR: GRETA', '#2a9d8f', 330, 58); chip(g, f, 120, 168, 'GOAL: MORE WHOLE FOODS', '#56a85e', 450, 50, 0.03); }
  if (st.shot === 3) chip(g, f, 176, 234, 'EXHIBIT A', '#c9a36a', 330, 80);
  if (st.shot === 4) chip(g, f, 262, 310, '4 FEET LONG', '#e8483f', 330, 80);
  if (st.shot === 5) callout(g, f, 330, 410, proj(SX0, 0.01, -0.79), 'INGREDIENT #14: ???', { dx: 120, dy: -520, accent: '#e8483f', size: 50 });
  if (st.shot === 6) drawPhone(g, f, f < 520 ? SCAN : FILT);
  if (st.shot === 7) { chip(g, f, 610, 760, 'EXHIBIT B', '#c9a36a', 330, 80); callout(g, f, 690, 760, proj(BX + 0.1, PTOP + 0.03, BZ - 0.02), 'CASHEWS', { dx: 170, dy: -300, accent: '#f2c14e', size: 50 }); callout(g, f, 712, 760, proj(BX + 0.12, PTOP + 0.03, BZ + 0.09), 'DATES', { dx: 160, dy: 230, accent: '#6b3e22', size: 50 }); }
  if (st.shot === 8) stamp(g, f, 780, 815, W / 2, 360, "THAT'S IT", { size: 110, fill: '#ffd84a', rot: -0.08 });
  if (st.shot === 9) stamp(g, f, 892, 944, W / 2, 380, 'PERMANENT COLLECTION', { size: 64, fill: '#ffffff', box: '#2a1630', lw: 10, rot: -0.06 });
  captions(g, f);
}
