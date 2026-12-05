import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, timestamp, stamp, callout, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { JAR } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 372, f1: 655, time: '12:10', sortBar: false,
  steps: [{ f: 410, filters: true, tab: 'Macros' }, { f: 435, tab: 'Health' }, { f: 461, sel: 'health:Gut' }, { f: 485, tab: 'Tags' }, { f: 509, sel: 'attr:Probiotic' }, { f: 527, filters: false },
    { f: 545, hi: 'Kefir' }, { f: 567, hi: 'Kimchi' }, { f: 593, hi: 'Plain Yogurt, Live Cultures' }, { f: 614, sheet: true }, { f: 632, verdict: true }],
  taps: [{ f: 408, id: 'filters' }, { f: 433, id: 'tab:Health' }, { f: 459, id: 'health:Gut' }, { f: 483, id: 'tab:Tags' }, { f: 507, id: 'attr:Probiotic' }, { f: 525, id: 'done' }, { f: 612, id: 'row:Plain Yogurt, Live Cultures' }],
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Diabetes', 'PCOS', 'Weight Loss', 'Gut', 'Acid Reflux', 'IBD', 'Kidneys'],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Gluten-Free', 'Low FODMAP'],
  attributes: ['Probiotic', 'Prebiotic', 'Fermented', 'No Added Sugar', 'Whole Food', 'High Satiety'],
  products: [
    { name: 'Fruit Snacks', kind: 'gummy', a: '11g added sugar', b: '80 cal', fails: ['health:Gut'] },
    { name: 'Kefir', kind: 'kefir', a: 'Probiotic', b: '110 cal' },
    { name: 'Cheese Crackers', kind: 'cracker', a: 'No live cultures', b: '150 cal', fails: ['attr:Probiotic'] },
    { name: 'Kimchi', kind: 'kimchi', a: 'Fermented · Probiotic', b: '15 cal' },
    { name: 'Plain Yogurt, Live Cultures', kind: 'yogurt', a: 'Probiotic', b: '100 cal' },
  ],
  detail: { name: 'Plain Yogurt', kind: 'yogurt', sub: 'Live & active cultures · 100 cal', extra: 'Health: Gut ✓', verdict: 'Meets every filter' },
};
function eyes(g, x, y, r, lookX, lid = 0) {
  g.save();
  for (const d of [-1, 1]) {
    const ex = x + d * r * 1.1;
    g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = r * 0.2; g.beginPath(); g.arc(ex, y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(ex + lookX * r * 0.4, y + r * 0.12, r * 0.45, 0, 7); g.fill();
    if (lid > 0) { g.save(); g.beginPath(); g.arc(ex, y, r - 1, 0, 7); g.clip(); g.fillStyle = '#f0b860'; g.fillRect(ex - r, y - r, 2 * r, 2 * r * lid); g.restore(); g.beginPath(); g.moveTo(ex - r, y - r + 2 * r * lid); g.lineTo(ex + r, y - r + 2 * r * lid); g.stroke(); }
  }
  g.restore();
}
function speech(g, x, y, k, text, size = 52) {
  g.save(); g.translate(x, y); g.scale(k, k); g.font = `${size}px Archivo`;
  const w = g.measureText(text).width + 80;
  g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = 7; rr(g, -w / 2, -60, w, 110, 50); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-10, 48); g.lineTo(-40, 100); g.lineTo(30, 48); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(-16, 40, 44, 14);
  g.fillStyle = PLUM; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, -4); g.restore();
}
function loading(g, f, f0, f1) {
  if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 8);
  g.save(); g.globalAlpha = k; const x = 140, y = 300, w = W - 280;
  g.fillStyle = 'rgba(18,11,20,0.85)'; rr(g, x, y, w, 150, 28); g.fill();
  g.fillStyle = '#fff'; g.font = '50px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('FERMENTING…', x + 40, y + 50);
  const pct = Math.min(3, Math.floor((f - f0) / 20) + 1); g.textAlign = 'right'; g.fillStyle = '#ffd84a'; g.fillText(pct + '%', x + w - 40, y + 50);
  g.fillStyle = '#3a3045'; rr(g, x + 40, y + 95, w - 80, 26, 13); g.fill(); g.fillStyle = '#7cc36a'; rr(g, x + 40, y + 95, (w - 80) * pct / 100 + 26, 26, 13); g.fill();
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  const ox = st.ox || 0;
  const jp = proj(ox + JAR[0], JAR[1] + 0.17, JAR[2] + 0.15);
  const jarR = Math.max(14, Math.abs(proj(ox + JAR[0] + 0.03, JAR[1] + 0.17, JAR[2] + 0.15).x - jp.x));
  if (st.shot >= 2 && st.shot !== 6 && st.shot !== 5 || (st.shot === 5)) {
    const lid = st.shot === 4 ? 0.5 : st.shot === 8 && f > 845 ? (Math.floor((f - 845) / 30) % 2 ? 0.15 : 0.35) : 0;
    const look = st.shot === 8 ? 0 : 0.6;
    if ((st.shot !== 2 || f > 90) && !(st.flash > 0.3)) eyes(g, jp.x, jp.y, jarR, look, lid);
  }
  if (st.shot === 2) timestamp(g, f, [[66, 112, '2 WEEKS LATER']]);
  if (st.shot === 3) { callout(g, f, 192, 230, proj(ox + JAR[0] + 0.1, JAR[1] + 0.29, JAR[2] + 0.15), 'GERALD', { dx: -160, dy: -420, size: 66, col: '#ffd84a', txt: PLUM, accent: '#e8483f' }); }
  if (st.shot === 4) { loading(g, f, 236, 292); if (f > 262) { const t = (f - 262) / 30; g.save(); g.strokeStyle = PLUM; g.fillStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 4; g.beginPath(); g.arc(jp.x + 30, jp.y + 140 - 90 * t, 12, 0, 7); g.fill(); g.stroke(); g.restore(); } }
  if (st.shot === 5) stamp(g, f, 348, 369, W / 2, 320, 'TODAY.', { size: 130, fill: '#ffffff', box: '#d64545' });
  if (st.shot === 7) { stamp(g, f, 686, 738, W / 2, 320, 'LIST: DONE', { size: 110, fill: '#ffffff', box: '#2a9d8f' }); stamp(g, f, 740, 775, W / 2, 320, 'BUBBLES: 0', { size: 110, fill: '#ffd84a', box: '#2a1630', rot: 0.05 }); }
  if (st.shot === 8) {
    const pp = proj(ox - 2.0, 1.75, -2.5);
    if (f >= 790 && f < 842) speech(g, Math.min(W - 260, pp.x + 140), pp.y - 120, backOut((f - 790) / 8, 2), 'Goodnight, Gerald!', 46);
    if (f >= 850) speech(g, jp.x + 60, jp.y - 170, backOut((f - 850) / 8, 2), '…', 70);
  }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
