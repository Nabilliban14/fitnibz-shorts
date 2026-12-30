import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { BOWL } from './story.js';
export { fontsReady, setWords };
// Phone: Goal Presets -> Cutting, Sort by Protein -> Catalina Crunch Cinnamon Toast (DB: 150 cal, 11 g protein) on top.
// Rows (DB-verified): Cinnamon Toast Crunch 170 cal / 2 g; Frosted Flakes 130 cal / 2 g; Catalina Crunch Honey Graham 150 cal / 11 g.
const PHONE = {
  f0: 452, f1: 728, y: 90, time: '7:12', sortBar: true,
  macroRows: [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0.0, 0.45]], basis: 'Per 100 Cal',
  steps: [{ f: 494, filters: true, tab: 'Macros' }, { f: 530, sel: 'preset:Cutting' }, { f: 546, filters: false }, { f: 566, sort: 'Protein' }, { f: 598, hi: 'Catalina Crunch Cinnamon Toast' }, { f: 640, sheet: true }, { f: 700, verdict: true }],
  taps: [{ f: 492, id: 'filters' }, { f: 528, id: 'preset:Cutting' }, { f: 544, id: 'done' }, { f: 564, id: 'sort:Protein' }, { f: 638, id: 'row:Catalina Crunch Cinnamon Toast' }],
  products: [
    { name: 'Cinnamon Toast Crunch', kind: 'ctc', a: '2g protein', b: '170 cal', protein: 2, fails: ['preset:Cutting'] },
    { name: 'Frosted Flakes', kind: 'ffl', a: '2g protein', b: '130 cal', protein: 2, fails: ['preset:Cutting'] },
    { name: 'Catalina Crunch Honey Graham', kind: 'catalh', a: '11g protein', b: '150 cal', protein: 10.9 },
    { name: 'Catalina Crunch Cinnamon Toast', kind: 'catal', a: '11g protein', b: '150 cal', protein: 11 },
  ],
  detail: { name: 'Catalina Crunch Cinnamon Toast', kind: 'catal', sub: '150 cal · 11g protein', extra: 'Cereal · 0g sugar', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 74) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -60, w, 120, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function board(g, f, rows, y0 = 200, f1 = 1e9) { rows.forEach(([l, v, t, col], i) => { if (f < t || f > f1) return; const k = backOut((f - t) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y0 + i * 140); g.scale(k, k); g.fillStyle = col; rr(g, -330, -60, 660, 120, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.font = '52px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(l, -295, 6); g.textAlign = 'right'; g.font = '72px Archivo'; g.fillText(v, 295, 6); g.restore(); }); }
// dryer timer: a digital readout chip counting down from 60:00 (one dryer minute per 2 frames, so it visibly ticks)
function timer(g, f, f0, f1, label, start, at = null, sc = 1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  const secs = Math.max(0, start * 60 - Math.floor((f - f0) / 2)), mm = String(Math.floor(secs / 60)).padStart(2, '0'), ss = String(secs % 60).padStart(2, '0');
  g.save(); g.globalAlpha = out; g.translate(at ? at.x : W / 2, at ? at.y : 300); g.scale(k * sc, k * sc); g.fillStyle = '#2b2e36'; rr(g, -300, -80, 600, 160, 34); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ff9a3c'; g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 0, -38); g.font = '86px Archivo'; g.fillText(mm + ':' + ss, 0, 28); g.restore(); }
const PC = document.createElement('canvas'); PC.width = W; PC.height = H;
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 6, 58, 'CUTTING', '#2a9d8f', 300); chip(g, f, 62, 116, 'LAUNDRY NIGHT', '#4f8fd6', 300); }
  if (st.shot === 2) { chip(g, f, 124, 178, 'CINNAMON TOAST CRUNCH', '#e8833a', 300, 48);
    board(g, f, [['CALORIES', '170', 186, '#b5763a'], ['PROTEIN', '2g', 230, '#e8483f']], 220); }
  if (st.shot === 3) timer(g, f, 274, 320, 'DRYER', 60, proj(-0.12, 0.83, -3.05), 0.8);
  if (st.shot === 4 && f >= 340) stamp(g, f, 340, 360, W / 2, 300, 'BOWL #2', { size: 104, fill: '#ffffff', box: '#e8833a' });
  if (st.shot === 5) { timer(g, f, 364, 400, 'CYCLE 2', 38); if (f >= 404) stamp(g, f, 404, 437, W / 2, 300, 'BOWL #3', { size: 112, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 7) chip(g, f, 746, 798, '1 BOWL · 1 CYCLE', '#2a9d8f', 300, 66);
  if (f >= PHONE.f0 && f <= PHONE.f1 + 10) { const a = smooth((f - PHONE.f0) / 8) * (1 - smooth((f - PHONE.f1) / 8));
    PC.getContext('2d').clearRect(0, 0, W, H); drawPhone(PC.getContext('2d'), Math.min(Math.max(f, PHONE.f0 + 12), PHONE.f1), PHONE);
    g.save(); g.globalAlpha = a; g.drawImage(PC, 0, 0); g.restore(); }
  captions(g, f, st.shot === 6 ? 1730 : 1365);
}
