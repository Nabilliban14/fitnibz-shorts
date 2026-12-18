import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner } from './ui.js';
import { drawPhone } from './phone.js';
import { TOP, BOWL } from './world.js';
import { KX, KZ } from './story.js';
export { fontsReady, setWords };
// real DB numbers (per serving / per 100 g): Bear Naked PB Granola 260 cal, 7 g (464 cal & 12.5 g per 100 g)
const PRODUCTS = [
  { name: 'Arrowhead Mills Puffed Rice', kind: 'ricecake', a: '50 cal', b: '1g protein', cal: 50, protein: 1, fails: ['preset:Bulking'] },
  { name: "Kellogg's Rice Krispies", kind: 'cereal', a: '150 cal', b: '3g protein', cal: 150, protein: 3, fails: ['preset:Bulking'] },
  { name: 'Bear Naked Fruit & Nut', kind: 'pgran', a: '240 cal', b: '6g protein', cal: 240, protein: 6 },
  { name: 'Bear Naked PB Granola', kind: 'granola', a: '260 cal', b: '7g protein', cal: 260, protein: 7 },
];
const PHONE = { // Goal Presets → Bulking, Sort → Calories → Bear Naked Peanut Butter Granola
  f0: 360, f1: 566, time: '8:14', sortBar: true,
  macroRows: [['Calories per 100g', 0.5, 1.0], ['Protein (g) per 100g', 0.35, 1.0]], basis: 'Per 100g',
  steps: [{ f: 374, filters: true, tab: 'Macros' }, { f: 454, sel: 'preset:Bulking' }, { f: 472, filters: false }, { f: 484, sort: 'Calories' }, { f: 522, hi: 'Bear Naked PB Granola' }, { f: 534, sheet: true }, { f: 550, verdict: true }],
  taps: [{ f: 371, id: 'filters' }, { f: 452, id: 'preset:Bulking' }, { f: 470, id: 'done' }, { f: 482, id: 'sort:Calories' }, { f: 530, id: 'row:Bear Naked PB Granola' }],
  products: PRODUCTS,
  detail: { name: 'Bear Naked PB Granola', kind: 'granola', sub: '260 cal · 7g protein', extra: '464 cal · 12.5g protein per 100g', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 80, rot = -0.04) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** "ON AIR" studio bug, top-left */
function onAir(g, f) { const a = Math.floor(f / 20) % 2 ? 1 : 0.65; g.save(); g.fillStyle = '#1d2230'; rr(g, 60, 150, 230, 76, 38); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = `rgba(232,72,63,${a})`; g.beginPath(); g.arc(104, 188, 16, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.font = '40px Archivo'; g.textBaseline = 'middle'; g.fillText('ON AIR', 132, 191); g.restore(); }
/** step card with a strike-through that draws on */
function stepCard(g, f, f0, f1, text, strikeF = 1e9) { if (f < f0 || f > f1) return; chip(g, f, f0, f1, text, '#2a9d8f', 330, 78);
  if (f >= strikeF) { const k = easeOut((f - strikeF) / 6), out = clamp01((f1 - f) / 5); g.save(); g.globalAlpha = out; g.strokeStyle = '#e8483f'; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(W / 2 - 230, 350); g.lineTo(W / 2 - 230 + 460 * k, 310); g.stroke(); g.restore(); } }
export function drawOverlay(g, f, st, proj) {
  if (st.shot !== 4) onAir(g, f);
    if (st.shot === 1) chip(g, f, 132, 164, 'REFUSES TO COOK', '#2a1630', 1240, 56);
  if (st.shot === 2) chip(g, f, 172, 235, "TODAY'S RECIPE: BREAKFAST", '#f2a02c', 330, 64);
  if (st.shot === 3) { stepCard(g, f, 240, 356, 'STEP 1: PUFFED RICE'); callout(g, f, 316, 356, proj(KX - 0.34, 1.3, KZ - 0.03), '= AIR', { dx: -40, dy: 260, accent: '#4f8fd6', size: 64 }); }
  if (st.shot === 4) drawPhone(g, f, PHONE);
  if (st.shot === 5) callout(g, f, 584, 646, proj(KX + 0.36, 1.25, KZ - 0.03), '260 CAL A SERVING', { dx: -200, dy: -520, accent: '#f2a02c', size: 54 });
  if (st.shot === 6) stepCard(g, f, 654, 702, 'STEP 2: WHOLE MILK');
  if (st.shot === 7) { stepCard(g, f, 706, 790, 'STEP 3', 744); stamp(g, f, 752, 790, W / 2, 1160, 'THAT\'S IT', { size: 110, fill: '#ffd84a', rot: -0.1 }); }
  if (st.shot === 8) { banner(g, f, 800, 899, 'NEXT WEEK', { bg: '#2a9d8f', size: 84, y: 330 }); chip(g, f, 812, 899, 'STILL NOT COOKING', '#e8483f', 470, 58);
    callout(g, f, 846, 899, proj(0.94, 1.05, -2.86), 'NEVER USED', { dx: 40, dy: -300, accent: '#ffd84a', size: 50 }); }
  captions(g, f);
}
