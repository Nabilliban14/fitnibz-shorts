import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, wiggle, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { PX, PZ, BITES3, BITES4 } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 400, f1: 678, time: '10:07', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 436, filters: true, tab: 'Macros' }, { f: 474, sel: 'preset:Cutting' }, { f: 494, filters: false }, { f: 512, sort: 'Protein' },
    { f: 546, hi: 'Kodiak Power Waffles' }, { f: 572, sheet: true }, { f: 640, verdict: true }],
  taps: [{ f: 434, id: 'filters' }, { f: 472, id: 'preset:Cutting' }, { f: 492, id: 'done' }, { f: 510, id: 'sort:Protein' }, { f: 570, id: 'row:Kodiak Power Waffles' }],
  macroRows: [['Protein (g) per 100 cal', 0.4, 1.0], ['Calories per serving', 0, 0.45]],
  products: [
    { name: 'Eggo Homestyle Waffles', kind: 'eggo', a: '4g protein', b: '180 cal', protein: 4, fails: ['preset:Cutting'] },
    { name: 'Eggo Buttermilk Pancakes', kind: 'waffle2', a: '5g protein', b: '250 cal', protein: 5, fails: ['preset:Cutting'] },
    { name: 'Kodiak Power Flapjacks', kind: 'kodiak2', a: '14g protein', b: '190 cal', protein: 14 },
    { name: 'Kodiak Power Waffles', kind: 'kodiak', a: '16g protein', b: '210 cal', protein: 16 },
  ],
  detail: { name: 'Kodiak Power Waffles', kind: 'kodiak', sub: '2 waffles · 210 cal · 16g protein', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
function clock(g, f, f0, f1) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 330); g.scale(k, k); g.fillStyle = '#1b2148'; rr(g, -230, -80, 460, 160, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ff5a5a'; g.font = '110px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((f % 30) < 18 ? '10:00' : '10 00', 0, 8); g.restore();
}
function counter(g, f, t, n) { if (f < t + 6) return; const k = backOut(clamp01((f - t - 6) / 5), 2); g.save(); g.font = '120px Archivo'; g.textAlign = 'center'; g.lineWidth = 16; g.strokeStyle = PLUM; g.lineJoin = 'round'; g.fillStyle = '#ffffff'; g.translate(W / 2, 360); g.scale(k, k); g.strokeText(String(n), 0, 0); g.fillText(String(n), 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 44, 'CUTTING', { y: 330, size: 100, bg: '#2a9d8f' }); clock(g, f, 46, 80); if (f >= 82) stamp(g, f, 82, 112, W / 2, 330, "WAFFLE O'CLOCK", { size: 84, fill: '#ffd84a' }); }
  if (st.shot === 2 && f >= 156) callout(g, f, 156, 246, proj(PX + 0.2, 1.2, PZ + 0.05), '180 CAL · 4g PROTEIN', { dx: -120, dy: 330, size: 50 });
  if (st.shot === 3) counter(g, f, f >= BITES3[1] ? BITES3[1] : BITES3[0], f >= BITES3[1] ? 2 : 1);
  if (st.shot === 4) counter(g, f, f >= BITES4[1] ? BITES4[1] : BITES4[0] - 6, f >= BITES4[1] ? 4 : 3);
  if (st.shot === 5) { stamp(g, f, 345, 387, W / 2, 360, 'HUNGRY AGAIN', { size: 96, fill: '#ffffff', box: '#e8483f' }); const b = proj(PX, 0.95, PZ + 0.1); if (f >= 345) wiggle(g, f, b.x, b.y, 80, 6); }
  if (st.shot === 7) { if (f >= 700) stamp(g, f, 700, 722, W / 2, 330, 'SAME TOASTER', { size: 92, fill: '#ffffff', box: '#7a4a2f' }); if (f >= 726) stamp(g, f, 726, 783, W / 2, 330, '4X THE PROTEIN', { size: 92, fill: '#ffd84a' }); }
  if (st.shot === 8 && f >= 800) stamp(g, f, 800, 826, W / 2, 330, 'FULL', { size: 150, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 9 && f >= 872) stamp(g, f, 872, 911, W / 2, 330, 'HE FOUND THE EGGOS', { size: 70, fill: '#ffffff', box: '#e8483f' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
