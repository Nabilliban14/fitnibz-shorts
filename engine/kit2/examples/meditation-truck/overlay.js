import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { DBOX } from './world.js';
import { VX, VY, VZ, KX, KZ } from './story.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 22): Legendary Foods 20g Protein Tasty Pastry - Strawberry, 2.2 oz (H-E-B 6532001, Walmart 606706903): 180 cal, 20 g protein, 0 g sugar.
// Legendary Foods 20g Protein Sweet Roll - Cinnamon: 200 cal, 20 g. Barebells Protein Bar 200 cal, 20 g. Glazed donuts / honey bun: generic rows.
const PRODUCTS = [
  { name: 'Glazed Donuts', kind: 'gdonut', a: '240 cal', b: '3g protein', cal: 240, protein: 3, fails: ['preset:Cutting'] },
  { name: 'Legendary Sweet Roll', kind: 'legr', a: '200 cal', b: '20g protein', cal: 200, protein: 19.9 },
  { name: 'Honey Bun', kind: 'hbun', a: '440 cal', b: '5g protein', cal: 440, protein: 5, fails: ['preset:Cutting'] },
  { name: 'Barebells Bar', kind: 'bbar', a: '200 cal', b: '20g protein', cal: 200, protein: 19.8 },
  { name: 'Legendary Pastry', kind: 'legp', a: '180 cal', b: '20g protein', cal: 180, protein: 20 },
];
const PHONE = {
  f0: 418, f1: 670, time: '12:16', sortBar: true, products: PRODUCTS,
  macroRows: [['Protein (g) per 100 cal', 0.45, 1.0], ['Calories per serving', 0.0, 0.55]],
  steps: [{ f: 443, filters: true, tab: 'Macros' }, { f: 458, sel: 'preset:Cutting' }, { f: 474, filters: false }, { f: 492, sort: 'Protein' }, { f: 530, hi: 'Legendary Pastry' }, { f: 562, sheet: true }, { f: 598, verdict: true }],
  taps: [{ f: 440, id: 'filters' }, { f: 455, id: 'preset:Cutting' }, { f: 471, id: 'done' }, { f: 489, id: 'sort:Protein' }, { f: 559, id: 'row:Legendary Pastry' }],
  detail: { name: 'Legendary Pastry', kind: 'legp', sub: '180 cal · 20g protein · 0g sugar', extra: 'Protein Tasty Pastry · Strawberry', verdict: 'Meets every filter' },
};
/** the meditation app's session pill: breathing circle + progress; "Session ended" at the end */
function session(g, f, ended) {
  const inh = smooth((f - 147) / 22) * (1 - smooth((f - 271) / 22)) + 0.8 * smooth((f - 734) / 22) * (1 - smooth((f - 762) / 10));
  const prog = clamp01(f / 860);
  g.save(); g.translate(W / 2, 222);
  g.fillStyle = 'rgba(32,24,48,0.84)'; rr(g, -360, -62, 720, 124, 62); g.fill();
  const r = 30 + 16 * inh;
  g.fillStyle = ended ? '#e8483f' : '#9be3c9'; g.globalAlpha = 0.35; g.beginPath(); g.arc(-292, 0, r + 8, 0, 7); g.fill(); g.globalAlpha = 1;
  g.beginPath(); g.arc(-292, 0, r, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; g.font = '36px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillText(ended ? 'Session ended' : 'Lunch Break Meditation', -232, -14);
  g.fillStyle = 'rgba(255,255,255,0.25)'; rr(g, -232, 22, 540, 12, 6); g.fill();
  g.fillStyle = ended ? '#e8483f' : '#9be3c9'; rr(g, -232, 22, 540 * prog, 12, 6); g.fill();
  g.restore();
}
/** soft cue under the pill: BREATHE IN / BREATHE OUT */
function cue(g, f, f0, f1, text) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 6) * clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = a; g.font = '54px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = PLUM;
  const y = 340 - 8 * Math.sin((f - f0) * 0.08); g.strokeText(text, W / 2, y); g.fillStyle = '#c8f5e4'; g.fillText(text, W / 2, y); g.restore(); }
/** wavy cartoon scent trails rising off the donut box and drifting toward +x */
function scent(g, f, p, n = 3, len = 300, dir = 1) {
  g.save(); g.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const t = ((f * 0.02) + i / n) % 1, a = Math.sin(Math.PI * t);
    g.globalAlpha = 0.85 * a; g.beginPath();
    for (let k = 0; k <= 20; k++) { const u = k / 20, x = p.x + (i - 1) * 50 + dir * u * len * (0.6 + t), y = p.y - 40 - u * 170 - t * 90 + 18 * Math.sin(u * 9 + f * 0.25 + i); k ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.lineWidth = 16; g.strokeStyle = PLUM; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#fff4dc'; g.stroke();
  }
  g.restore();
}
function chip(g, f, f0, f1, text, bg, y, size = 60, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot <= 5 || st.shot === 7) session(g, f, false);
  if (st.shot === 8) session(g, f, f >= 790);
  cue(g, f, 145, 176, 'BREATHE IN'); cue(g, f, 269, 300, 'BREATHE OUT'); cue(g, f, 732, 766, 'BREATHE IN…');
  if (st.shot === 2) chip(g, f, 100, 172, 'ON A CUT', '#2a9d8f', 1170, 58, -0.04);
  if (st.shot === 3) scent(g, f, proj(DBOX[0], DBOX[1] + 0.1, DBOX[2]), 3, 320, 1);
  if (st.shot === 4) scent(g, f, proj(DBOX[0] + 0.3, DBOX[1] + 0.1, DBOX[2]), 2, 200, 1);
  if (st.shot === 6) { g.save(); g.translate(190, 0); drawPhone(g, f, PHONE); g.restore(); }
  if (st.shot === 8) {
    callout(g, f, 772, 818, proj(VX + 0.12, VY + 1.42, VZ + 0.05), 'THE VOICE', { dx: 230, dy: -260, accent: '#e0457b', size: 58 });
  }
  captions(g, f);
}
