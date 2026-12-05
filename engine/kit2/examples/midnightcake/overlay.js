import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, timestamp, stamp, banner, wiggle } from './ui.js';
import { drawPhone } from './phone.js';
import { CAKE } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 422, f1: 712, time: '11:04', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 464, filters: true, tab: 'Macros' }, { f: 527, sel: 'preset:Cutting' }, { f: 543, filters: false }, { f: 564, sort: 'Protein' },
    { f: 594, hi: 'Greek Yogurt' }, { f: 624, hi: 'Cottage Cheese' }, { f: 660, hi: 'Protein Pudding' }, { f: 672, sheet: true }, { f: 690, verdict: true }],
  taps: [{ f: 462, id: 'filters' }, { f: 525, id: 'preset:Cutting' }, { f: 541, id: 'done' }, { f: 562, id: 'sort:Protein' }, { f: 670, id: 'row:Protein Pudding' }],
  macroRows: [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0, 0.35]],
  products: [
    { name: 'Birthday Cake Slice', kind: 'cake', a: '4g protein', b: '350 cal', protein: 4, fails: ['preset:Cutting'] },
    { name: 'Greek Yogurt', kind: 'yogurt', a: '17g protein', b: '100 cal', protein: 17 },
    { name: 'Chocolate Cookies', kind: 'cookie', a: '2g protein', b: '160 cal', protein: 2, fails: ['preset:Cutting'] },
    { name: 'Cottage Cheese', kind: 'cottage', a: '14g protein', b: '110 cal', protein: 14 },
    { name: 'Protein Pudding', kind: 'pudding', a: '20g protein', b: '140 cal', protein: 20 },
    { name: 'Potato Chips', kind: 'chips', a: '2g protein', b: '160 cal', protein: 2, fails: ['preset:Cutting'] },
  ],
  detail: { name: 'Protein Pudding', kind: 'pudding', sub: '20g protein · 140 cal', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
function paper(g, x, y, s, rot, title, lines) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.fillStyle = '#fffdf6'; g.strokeStyle = PLUM; g.lineWidth = 7; rr(g, -150, -190, 300, 380, 14); g.fill(); g.stroke();
  g.fillStyle = '#d64545'; rr(g, -150, -190, 300, 70, 14); g.fill(); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '40px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, 0, -153);
  g.fillStyle = PLUM; g.font = '30px Archivo'; lines.forEach((l, i) => g.fillText(l, 0, -70 + i * 50));
  g.strokeStyle = 'rgba(42,22,48,0.35)'; g.lineWidth = 4; for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(-110, 110 + i * 34); g.lineTo(110, 110 + i * 34); g.stroke(); }
  g.restore();
}
function cakeFace(g, p, r, mood, f, mouthOpen = 0) {
  g.save();
  for (const d of [-1, 1]) {
    const ex = p.x + d * r * 1.1;
    g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = r * 0.2; g.beginPath(); g.arc(ex, p.y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(ex - r * 0.25, p.y + r * 0.1, r * 0.45, 0, 7); g.fill();
    if (mood) { g.lineWidth = r * 0.3; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - r * 0.9, p.y - r * (1.35 - 0.4 * d * mood)); g.lineTo(ex + r * 0.9, p.y - r * (1.35 + 0.4 * d * mood)); g.stroke(); }
  }
  g.strokeStyle = PLUM; g.lineWidth = r * 0.25; g.lineCap = 'round'; g.beginPath();
  if (mouthOpen) { g.fillStyle = '#7a2a3a'; g.ellipse(p.x, p.y + r * 1.9, r * 0.6, r * 0.45 * mouthOpen + 2, 0, 0, 7); g.fill(); g.stroke(); }
  else if (mood > 0) { g.arc(p.x, p.y + r * 2.4, r * 0.6, Math.PI + 0.4, -0.4); g.stroke(); }
  else { g.arc(p.x, p.y + r * 1.5, r * 0.6, 0.3, Math.PI - 0.3); g.stroke(); }
  g.restore();
}
function bubble(g, x, y, k, text) {
  g.save(); g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = 8; rr(g, -120, -70, 240, 120, 50); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-20, 48); g.lineTo(-50, 100); g.lineTo(20, 48); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(-26, 40, 52, 14);
  g.fillStyle = PLUM; g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, -8); g.restore();
}
function thoughtCake(g, f, f0) {
  const k = backOut((f - f0) / 9, 1.8); if (k <= 0) return;
  g.save(); g.translate(W / 2 + 120, 560); g.scale(k, k);
  g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = 8;
  for (const [x, y, r] of [[-250, 330, 22], [-200, 250, 34]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }
  g.beginPath(); g.ellipse(0, 0, 250, 190, 0, 0, 7); g.fill(); g.stroke();
  // cake drawing
  g.fillStyle = '#f48fb1'; rr(g, -130, -20, 260, 120, 16); g.fill(); g.stroke();
  g.fillStyle = '#fff6f0'; rr(g, -140, -50, 280, 44, 20); g.fill(); g.stroke();
  for (let i = 0; i < 5; i++) { g.fillStyle = ['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e', '#c39be0'][i]; g.fillRect(-100 + i * 48, 20, 14, 8); }
  g.fillStyle = '#4f8fd6'; g.fillRect(-8, -110, 16, 60); g.strokeRect(-8, -110, 16, 60);
  g.fillStyle = '#ffd24a'; g.beginPath(); g.ellipse(0, -128 + Math.sin(f) * 2, 12, 18, 0, 0, 7); g.fill(); g.stroke();
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) {
    timestamp(g, f, [[2, 60, '11:00', 'PM']]);
    if (f >= 84) { const p = proj(-2.0, 0.95, -1.7); wiggle(g, f, p.x, p.y, 110, 6, '#ffd84a'); const k = backOut((f - 88) / 9, 1.8); paper(g, p.x + 260, p.y - 300, 0.9 * k, 0.12, 'COMPLAINT', ['Filed by:', 'Stomach']); }
  }
  if (st.shot === 2) thoughtCake(g, f, 140);
  const cp = (st.shot === 8 || st.shot === 10) ? proj(CAKE[0] - 0.06, CAKE[1] + 0.09, CAKE[2] + 0.1) : proj(CAKE[0], CAKE[1] + 0.1, CAKE[2] + 0.11);
  if ((st.shot === 3 && f >= 240) || st.shot === 4 && st.door > 0.5 || st.shot === 5) {
    const r = st.shot === 5 ? 20 : 17; cakeFace(g, cp, r, st.shot === 5 ? 1 : 0, f, st.shot === 3 && f >= 259 && f < 275 ? 1 : 0);
    if (st.shot === 3 && f >= 259) bubble(g, cp.x + 40, cp.y - 190, backOut((f - 259) / 8, 2), 'hi :)');
  }
  if (st.shot === 5) banner(g, f, 358, 418, 'NEGOTIATIONS: OPEN', { y: 330, size: 70, bg: '#2a1630' });
  if (st.shot === 8) { cakeFace(g, cp, 34, -0.6, f); stamp(g, f, 792, 830, W / 2, 330, 'UNTOUCHED', { size: 110, fill: '#ffffff', box: '#2a9d8f' }); }
  if (st.shot === 9 && f >= 845) { const t = (f - 845) / 40; const p = proj(0, 0.8, -0.62); paper(g, p.x + 170 + 450 * t, p.y - 80 - 420 * t * t, 0.7 * (1 - 0.4 * t), 0.2 + 3 * t, 'COMPLAINT', ['Withdrawn']); }
  if (st.shot === 10) { cakeFace(g, cp, 34, 1, f); if (f >= 908) paper(g, W / 2 + 230, 520, 0.95 * backOut((f - 908) / 9, 1.8), -0.1, 'COMPLAINT', ['Filed by:', 'The Cake']); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
