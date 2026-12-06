import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { TOP } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 440, f1: 745, time: '6:12', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 472, filters: true, tab: 'Macros' }, { f: 547, sel: 'preset:Bulking' }, { f: 565, filters: false }, { f: 585, sort: 'Calories' },
    { f: 614, hi: 'Mixed Nuts' }, { f: 643, hi: 'Beef Jerky' }, { f: 674, hi: 'Cheddar Cheese' }, { f: 690, sheet: true }, { f: 706, verdict: true }],
  taps: [{ f: 470, id: 'filters' }, { f: 545, id: 'preset:Bulking' }, { f: 563, id: 'done' }, { f: 583, id: 'sort:Calories' }, { f: 688, id: 'row:Cheddar Cheese' }],
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  products: [
    { name: 'Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: 'Cheddar Cheese', kind: 'cheese', a: '115 cal', b: '7g protein', cal: 115 },
    { name: 'Diet Soda', kind: 'soda', a: '0 cal', b: '0g protein', cal: 0, fails: ['preset:Bulking'] },
    { name: 'Beef Jerky', kind: 'jerky', a: '160 cal', b: '18g protein', cal: 160 },
    { name: 'Mixed Nuts', kind: 'nuts', a: '200 cal', b: '6g protein', cal: 200 },
  ],
  detail: { name: 'Cheddar Cheese', kind: 'cheese', sub: '7g protein · 115 cal per oz', extra: 'Goal: Bulking ✓', verdict: 'Meets every filter' },
};
// two dot eyes + mouth on the shaker body (same face every shot it appears in)
function face(g, p, r, mood, talk = 0) {
  g.save();
  for (const d of [-1, 1]) {
    const ex = p.x + d * r * 1.15;
    g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = r * 0.22; g.beginPath(); g.arc(ex, p.y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(ex + r * 0.1, p.y + r * 0.12, r * 0.48, 0, 7); g.fill();
    if (mood < 0) { g.lineWidth = r * 0.3; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - r * 0.9 * d, p.y - r * 1.7); g.lineTo(ex + r * 0.8 * d, p.y - r * 1.25); g.stroke(); }
  }
  g.strokeStyle = PLUM; g.lineWidth = r * 0.26; g.lineCap = 'round'; g.beginPath();
  if (talk > 0) { g.fillStyle = '#7a2a3a'; g.ellipse(p.x, p.y + r * 1.9, r * 0.55, r * 0.5 * talk + 2, 0, 0, 7); g.fill(); g.stroke(); }
  else if (mood > 0) { g.arc(p.x, p.y + r * 1.3, r * 0.7, 0.3, Math.PI - 0.3); g.stroke(); }
  else { g.moveTo(p.x - r * 0.6, p.y + r * 1.9); g.lineTo(p.x + r * 0.6, p.y + r * 1.75); g.stroke(); }
  g.restore();
}
function bubble(g, x, y, k, lines, size = 54) {
  if (k <= 0) return;
  g.save(); g.translate(x, y); g.scale(k, k); g.font = `${size}px Archivo`;
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 80, h = lines.length * size * 1.2 + 50;
  g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = 8; rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(40, h / 2 - 4); g.lineTo(90, h / 2 + 60); g.lineTo(95, h / 2 - 4); g.closePath(); g.fill(); g.stroke(); g.fillRect(36, h / 2 - 14, 64, 14);
  g.fillStyle = PLUM; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, 0, -((lines.length - 1) * size * 0.6) + i * size * 1.2 + 4)); g.restore();
}
function paper(g, x, y, s, rot, title, lines) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = '#fffdf6'; g.strokeStyle = PLUM; g.lineWidth = 7; rr(g, -160, -170, 320, 340, 14); g.fill(); g.stroke();
  g.fillStyle = '#2a9d8f'; rr(g, -160, -170, 320, 70, 14); g.fill(); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '32px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, 0, -133);
  g.fillStyle = PLUM; g.font = '32px Archivo'; lines.forEach((l, i) => g.fillText(l, 0, -55 + i * 52));
  g.restore();
}
function tally(g, f) {
  const n = Math.min(6, 1 + Math.floor(f / 13)), k = clamp01((105 - f) / 5);
  g.save(); g.globalAlpha = k; g.fillStyle = 'rgba(18,11,20,0.82)'; rr(g, W / 2 - 340, 170, 680, 120, 28); g.fill();
  g.font = '62px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('SHAKES TODAY:', W / 2 - 50, 232);
  const pop = backOut(((f % 13) + (n === 6 && f > 78 ? 13 : 0)) / 5, 2.4); g.save(); g.translate(W / 2 + 260, 232); g.scale(pop, pop); g.fillStyle = '#ffd84a'; g.fillText(String(n), 0, 0); g.restore();
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  const sp = st.shk ? proj(st.shk[0], st.shk[1] + 0.085, st.shk[2] + 0.061) : null;
  if (st.shot === 1) tally(g, f);
  if (st.shot === 2) { banner(g, f, 112, 155, 'THE WHOLE DIET', { y: 300, size: 84, bg: '#e8833a' }); callout(g, f, 118, 155, proj(st.shk[0], st.shk[1] + 0.02, st.shk[2] + 0.06), 'breakfast, lunch, dinner', { dx: 20, dy: 150, size: 40 }); }
  if (st.shot === 3 && f >= 202) { face(g, sp, 15, -1); stamp(g, f, 205, 224, W / 2, 330, 'I QUIT.', { size: 140, fill: '#ffffff', box: '#d64545' }); }
  if (st.shot === 4 || st.shot === 5 || st.shot === 6) {
    const r = st.shot === 5 ? 11 : 15, talk = st.shot === 6 && f >= 360 && f < 434 ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.55)) : 0;
    face(g, sp, r, -1, talk);
    if (st.shot === 4) callout(g, f, 240, 285, proj(st.suit[0], st.suit[1] + 0.1, st.suit[2]), 'packed.', { dx: 120, dy: -200, size: 48 });
    if (st.shot === 6) bubble(g, sp.x + 60, sp.y - 330, backOut((f - 360) / 8, 1.8), ["I'm a supplement,", 'not a meal plan.']);
  }
  if (st.shot === 7 && st.cInf < 6) face(g, sp, 7, -1);
  if (st.shot === 8) {
    const p2 = proj(100.32, 0.77 + 0.085, -0.15 + 0.061); face(g, p2, 10, 1);
    if (f >= 809) callout(g, f, 809, 846, proj(100.32, 0.77 + 0.27, -0.15), 'on the side', { dx: 90, dy: -200, size: 48 });
  }
  if (st.shot === 9) {
    face(g, sp, 14, 1);
    if (f >= 892) paper(g, W / 2 + 200, 560, 0.95 * backOut((f - 892) / 9, 1.8), -0.08, 'RAISE REQUEST', ['From: Shaker', 'Role: on the side', 'Status: pending']);
  }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
