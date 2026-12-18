import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// real DB numbers: Protein Pints Vanilla Crunch Pop 130 cal, 10 g protein (tagged sleep friendly); Rebel Vanilla (sleep friendly);
// Ben & Jerry's Change Is Brewing and Blue Bell PRO Coffee are coffee pints (not sleep friendly)
const PRODUCTS = [
  { name: "Ben & Jerry's Coffee Pint", kind: 'cpint', a: '321 cal', b: 'coffee', fails: ['health:Sleep'] },
  { name: 'Blue Bell PRO Coffee', kind: 'bbpro', a: '110 cal', b: 'coffee', fails: ['health:Sleep'] },
  { name: 'Rebel Vanilla', kind: 'rebel', a: '230 cal', b: 'no coffee' },
  { name: 'Protein Pints Vanilla', kind: 'ppint', a: '130 cal', b: 'no coffee · 10g protein' },
];
const PHONE = { // Health → Sleep → Protein Pints Vanilla
  f0: 474, f1: 680, time: '11:02', sortBar: false,
  health: ['Heart', 'Diabetes', 'Gut', 'Acid Reflux', 'Kidneys', 'Menopause', 'Sleep', 'Bones', 'Longevity'],
  steps: [{ f: 524, filters: true, tab: 'Macros' }, { f: 546, tab: 'Health' }, { f: 572, sel: 'health:Sleep' }, { f: 590, filters: false }, { f: 606, hi: 'Protein Pints Vanilla' }, { f: 618, sheet: true }, { f: 640, verdict: true }],
  taps: [{ f: 521, id: 'filters' }, { f: 544, id: 'tab:Health' }, { f: 570, id: 'health:Sleep' }, { f: 588, id: 'done' }, { f: 614, id: 'row:Protein Pints Vanilla' }],
  products: PRODUCTS,
  detail: { name: 'Protein Pints Vanilla', kind: 'ppint', sub: '130 cal · 10g protein', extra: 'Vanilla Crunch Pop · no coffee', verdict: 'Meets every filter' },
};
/** storybook page border: cream frame with rounded inner corners and little stars; sags as the narrator nods off */
function page(g, f, sag = 0) {
  g.save(); g.translate(W / 2, H / 2); g.rotate(0.04 * sag); g.translate(-W / 2, -H / 2 + 30 * sag);
  g.fillStyle = '#f7ecd2'; g.beginPath(); g.rect(-60, -60, W + 120, H + 120); { const x = 34, y = 34, w = W - 68, h = H - 68, r = 46; g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); } g.fill('evenodd');
  g.lineWidth = 8; g.strokeStyle = PLUM; rr(g, 34, 34, W - 68, H - 68, 46); g.stroke();
  g.lineWidth = 4; g.strokeStyle = '#c9a36a'; rr(g, 16, 16, W - 32, H - 32, 56); g.stroke();
  g.fillStyle = '#e9c46a'; for (const [x, y] of [[60, 60], [W - 60, 60], [60, H - 60], [W - 60, H - 60]]) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 8 : 18; g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } g.closePath(); g.fill(); }
  g.restore(); }
/** storybook title */
function title(g, f, f0, f1, text, sub) { if (f < f0 || f > f1) return; const a = easeOut((f - f0) / 12), out = clamp01((f1 - f) / 8);
  g.save(); g.globalAlpha = a * out; g.translate(W / 2, 360); g.fillStyle = 'rgba(247,236,210,0.94)'; rr(g, -440, -120, 880, 240, 40); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3d4a7a'; g.font = '68px Archivo'; g.fillText(text, 0, -22); g.fillStyle = '#8a5a3a'; g.font = '600 40px Manrope'; g.fillText(sub, 0, 62); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 72, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** ceiling-tile count: numbers drifting up */
function counting(g, f, f0, f1) { if (f < f0 || f > f1) return; const n = Math.floor((f - f0) / 9);
  for (let i = Math.max(0, n - 4); i <= n; i++) { const age = f - f0 - i * 9, y = 760 - age * 5, a = clamp01(1 - age / 45);
    g.save(); g.globalAlpha = a; g.font = '72px Archivo'; g.textAlign = 'center'; g.lineWidth = 12; g.strokeStyle = PLUM; const x = W / 2 + 140 * Math.sin(i * 1.9);
    g.strokeText(String(i * 7 + 3), x, y); g.fillStyle = '#fff3b0'; g.fillText(String(i * 7 + 3), x, y); g.restore(); } }
function zzz(g, f, f0, x, y, s = 1) { if (f < f0) return; for (let i = 0; i < 3; i++) { const age = (f - f0 - i * 12); if (age < 0) continue; const t = (age % 60) / 60;
  g.save(); g.globalAlpha = clamp01(1.2 - t); g.font = `${(56 + i * 14) * s}px Archivo`; g.textAlign = 'center'; g.lineWidth = 10; g.strokeStyle = PLUM; const xx = x + i * 50 * s + 20 * Math.sin(t * 6), yy = y - i * 60 * s - t * 90;
  g.strokeText('z', xx, yy); g.fillStyle = '#c39be0'; g.fillText('z', xx, yy); g.restore(); } }
/** the book closes: two cover halves swing in from the sides */
function closeBook(g, f, f0) { if (f < f0) return; const k = smooth((f - f0) / 26), w = (W / 2) * k;
  g.save(); g.fillStyle = '#3d4a7a'; g.fillRect(0, 0, w, H); g.fillRect(W - w, 0, w, H); g.lineWidth = 10; g.strokeStyle = PLUM; g.strokeRect(-5, -5, w + 5, H + 10); g.strokeRect(W - w, -5, w + 5, H + 10);
  if (k > 0.98) { g.fillStyle = '#e9c46a'; g.font = '120px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('The End', W / 2, H / 2 - 60);
    g.font = '600 46px Manrope'; g.fillStyle = '#f7ecd2'; g.fillText('goodnight, Desmond', W / 2, H / 2 + 50); } g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.dark) { const d = st.shot === 7 ? smooth((f - 925) / 14) : 1; g.fillStyle = `rgba(14,16,40,${0.42 * d})`; g.fillRect(0, 0, W, H); }
  if (st.shot === 1) title(g, f, 6, 150, 'Goodnight, Desmond', 'a bedtime story');
  if (st.shot === 2) chip(g, f, 166, 300, '11:00 PM', '#6b3e22', 330, 70);
  if (st.shot === 3) { chip(g, f, 310, 420, '2:00 AM', '#3d4a7a', 330, 70); counting(g, f, 360, 420); }
  if (st.shot === 5) drawPhone(g, f, PHONE);
  if (st.shot === 6) { chip(g, f, 694, 790, 'SAME PINT', '#4f8fd6', 300, 50, -0.04, 250); chip(g, f, 726, 790, 'SAME SPOON', '#2a9d8f', 300, 50, 0.03, 810); chip(g, f, 758, 790, 'SAME BED', '#c39be0', 1220, 56, -0.03, 540); }
  if (st.shot === 7) zzz(g, f, 880, W / 2 + 120, 640);
  const sag = st.shot === 7 ? smooth((f - 930) / 30) : st.shot === 8 ? 1 : 0;
  if (st.shot !== 5) page(g, f, sag);
  if (st.shot === 8) { zzz(g, f, 961, W / 2 + 60, 520, 1.3); closeBook(g, f, 1030); }
  if (!(st.shot === 8 && f > 1040)) captions(g, f);
}
