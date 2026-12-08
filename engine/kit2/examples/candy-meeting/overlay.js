import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, tapRing } from './ui.js';
import { drawPhone } from './phone.js';
import { CLOCK } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 420, f1: 770, time: '3:00', sortBar: true, basis: 'Per Serving',
  health: ['Heart', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Glycemic', 'High Satiety', 'Plant Protein'],
  steps: [{ f: 452, filters: true, tab: 'Health' }, { f: 484, sel: 'health:PCOS' }, { f: 528, tab: 'Tags' }, { f: 560, sel: 'attr:Low Glycemic' }, { f: 580, filters: false },
    { f: 610, sort: 'Protein' }, { f: 645, hi: 'Barebells Caramel Cashew' }, { f: 676, sheet: true }, { f: 735, verdict: true }],
  taps: [{ f: 450, id: 'filters' }, { f: 482, id: 'health:PCOS' }, { f: 526, id: 'tab:Tags' }, { f: 558, id: 'attr:Low Glycemic' }, { f: 578, id: 'done' }, { f: 608, id: 'sort:Protein' }, { f: 674, id: 'row:Barebells Caramel Cashew' }],
  products: [
    { name: 'Milky Way Midnight', kind: 'mwbar', a: '1g protein', b: '30g sugar', protein: 1, fails: ['attr:Low Glycemic'] },
    { name: 'Kit Kat', kind: 'kitkat', a: '3g protein', b: '22g sugar', protein: 3, fails: ['health:PCOS'] },
    { name: 'Quest Crispy Bar', kind: 'qbar', a: '18g protein', b: '1g sugar', protein: 18 },
    { name: 'Barebells Caramel Cashew', kind: 'bbar', a: '20g protein', b: '1g sugar', protein: 20 },
  ],
  detail: { name: 'Barebells Caramel Cashew', kind: 'bbar', sub: '200 cal · 20g protein · 1g sugar', extra: 'PCOS ✓   Low Glycemic ✓', verdict: 'Meets every filter' },
};
/** calendar-invite card at the top: title, organizer, and a Reschedule button that can be tapped */
function invite(g, f, f0, f1, title, who, tapF = -99, done = false, y = 230) {
  if (f < f0 || f > f1) return;
  const k = backOut((f - f0) / 9, 1.6), out = clamp01((f1 - f) / 6), w = 820, h = 300, x = W / 2 - w / 2;
  g.save(); g.globalAlpha = out; g.translate(W / 2, y + h / 2); g.scale(k, k); g.translate(-W / 2, -(y + h / 2));
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30; g.fillStyle = '#ffffff'; rr(g, x, y, w, h, 34); g.fill(); g.shadowBlur = 0; g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = done ? '#2a9d8f' : '#7a3b8f'; rr(g, x, y, 22, h, 11); g.fill();
  g.fillStyle = '#6b7280'; g.font = '600 34px Manrope'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText('📅 3:00 PM · Daily', x + 60, y + 52);
  g.fillStyle = '#111827'; g.font = '700 52px Manrope'; g.fillText(title, x + 60, y + 118);
  g.fillStyle = '#6b7280'; g.font = '600 34px Manrope'; g.fillText(who, x + 60, y + 178);
  const bx = x + 60, by = y + 210, bw = 300, bh = 64;
  const label = done ? 'Accepted ✓' : f >= tapF + 4 && tapF > 0 ? 'Rescheduled' : 'Reschedule';
  g.fillStyle = done ? '#dcfce7' : f >= tapF + 4 && tapF > 0 ? '#ffedd5' : '#f3f4f6'; rr(g, bx, by, bw, bh, 32); g.fill();
  g.fillStyle = done ? '#14532d' : '#9a3412'; g.font = '700 32px Manrope'; g.textAlign = 'center'; g.fillText(label, bx + bw / 2, by + bh / 2 + 1);
  g.restore();
  if (tapF > 0) tapRing(g, bx + bw / 2, by + bh / 2, f - tapF);
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 92, 'PCOS', { y: 330, size: 110, bg: '#7a3b8f' }); if (f >= 96) { const c = proj(...CLOCK); callout(g, f, 98, 150, c, '3:00 PM', { dx: -260, dy: 220, size: 64, accent: '#7a3b8f' }); } invite(g, f, 152, 188, 'Snack Meeting', 'Organizer: Candy Bar'); }
  if (st.shot === 2) { if (f >= 196) stamp(g, f, 196, 236, W / 2, 330, 'MILKY WAY MIDNIGHT', { size: 64, fill: '#ffffff', box: '#20243a' }); if (f >= 240) stamp(g, f, 240, 295, W / 2, 330, '30g SUGAR', { size: 110, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 3 && f >= 304) stamp(g, f, 304, 347, W / 2, 330, 'NEVER MISSES IT', { size: 84, fill: '#ffd84a' });
  if (st.shot === 4) invite(g, f, 350, 412, 'Snack Meeting', 'Organizer: Candy Bar', 374);
  if (st.shot === 6) { if (f >= 793 && f < 826) stamp(g, f, 793, 825, W / 2, 330, 'STILL CHOCOLATE', { size: 80, fill: '#ffffff', box: '#7a4a2f' }); if (f >= 826 && f < 862) stamp(g, f, 826, 861, W / 2, 330, 'STILL CARAMEL', { size: 84, fill: '#ffffff', box: '#d9a05a' }); invite(g, f, 863, 917, 'Snack Meeting', 'With: Barebells · 20g protein', -99, true, 140); }
  if (st.shot === 7 && f >= 932) stamp(g, f, 932, 963, W / 2, 330, 'BETTER MINUTES', { size: 92, fill: '#ffd84a' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
