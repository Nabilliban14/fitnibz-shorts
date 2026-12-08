import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { RX, RZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 520, f1: 770, time: '8:30', sortBar: true, basis: 'Per Serving',
  health: ['Heart', 'Diabetes', 'PCOS', 'Weight Loss', 'Gut', 'Kidneys'],
  steps: [{ f: 548, filters: true, tab: 'Health' }, { f: 582, sel: 'health:Weight Loss' }, { f: 598, filters: false }, { f: 619, sort: 'Protein' },
    { f: 652, hi: 'Fairlife Chocolate Shake' }, { f: 676, sheet: true }, { f: 728, verdict: true }],
  taps: [{ f: 546, id: 'filters' }, { f: 580, id: 'health:Weight Loss' }, { f: 596, id: 'done' }, { f: 617, id: 'sort:Protein' }, { f: 674, id: 'row:Fairlife Chocolate Shake' }],
  products: [
    { name: 'Nesquik Chocolate Milk', kind: 'nesq', a: '14g protein', b: '39g sugar', protein: 14, fails: ['health:Weight Loss'] },
    { name: 'Fairlife Yup! Chocolate', kind: 'tmoo', a: '16g protein', b: '32g sugar', protein: 16, fails: ['health:Weight Loss'] },
    { name: 'Muscle Milk Chocolate', kind: 'mmilk', a: '26g protein', b: '3g sugar', protein: 26 },
    { name: 'Fairlife Chocolate Shake', kind: 'fshake', a: '30g protein', b: '2g sugar', protein: 30 },
  ],
  detail: { name: 'Fairlife Chocolate Shake', kind: 'fshake', sub: '150 cal · 30g protein · 2g sugar', extra: 'Weight Loss ✓   High protein', verdict: 'A good fit for you' },
};
/** a small fuel gauge ("tiny tank") */
function gauge(g, f, f0, f1, x, y, level) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 150, Math.PI, 0); g.lineTo(150, 30); g.lineTo(-150, 30); g.closePath(); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 22; g.strokeStyle = '#e8483f'; g.beginPath(); g.arc(0, 0, 110, Math.PI, Math.PI * 1.3); g.stroke(); g.strokeStyle = '#7cc36a'; g.beginPath(); g.arc(0, 0, 110, Math.PI * 1.7, Math.PI * 2); g.stroke();
  const a = Math.PI + level * Math.PI + 0.06 * Math.sin(f * 0.5); g.lineWidth = 10; g.strokeStyle = PLUM; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(100 * Math.cos(a), 100 * Math.sin(a)); g.stroke();
  g.fillStyle = PLUM; g.beginPath(); g.arc(0, 0, 16, 0, 7); g.fill(); g.font = '44px Archivo'; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = PLUM; g.strokeText('TINY TANK', 0, 84); g.fillStyle = '#ffffff'; g.fillText('TINY TANK', 0, 84); g.restore();
}
export function drawOverlay(g, f, st, proj) {
  const bot = () => proj(RX + 0.22, 1.08, RZ + 0.05);
  if (st.shot === 1) { banner(g, f, 6, 95, 'GLP-1', { y: 330, size: 110, bg: '#e07a9a' }); if (f >= 107) stamp(g, f, 107, 138, W / 2, 330, 'APPETITE: TINY', { size: 88, fill: '#ffffff', box: '#e07a9a' }); }
  if (st.shot === 2 && f >= 180) stamp(g, f, 180, 201, W / 2, 330, 'DONE', { size: 130, fill: '#ffd84a' });
  if (st.shot === 3 && f >= 256) stamp(g, f, 256, 295, W / 2, 330, 'PULL YOUR WEIGHT', { size: 76, fill: '#ffffff', box: '#7a4a2f' });
  if (st.shot === 4) { if (f >= 300) stamp(g, f, 300, 325, W / 2, 330, 'NESQUIK', { size: 100, fill: '#7a4a2f', box: '#ffd24a' });
    callout(g, f, 328, 505, bot(), '14g PROTEIN', { dx: 230, dy: 110, size: 56, accent: '#2a9d8f' }); callout(g, f, 372, 505, bot(), '39g SUGAR', { dx: -380, dy: 250, size: 56 });
    gauge(g, f, 466, 505, W / 2, 400, 0.1); }
  if (st.shot === 6) { if (f >= 794 && f < 822) stamp(g, f, 794, 821, W / 2, 330, 'SAME CHOCOLATE', { size: 84, fill: '#ffffff', box: '#7a4a2f' }); if (f >= 824) stamp(g, f, 824, 885, W / 2, 330, '30g PROTEIN', { size: 104, fill: '#ffffff', box: '#2f6fb3' }); }
  if (st.shot === 7) { if (f >= 920 && f < 948) stamp(g, f, 920, 947, W / 2, 330, 'SMALL', { size: 90, fill: '#ffffff', box: '#e07a9a' }); if (f >= 953) stamp(g, f, 953, 1004, W / 2, 330, 'HIGH STANDARDS', { size: 92, fill: '#ffd84a' }); }
  PHONE.y = 250 + 5 * Math.sin(f / 14); drawPhone(g, f, PHONE);
  captions(g, f);
}
