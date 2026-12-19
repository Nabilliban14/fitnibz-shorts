import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { TOP, OX, OZ, ZX, ZZ, BALL } from './world.js';
export { fontsReady, setWords };
// real DB numbers: Maruchan Instant Lunch Lime Chili Chicken 300 cal, 7g protein, allergens incl. shellfish (H-E-B 667367);
// Maruchan Instant Lunch Hot & Spicy Chicken 290 cal, 7g protein, allergens gluten/milk/soy/wheat (H-E-B 133638);
// Maruchan Instant Lunch with Shrimp 290 cal (shellfish); immi "Chicken" ramen cup 300 cal, 18g protein (gluten/soy/wheat).
const LIME = { name: 'Maruchan Lime Chili Chicken', kind: 'nlime', sub: '300 cal · 7g protein', extra: 'Instant Lunch · 2.25 oz', verdict: 'Contains Shellfish, which you avoid', bad: true };
const HOT = { name: 'Maruchan Hot & Spicy Chicken', kind: 'nhot', sub: '290 cal · 7g protein', extra: 'Instant Lunch · 2.25 oz', verdict: 'Meets every filter' };
const ALLG = ['Dairy', 'Eggs', 'Fish', 'Shellfish', 'Peanuts', 'Tree Nuts', 'Wheat', 'Soy', 'Sesame', 'Mollusks'];
const PRODUCTS = [
  { name: 'Maruchan Lime Chili Chicken', kind: 'nlime', a: '300 cal', b: 'Instant Lunch', fails: ['allg:Shellfish'] },
  { name: 'Maruchan Ramen with Shrimp', kind: 'nshrimp', a: '290 cal', b: 'Instant Lunch', fails: ['allg:Shellfish'] },
  { name: 'Maruchan Hot & Spicy Chicken', kind: 'nhot', a: '290 cal', b: 'Instant Lunch' },
  { name: 'immi "Chicken" Ramen Cup', kind: 'immi', a: '300 cal', b: '18g protein' },
];
const PHONE1 = { // Scan tab → Lime Chili Chicken → "Contains Shellfish, which you avoid"
  f0: 348, f1: 440, time: '11:52', sortBar: false, nav: true, navActive: 'Home', allergens: ALLG,
  screens: [{ f: 0, screen: 'list' }, { f: 360, screen: 'scan' }, { f: 392, screen: 'list' }],
  scan: { a: 360, hit: 387, pack: '#ffffff', band: '#56a85e', code: '0 41789 00151 8' },
  steps: [{ f: 393, sheet: true }, { f: 400, verdict: true }],
  taps: [{ f: 356, id: 'nav:Scan' }],
  products: PRODUCTS, detail: LIME,
};
const PHONE2 = { // Filters → Tags → Avoid allergens: Shellfish → Hot & Spicy Chicken → Meets every filter
  f0: 518, f1: 650, time: '11:53', sortBar: false, nav: true, navActive: 'Home', allergens: ALLG,
  steps: [{ f: 533, filters: true, tab: 'Tags' }, { f: 556, sel: 'allg:Shellfish' }, { f: 574, filters: false }, { f: 588, hi: 'Maruchan Hot & Spicy Chicken' }, { f: 602, sheet: true }, { f: 628, verdict: true }],
  taps: [{ f: 530, id: 'filters' }, { f: 554, id: 'allg:Shellfish' }, { f: 572, id: 'done' }, { f: 598, id: 'row:Maruchan Hot & Spicy Chicken' }],
  products: PRODUCTS, detail: HOT,
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 66, rot = -0.03) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** mystic swirl + a vision drawn inside a glowing cloud above a point (cup) */
function vision(g, f, f0, f1, p, kind, to) {
  if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 10), out = clamp01((f1 - f) / 6), cx = to[0], cy = to[1];
  g.save(); g.globalAlpha = out;
  if (false) for (let i = 0; i < 3; i++) { const a = (f - f0) * 0.06 + i * 2.1; g.strokeStyle = ['#c39be0', '#e8e3ff', '#9fd4ff'][i]; g.lineWidth = 7; g.beginPath();
    for (let t = 0; t < 1; t += 0.04) { const r = 6 + t * 34 * k, u = 1 - t, qx = u * u * p.x + 2 * t * u * cx + t * t * cx, qy = u * u * (p.y + 30) + 2 * t * u * (p.y + 60) + t * t * cy; g.lineTo(qx + r * Math.cos(a + t * 9), qy + r * Math.sin(a + t * 9)); } g.stroke(); }
  const gr = g.createRadialGradient(cx, cy, 10, cx, cy, 190); gr.addColorStop(0, 'rgba(232,227,255,0.95)'); gr.addColorStop(0.7, 'rgba(195,155,224,0.75)'); gr.addColorStop(1, 'rgba(195,155,224,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, 190 * k, 0, 7); g.fill();
  g.translate(cx, cy); g.scale(k, k); g.lineWidth = 8; g.strokeStyle = PLUM; g.lineJoin = 'round';
  if (kind === 'shrimp') { // curled shrimp, segmented, tail fan
    for (let i = 7; i >= 0; i--) { const a = -0.4 + i * 0.42, r = 62, x = r * Math.cos(a), y = r * Math.sin(a), s = 34 - i * 2.6;
      g.fillStyle = i % 2 ? '#f58a6e' : '#f9a98a'; g.beginPath(); g.ellipse(x, y, s, s * 0.8, a, 0, 7); g.fill(); g.stroke(); }
    g.fillStyle = '#f58a6e'; g.beginPath(); g.moveTo(-50, 30); g.lineTo(-96, 6); g.lineTo(-92, 58); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(54, -36, 6, 0, 7); g.fill();
    g.lineWidth = 4; g.beginPath(); g.moveTo(70, -40); g.quadraticCurveTo(120, -90, 150, -60); g.stroke();
  } else { // butter stick in a wrapper
    g.rotate(-0.12); g.fillStyle = '#ffe27a'; rr(g, -110, -40, 220, 80, 10); g.fill(); g.stroke();
    g.fillStyle = '#ffffff'; rr(g, -40, -40, 150, 80, 6); g.fill(); g.stroke();
    g.fillStyle = '#2a6fb3'; g.font = '34px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BUTTER', 35, 2);
  }
  g.restore();
  for (let i = 0; i < 5; i++) { const a = (f - f0) * 0.09 + i * 1.26; sparkle(g, cx + 150 * Math.cos(a) * k, cy + 120 * Math.sin(a) * k, 14 + 6 * Math.sin(f * 0.4 + i)); }
}
function ballGlow(g, f, st, proj) { if (!st.glow) return; const p = proj(BALL[0], BALL[1], BALL[2]), k = st.glow * (0.75 + 0.25 * Math.sin(f * 2 * Math.PI / 16));
  const gr = g.createRadialGradient(p.x, p.y, 10, p.x, p.y, 260); gr.addColorStop(0, `rgba(240,232,255,${0.85 * k})`); gr.addColorStop(0.35, `rgba(195,155,224,${0.5 * k})`); gr.addColorStop(1, 'rgba(195,155,224,0)');
  g.save(); g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, 260, 0, 7); g.fill(); g.restore();
  for (let i = 0; i < 4; i++) { const a = f * 0.08 + i * 1.57; sparkle(g, p.x + 130 * Math.cos(a), p.y + 90 * Math.sin(a), 10 + 5 * Math.sin(f * 0.4 + i)); } }
