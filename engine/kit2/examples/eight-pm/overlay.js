import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { NX, NZ } from './story.js';
export { fontsReady, setWords };
// real DB numbers (tagged pregnancy friendly): Halo Top Sea Salt Caramel Light Ice Cream 100 cal, 6 g protein, 10 g sugar per serving;
// Halo Top Birthday Cake 100 cal, 5 g protein; Yasso Pistachio Brittle Frozen Greek Yogurt Bars 80 cal, 5 g protein.
const PRODUCTS = [
  { name: 'Yasso Pistachio Bars', kind: 'yasso', a: '5g protein', b: '80 cal', cal: 80, protein: 5 },
  { name: 'Halo Top Birthday Cake', kind: 'halobc', a: '5g protein', b: '100 cal', cal: 100, protein: 5.3 },
  { name: 'Halo Top Sea Salt Caramel', kind: 'halosc', a: '6g protein', b: '100 cal', cal: 100, protein: 6 },
];
const PHONE = { // Health → Pregnancy, Sort → Protein → Halo Top Sea Salt Caramel
  f0: 576, f1: 796, time: '8:00', sortBar: true,
  health: ['Heart', 'Cholesterol', 'Diabetes', 'Gut', 'Kidneys', 'Pregnancy', 'Menopause', 'Sleep', 'Bones'],
  steps: [{ f: 584, filters: true, tab: 'Macros' }, { f: 596, tab: 'Health' }, { f: 606, sel: 'health:Pregnancy' }, { f: 624, filters: false }, { f: 652, sort: 'Protein' }, { f: 688, hi: 'Halo Top Sea Salt Caramel' }, { f: 702, sheet: true }, { f: 770, verdict: true }],
  taps: [{ f: 581, id: 'filters' }, { f: 594, id: 'tab:Health' }, { f: 604, id: 'health:Pregnancy' }, { f: 621, id: 'done' }, { f: 650, id: 'sort:Protein' }, { f: 698, id: 'row:Halo Top Sea Salt Caramel' }],
  products: PRODUCTS,
  detail: { name: 'Halo Top Sea Salt Caramel', kind: 'halosc', sub: '100 cal · 6g protein · 10g sugar', extra: 'Light Ice Cream · per serving', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 72, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** thought bubble above a projected head point, with a drawing inside */
function bubble(g, f, f0, f1, p, draw, dx = 170, dy = -330) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 9, 1.8), out = clamp01((f1 - f) / 5);
  const bx = Math.max(230, Math.min(W - 230, p.x + dx)), by = Math.max(330, p.y + dy);
  g.save(); g.globalAlpha = out; g.lineWidth = 7; g.strokeStyle = PLUM; g.fillStyle = '#ffffff';
  for (const [t, r] of [[0.2, 14], [0.42, 22]]) { if (k < t * 2) continue; g.beginPath(); g.arc(p.x + (bx - p.x) * t, p.y - 40 + (by + 110 - p.y + 40) * t, r, 0, 7); g.fill(); g.stroke(); }
  g.translate(bx, by); g.scale(k, k);
  g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; g.moveTo(0, 0); } g.closePath();
  g.beginPath(); g.ellipse(0, 0, 175, 125, 0, 0, 7); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; g.moveTo(170 * Math.cos(a) + 48, 120 * Math.sin(a)); g.arc(170 * Math.cos(a), 120 * Math.sin(a), 48, 0, 7); }
  g.fill(); g.save(); g.clip(); g.restore();
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; g.beginPath(); g.arc(170 * Math.cos(a), 120 * Math.sin(a), 48, 0, 7); g.stroke(); }
  g.beginPath(); g.ellipse(0, 0, 175, 125, 0, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; g.beginPath(); g.arc(170 * Math.cos(a), 120 * Math.sin(a), 44, 0, 7); g.fill(); }
  draw(g); g.restore(); }
const cone = (g) => { g.lineWidth = 6; g.strokeStyle = PLUM; g.fillStyle = '#e9b96a'; g.beginPath(); g.moveTo(-50, -10); g.lineTo(50, -10); g.lineTo(0, 110); g.closePath(); g.fill(); g.stroke();
  for (const [x, y, c] of [[-28, -40, '#f8bbd0'], [28, -40, '#f4ecd8'], [0, -80, '#7a4a2f']]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, 42, 0, 7); g.fill(); g.stroke(); }
  g.fillStyle = '#e8483f'; g.beginPath(); g.arc(8, -125, 13, 0, 7); g.fill(); g.stroke(); };
