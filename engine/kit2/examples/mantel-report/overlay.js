import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { NUT, MUG1_HOME, TIN_POS } from './world.js';
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
export { setWords };
// App moment (brief): Filters → Tags → Attributes → No Added Sugar → Swiss Miss Reduced Calorie, 40 cal · 4 g sugar, "Meets every filter",
// product locator row H-E-B · Aisle 16 · $3.78. Rows are real DB products (per serving): Swiss Miss Marshmallow 160 cal · 27 g sugar, Ghirardelli Double Choc 100 cal · 20 g, Hershey's Cocoa 10 cal · 0 g, Swiss Miss Reduced Calorie 40 cal · 4 g.
const PHONE = {
  f0: 579, f1: 766, time: '6:04', sortBar: false,
  dietary: ['Halal', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Keto'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Glycemic', 'Low Sodium', 'Plant Protein', 'High Satiety'],
  steps: [{ f: 593, filters: true, tab: 'Macros' }, { f: 625, tab: 'Tags' }, { f: 664, sel: 'attr:No Added Sugar' }, { f: 688, filters: false },
    { f: 702, hi: 'Swiss Miss Reduced Calorie' }, { f: 717, sheet: true }, { f: 736, verdict: true }],
  taps: [{ f: 590, id: 'filters' }, { f: 622, id: 'tab:Tags' }, { f: 661, id: 'attr:No Added Sugar' }, { f: 685, id: 'done' }, { f: 714, id: 'row:Swiss Miss Reduced Calorie' }],
  products: [
    { name: 'Swiss Miss Marshmallow', kind: 'mcocoa', a: '27g sugar', b: '160 cal', fails: ['attr:No Added Sugar'] },
    { name: "Hershey's Cocoa", kind: 'hcocoa', a: '0g sugar', b: '10 cal' },
    { name: 'Ghirardelli Double Choc', kind: 'hcocoa2', a: '20g sugar', b: '100 cal', fails: ['attr:No Added Sugar'] },
    { name: 'Swiss Miss Reduced Calorie', kind: 'smcocoa', a: '4g sugar', b: '40 cal' },
  ],
  detail: { name: 'Swiss Miss Reduced Calorie', kind: 'smcocoa', sub: '40 cal · 4g sugar', extra: 'Hot cocoa mix', verdict: 'Meets every filter',
    store: { name: 'H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$3.78', aisle: 'Aisle 16', hiF: 750 } },
};
/** rounded label pill that pops in place; auto-shrinks to keep >= 70 px side margins */
function tag(g, f, f0, f1, text, bg, y = 300, size = 60, fg = '#ffffff', rot = -0.03) { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), k = backOut((f - f0) / 7, 1.8);
  g.save(); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 80, fit = Math.min(1, (W - 160) / w);
  g.globalAlpha = a; g.translate(W / 2, y); g.rotate(rot); g.scale(k * fit, k * fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.75, w, size * 1.5, 18); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 12; g.lineJoin = 'round'; g.strokeText(text, 0, 4); g.fillStyle = fg; g.fillText(text, 0, 4); g.restore(); }
/** surveillance lower third: blinking REC dot, FIELD REPORT · 0600, source line */
function lowerThird(g, f, f0, f1) { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 6) * clamp01((f1 - f) / 6), k = easeOut((f - f0) / 10), y = 1540, x0 = 80 + (1 - k) * 60;
  const t1 = 'FIELD REPORT · 0600', n = Math.min(t1.length, Math.floor((f - f0) / 1.4) + 1);
  g.save(); g.globalAlpha = a;
  g.fillStyle = 'rgba(18,11,20,0.86)'; rr(g, x0, y, 830, 170, 26); g.fill(); g.lineWidth = 5; g.strokeStyle = '#ffd84a'; g.stroke();
  g.fillStyle = '#ffd84a'; g.fillRect(x0 + 26, y + 98, 778, 4);
  const on = Math.floor((f - f0) / 10) % 2 === 0; g.fillStyle = on ? '#ff3b3b' : 'rgba(255,59,59,0.3)'; g.beginPath(); g.arc(x0 + 52, y + 56, 15, 0, 7); g.fill();
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '58px Archivo'; g.fillText(t1.slice(0, n), x0 + 84, y + 58);
  g.fillStyle = '#ffd84a'; g.font = '32px Archivo'; g.fillText('SOURCE: THE MANTEL', x0 + 30, y + 136);
  g.restore(); }
