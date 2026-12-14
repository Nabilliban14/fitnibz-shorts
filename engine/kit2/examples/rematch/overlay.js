import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { FRIDGE } from './world.js';
export { fontsReady, setWords };
const PHONE = { // Goal Presets → Bulking, Sort → Calories → Planters trail mix
  f0: 350, f1: 630, time: '10:12', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories (kcal) per serving', 0.45, 0.95], ['Protein (g) per serving', 0.25, 0.9]],
  steps: [{ f: 380, filters: true, tab: 'Macros' }, { f: 434, sel: 'preset:Bulking' }, { f: 452, filters: false }, { f: 472, sort: 'Calories' }, { f: 502, hi: 'Planters Trail Mix' }, { f: 527, sheet: true }, { f: 600, verdict: true }],
  taps: [{ f: 378, id: 'filters' }, { f: 432, id: 'preset:Bulking' }, { f: 450, id: 'done' }, { f: 470, id: 'sort:Calories' }, { f: 525, id: 'row:Planters Trail Mix' }],
  products: [
    { name: 'Quaker Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, fails: ['preset:Bulking'] },
    { name: "Kar's Trail Mix", kind: 'trail', a: '240 cal', b: '7g protein', cal: 240 },
    { name: 'Planters Trail Mix', kind: 'trail', a: '290 cal', b: '8g protein', cal: 290 },
  ],
  detail: { name: 'Planters Trail Mix', kind: 'trail', sub: '290 cal · 8g protein', extra: 'Nuts & Chocolate · 6 oz pouch', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  const lines = text.split('\n');
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 80, h = size * (0.54 + 1.0 * lines.length);
  g.fillStyle = bg; rr(g, -w / 2, -h / 2, w, h, Math.min(h / 2, size * 0.77)); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff';
  lines.forEach((l, i) => g.fillText(l, 0, 5 + (i - (lines.length - 1) / 2) * size * 1.0)); g.restore(); }
/** MON..SUN strip: a checkmark pops on each day */
function week(g, f, f0) { if (f < f0) return; const k = backOut((f - f0) / 7, 2), D = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  g.save(); g.translate(W / 2, 330); g.scale(k, k); g.fillStyle = '#ffffff'; rr(g, -440, -95, 880, 190, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  D.forEach((d, i) => { const x = -360 + i * 120; g.fillStyle = PLUM; g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(d, x, -45);
    const on = f >= f0 + 6 + i * 4; g.fillStyle = on ? '#56a85e' : '#e5e7eb'; g.beginPath(); g.arc(x, 30, 38, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
    if (on) { const c = backOut((f - f0 - 6 - i * 4) / 5, 2.5); g.save(); g.translate(x, 30); g.scale(c, c); g.strokeStyle = '#fff'; g.lineWidth = 10; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-16, 2); g.lineTo(-4, 14); g.lineTo(18, -12); g.stroke(); g.restore(); } });
  g.restore(); }
/** green stink puffs + flies leaving the fridge opening */
function stink(g, f, p, a, scale = 1) { if (a <= 0.01) return;
  g.save(); g.globalAlpha = Math.min(1, a * 1.4);
  for (let i = 0; i < 7; i++) { const t = ((f * 0.9 + i * 11) % 60) / 60, x = p.x + (Math.sin(i * 2.1 + t * 4) * 60 - 20) * scale, y = p.y - t * 260 * scale, r = (30 + 40 * t) * scale;
    g.fillStyle = `rgba(140,200,80,${0.75 * (1 - t)})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = `rgba(42,22,48,${0.6 * (1 - t)})`; g.stroke(); }
  for (let i = 0; i < 3; i++) { const x = p.x + Math.sin(f * 0.37 + i * 2) * 90 * scale, y = p.y - 120 * scale + Math.cos(f * 0.29 + i) * 70 * scale;
    g.fillStyle = '#2a1630'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.85)'; g.beginPath(); g.ellipse(x - 6, y - 7, 7, 4, -0.5, 0, 7); g.ellipse(x + 6, y - 7, 7, 4, 0.5, 0, 7); g.fill(); }
  g.restore(); }
/** wavy stink lines from a closed door seam */
function wisps(g, f, p) { g.save(); g.strokeStyle = '#7cc36a'; g.lineWidth = 9; g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const x0 = p.x - 40 + i * 40; g.beginPath(); for (let y = 0; y < 110; y += 6) { const x = x0 + 12 * Math.sin((y + f * 4 + i * 30) * 0.08); y ? g.lineTo(x, p.y - y) : g.moveTo(x, p.y - y); } g.stroke(); }
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 66, 'BULKING', { y: 330, size: 110, bg: '#e8833a' }); chip(g, f, 82, 152, 'THE BET', '#4f8fd6', 330, 96); }
  if (st.shot === 2 && f >= 236) stamp(g, f, 236, 281, W / 2, 300, '35 CAL EACH', { size: 100, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 3) { const p = proj(FRIDGE.x0 + 0.05, FRIDGE.y1 - 0.15, FRIDGE.zf + 0.02); wisps(g, f, p); chip(g, f, 286, 342, 'LOSER CLEANS\nTHE MINI FRIDGE', '#e8483f', 320, 70); }
  if (st.shot === 4) drawPhone(g, f, PHONE);
  if (st.shot === 5) { week(g, f, 652); if (f >= 678) stamp(g, f, 678, 705, W / 2, 1110, 'WINNER', { size: 120, fill: '#ffd84a' }); }
  if (st.shot === 6) { const p = proj((FRIDGE.x0 + FRIDGE.x1) / 2, FRIDGE.y1 - 0.1, FRIDGE.zf + 0.1); stink(g, f, p, st.fridge); }
  if (st.shot === 7) chip(g, f, 798, 831, 'REMATCH?', '#4f8fd6', 330, 100);
  captions(g, f);
}
