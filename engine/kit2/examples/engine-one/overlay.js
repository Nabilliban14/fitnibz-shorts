import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
import { TABLE_P } from './story.js';
export { fontsReady, setWords };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; // whole phone composited with one alpha
// Filters → Health → Acid Reflux → Snyder's Pretzel Rounds (Snyder's of Hanover Sea Salt Pretzel Rounds: 120 cal, 3 g protein per
// serving; tagged acid-reflux friendly in the Fitnibz DB) → product sheet → "A good fit for you".
const SNY = "Snyder's Pretzel Rounds", HOT = 'Hot Chili Chips';
export const PHONE = {
  f0: 522, f1: 734, time: '11:04', nav: true, navActive: 'Search', sortBar: false,
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Diabetes', 'Gut', 'Acid Reflux', 'IBD', 'Kidneys', 'Liver'],
  steps: [{ f: 548, filters: true, tab: 'Macros' }, { f: 568, tab: 'Health' }, { f: 590, sel: 'health:Acid Reflux' }, { f: 610, filters: false },
    { f: 630, hi: SNY }, { f: 646, sheet: true }, { f: 700, verdict: true }],
  taps: [{ f: 546, id: 'filters' }, { f: 566, id: 'tab:Health' }, { f: 588, id: 'health:Acid Reflux' }, { f: 608, id: 'done' }, { f: 642, id: 'row:' + SNY }],
  products: [
    { name: HOT, kind: 'hotchip', a: '160 cal', b: 'spicy · chili', fails: ['health:Acid Reflux'] },
    { name: SNY, kind: 'snyder', a: '120 cal', b: 'no spice · 3g protein' },
    { name: 'Lightly Salted Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein' },
  ],
  detail: { name: SNY, kind: 'snyder', sub: '120 cal · 3g protein · no spice', extra: 'Sea Salt · Acid Reflux ✓', verdict: 'A good fit for you' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 70, cx = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(cx, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** dispatch radio: a speaker box with a red LED + the dispatcher's line in two rows */
function radio(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  const y = 1610, w = 900, h = 250;
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k);
  g.fillStyle = 'rgba(28,24,36,0.95)'; rr(g, -w / 2, -h / 2, w, h, 34); g.fill(); g.lineWidth = 8; g.strokeStyle = '#e8483f'; g.stroke();
  // speaker grille
  g.fillStyle = '#3b3446'; rr(g, -w / 2 + 28, -h / 2 + 30, 170, h - 60, 24); g.fill();
  g.fillStyle = '#1d1824'; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { g.beginPath(); g.arc(-w / 2 + 62 + c * 34, -h / 2 + 58 + r * 34, 9, 0, 7); g.fill(); }
  g.fillStyle = Math.floor(f / 6) % 2 ? '#ff3b30' : '#7a1d18'; g.beginPath(); g.arc(-w / 2 + 180, -h / 2 + 22, 11, 0, 7); g.fill();
  // crackle bars
  for (let i = 0; i < 9; i++) { const a = 6 + 18 * Math.abs(Math.sin(f * 0.7 + i * 1.3)); g.fillStyle = '#ffd84a'; rr(g, w / 2 - 190 + i * 16, -h / 2 + 52 - a, 9, a, 4); g.fill(); }
  g.fillStyle = '#ffd84a'; g.font = '34px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('DISPATCH', -w / 2 + 226, -h / 2 + 40);
  g.fillStyle = '#ffffff';
  const n = clamp01((f - f0 - 4) / 60), L1 = 'ENGINE ONE — FIRE', L2 = 'RISING PAST THE', L3 = 'STOMACH GATE!';
  const tot = L1.length + L2.length + L3.length, c = Math.round(n * tot);
  g.font = '44px Archivo';
  g.fillText(L1.slice(0, c), -w / 2 + 226, -h / 2 + 96); g.fillText(L2.slice(0, Math.max(0, c - L1.length)), -w / 2 + 226, -h / 2 + 150); g.fillText(L3.slice(0, Math.max(0, c - L1.length - L2.length)), -w / 2 + 226, -h / 2 + 204);
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 4, 84, 'Acid reflux · 11 PM', '#2a9d8f', 300, 66);
  if (st.shot === 4) radio(g, f, 266, 368);
  if (st.shot === 5) { chip(g, f, 437, 460, 'AGAIN.', '#e8483f', 1580, 76); chip(g, f, 464, 496, 'AND AGAIN.', '#e8483f', 1580, 76); }
  if (st.shot === 6 && f >= PHONE.f0 && f <= PHONE.f1 + 12) {
    const up = easeOut((f - PHONE.f0) / 12), down = smooth((f - PHONE.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down;
    const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
    o.save(); o.translate(417 + 0.72 * 540 * (1 - k), -90 + 0.72 * 790 * (1 - k)); o.scale(0.72 * k, 0.72 * k);
    o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, PHONE); o.restore();
    g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
  if (st.shot === 9) { const ch = st.actors.find((a) => a.id === 'chief');
    if (ch && f >= 858 && f < 880) ring(g, f, 858, 880, proj(ch.x, ch.y + 0.1 * 1.86 * 0.55, ch.z), 105, 'CHIEF', true);
    if (f >= 964) { const pr = st.room.pretz, p = proj(pr[0], pr[1], pr[2]); pointer(g, f, 964, 1039, p, 'TIRE-SIZED'); } }
  captions(g, f);
}
/** tag at the left with a leader arrow ending just left of the target */
function pointer(g, f, f0, f1, p, label) { const k = backOut((f - f0) / 8, 1.6), out = clamp01((f1 - f) / 5);
  const tx = p.x - 250, ty = p.y - 150;
  g.save(); g.globalAlpha = out; g.lineWidth = 10; g.strokeStyle = '#ffffff'; g.lineCap = 'round';
  const ex = p.x - 30, ey = p.y - 22; g.beginPath(); g.moveTo(tx + 60, ty + 30); g.quadraticCurveTo(ex - 60, ty + 20, ex, ey); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(ex + 6, ey + 6); g.lineTo(ex - 26, ey - 4); g.lineTo(ex - 6, ey - 28); g.closePath(); g.fill();
  g.translate(tx, ty); g.scale(k, k); g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(label).width + 44;
  g.fillStyle = '#ffd84a'; rr(g, -w / 2, -32, w, 64, 32); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.fillText(label, 0, 3); g.restore(); }
/** dashed spotlight ring + small tag (points the eye at the tiny chief) */
function ring(g, f, f0, f1, p, r, label, below = false) { const k = 1, out = clamp01((f1 - f) / 5) * clamp01((f - f0) / 5);
  g.save(); g.globalAlpha = out; g.translate(p.x, p.y); g.scale(k, k);
  g.setLineDash([22, 14]); g.lineDashOffset = -f * 1.5; g.lineWidth = 9; g.strokeStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
  g.setLineDash([]); g.lineWidth = 4; g.strokeStyle = PLUM; g.beginPath(); g.arc(0, 0, r + 7, 0, 7); g.stroke();
  g.font = '40px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(label).width + 40;
  g.fillStyle = '#ffd84a'; const ty = below ? r + 18 : -r - 74; rr(g, -w / 2, ty, w, 56, 28); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.fillText(label, 0, ty + 30); g.restore(); }
