import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner, note } from './ui.js';
import { drawPhone } from './phone.js';
import { BOX0 } from './world.js';
import { TX, TZ } from './story.js';
export { fontsReady, setWords };
// real DB numbers: Quest Protein Cookie Chocolate Chip 240 cal, 15 g protein, 1 g sugar; Slaughter and Manchaca H-E-B (store 227): Aisle 3, A9, $9.72 (4 ct)
const PRODUCTS = [
  { name: 'Chips Ahoy! Chewy', kind: 'ahoy', a: '1g protein', b: '140 cal', cal: 140, protein: 1, fails: ['preset:Cutting'] },
  { name: "Lenny & Larry's Cookie", kind: 'llcookie', a: '16g protein', b: '420 cal', cal: 420, protein: 16, fails: ['preset:Cutting'] },
  { name: 'Quest Frosted Cookies', kind: 'qcookie', a: '5g protein', b: '90 cal', cal: 90, protein: 5 },
  { name: 'Quest Protein Cookie', kind: 'qcookie', a: '15g protein', b: '240 cal', cal: 240, protein: 15 },
];
const PHONE = { // Goal Presets → Cutting, Sort → Protein → Quest Protein Cookie + product locator
  f0: 336, f1: 680, time: '10:03', sortBar: true,
  macroRows: [['Protein (g) per 100 cal', 0.45, 1.0], ['Calories per serving', 0.0, 0.6]],
  steps: [{ f: 375, filters: true, tab: 'Macros' }, { f: 409, sel: 'preset:Cutting' }, { f: 424, filters: false }, { f: 438, sort: 'Protein' }, { f: 470, hi: 'Quest Protein Cookie' }, { f: 482, sheet: true }, { f: 514, verdict: true }],
  taps: [{ f: 372, id: 'filters' }, { f: 407, id: 'preset:Cutting' }, { f: 422, id: 'done' }, { f: 436, id: 'sort:Protein' }, { f: 478, id: 'row:Quest Protein Cookie' }],
  products: PRODUCTS,
  detail: { name: 'Quest Protein Cookie', kind: 'qcookie', sub: '240 cal · 15g protein · 1g sugar', extra: 'Chocolate Chip · 4 ct', verdict: 'Meets every filter',
    store: { name: 'Slaughter and Manchaca H-E-B', addr: '2110 W Slaughter Ln, Austin', aisle: 'Aisle 3, A9', dist: '', price: '$9.72', hiF: 662 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 72, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** radio dial strip: frequency + show name, top of frame (studio shots) */
function dial(g, f) { g.save(); g.fillStyle = '#1d2230'; rr(g, 60, 140, W - 120, 92, 24); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = '#3b3f52'; g.lineWidth = 3; for (let i = 0; i < 30; i++) { const x = 300 + i * 22; g.beginPath(); g.moveTo(x, 160); g.lineTo(x, i % 5 ? 178 : 190); g.stroke(); }
  g.fillStyle = '#e8483f'; g.fillRect(300 + 13 * 22 - 3, 150, 6, 70);
  g.fillStyle = '#ffd84a'; g.font = '44px Archivo'; g.textBaseline = 'middle'; g.fillText('98.7', 90, 188); g.fillStyle = '#ffffff'; g.font = '30px Archivo'; g.textAlign = 'right'; g.fillText('LATE NIGHT', W - 90, 172); g.fillText('CRAVINGS', W - 90, 206); g.restore(); }
/** caller lower-third (phone call card) in the aisle shots */
function callerCard(g, f, f0, f1) { if (f < f0 || f > f1) return; const a = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate((1 - a) * -600, 0); g.fillStyle = '#ffffff'; rr(g, 60, 150, 600, 120, 30); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#56a85e'; g.beginPath(); g.arc(122, 210, 34, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '36px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('☎', 122, 212);
  g.textAlign = 'left'; g.fillStyle = '#1f2937'; g.font = '40px Archivo'; g.fillText('CALLER: TASHA', 176, 192); g.fillStyle = '#e8483f'; g.font = '700 28px Manrope'; g.fillText('LIVE ON AIR · 10:02 PM', 178, 236); g.restore(); }
function notes(g, f, f0, x, y) { if (f < f0) return; for (let i = 0; i < 4; i++) { const t = ((f - f0) * 0.02 + i * 0.25) % 1; note(g, x + 160 * Math.sin(i * 2.3 + t * 3), y - t * 320, 1 - t, ['#e0457b', '#ffd84a', '#2a9d8f', '#c39be0'][i]); } }
export function drawOverlay(g, f, st, proj) {
  if (st.set === 'studio') dial(g, f);
  if (st.shot === 1) banner(g, f, 10, 64, 'LATE NIGHT CRAVINGS', { bg: '#e8483f', size: 76, y: 1140 });
  if (st.shot === 3) { callerCard(g, f, 118, 266); chip(g, f, 150, 266, 'CUTTING', '#2a9d8f', 420, 58, 0.03); callout(g, f, 205, 266, proj(TX - 0.27, 1.05, TZ + 0.06), 'FAMILY SIZE', { dx: 230, dy: 260, accent: '#2f6fb3', size: 50 }); }
  if (st.shot === 4) stamp(g, f, 272, 300, W / 2, 1100, 'PUT THEM DOWN', { size: 76, fill: '#ffffff', box: '#e8483f', lw: 10 });
  if (st.shot === 6) drawPhone(g, f, PHONE);
  if (st.shot === 7) { callout(g, f, 693, 725, proj(0.3, 2.6, -6), 'YOU: AISLE 7', { dx: 230, dy: 150, accent: '#2a9d8f', size: 50 }); chip(g, f, 702, 725, 'COOKIE: AISLE 3', '#f2a02c', 330, 54); }
  if (st.shot === 8) stamp(g, f, 734, 770, W / 2, 420, 'WALK, TASHA', { size: 92, fill: '#ffd84a', rot: -0.08 });
  if (st.shot === 9) notes(g, f, 786, W / 2 + 330, 1150);
  if (st.shot === 10) { notes(g, f, 821, W / 2, 900); chip(g, f, 830, 879, 'DEDICATED TO: THE COOKIES', '#c39be0', 330, 50); }
  captions(g, f);
}
