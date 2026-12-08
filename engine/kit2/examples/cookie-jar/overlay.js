import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout, wiggle } from './ui.js';
import { drawPhone } from './phone.js';
import { JAR } from './world.js';
import { PX, PZ, SLEEVE_BITES } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 428, f1: 724, time: '9:47', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 462, filters: true, tab: 'Macros' }, { f: 500, sel: 'preset:Cutting' }, { f: 518, filters: false }, { f: 538, sort: 'Protein' },
    { f: 568, hi: 'Quest Protein Cookie' }, { f: 600, sheet: true }, { f: 690, verdict: true }],
  taps: [{ f: 460, id: 'filters' }, { f: 498, id: 'preset:Cutting' }, { f: 516, id: 'done' }, { f: 536, id: 'sort:Protein' }, { f: 598, id: 'row:Quest Protein Cookie' }],
  macroRows: [['Protein (g) per 100 cal', 0.35, 1.0], ['Calories per serving', 0, 0.45]],
  products: [
    { name: 'Chips Ahoy Chewy', kind: 'ahoy', a: '1g protein', b: '140 cal', protein: 1, fails: ['preset:Cutting'] },
    { name: 'Chips Ahoy Big Chewy', kind: 'ahoy', a: '3g protein', b: '330 cal', protein: 3, fails: ['preset:Cutting'] },
    { name: 'Quest Protein Cookie', kind: 'qcookie', a: '15g protein', b: '240 cal', protein: 15 },
    { name: 'Quest Peanut Butter Cookie', kind: 'qcookie', a: '15g protein', b: '210 cal', protein: 14.9 },
  ],
  detail: { name: 'Quest Protein Cookie', kind: 'qcookie', sub: '240 cal · 15g protein · 1g sugar', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
function jarEyes(g, proj, f, mood) { // mood: 0 smug .. 1 angry
  const c = proj(JAR[0], JAR[1] + 0.2, JAR[2] + 0.155), t = proj(JAR[0], JAR[1] + 0.25, JAR[2] + 0.155);
  const r = Math.max(10, Math.abs(c.y - t.y) * 0.62), blink = (f + 23) % 75 < 4;
  for (const d of [-1, 1]) { const ex = c.x + d * r * 1.2; g.lineWidth = Math.max(2, r * 0.2); g.strokeStyle = PLUM;
    if (blink) { g.beginPath(); g.moveTo(ex - r, c.y); g.lineTo(ex + r, c.y); g.stroke(); continue; }
    g.fillStyle = '#fff'; g.beginPath(); g.arc(ex, c.y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(ex + 0.4 * r, c.y + r * 0.15, r * 0.45, 0, 7); g.fill();
    g.lineWidth = r * 0.3; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - d * r * 0.9, c.y - r * (1.5 - 0.3 * mood)); g.lineTo(ex + d * r * 0.8, c.y - r * (1.35 + 0.3 * mood)); g.stroke(); }
}
function bubble(g, p, text, f, f0, f1) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = '58px Archivo'; const w = g.measureText(text).width + 70, x = Math.min(W - w / 2 - 30, Math.max(w / 2 + 30, p.x)), y = Math.max(300, p.y - 170);
  g.translate(x, y); g.scale(k, k); g.fillStyle = '#fff'; rr(g, -w / 2, -50, w, 100, 50); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
  g.beginPath(); g.moveTo(-20 + (p.x - x) * 0.2, 48); g.lineTo((p.x - x) * 0.5, 110); g.lineTo(20 + (p.x - x) * 0.2, 48); g.fill(); g.stroke();
  g.fillStyle = PLUM; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 4); g.restore();
}
function complaint(g, f, f0) { // a filed complaint form slides up
  if (f < f0) return; const k = easeOut((f - f0) / 10), x = W / 2 - (1 - k) * 1000, y = 340;
  g.save(); g.translate(x, y); g.rotate(0.06); g.fillStyle = '#fffdf3'; rr(g, -260, -170, 520, 340, 16); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#e8483f'; g.font = '56px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COMPLAINT', 0, -110);
  g.fillStyle = '#6b7280'; g.font = '700 30px Manrope'; g.textAlign = 'left';
  ['From: Cookie Jar', 'Re: Dana', 'Status: ignored'].forEach((l, i) => g.fillText(l, -210, -40 + i * 52));
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  const jt = () => proj(JAR[0], JAR[1] + 0.3, JAR[2]);
  if (st.shot === 1) { banner(g, f, 6, 50, 'CUTTING', { y: 330, size: 100, bg: '#2a9d8f' }); jarEyes(g, proj, f, 0); bubble(g, jt(), 'Daaana...', f, 58, 97); }
  if (st.shot === 2) { if (f >= 103) stamp(g, f, 103, 140, W / 2, 330, '2 COOKIES', { size: 100, fill: '#ffffff', box: '#2f6fb3' }); callout(g, f, 143, 228, proj(PX + 0.2, 1.15, PZ + 0.05), '140 CAL · 1g PROTEIN', { dx: -150, dy: 330, size: 50 }); }
  if (st.shot === 3) { if (f >= 250) stamp(g, f, 250, 290, W / 2, 330, 'NEVER TWO', { size: 104, fill: '#ffd84a' }); }
  if (st.shot === 4) { SLEEVE_BITES.forEach((t, i) => { if (f >= t + 6 && f < 375) { g.save(); g.font = '120px Archivo'; g.textAlign = 'center'; g.lineWidth = 16; g.strokeStyle = PLUM; g.lineJoin = 'round'; g.fillStyle = '#ffffff'; const k = backOut(clamp01((f - t - 6) / 5), 2); g.translate(W / 2, 360); g.scale(k, k); if (f < SLEEVE_BITES[i + 1] + 6 || i === SLEEVE_BITES.length - 1) { g.strokeText(String(i + 1), 0, 0); g.fillText(String(i + 1), 0, 0); } g.restore(); } });
    if (f >= 377) { stamp(g, f, 377, 404, W / 2, 360, 'HUNGRY AGAIN', { size: 96, fill: '#ffffff', box: '#e8483f' }); const b = proj(PX, 0.95, PZ + 0.1); wiggle(g, f, b.x, b.y, 80, 6); } }
  if (st.shot === 1 || st.shot === 2 || st.shot === 3 || st.shot === 4 || st.shot === 5) jarEyes(g, proj, f, st.shot === 4 ? 0 : 0.2);
  if (st.shot === 6) { if (f >= 742) stamp(g, f, 742, 764, W / 2, 330, 'ONE COOKIE', { size: 100, fill: '#ffffff', box: '#3b3f52' }); if (f >= 765) stamp(g, f, 765, 790, W / 2, 330, 'DONE', { size: 140, fill: '#ffd84a' }); }
  if (st.shot === 7) { jarEyes(g, proj, f, 1); complaint(g, f, 815); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