/** red surveillance reticle around a projected box (kept outside the box so it never sits on the label) */
function reticle(g, f, f0, f1, c, r) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 4), k = backOut((f - f0) / 7, 1.6);
  g.save(); g.globalAlpha = a; g.translate(c.x, c.y); g.scale(k, k); g.strokeStyle = PLUM; g.lineCap = 'round';
  for (const [lw, col] of [[14, PLUM], [7, '#ff4d4d']]) { g.lineWidth = lw; g.strokeStyle = col; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.beginPath(); g.moveTo(dx * (r + 6), dy * (r + 6)); g.lineTo(dx * (r + 40), dy * (r + 40)); g.stroke(); } }
  g.restore(); }
/** red surveillance arrow bobbing above a target point (never on the target itself) */
function pointer(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 4), b = 10 * Math.sin((f - f0) * 0.5);
  g.save(); g.globalAlpha = a; g.translate(p.x, p.y - 20 + b); g.beginPath(); g.moveTo(0, 0); g.lineTo(-34, -46); g.lineTo(-13, -46); g.lineTo(-13, -96); g.lineTo(13, -96); g.lineTo(13, -46); g.lineTo(34, -46); g.closePath();
  g.fillStyle = '#ff4d4d'; g.fill(); g.lineWidth = 7; g.lineJoin = 'round'; g.strokeStyle = PLUM; g.stroke(); g.restore(); }
/** phone overlay docked top-right at 0.68 scale (clear of Rosie's face on the left); drawn whole offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = 0.76;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(1020 - 640 * s - 220 * s, 96 - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) lowerThird(g, f, 6, 124);
  if (st.shot === 2) { tag(g, f, 134, 205, 'SUBJECT: ROSIE', '#1f2a44', 290, 64); tag(g, f, 208, 282, 'MISSION: LESS SUGAR', '#2f8a55', 290, 60); }
  if (st.shot === 3) { tag(g, f, 288, 352, 'MUG ONE', '#c8262e', 290, 64);
    if (st.mug1) { const p = proj(st.mug1[0], st.mug1[1] + 0.06, st.mug1[2]); callout(g, f, 362, 406, p, '27 g sugar', { dx: -90, dy: -240, accent: '#e8483f', size: 60 }); } }
  if (st.shot === 4) { const c = proj(TIN_POS[0], TIN_POS[1] + 0.09, TIN_POS[2]), e = proj(TIN_POS[0] + 0.075, TIN_POS[1] + 0.09, TIN_POS[2]);
    pointer(g, f, 430, 468, proj(TIN_POS[0], TIN_POS[1] + 0.24, TIN_POS[2])); tag(g, f, 424, 468, 'TARGET: MUG TWO', '#1f2a44', 290, 60); }
  if (st.shot === 5) { tag(g, f, 474, 514, 'ARMS: RIGID', '#c8262e', 290, 64); tag(g, f, 517, 555, 'CLASS: NUTCRACKER', '#1f2a44', 290, 58); }
  if (st.shot === 6) phoneDocked(g, f);
  if (st.shot === 7) { const n = proj(NUT[0], NUT[1] + 0.62, NUT[2]); stamp(g, f, 812, 836, 400, Math.min(500, n.y - 160), 'APPROVED', { size: 76, fill: '#ffffff', box: '#2f9e5a', rot: -0.1, lw: 10 }); }
  if (st.shot === 9) tag(g, f, 903, 929, 'REQUEST: GRANTED', '#2f9e5a', 290, 62);
  captions(g, f);
}
