import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { FRIDGE } from './world.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 20): Beach Cliff Sardines in Water 120 cal, 12 g protein; King Oscar Sardines in Olive Oil 200 cal, 18 g —
// both tagged contains_purine_rich_food (not gout_friendly). StarKist Chicken Creations Original BBQ pouch 90 cal, 11 g protein
// and Zesty Lemon Pepper 70 cal, 11 g — gout_friendly (H-E-B 3531028 / 2214525). App: Filters → Health → Gout.
const PRODUCTS = [
  { name: 'Beach Cliff Sardines', kind: 'sardine', a: '120 cal', b: '12g protein', fails: ['health:Gout'] },
  { name: 'King Oscar Sardines', kind: 'sardine', a: '200 cal', b: '18g protein', fails: ['health:Gout'] },
  { name: 'StarKist Chicken BBQ', kind: 'starkist', a: '90 cal', b: '11g protein' },
  { name: 'StarKist Chicken Lemon', kind: 'starkist2', a: '70 cal', b: '11g protein' },
];
const PHONE = {
  f0: 378, f1: 668, time: '9:47', sortBar: false, products: PRODUCTS,
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Diabetes', 'Gut', 'Acid Reflux', 'Kidneys', 'Liver', 'Gout', 'Sleep', 'Bones', 'Longevity'],
  steps: [{ f: 413, filters: true, tab: 'Macros' }, { f: 432, tab: 'Health' }, { f: 454, sel: 'health:Gout' }, { f: 476, filters: false }, { f: 538, hi: 'StarKist Chicken BBQ' }, { f: 585, sheet: true }, { f: 606, verdict: true }],
  taps: [{ f: 410, id: 'filters' }, { f: 429, id: 'tab:Health' }, { f: 451, id: 'health:Gout' }, { f: 473, id: 'done' }, { f: 582, id: 'row:StarKist Chicken BBQ' }],
  detail: { name: 'StarKist Chicken BBQ', kind: 'starkist', sub: '90 cal · 11g protein', extra: 'Chicken Creations · 2.6 oz pouch', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** lined notepaper card with handwritten lines that write themselves in: lines = [[text, f0]] */
function letter(g, f, f0, f1, lines, y = 300, w = 760, rot = -0.025) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.6), out = clamp01((f1 - f) / 6);
  const h = 90 + lines.length * 86;
  g.save(); g.globalAlpha = out; g.translate(W / 2, y + h / 2); g.rotate(rot); g.scale(k, k);
  g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, -w / 2 + 10, -h / 2 + 12, w, h, 16); g.fill();
  g.fillStyle = '#fbf6e8'; rr(g, -w / 2, -h / 2, w, h, 16); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = 'rgba(80,120,200,0.35)'; g.lineWidth = 3; for (let i = 0; i < lines.length; i++) { const ly = -h / 2 + 100 + i * 86; g.beginPath(); g.moveTo(-w / 2 + 30, ly); g.lineTo(w / 2 - 30, ly); g.stroke(); }
  g.strokeStyle = 'rgba(220,60,60,0.45)'; g.beginPath(); g.moveTo(-w / 2 + 80, -h / 2 + 10); g.lineTo(-w / 2 + 80, h / 2 - 10); g.stroke();
  g.font = 'italic 700 60px Manrope'; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = '#1f3a7a';
  lines.forEach(([t, s], i) => { if (f < s) return; const n = Math.min(t.length, Math.floor((f - s) / 1.2) + 1); g.fillText(t.slice(0, n), -w / 2 + 104, -h / 2 + 90 + i * 86); });
  g.restore(); }
