import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, wiggle } from './ui.js';
import { drawPhone } from './phone.js';
import { PX, PZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 412, f1: 690, time: '10:07', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 452, filters: true, tab: 'Macros' }, { f: 498, sel: 'preset:Cutting' }, { f: 516, filters: false }, { f: 536, sort: 'Protein' },
    { f: 566, hi: 'Kodiak Power Waffles' }, { f: 596, sheet: true }, { f: 656, verdict: true }],
  taps: [{ f: 450, id: 'filters' }, { f: 496, id: 'preset:Cutting' }, { f: 514, id: 'done' }, { f: 534, id: 'sort:Protein' }, { f: 594, id: 'row:Kodiak Power Waffles' }],
  macroRows: [['Protein (g) per 100 cal', 0.4, 1.0], ['Calories per serving', 0, 0.45]],
  products: [
    { name: 'Eggo Homestyle Waffles', kind: 'eggo', a: '4g protein', b: '180 cal', protein: 4, fails: ['preset:Cutting'] },
    { name: 'Eggo Chocolatey Chip', kind: 'waffle2', a: '3g protein', b: '200 cal', protein: 3, fails: ['preset:Cutting'] },
    { name: 'Eggo Protein Waffles', kind: 'kodiak2', a: '10g protein', b: '180 cal', protein: 10 },
    { name: 'Kodiak Power Waffles', kind: 'kodiak', a: '12g protein', b: '230 cal', protein: 12 },
  ],
  detail: { name: 'Kodiak Power Waffles', kind: 'kodiak', sub: '2 waffles · 230 cal · 12g protein', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
const PH = { cx: 330, top: 96, s: 0.78 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function clock(g, f, f0, f1) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 330); g.scale(k, k); g.fillStyle = '#1b2148'; rr(g, -250, -80, 500, 160, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ff5a5a'; g.font = '100px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(((f % 30) < 18 ? '10:00' : '10 00') + ' PM', 0, 8); g.restore();
}
// WILLPOWER meter: label + battery with one red bar that blinks
function meter(g, f, f0, f1) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 320); g.scale(k, k); g.rotate(-0.04);
  g.fillStyle = '#ffffff'; rr(g, -300, -105, 600, 210, 34); g.fill(); g.lineWidth = 12; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WILLPOWER', 0, -46);
  g.lineWidth = 8; rr(g, -220, 2, 420, 74, 14); g.stroke(); g.fillStyle = PLUM; rr(g, 204, 22, 22, 34, 6); g.fill();
  if ((f - f0) % 16 < 11) { g.fillStyle = '#e8483f'; rr(g, -208, 14, 52, 50, 8); g.fill(); }
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { stamp(g, f, 6, 44, W / 2, 330, 'CUTTING', { size: 96, fill: '#ffffff', box: '#2a9d8f' }); clock(g, f, 72, 124); meter(g, f, 128, 160); }
  if (st.shot === 2 && f >= 216) callout(g, f, 216, 326, proj(PX + 0.22, 1.05, PZ + 0.05), '2 EGGOS · 180 CAL · 4g PROTEIN', { dx: 10, dy: 340, size: 40 });
  if (st.shot === 3 && f >= 346) stamp(g, f, 346, 374, W / 2, 330, 'TWO MORE', { size: 110, fill: '#ffd84a' });
  if (st.shot === 4) { stamp(g, f, 380, 404, W / 2, 330, 'STILL HUNGRY', { size: 82, fill: '#ffffff', box: '#e8483f' }); const b = proj(PX, 0.95, PZ + 0.1); if (f >= 386) wiggle(g, f, b.x, b.y, 80, 6); }
  if (st.shot === 6 && f >= 713) stamp(g, f, 713, 737, W / 2, 330, 'SAME TOASTER', { size: 72, fill: '#ffffff', box: '#7a4a2f' });
  if (st.shot === 7 && f >= 742) stamp(g, f, 742, 770, W / 2, 330, 'SAME SYRUP', { size: 80, fill: '#ffffff', box: '#c2701e' });
  if (st.shot === 8 && f >= 790 && f < 818) stamp(g, f, 790, 816, W / 2, 330, '12g PROTEIN', { size: 96, fill: '#ffd84a' });
  if (st.shot === 9 && f >= 866) { const t = proj(-1.55, 1.3, -3.05); stamp(g, f, 866, 911, t.x, t.y - 60, '?', { size: 220, fill: '#ffd84a', rot: 0.1 }); }
  phone(g, f, PHONE);
  captions(g, f);
}
