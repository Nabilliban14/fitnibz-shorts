import { clamp01, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// Real numbers (per 1 oz serving): Lay's Classic Potato Chips 160 cal, 10 g fat (6.3 g per 100 cal, fails Low Fat);
// Lay's Baked Original 120 cal, 3.5 g fat (2.9 g per 100 cal, passes Low Fat: Fat ≤3g per 100 cal).
const CL = "Lay's Classic", BK = "Lay's Baked";
const PHONE_SCAN = { // Scan tab → product sheet (no fit verdict)
  f0: 271, f1: 388, time: '9:58', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 284, screen: 'scan' }, { f: 326, screen: 'list' }],
  scan: { a: 284, hit: 316, pack: '#ffd24a', band: '#e8483f', code: '0 28400 09089 7' },
  taps: [{ f: 279, id: 'nav:Scan' }],
  steps: [{ f: 327, sheet: true }],
  products: [{ name: CL, kind: 'lays', a: '10g fat', b: '160 cal' }],
  detail: { name: CL, kind: 'lays', sub: '160 cal · 10g fat', extra: 'Potato chips · per 1 oz' },
};
const PHONE_FILTER = { // Filters → Macros → Other Filters → Low Fat → Lay's Baked
  f0: 499, f1: 645, time: '9:58', sortBar: false, nav: true, navActive: 'Search', basis: 'Per 100 Cal',
  macroLabels: [['Protein Focused', ['Lean Protein', 'Protein-Dense Foods']], ['Other Filters', ['Low Fat', 'High Fiber', 'Low Sugar', 'High Volume']]],
  steps: [{ f: 512, filters: true, tab: 'Macros' }, { f: 524, sel: 'mlab:Low Fat' }, { f: 536, filters: false }, { f: 550, hi: BK }, { f: 560, sheet: true }, { f: 616, verdict: true }],
  taps: [{ f: 508, id: 'filters' }, { f: 522, id: 'mlab:Low Fat' }, { f: 534, id: 'done' }, { f: 556, id: 'row:' + BK }],
  products: [
    { name: CL, kind: 'lays', a: '10g fat', b: '160 cal', fails: ['mlab:Low Fat'] },
    { name: BK, kind: 'bakedl', a: '3.5g fat', b: '120 cal' },
  ],
  detail: { name: BK, kind: 'bakedl', sub: '120 cal · 3.5g fat', extra: '2.9g fat per 100 cal', verdict: 'Meets every filter' },
};
// phone docked at the right, composited as one layer with one alpha (fades in/out as a whole, gone before the cut)
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
export const DOCK = { s: 0.66, x: 585, y: 215 };
function phoneDocked(g, f, P) { if (f < P.f0 || f > P.f1 + 8) return;
  const a = clamp01((f - P.f0) / 8) * clamp01((P.f1 + 8 - f) / 8), fd = Math.max(P.f0 + 12, Math.min(P.f1, f)), s = DOCK.s;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(DOCK.x - 220 * s, DOCK.y - 250 * s); phg.scale(s, s); drawPhone(phg, fd, P); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 240, size = 66, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.6)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.78, w, size * 1.56, size * 0.78); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** VHS rewind over the whole frame — kept faint (alpha ≤ 0.2) so faces stay clear; the ◀◀ REWIND label sits top-left */
function rewindFX(g, f, a) { if (a <= 0) return; g.save();
  g.globalAlpha = 0.1 * a; g.fillStyle = '#3d4a9a'; g.fillRect(0, 0, W, H);
  g.globalAlpha = 0.1 * a; g.fillStyle = '#000'; for (let y = (f * 23) % 12; y < H; y += 12) g.fillRect(0, y, W, 4);
  for (let i = 0; i < 3; i++) { const y = ((f * 97 + i * 640) % (H + 200)) - 100; g.globalAlpha = 0.05 * a; g.fillStyle = i % 2 ? '#ff4fd8' : '#4ff0ff'; g.fillRect(0, y, W, 16 + 10 * i); }
  g.restore();
  g.save(); g.globalAlpha = clamp01(a * 1.5); g.translate(80, 140); g.font = '64px Archivo'; g.textBaseline = 'middle'; const t = '◀◀ REWIND', w = g.measureText(t).width + 60;
  g.fillStyle = '#e8483f'; rr(g, 0, -50, w, 100, 50); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(t, 30, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const s = st.shot;
  if (s === 1) { chip(g, f, 6, 139, '9:58 PM', '#1f2d4d', 240, 76); chip(g, f, 52, 139, 'GAME NIGHT', '#e8833a', 380, 60, 0.03); chip(g, f, 96, 139, 'EATING LOWER FAT', '#3f7a3a', 500, 50, -0.02); }
  if (s === 4 || s === 7) { const p = s === 4 ? 207 : 436, ag = s === 4 ? 244 : 469;
    rewindFX(g, f, st.rewind); chip(g, f, p + 10, s === 4 ? 264 : 492, '9:58 PM', '#1f2d4d', 300, 76); stamp(g, f, ag, s === 4 ? 264 : 492, W / 2, 450, 'AGAIN.', { size: 110, fill: '#ffd84a', box: '#e8483f', lw: 14 });
    chip(g, f, ag + 4, s === 4 ? 264 : 492, s === 4 ? 'LOOP 2' : 'LOOP 3', '#3d4a9a', 590, 50, 0.04); }
  if (s === 5) { phoneDocked(g, f, PHONE_SCAN); stamp(g, f, 369, 404, W / 2, 1590, '10g FAT', { size: 84, fill: '#ffffff', box: '#e8483f', lw: 12, rot: -0.06 }); }
  if (s === 8) { phoneDocked(g, f, PHONE_FILTER); stamp(g, f, 524, 547, W / 2, 1590, 'LOW FAT', { size: 80, fill: '#ffffff', box: '#ea580c', lw: 12, rot: -0.06 }); stamp(g, f, 616, 649, W / 2, 1590, '3.5g FAT', { size: 80, fill: '#ffffff', box: '#56a85e', lw: 12, rot: -0.06 }); }
  if (s === 11) stamp(g, f, 756, 780, W / 2, 330, '9:59 PM', { size: 120, fill: '#ffd84a', box: '#1f2d4d', lw: 14 });
  if (s === 12) chip(g, f, 788, 828, 'LOOP BROKEN', '#56a85e', 330, 80, -0.04);
  if (s === 13) { stamp(g, f, 829, 889, W / 2, 300, 'CORRECTION:', { size: 80, fill: '#ffffff', box: '#e8483f', lw: 12, rot: -0.05 }); chip(g, f, 852, 889, 'NEVER A LOOP', '#1f2d4d', 450, 62, 0.03); }
  if (s === 15) chip(g, f, 934, 969, 'REPLAY #12', '#e8483f', 260, 64, -0.04);
  if (!globalThis.__noCaptions) captions(g, f);
}