/** cartoon big toe: a foot with a round toe that has a face; swell 0..1 turns the toe into a red tomato with a stem */
function toe(g, f, f0, f1, x, y, swell = 0, bandage = true, s = 1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8) * s, out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.lineWidth = 9; g.strokeStyle = PLUM; g.lineJoin = 'round';
  g.fillStyle = '#f1c9a5'; g.beginPath(); g.ellipse(-40, 60, 170, 90, -0.1, 0, 7); g.fill(); g.stroke();                   // foot
  for (const [dx, dy, r] of [[-150, -6, 26], [-110, -22, 28], [-66, -32, 30]]) { g.beginPath(); g.arc(dx, dy, r, 0, 7); g.fill(); g.stroke(); } // small toes
  const R = 62 + 60 * swell, cx = 40 + 20 * swell, cy = -40 - 20 * swell;
  g.fillStyle = swell > 0.02 ? `rgb(${241 - 20 * swell},${201 - 150 * swell},${165 - 120 * swell})` : '#f1c9a5'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.stroke();
  if (swell > 0.6) { g.fillStyle = '#3f8f4f'; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.45; g.beginPath(); g.ellipse(cx + Math.cos(a) * 26, cy - R + 8 + Math.sin(a) * 10, 22, 9, a, 0, 7); g.fill(); g.stroke(); } }
  if (bandage && swell < 0.3) { g.fillStyle = '#ffffff'; g.save(); g.translate(cx - 10, cy + 20); g.rotate(-0.5); rr(g, -60, -16, 120, 32, 10); g.fill(); g.stroke(); g.restore(); }
  // face
  g.fillStyle = PLUM; g.beginPath(); g.arc(cx - 18, cy - 8, 7, 0, 7); g.arc(cx + 18, cy - 8, 7, 0, 7); g.fill();
  g.lineWidth = 6; g.beginPath(); if (swell > 0.3) g.ellipse(cx, cy + 22, 14, 18, 0, 0, 7); else g.arc(cx, cy + 26, 14, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  g.restore(); }
/** tiny reply note held in the toe's handwriting */
function note(g, f, f0, f1, lines, y = 330) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 6);
  const w = 720, h = 70 + lines.length * 74;
  g.save(); g.globalAlpha = out; g.translate(W / 2, y + h / 2); g.rotate(0.03); g.scale(k, k);
  g.fillStyle = '#fff7d6'; rr(g, -w / 2, -h / 2, w, h, 14); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
  g.font = '700 50px Manrope'; g.fillStyle = '#b3263f'; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  lines.forEach(([t, s], i) => { if (f < s) return; const n = Math.min(t.length, Math.floor((f - s) / 1.0) + 1); g.fillText(t.slice(0, n), -w / 2 + 40, -h / 2 + 78 + i * 74); });
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) letter(g, f, 2, 76, [['Dear Big Toe,', 4], ["It's Hank.", 46]]);
  if (st.shot === 2) { chip(g, f, 86, 142, 'GOUT', '#b3263f', 300, 70, -0.04); toe(g, f, 96, 142, 830, 1060, 0, true, 0.6); }
  if (st.shot === 3) timestamp(g, f, [[146, 246, 'LAST SAT', '8 PM']], 190);
  if (st.shot === 4) { const sw = smooth((f - 252) / 22); toe(g, f, 249, 308, 830, 1080, sw, false, 0.6); if (f >= 274) stamp(g, f, 274, 308, W / 2, 300, 'TOMATO', { size: 110, fill: '#e8483f', rot: -0.07 }); }
  if (st.shot === 5) letter(g, f, 309, 341, [["That's on me.", 311]]);
  if (st.shot === 6) drawPhone(g, f, PHONE);
  if (st.shot === 7) { chip(g, f, 686, 718, 'SAME GARAGE', '#3b5b8a', 300, 60, -0.03); chip(g, f, 714, 749, 'SAME CRACKERS', '#c98a2c', 420, 60, 0.03); }
  if (st.shot === 8) { letter(g, f, 750, 822, [['Love,', 752], ['Hank', 766]], 300, 600); if (f >= 796) stamp(g, f, 796, 822, 300, 1130, 'P.S.', { size: 120, fill: '#ffd84a', rot: -0.1 }); }
  if (st.shot === 9) { callout(g, f, 826, 864, proj(0.15, 0.93, -1.27), 'A REPLY', { dx: 230, dy: 300, accent: '#b3263f', size: 54 }); note(g, f, 866, 907, [['Apology accepted.', 867], ['— Your Big Toe', 884]], 300); }
  if (st.shot === 10) { note(g, f, 908, 963, [['Now, about', 909], ['the beer fridge.', 930]], 300); callout(g, f, 938, 963, proj(FRIDGE[0], 0.88, FRIDGE[1]), 'BEER FRIDGE', { dx: -120, dy: 260, accent: '#f2c14e', size: 50 }); }
  captions(g, f);
}
