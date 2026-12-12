import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { BULB } from './story.js';
export { fontsReady, setWords };
// real DB rows (per serving): B&J Chocolate Chip Cookie Dough 380 cal / 6 g; Breyers Chocolate Chip Cookie Dough 170 / 2 g;
// Halo Top Vanilla Bean 90 / 5 g; Halo Top Chocolate 100 / 6 g
const PHONE = {
  f0: 522, f1: 792, time: '2:04', sortBar: true,
  steps: [{ f: 580, filters: true, tab: 'Macros' }, { f: 609, sel: 'preset:Cutting' }, { f: 624, filters: false }, { f: 640, sort: 'Protein' },
    { f: 676, hi: 'Halo Top Chocolate' }, { f: 690, sheet: true }, { f: 752, verdict: true }],
  taps: [{ f: 577, id: 'filters' }, { f: 607, id: 'preset:Cutting' }, { f: 622, id: 'done' }, { f: 638, id: 'sort:Protein' }, { f: 688, id: 'row:Halo Top Chocolate' }],
  macroRows: [['Protein (g) per 100 cal', 0.45, 1.0], ['Calories per serving', 0.0, 0.55]],
  products: [
    { name: "Ben & Jerry's Cookie Dough", kind: 'cdough', a: '6g protein', b: '380 cal', cal: 380, protein: 6.1, fails: ['preset:Cutting'] },
    { name: 'Breyers Cookie Dough', kind: 'brey2', a: '2g protein', b: '170 cal', cal: 170, protein: 2, fails: ['preset:Cutting'] },
    { name: 'Halo Top Vanilla Bean', kind: 'pintq', a: '5g protein', b: '90 cal', cal: 90, protein: 5 },
    { name: 'Halo Top Chocolate', kind: 'pint', a: '6g protein', b: '100 cal', cal: 100, protein: 6 },
  ],
  detail: { name: 'Halo Top Chocolate', kind: 'pint', sub: '100 cal · 6g protein / serving', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** documentary lower third: slides in from the left; accent bar, name, subtitle */
function lowerThird(g, f, f0, f1, name, sub, accent = '#ea580c', y = 1110) {
  if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 10), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(-(1 - k) * 760, 0);
  g.font = '62px Archivo'; const w1 = g.measureText(name).width; g.font = '600 38px Manrope'; const w2 = g.measureText(sub).width; const w = Math.max(w1, w2) + 90;
  g.fillStyle = accent; rr(g, 60, y, 22, 150, 8); g.fill();
  g.fillStyle = '#ffffff'; rr(g, 96, y, w, 92, 16); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; rr(g, 96, y + 98, w2 + 60, 56, 14); g.fill();
  g.textBaseline = 'middle'; g.textAlign = 'left'; g.font = '62px Archivo'; g.fillStyle = PLUM; g.fillText(name, 126, y + 50);
  g.font = '600 38px Manrope'; g.fillStyle = '#ffffff'; g.fillText(sub, 126, y + 127);
  g.restore(); }
/** top-left "● REC  EXCLUSIVE INTERVIEW" tag */
function recTag(g, f, f0, f1, text = 'EXCLUSIVE INTERVIEW') { if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 5) * clamp01((f - f0) / 4);
  g.save(); g.globalAlpha = out; g.font = '44px Archivo'; const w = g.measureText(text).width + 110;
  g.fillStyle = 'rgba(18,11,20,0.82)'; rr(g, 60, 200, w, 80, 20); g.fill();
  g.fillStyle = Math.floor(f / 12) % 2 ? 'rgba(255,59,59,0.35)' : '#ff3b3b'; g.beginPath(); g.arc(102, 240, 14, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(text, 132, 243); g.restore(); }
/** viewfinder corners (camcorder feel) */
function corners(g, a = 1) { g.save(); g.globalAlpha = a * 0.85; g.strokeStyle = '#ffffff'; g.lineWidth = 8; const m = 50, L = 90;
  for (const [x, y, sx, sy] of [[m, 180, 1, 1], [W - m, 180, -1, 1], [m, 1680, 1, -1], [W - m, 1680, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke(); } g.restore(); }
/** icy frame edges for the inside-the-freezer POV */
function frost(g, a) { g.save(); g.globalAlpha = a; for (const [x0, y0, x1, y1] of [[0, 0, 0, 260], [0, H, 0, H - 260], [0, 0, 170, 0], [W, 0, W - 170, 0]]) {
  const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(225,244,255,0.95)'); gr.addColorStop(1, 'rgba(225,244,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  g.fillStyle = '#ffffff'; g.strokeStyle = 'rgba(42,22,48,0.6)'; g.lineWidth = 4; for (let i = 0; i < 14; i++) { const x = 40 + i * 76, r = 18 + (i * 37) % 22; g.beginPath(); g.arc(x, 40 + (i % 3) * 14, r, 0, 7); g.fill(); g.stroke(); }
  g.restore(); }
function zzz(g, f, p) { for (let i = 0; i < 3; i++) { const t = ((f * 0.025) + i / 3) % 1; const x = p.x + 170 + t * 110 + i * 10, y = p.y + 40 - t * 200;
  g.save(); g.globalAlpha = Math.sin(t * Math.PI); g.font = `${60 + i * 18}px Archivo`; g.textAlign = 'center'; g.lineWidth = 12; g.strokeStyle = PLUM; g.strokeText('Z', x, y); g.fillStyle = '#ffffff'; g.fillText('Z', x, y); g.restore(); } }
export function drawOverlay(g, f, st, proj) {
  // shot 2: the freezer is dark until the door opens (light pours in)
  if (st.shot === 2) { const a = 0.92 * (1 - smooth((f - 127) / 12)); if (a > 0.01) { g.save(); g.fillStyle = `rgba(8,6,14,${a})`; g.fillRect(0, 0, W, H); g.restore(); } }
  if (st.shot === 1) { recTag(g, f, 4, 72); corners(g); lowerThird(g, f, 10, 72, 'THE FREEZER LIGHT', 'Eyewitness · 4 years on the job'); }
  if (st.shot === 2 && f > 127) frost(g, smooth((f - 127) / 12));
  if (st.shot === 2) timestamp(g, f, [[78, 160, '2:00', 'AM']], 230);
  if (st.shot === 3) { chip(g, f, 168, 206, 'CUTTING', '#2a9d8f'); if (f >= 228) stamp(g, f, 228, 271, W / 2, 250, '…AND A SPOON', { size: 104, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 4) chip(g, f, 280, 371, 'MONDAY', '#4f8fd6');
  if (st.shot === 5) chip(g, f, 374, 431, 'TUESDAY', '#c39be0');
  if (st.shot === 6) { chip(g, f, 434, 510, 'WEDNESDAY', '#e8833a'); if (f >= 482) stamp(g, f, 482, 510, W / 2, 520, 'NO BOWL', { size: 120, fill: '#ffffff', box: '#e8483f', rot: 0.06 }); }
  if (st.shot === 8) { recTag(g, f, 808, 882); corners(g); zzz(g, f, proj(BULB[0], BULB[1] + 0.3, BULB[2])); lowerThird(g, f, 814, 882, 'THE FREEZER LIGHT', 'Off duty · finally asleep', '#8f6bd6'); }
  if (st.shot === 9) { recTag(g, f, 885, 943, 'NEXT WEEK'); corners(g); lowerThird(g, f, 892, 943, 'THE MICROWAVE', 'Agreed to an interview · nervous', '#2a9d8f'); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
