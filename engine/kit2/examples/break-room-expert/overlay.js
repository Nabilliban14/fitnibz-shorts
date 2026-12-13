import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { JUICE } from './world.js';
export { fontsReady, setWords };
const ROWS = [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0.0, 0.45]];
const PHONE = { // scan the granola bar → Goal Presets Cutting → Sort Protein → Built Puff
  f0: 212, f1: 668, time: '12:14', nav: true, navActive: 'Search', macroRows: ROWS, basis: 'Per 100 Cal',
  screens: [{ f: 236, screen: 'scan' }, { f: 272, screen: 'list' }],
  scan: { a: 236, hit: 262, pack: '#56a85e', band: '#e9c46a', code: '0 16000 27480 3' },
  steps: [{ f: 274, sheet: true }, { f: 395, sheet: false }, { f: 402, filters: true, tab: 'Macros' }, { f: 437, sel: 'preset:Cutting' }, { f: 454, filters: false },
    { f: 474, sort: 'Protein' }, { f: 508, hi: 'Built Puff Bar' }, { f: 520, sheet: true }, { f: 645, verdict: true }],
  taps: [{ f: 232, id: 'nav:Scan' }, { f: 400, id: 'filters' }, { f: 435, id: 'preset:Cutting' }, { f: 452, id: 'done' }, { f: 472, id: 'sort:Protein' }, { f: 518, id: 'row:Built Puff Bar' }],
  products: [
    { name: 'Nature Valley Crunchy', kind: 'nvgran', a: '190 cal', b: '3g protein', protein: 1.6, fails: ['preset:Cutting'] },
    { name: 'Clif Builders Bar', kind: 'clif', a: '280 cal', b: '20g protein', protein: 7.1 },
    { name: 'Built Puff Bar', kind: 'puff', a: '140 cal', b: '17g protein', protein: 12.1 },
    { name: 'Chewy Chocolate Chip', kind: 'gbar', a: '100 cal', b: '1g protein', protein: 1.0, fails: ['preset:Cutting'] },
  ],
  detail: null,
};
const DET_A = { name: 'Nature Valley Crunchy', kind: 'nvgran', sub: '190 cal · 3g protein · 11g sugar', extra: 'Oats \'n Honey · 2 bars' };
const DET_B = { name: 'Built Puff Bar', kind: 'puff', sub: '140 cal · 17g protein · 6g sugar', extra: 'Brownie Batter', verdict: 'Meets every filter' };
const PHONE_C = { // Phil scans his lunch
  f0: 734, f1: 775, time: '12:21', nav: true, navActive: 'Search', screens: [{ f: 736, screen: 'scan' }, { f: 754, screen: 'list' }], products: [],
  scan: { a: 736, hit: 748, pack: '#5fb84a', band: '#fff6d6', code: '0 82592 72001 6' }, steps: [{ f: 754, sheet: true }],
  detail: { name: 'Naked Green Machine', kind: 'naked', sub: '240 cal · 2g protein · 49g sugar', extra: '15.2 fl oz bottle' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** "..." silence bubble */
function dots(g, f, f0, x, y) { if (f < f0) return; const k = backOut((f - f0) / 7, 2);
  g.save(); g.translate(x, y); g.scale(k, k); g.fillStyle = '#ffffff'; rr(g, -110, -60, 220, 120, 60); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.beginPath(); g.moveTo(-40, 55); g.lineTo(-70, 100); g.lineTo(-5, 58); g.fillStyle = '#ffffff'; g.fill();
  for (let i = 0; i < 3; i++) { const on = Math.floor((f - f0) / 8) % 4 > i; g.fillStyle = on ? PLUM : '#c9c2cf'; g.beginPath(); g.arc(-55 + i * 55, 0, 16, 0, 7); g.fill(); } g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 64, 'CUTTING', { y: 330, size: 100, bg: '#2a9d8f' }); chip(g, f, 96, 122, 'THE EXPERT: PHIL', '#4f8fd6', 330, 66); }
  if (st.shot === 2 && f >= 186) stamp(g, f, 186, 207, W / 2, 330, '"HEALTHY"', { size: 110, fill: '#ffd84a' });
  if (st.shot === 3) { PHONE.detail = f < 400 ? DET_A : DET_B; if (f >= 360 && f < 395) stamp(g, f, 360, 394, W / 2, 210, '3g PROTEIN', { size: 92, fill: '#ffffff', box: '#e8483f' }); drawPhone(g, f, PHONE); }
  if (st.shot === 4) drawPhone(g, f, PHONE_C);
  if (st.shot === 5) { const p = proj(JUICE[0], JUICE[1] + 0.25, JUICE[2]); callout(g, f, 792, 845, p, '49g SUGAR', { dx: 180, dy: -260, accent: '#e8483f' }); dots(g, f, 806, W / 2 - 120, 330); }
  captions(g, f);
}
