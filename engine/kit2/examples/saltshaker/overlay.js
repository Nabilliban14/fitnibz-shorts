import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, timestamp, stamp, banner, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 333, f1: 640, time: '6:12', sortBar: false,
  steps: [{ f: 372, filters: true, tab: 'Macros' }, { f: 392, tab: 'Health' }, { f: 416, sel: 'health:Blood Pressure' }, { f: 445, tab: 'Tags' }, { f: 472, sel: 'attr:Low Sodium' }, { f: 494, filters: false },
    { f: 510, hi: 'Low Sodium Soup' }, { f: 554, hi: 'Unsalted Almonds' }, { f: 594, hi: 'Salmon Fillet' }, { f: 602, sheet: true }, { f: 620, verdict: true }],
  taps: [{ f: 370, id: 'filters' }, { f: 390, id: 'tab:Health' }, { f: 414, id: 'health:Blood Pressure' }, { f: 443, id: 'tab:Tags' }, { f: 470, id: 'attr:Low Sodium' }, { f: 492, id: 'done' }, { f: 600, id: 'row:Salmon Fillet' }],
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Triglycerides', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut', 'Kidneys'],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Gluten-Free', 'Keto'],
  attributes: ['Low Sodium', 'Omega-3', 'No Added Sugar', 'Whole Food', 'High Satiety', 'Low Glycemic'],
  products: [
    { name: 'Classic Chicken Soup', kind: 'soup2', a: '890mg sodium', b: '90 cal', fails: ['health:Blood Pressure'] },
    { name: 'Low Sodium Soup', kind: 'soup', a: '140mg sodium', b: '80 cal' },
    { name: 'Salted Pretzels', kind: 'pretzel2', a: '450mg sodium', b: '110 cal', fails: ['attr:Low Sodium'] },
    { name: 'Unsalted Almonds', kind: 'nuts', a: '0mg sodium', b: '160 cal' },
    { name: 'Cheese Puffs', kind: 'chips', a: '370mg sodium', b: '160 cal', fails: ['health:Blood Pressure'] },
    { name: 'Salmon Fillet', kind: 'salmon', a: '75mg sodium', b: 'Omega-3' },
  ],
  detail: { name: 'Salmon Fillet', kind: 'salmon', sub: '75mg sodium · Omega-3', extra: 'Health: Blood Pressure ✓', verdict: 'Meets every filter' },
};
// salt grains falling from the shaker to the plate
function salt(g, f, st, proj) {
  if (!st.shaker || st.shot > 4) return;
  const [x, y, z] = st.shaker, a = proj(x - 0.02, y + 0.1, z), b = proj(0, 0.8, -0.1);
  g.save(); g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 2;
  for (let i = 0; i < 9; i++) { const t = ((f * 0.09 + i / 9) % 1); const px = a.x + (b.x - a.x) * t + 10 * Math.sin(i * 2.1), py = a.y + (b.y - a.y) * t * t; g.beginPath(); g.arc(px, py, 5, 0, 7); g.fill(); g.stroke(); }
  g.restore();
}
function postcard(g, f, f0) {
  if (f < f0) return;
  const k = 0.78 * backOut((f - f0) / 9, 1.6), cx = W / 2, cy = 380, w = 820, h = 540;
  g.save(); g.translate(cx, cy); g.rotate(0.06 - 0.1 * (1 - k)); g.scale(k, k);
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30; g.fillStyle = '#fffaf0'; rr(g, -w / 2, -h / 2, w, h, 18); g.fill(); g.shadowBlur = 0;
  g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  const ix = -w / 2 + 30, iy = -h / 2 + 30, iw = w - 60, ih = h - 160;
  g.save(); rr(g, ix, iy, iw, ih, 10); g.clip();
  const sky = g.createLinearGradient(0, iy, 0, iy + ih); sky.addColorStop(0, '#ff9f5a'); sky.addColorStop(0.6, '#ffd27a'); g.fillStyle = sky; g.fillRect(ix, iy, iw, ih);
  g.fillStyle = '#fff3b0'; g.beginPath(); g.arc(ix + iw * 0.72, iy + ih * 0.42, 62, 0, 7); g.fill();
  g.fillStyle = '#3aa6c9'; g.fillRect(ix, iy + ih * 0.6, iw, ih * 0.4);
  g.fillStyle = '#f4d99a'; g.beginPath(); g.ellipse(ix + iw * 0.35, iy + ih + 30, iw * 0.5, ih * 0.28, 0, 0, 7); g.fill();
  // palm
  g.strokeStyle = '#7a4a2f'; g.lineWidth = 18; g.lineCap = 'round'; g.beginPath(); g.moveTo(ix + 90, iy + ih); g.quadraticCurveTo(ix + 70, iy + ih * 0.5, ix + 120, iy + 70); g.stroke();
  g.fillStyle = '#3f8f4f'; for (let i = 0; i < 6; i++) { g.save(); g.translate(ix + 120, iy + 70); g.rotate(-2.6 + i * 0.75); g.beginPath(); g.ellipse(70, 0, 75, 18, 0, 0, 7); g.fill(); g.restore(); }
  // the salt shaker on vacation: sunglasses, tiny beach chair
  const sx = ix + iw * 0.45, sy = iy + ih * 0.78, bob = 4 * Math.sin(f * 0.25);
  g.fillStyle = '#e8483f'; g.save(); g.translate(sx, sy + 40); g.rotate(-0.15); rr(g, -70, -10, 140, 24, 8); g.fill(); g.restore();
  g.fillStyle = '#f7f7f2'; g.lineWidth = 6; g.strokeStyle = PLUM; rr(g, sx - 38, sy - 70 + bob, 76, 100, 18); g.fill(); g.stroke();
  g.fillStyle = '#aeb6bd'; rr(g, sx - 40, sy - 96 + bob, 80, 34, 14); g.fill(); g.stroke();
  g.fillStyle = PLUM; for (const d of [-16, 16]) { g.beginPath(); g.ellipse(sx + d, sy - 34 + bob, 15, 11, 0, 0, 7); g.fill(); } g.fillRect(sx - 4, sy - 37 + bob, 8, 5);
  g.strokeStyle = PLUM; g.lineWidth = 5; g.beginPath(); g.arc(sx, sy - 6 + bob, 14, 0.2, Math.PI - 0.2); g.stroke();
  g.restore();
  g.fillStyle = PLUM; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '40px Archivo'; g.fillText('GREETINGS FROM', 0, h / 2 - 98);
  g.font = '74px Archivo'; g.lineWidth = 10; g.strokeStyle = PLUM; g.strokeText('FLORIDA', 0, h / 2 - 46); g.fillStyle = '#ff8a3d'; g.fillText('FLORIDA', 0, h / 2 - 46);
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  salt(g, f, st, proj);
  if (st.shot === 5) banner(g, f, 198, 245, 'LOOK FOR LOWER SODIUM', { y: 360, size: 64, bg: '#2a9d8f' });
  if (st.shot === 6) { stamp(g, f, 255, 290, W / 2, 250, 'NOOO!', { size: 120, fill: '#ffffff', box: '#d64545', rot: -0.07 }); banner(g, f, 293, 330, 'CHRISTMAS: CANCELLED', { y: 250, size: 62, bg: '#3f8f4f' }); }
  if (st.shot === 9) timestamp(g, f, [[806, 845, 'ONE WEEK LATER']]);
  if (st.shot === 10) postcard(g, f, 860);
  drawPhone(g, f, PHONE);
  captions(g, f);
}
