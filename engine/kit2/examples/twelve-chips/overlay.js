import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { BIG0, BIG } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 424, f1: 712, time: '11:58', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 465, filters: true, tab: 'Macros' }, { f: 503, sel: 'preset:Cutting' }, { f: 518, filters: false }, { f: 540, sort: 'Protein' },
    { f: 568, hi: 'Legendary Protein Chips' }, { f: 600, sheet: true }, { f: 690, verdict: true }],
  taps: [{ f: 463, id: 'filters' }, { f: 501, id: 'preset:Cutting' }, { f: 516, id: 'done' }, { f: 538, id: 'sort:Protein' }, { f: 598, id: 'row:Legendary Protein Chips' }],
  macroRows: [['Protein (g) per 100 cal', 0.4, 1.0], ['Calories per serving', 0, 0.45]],
  products: [
    { name: 'Doritos Nacho Cheese', kind: 'nacho', a: '2g protein', b: '150 cal', protein: 2, fails: ['preset:Cutting'] },
    { name: 'Catalina Crunch Mix', kind: 'ccmix', a: '10g protein', b: '160 cal', protein: 10 },
    { name: 'Legendary Protein Chips', kind: 'legch', a: '20g protein', b: '150 cal', protein: 20 },
  ],
  detail: { name: 'Legendary Protein Chips', kind: 'legch', sub: '1 bag · 150 cal · 20g protein', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
const PH = { cx: 330, top: 96, s: 0.78 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
// two-line info card at the top (pops in, fades out)
function card(g, f, f0, f1, y, l1, l2, accent = '#e8483f') {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.03);
  const w = 820, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 78, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '54px Archivo'; g.fillText(l1, 0, -h / 2 + 55);
  g.fillStyle = PLUM; g.font = '62px Archivo'; g.fillText(l2, 0, 48); g.restore();
}
// ≈12 chips: 12 nacho triangles pop in two rows of six, then the label
function chipRow(g, f, f0, f1, y) {
  if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out;
  g.fillStyle = 'rgba(255,255,255,0.94)'; rr(g, W / 2 - 400, y - 150, 800, 400, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  for (let i = 0; i < 12; i++) { const t0 = f0 + 3 + i * 3; if (f < t0) continue; const k = backOut((f - t0) / 6, 2.4);
    const cx = W / 2 - 300 + (i % 6) * 120, cy = y - 70 + Math.floor(i / 6) * 120;
    g.save(); g.translate(cx, cy); g.scale(k, k); g.rotate((i % 3 - 1) * 0.25);
    g.fillStyle = '#f08a2c'; g.beginPath(); g.moveTo(-44, 32); g.lineTo(46, 28); g.lineTo(2, -50); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
    g.fillStyle = '#c0392b'; for (const [a, b] of [[-6, 6], [10, -6], [-14, 20], [16, 16]]) { g.beginPath(); g.arc(a, b, 4, 0, 7); g.fill(); }
    g.restore(); }
  if (f >= f0 + 22) { const k = backOut((f - f0 - 22) / 7, 2.2); g.save(); g.translate(W / 2, y + 190); g.scale(k, k);
    g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = PLUM; g.fillText('1 SERVING ≈ 12 CHIPS', 0, 0); g.restore(); }
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  const bagP = () => proj(BIG0.p[0] - 0.05, BIG0.p[1] + BIG.h * 0.12, BIG0.p[2] + 0.06);
  if (st.shot === 1) { stamp(g, f, 6, 44, W / 2, 300, 'CUTTING', { size: 96, fill: '#ffffff', box: '#7a45c9' });
    if (f >= 86) callout(g, f, 86, 150, bagP(), 'PARTY SIZE', { dx: -60, dy: 110, size: 52, accent: '#e8483f' }); }
  if (st.shot === 2) card(g, f, 154, 268, 290, '1 SERVING OF DORITOS', '150 CAL · 2g PROTEIN');
  if (st.shot === 3) chipRow(g, f, 276, 333, 300);
  if (st.shot >= 41 && st.shot <= 43) { const a = { 41: 334, 42: 359, 43: 384 }[st.shot]; stamp(g, f, a + 2, a + 24, W / 2, 290, '12 CHIPS', { size: 100, fill: '#ffd84a', rot: -0.06 }); }
  if (st.shot === 6 && f >= 758) stamp(g, f, 758, 785, W / 2, 250, 'ONE BAG. DONE.', { size: 72, fill: '#ffffff', box: '#2a2f3a' });
  if (st.shot === 7 && f >= 830) stamp(g, f, 830, 864, W / 2, 300, 'NOT HUNGRY', { size: 90, fill: '#ffffff', box: '#3fbf6a' });
  phone(g, f, PHONE);
  captions(g, f);
}
