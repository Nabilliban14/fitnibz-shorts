import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner, wiggle } from './ui.js';
import { drawPhone } from './phone.js';
import { BANANA_REST } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 402, f1: 668, time: '4:37', sortBar: true, basis: 'Per Serving',
  steps: [{ f: 434, filters: true, tab: 'Macros' }, { f: 490, sel: 'preset:Keto' }, { f: 508, filters: false }, { f: 528, sort: 'Carbs' },
    { f: 556, hi: 'String Cheese' }, { f: 586, hi: 'Avocados' }, { f: 616, hi: 'Large Eggs' }, { f: 636, hi: 'Canned Salmon' }],
  taps: [{ f: 432, id: 'filters' }, { f: 488, id: 'preset:Keto' }, { f: 506, id: 'done' }, { f: 526, id: 'sort:Carbs' }],
  macroRows: [['Carbs (g) per serving', 0, 0.1], ['Fat (g) per serving', 0.45, 1.0]],
  products: [
    { name: 'Banana', kind: 'banana', a: '27g carbs', b: '105 cal', carbs: 27, fails: ['preset:Keto'] },
    { name: 'Avocados', kind: 'avocado', a: '3g net carbs', b: '120 cal', carbs: 3 },
    { name: 'White Bread', kind: 'bread', a: '13g carbs', b: '70 cal', carbs: 13, fails: ['preset:Keto'] },
    { name: 'Large Eggs', kind: 'eggs', a: '0g carbs', b: '70 cal', carbs: 0.4 },
    { name: 'String Cheese', kind: 'scheese', a: '1g carbs', b: '80 cal', carbs: 1 },
    { name: 'Spaghetti', kind: 'pasta', a: '42g carbs', b: '200 cal', carbs: 42, fails: ['preset:Keto'] },
    { name: 'Canned Salmon', kind: 'salmon', a: '0g carbs', b: '110 cal', carbs: 0 },
  ],
};
function bigBanana(g, x, y, s, f) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.15 + 0.03 * Math.sin(f * 0.15));
  g.lineJoin = 'round'; g.strokeStyle = PLUM; g.lineWidth = 9;
  g.beginPath(); g.moveTo(-120, -40); g.quadraticCurveTo(0, 90, 125, -45); g.quadraticCurveTo(0, 30, -120, -40); g.closePath();
  g.fillStyle = '#f6d33c'; g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-110, -30); g.quadraticCurveTo(0, 60, 115, -35); g.strokeStyle = 'rgba(200,150,20,0.6)'; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#5a3b22'; g.beginPath(); g.arc(-122, -42, 9, 0, 7); g.fill(); g.beginPath(); g.arc(127, -47, 9, 0, 7); g.fill();
  g.restore();
}
// googly eyes (+ optional brows) at a screen point
function eyes(g, x, y, r, lookX, mood = 0, a = 1) {
  g.save(); g.globalAlpha = a;
  for (const d of [-1, 1]) {
    const ex = x + d * r * 1.15;
    g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = Math.max(3, r * 0.18); g.beginPath(); g.arc(ex, y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(ex + lookX * r * 0.45, y + r * 0.15, r * 0.45, 0, 7); g.fill();
    if (mood) { g.lineWidth = r * 0.3; g.lineCap = 'round'; g.beginPath(); g.moveTo(ex - r * 0.9, y - r * (1.3 + 0.35 * d * mood)); g.lineTo(ex + r * 0.9, y - r * (1.3 - 0.35 * d * mood)); g.stroke(); }
  }
  g.restore();
}
const SHELF_EYES = [[-1.16, 1.4, -5.0], [1.16, 0.85, -4.2], [-1.16, 0.85, -3.4], [1.16, 1.92, -5.8], [-1.16, 1.92, -6.6], [1.16, 1.4, -3.0], [-1.16, 0.33, -4.6], [1.16, 0.33, -5.4]];
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 2) { stamp(g, f, 91, 110, W / 2, 330, 'NO.', { size: 140, fill: '#ffffff', box: '#d64545' }); stamp(g, f, 136, 158, W / 2, 330, 'NO.', { size: 140, fill: '#ffffff', box: '#d64545', rot: 0.06 }); }
  if (st.shot === 3) {
    const b = st.banana, p = proj(b[0], b[1] + 0.06, b[2]);
    callout(g, f, 187, 262, p, '27g CARBS', { dx: -280, dy: -470, col: '#ffd84a', txt: PLUM, size: 70, accent: '#d64545' });
    if (f >= 291) callout(g, f, 291, 310, proj(...BANANA_REST), 'EXHIBIT A', { dx: 120, dy: -330, col: '#ffffff', txt: PLUM, size: 60, accent: '#f2c14e' });
  }
  if (st.shot === 4) {
    if (f >= 324 && f < 350) { const p = proj(0.15, 0.9, -2.2); wiggle(g, f, p.x, p.y, 90, 6, '#ffd84a'); }
    const head = proj(0.15, 1.55, -2.2);
    SHELF_EYES.forEach((q, i) => { const t = f - 352 - i * 4; if (t < 0) return; const p = proj(...q); const r = 22 * backOut(Math.min(1, t / 6), 2); eyes(g, p.x, p.y, r, Math.sign(head.x - p.x) * 0.9); });
  }
  if (st.shot === 6) stamp(g, f, 752, 777, W / 2, 330, 'WINNER', { size: 130, fill: '#ffd84a', box: '#2a9d8f', rot: -0.06 });
  if (st.shot === 7) {
    const sb = proj(BANANA_REST[0], BANANA_REST[1], BANANA_REST[2]); bigBanana(g, sb.x, sb.y - 70, 1.5, f); const p = { x: sb.x, y: sb.y - 52 };
    const kx = f < 845 ? proj(-0.45, 1.5, -6.0 + 6.6 * clamp01((f - 778) / 70) - 0.6).x : -200;
    const look = clamp01(Math.abs(kx - p.x) / 300) * Math.sign(kx - p.x);
    eyes(g, p.x + (f > 845 ? 2.5 * Math.sin(f * 0.7) : 0), p.y, 24, f > 845 ? 0.5 * Math.sin(f * 0.08) - 0.4 : look, f > 828 ? 1 : 0, clamp01((f - 780) / 6));
    if (f > 840) { const t = (f - 840) % 30; g.save(); g.fillStyle = '#8fd0f2'; g.strokeStyle = PLUM; g.lineWidth = 4; g.beginPath(); g.ellipse(p.x + 40, p.y + 30 + t * 3, 8, 12, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
