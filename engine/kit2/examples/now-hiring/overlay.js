import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 23 lookup): Kodiak Power Cakes 15g Protein Flapjack & Waffle Mix Buttermilk — 220 cal, 15 g protein per
// serving; Quaker Lightly Salted Rice Cakes — 35 cal, 1 g protein; Kodiak Protein Granola — 270 cal, 17 g protein (Dec 17 lookup).
const PRODUCTS = [
  { name: 'Quaker Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, protein: 1, fails: ['preset:Bulking'] },
  { name: 'Kodiak Power Cakes', kind: 'kodiak', a: '220 cal', b: '15g protein', cal: 220, protein: 15 },
  { name: 'Kodiak Protein Granola', kind: 'granola', a: '270 cal', b: '17g protein', cal: 270, protein: 17 },
];
const PHONE = {
  f0: 360, f1: 592, time: '7:05', sortBar: true, products: PRODUCTS, basis: 'Per Serving',
  macroRows: [['Calories (kcal) per serving', 0.45, 0.95], ['Protein (g) per serving', 0.3, 0.9]],
  steps: [{ f: 376, filters: true, tab: 'Macros' }, { f: 412, sel: 'preset:Bulking' }, { f: 428, filters: false }, { f: 454, sort: 'Calories' }, { f: 486, hi: 'Kodiak Power Cakes' }, { f: 512, sheet: true }, { f: 540, verdict: true }],
  taps: [{ f: 373, id: 'filters' }, { f: 409, id: 'preset:Bulking' }, { f: 425, id: 'done' }, { f: 451, id: 'sort:Calories' }, { f: 508, id: 'row:Kodiak Power Cakes' }],
  detail: { name: 'Kodiak Power Cakes', kind: 'kodiak', sub: '220 cal · 15g protein', extra: 'Buttermilk Flapjack & Waffle Mix', verdict: 'Meets every filter' },
};
/** label that fades/scales in place; auto-shrinks to keep >= 70 px side margins */
function label(g, f, f0, f1, text, bg, y = 300, size = 72, rot = -0.04, fg = '#ffffff') { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), sc = 0.92 + 0.08 * easeOut((f - f0) / 6);
  g.save(); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 90, fit = Math.min(1, (W - 140) / w);
  g.globalAlpha = a; g.translate(W / 2, y); g.rotate(rot); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.5); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 12; g.lineJoin = 'round'; g.strokeText(text, 0, 5); g.fillStyle = fg; g.fillText(text, 0, 5); g.restore(); }
/** pill chip that pops in at (x, y) */
function chip(g, f, f0, f1, text, bg, x, y, size = 64, rot = -0.04) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** phone overlay docked left (Kwame sits right of frame), drawn whole offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = 0.74;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(-200, 230); phg.translate(W / 2, 0); phg.scale(s, s); phg.translate(-W / 2, 0); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) label(g, f, 40, 104, 'INTERVIEW DAY', '#2f4f7a', 1640, 70);
  if (st.shot === 2) { label(g, f, 114, 172, 'APPLICANT #1', '#e8483f', 1640, 74);
    chip(g, f, 178, 244, '35 CAL', '#d63a3a', 300, 1640, 68, -0.05); chip(g, f, 262, 300, '1 G PROTEIN', '#d63a3a', 600, 1640, 64, 0.04); }
  if (st.shot === 3) phoneDocked(g, f);
  if (st.shot === 4) { label(g, f, 622, 668, 'ONE GROCERY RUN LATER', '#2f7d5b', 1640, 60); stamp(g, f, 692, 720, W / 2, 1640, 'HIRED', { size: 150, fill: '#ffffff', box: '#2e9a4a', rot: -0.06 }); }
  if (st.shot === 5) label(g, f, 800, 843, 'NEW JOB: COASTER', '#2f4f7a', 1545, 60, -0.04, '#ffd84a');
  captions(g, f);
}
