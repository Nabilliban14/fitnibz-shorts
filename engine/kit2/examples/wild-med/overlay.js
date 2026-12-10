import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
import { KX, KZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 640, f1: 1000, time: '8:31', sortBar: false,
  dietary: ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Pescatarian', 'Gluten-Free', 'Dairy-Free', 'Mediterranean', 'Low FODMAP', 'Keto'],
  attributes: ['Whole Food', 'High Satiety', 'No Seed Oils', 'Omega-3', 'Plant Protein'],
  steps: [{ f: 690, filters: true, tab: 'Macros' }, { f: 708, tab: 'Tags' }, { f: 768, sel: 'diet:Mediterranean' }, { f: 792, filters: false }, { f: 808, hi: 'Triscuit Thin Crisps' }, { f: 836, sheet: true }, { f: 960, verdict: true }],
  taps: [{ f: 688, id: 'filters' }, { f: 706, id: 'tab:Tags' }, { f: 766, id: 'diet:Mediterranean' }, { f: 790, id: 'done' }, { f: 834, id: 'row:Triscuit Thin Crisps' }],
  products: [
    { name: 'Neon Nacho Chips', kind: 'neonchip', a: '150 cal', b: '1g fiber', fails: ['diet:Mediterranean'] },
    { name: 'Glowing Cheese Puffs', kind: 'puffs', a: '160 cal', b: '0g fiber', fails: ['diet:Mediterranean'] },
    { name: 'Triscuit Thin Crisps', kind: 'triscuit', a: '130 cal', b: '4g fiber' },
    { name: 'Puglia Flats Crackers', kind: 'pita', a: '140 cal', b: 'olive oil' },
  ],
  detail: { name: 'Triscuit Thin Crisps', kind: 'triscuit', sub: '130 cal · 4g fiber · 3g protein', extra: 'Dietary: Mediterranean ✓', verdict: 'Meets every filter' },
};
/** nature-documentary lower third */
function lowerThird(g, f, f0, f1, title, sub) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 12), out = clamp01((f1 - f) / 8);
  g.save(); g.globalAlpha = out; const x = 70 - (1 - k) * 600, y = 1530;
  g.fillStyle = '#f2c14e'; g.fillRect(x, y - 70, 10, 150);
  g.fillStyle = 'rgba(20,24,18,0.72)'; rr(g, x + 22, y - 70, 880, 150, 14); g.fill();
  g.fillStyle = '#ffffff'; g.font = '46px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(title, x + 50, y - 22);
  g.fillStyle = '#f2c14e'; g.font = 'italic 600 34px Manrope'; g.fillText(sub, x + 52, y + 40); g.restore(); }
function iconChip(g, f, f0, f1, text, icon, x, y, bg) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.font = '46px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 150;
  g.fillStyle = bg; rr(g, -w / 2, -52, w, 104, 52); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(-w / 2 + 56, 0, 40, 0, 7); g.fill(); productIcon(g, icon, -w / 2 + 56, 2, 0.75); g.fillStyle = '#fff'; g.fillText(text, -w / 2 + 112, 4); g.restore(); }
function think(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; const x = Math.min(W - 230, p.x + 230), y = Math.max(380, p.y - 250);
  for (const [dx, dy, r] of [[-130, 150, 16], [-90, 110, 24]]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + dx, y + dy, r * k, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); }
  g.translate(x, y); g.scale(k, k); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 170, 110, 0, 0, 7); g.fill(); g.lineWidth = 8; g.stroke();
  g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = PLUM; g.strokeText('CRUNCH', 0, 4); g.fillStyle = '#f2a02c'; g.fillText('CRUNCH', 0, 4); g.restore(); }
function glow(g, f, p, col) { const r = 150 + 18 * Math.sin(f * 0.5); const gr = g.createRadialGradient(p.x, p.y, 10, p.x, p.y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(255,140,0,0)'); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill(); g.restore(); }
function sniff(g, f, p) { if (f < 556 || f > 586) return; g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = 7; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const t = ((f - 556) * 0.08 + i * 0.33) % 1; g.globalAlpha = 1 - t; g.beginPath(); for (let j = 0; j <= 10; j++) { const x = p.x - 60 - t * 140 - j * 6, y = p.y - 20 + i * 22 + 8 * Math.sin(j * 0.9 + f * 0.3); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) lowerThird(g, f, 100, 168, 'THE MEDITERRANEAN EATER', 'Homo oliveus · snack aisle');
  if (st.shot === 2) { iconChip(g, f, 221, 300, 'OLIVE OIL', 'avocado', W / 2, 300, '#6b8f3a'); iconChip(g, f, 250, 300, 'FISH', 'salmon', W / 2, 430, '#2f6fb3'); iconChip(g, f, 264, 300, 'VEGETABLES', 'salad', W / 2, 560, '#56a85e'); }
  if (st.shot === 3) think(g, f, 335, 390, proj(0.0, 1.5, -2.02));
  const hand = proj(KX - 0.36, 1.27, KZ); hand.x += 60; hand.y += 30;
  if (st.shot === 4) { if (f > 400 && f < 444) glow(g, f, { x: hand.x - 60, y: hand.y - 30 }, 'rgba(255,140,0,0.55)'); if (f >= 404) stamp(g, f, 404, 450, W / 2, 330, 'NEON ORANGE', { size: 100, fill: '#ff7a1a' }); }
  if (st.shot === 5) { if (f > 456 && f < 500) glow(g, f, { x: hand.x - 60, y: hand.y - 30 }, 'rgba(255,210,0,0.6)'); if (f >= 458) stamp(g, f, 458, 505, W / 2, 330, 'IT GLOWS', { size: 110, fill: '#ffd84a' }); }
  if (st.shot === 6) { sniff(g, f, proj(-0.55, 1.6, -2.9)); if (f >= 514) stamp(g, f, 514, 552, W / 2, 330, 'CIRCLES', { size: 100, fill: '#ffffff', box: '#6b8f3a' }); if (f >= 554) stamp(g, f, 554, 586, W / 2, 330, 'SNIFFS', { size: 100, fill: '#ffffff', box: '#6b8f3a' }); if (f >= 588) stamp(g, f, 588, 610, W / 2, 330, 'RETREATS', { size: 100, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 8 && f >= 1020) stamp(g, f, 1020, 1066, W / 2, 330, 'FEEDING TIME', { size: 96, fill: '#ffd84a' });
  if (st.shot === 9) lowerThird(g, f, 1068, 1105, 'REMARKABLE.', '4g fiber · 130 cal per serving');
  if (st.shot === 10 && f >= 1140) stamp(g, f, 1140, 1213, W / 2, 330, 'HUMMUS: OPENED', { size: 84, fill: '#ffffff', box: '#6b8f3a' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
