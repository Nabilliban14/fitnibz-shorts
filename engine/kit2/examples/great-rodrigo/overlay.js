import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { MOM } from './world.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 20): David High Protein Bars, Salted Peanut Butter, 4 ct (H-E-B 16897024) — 150 cal, 28 g protein, 0 g sugar;
// Creekside Park H-E-B: "In Healthy Living, B4", $11.67. Barebells Protein Bar 200 cal, 20 g. King-size candy bar (generic) 440 cal, 4 g protein.
const PRODUCTS = [
  { name: 'King-Size Candy Bar', kind: 'candyk', a: '440 cal', b: '4g protein', cal: 440, protein: 4, fails: ['preset:Cutting'] },
  { name: 'Barebells Bar', kind: 'bbar', a: '200 cal', b: '20g protein', cal: 200, protein: 20 },
  { name: 'Frosted Snack Cake', kind: 'cake', a: '380 cal', b: '3g protein', cal: 380, protein: 3, fails: ['preset:Cutting'] },
  { name: 'David Bar', kind: 'david', a: '150 cal', b: '28g protein', cal: 150, protein: 28 },
];
const PHONE = {
  f0: 510, f1: 830, time: '7:21', sortBar: true, products: PRODUCTS,
  macroRows: [['Protein (g) per 100 cal', 0.45, 1.0], ['Calories per serving', 0.0, 0.55]],
  steps: [{ f: 545, filters: true, tab: 'Macros' }, { f: 576, sel: 'preset:Cutting' }, { f: 592, filters: false }, { f: 609, sort: 'Protein' }, { f: 638, hi: 'David Bar' }, { f: 662, sheet: true }, { f: 698, verdict: true }],
  taps: [{ f: 542, id: 'filters' }, { f: 573, id: 'preset:Cutting' }, { f: 589, id: 'done' }, { f: 606, id: 'sort:Protein' }, { f: 659, id: 'row:David Bar' }],
  detail: { name: 'David Bar', kind: 'david', sub: '150 cal · 28g protein · 0g sugar', extra: 'Salted Peanut Butter · 4 ct', verdict: 'Meets every filter',
    store: { name: 'Creekside Park H-E-B', addr: 'The Woodlands, TX', aisle: 'In Healthy Living, B4', dist: '', price: '$11.67', hiF: 766 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** marquee: THE GREAT RODRIGO in a bulb frame */
function marquee(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 320); g.rotate(-0.03); g.scale(k, k);
  g.fillStyle = '#1b1b22'; rr(g, -420, -120, 840, 240, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = '#c9a14a'; g.stroke();
  for (let i = 0; i < 22; i++) { const t = i / 22, on = (i + Math.floor(f / 4)) % 2; const per = 2 * (800 + 200), d = t * per; let x, y;
    if (d < 800) { x = -400 + d; y = -100; } else if (d < 1000) { x = 400; y = -100 + (d - 800); } else if (d < 1800) { x = 400 - (d - 1000); y = 100; } else { x = -400; y = 100 - (d - 1800); }
    g.fillStyle = on ? '#fff1b8' : '#a8883a'; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); }
  g.fillStyle = '#f2c14e'; g.font = '38px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TONIGHT ONLY', 0, -48);
  g.fillStyle = '#ffffff'; g.font = '62px Archivo'; g.fillText('THE GREAT RODRIGO', 0, 30); g.restore(); }
/** day-calendar that flips from DEC 20 to JAN 1 + an ABS counter that drops */
function calendar(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 6);
  const days = ['DEC 20', 'DEC 22', 'DEC 24', 'DEC 25', 'DEC 27', 'DEC 29', 'DEC 31', 'JAN 1'], i = Math.min(days.length - 1, Math.floor(clamp01((f - 400) / 50) * days.length));
  g.save(); g.globalAlpha = out; g.translate(290, 1110); g.rotate(-0.05); g.scale(k, k);
  g.fillStyle = '#ffffff'; rr(g, -150, -120, 300, 240, 20); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#d63a3a'; rr(g, -146, -116, 292, 70, 16); g.fill(); g.fillStyle = '#ffffff'; g.font = '34px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HOLIDAYS', 0, -80);
  g.fillStyle = PLUM; g.font = '62px Archivo'; g.fillText(days[i], 0, 30); g.restore();
  const abs = Math.max(0, 6 - Math.floor(clamp01((f - 390) / 62) * 7));
  g.save(); g.globalAlpha = out; g.translate(790, 1110); g.rotate(0.05); g.scale(k, k);
  g.fillStyle = '#2a1630'; rr(g, -150, -120, 300, 240, 20); g.fill(); g.lineWidth = 8; g.strokeStyle = '#f2c14e'; g.stroke();
  g.fillStyle = '#f2c14e'; g.font = '40px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ABS', 0, -70); g.fillStyle = '#ffffff'; g.font = '110px Archivo'; g.fillText(String(abs), 0, 30); g.restore(); }
function tada(g, f, f0, f1) { if (f < f0 || f > f1) return; for (let i = 0; i < 7; i++) { const t = ((f - f0) * 0.05 + i / 7) % 1; g.save(); g.globalAlpha = Math.sin(Math.PI * t); sparkle(g, W / 2 + 380 * Math.cos(i * 0.9 + 0.4), 520 + 300 * Math.sin(i * 1.3), 18 + 22 * Math.sin(Math.PI * t), i % 2 ? '#fff3b0' : '#ffd0e6'); g.restore(); } }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { marquee(g, f, 2, 67); chip(g, f, 36, 67, 'CUTTING', '#2a9d8f', 530, 56, 0.04); }
  if (st.shot === 2) chip(g, f, 72, 176, 'TRICK #1', '#b3263f', 300, 60, -0.04);
  if (st.shot === 3) stamp(g, f, 180, 236, W / 2, 330, '440 CAL', { size: 130, fill: '#ffffff', box: '#6b3e22' });
  if (st.shot === 4) stamp(g, f, 238, 299, W / 2, 330, 'GONE.', { size: 140, fill: '#ffd84a', rot: -0.08 });
  if (st.shot === 5) { chip(g, f, 302, 380, 'TRICK #2', '#b3263f', 300, 60, -0.04); calendar(g, f, 384, 456); }
  if (st.shot === 7) drawPhone(g, f, PHONE);
  if (st.shot === 8) { tada(g, f, 846, 922); stamp(g, f, 848, 876, W / 2, 330, 'TA-DA!', { size: 150, fill: '#ffd84a', rot: -0.08 }); }
  if (st.shot === 10) callout(g, f, 1026, 1047, proj(MOM[0], 1.55, MOM[1]), 'MOM', { dx: 140, dy: -300, accent: '#f06ea9', size: 66 });
  captions(g, f);
}