const pickles = (g) => { g.lineWidth = 6; g.strokeStyle = PLUM; g.fillStyle = 'rgba(190,230,200,0.9)'; rr(g, -70, -70, 140, 170, 26); g.fill(); g.stroke();
  g.fillStyle = '#3f8f4f'; rr(g, -78, -104, 156, 40, 10); g.fill(); g.stroke();
  for (const [x, r] of [[-35, 0.15], [0, -0.1], [35, 0.12]]) { g.save(); g.translate(x, 20); g.rotate(r); g.fillStyle = '#56a85e'; g.beginPath(); g.ellipse(0, 0, 20, 62, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#7cc36a'; for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(4, i * 20, 4, 0, 7); g.fill(); } g.restore(); }
  g.fillStyle = '#fff'; rr(g, -48, 30, 96, 36, 8); g.fill(); g.lineWidth = 3; g.stroke(); g.fillStyle = PLUM; g.font = '24px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PICKLES', 0, 49); };
/** VHS rewind: tinted scanlines, chroma bands, ◀◀ label */
function rewindFX(g, f, a) { if (a <= 0) return; g.save(); g.globalAlpha = 0.28 * a; g.fillStyle = '#3d4a9a'; g.fillRect(0, 0, W, H);
  g.globalAlpha = 0.35 * a; for (let y = (f * 23) % 12; y < H; y += 12) { g.fillStyle = '#000'; g.fillRect(0, y, W, 4); }
  for (let i = 0; i < 3; i++) { const y = ((f * 97 + i * 640) % (H + 200)) - 100; g.globalAlpha = 0.45 * a; g.fillStyle = i % 2 ? '#ff4fd8' : '#4ff0ff'; g.fillRect(0, y, W, 18 + 10 * i); g.fillStyle = '#ffffff'; g.fillRect(0, y + 26, W, 3); }
  g.globalAlpha = a; g.font = '78px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = PLUM; g.lineJoin = 'round';
  g.strokeText('◀◀ REWIND', 70, 220); g.fillStyle = '#ffffff'; g.fillText('◀◀ REWIND', 70, 220); g.restore(); }
function nope(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 6, 2.2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(p.x, p.y); g.scale(k, k); g.lineWidth = 10; g.strokeStyle = PLUM; g.fillStyle = '#e8483f'; g.beginPath(); g.arc(0, 0, 58, 0, 7); g.fill(); g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(-24, -24); g.lineTo(24, 24); g.moveTo(24, -24); g.lineTo(-24, 24); g.stroke(); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const head = proj(NX + 0.03, 1.3, NZ);
  if (st.shot === 1) { chip(g, f, 4, 100, '8:00 PM', '#3d4a7a', 300, 70); chip(g, f, 56, 116, '7 MONTHS', '#f06ea9', 420, 54, 0.04); bubble(g, f, 124, 164, head, cone); }
  if (st.shot === 2) chip(g, f, 174, 236, 'HUSBAND: LEO', '#2a9d8f', 330, 58);
  if (st.shot === 3 && st.pints.van) { const p = st.pints.van; nope(g, f, 276, 318, proj(p[0], p[1] - 0.12, p[2])); }
  if (st.shot === 5 && st.pints.choc) { const p = st.pints.choc; nope(g, f, 395, 440, proj(p[0], p[1] - 0.12, p[2])); }
  if (st.shot === 4) { rewindFX(g, f, st.rewind); chip(g, f, 337, 363, 'LOOP 2', '#e8483f', 420, 70, 0.04); chip(g, f, 324, 363, '8:00 PM', '#3d4a7a', 300, 70); }
  if (st.shot === 6) { rewindFX(g, f, st.rewind); chip(g, f, 460, 490, 'LOOP 3', '#e8483f', 420, 70, 0.04); chip(g, f, 446, 490, '8:00 PM', '#3d4a7a', 300, 70); }
  if (st.shot === 8) drawPhone(g, f, PHONE);
  if (st.shot === 9) chip(g, f, 866, 897, 'THAT ONE', '#56a85e', 1560, 66);
  if (st.shot === 10) { stamp(g, f, 964, 1003, W / 2, 320, '8:01 PM', { size: 110, fill: '#ffd84a', box: '#3d4a7a', lw: 14 }); chip(g, f, 980, 1003, 'LOOP BROKEN', '#56a85e', 1560, 60); }
  if (st.shot === 11) { bubble(g, f, 1033, 1059, head, pickles, 40, -400); chip(g, f, 1042, 1059, 'LOOP 4?', '#e8483f', 1560, 60, -0.05, W / 2); }
  captions(g, f);
}