export function drawOverlay(g, f, st, proj) {
  ballGlow(g, f, st, proj);
  if (st.shot === 1) chip(g, f, 22, 88, 'SHELLFISH ALLERGY', '#d64545', 340, 64);
  if (st.shot === 4) vision(g, f, 201, 238, proj(ZX, 1.07, ZZ + 0.08), 'shrimp', [200, 420]);
  if (st.shot === 6 && f >= 312) chip(g, f, 312, 345, 'SCAN IT', '#7a3b6f', 560, 80, 0.03);
  if (st.shot === 7) drawPhone(g, f, PHONE1);
  if (st.shot === 8) stamp(g, f, 487, 515, W / 2, 420, 'PALE', { size: 120, fill: '#c9e6d2', rot: -0.07 });
  if (st.shot === 9) drawPhone(g, f, PHONE2);
  if (st.shot === 10) chip(g, f, 686, 747, 'ALWAYS READ THE LABEL', '#2a9d8f', 540, 60);
  if (st.shot === 11) chip(g, f, 760, 809, 'NEXT CUSTOMER', '#e2483a', 250, 70, 0.03);
  if (st.shot === 12) vision(g, f, 866, 910, proj(ZX, 1.05, ZZ + 0.08), 'butter', [560, 640]);
  captions(g, f);
}
