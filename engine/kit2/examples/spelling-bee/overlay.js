import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// Products: Pretzel Twists (regular wheat pretzels, 110 cal / 1 oz) → "Contains Wheat, which you avoid";
// Snyder's of Hanover Gluten Free Pretzel Sticks (real DB, 120 cal) → "Meets every filter". Filter result only, no health claims.
const REG = { name: 'Pretzel Twists', kind: 'rpretz', sub: '110 cal · 1 oz', extra: 'Made with wheat flour', verdict: 'Contains Wheat, which you avoid', bad: true };
const GF = { name: "Snyder's GF Pretzel Sticks", kind: 'gfpretz', sub: '120 cal · Gluten-Free', verdict: 'Meets every filter' };
const PHONE = {
  f0: 620, f1: 802, time: '7:40', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 0, screen: 'list' }, { f: 640, screen: 'scan' }, { f: 668, screen: 'list' }, { f: 750, screen: 'scan' }, { f: 776, screen: 'list' }],
  scan: (f) => (f < 750 ? { a: 640, hit: 664, pack: '#2f6fb3', band: '#ffd23a', code: '0 28400 07164 8' } : { a: 750, hit: 772, pack: '#2f9d6a', band: '#ffffff', code: '0 77975 09034 1' }),
  steps: [{ f: 668, sheet: true }, { f: 680, verdict: true }, { f: 744, sheet: false }, { f: 776, sheet: true }, { f: 786, verdict: true }],
  taps: [{ f: 634, id: 'nav:Scan' }],
  products: [
    { name: 'Pretzel Twists', kind: 'rpretz', a: '110 cal', b: 'Snacks' },
    { name: 'Party Mix', kind: 'chips', a: '130 cal', b: 'Snacks' },
  ],
  detail: (f) => (f < 750 ? REG : GF),
};
/** label that fades/scales in place (never slides through the frame edge); auto-shrinks to keep >= 70 px side margins */
function label(g, f, f0, f1, text, bg, y = 300, size = 72, rot = -0.04, fg = '#ffffff') { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), sc = 0.92 + 0.08 * easeOut((f - f0) / 6);
  g.save(); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 90, fit = Math.min(1, (W - 140) / w);
  g.globalAlpha = a; g.translate(W / 2, y); g.rotate(rot); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.5); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 12; g.lineJoin = 'round'; g.strokeText(text, 0, 5); g.fillStyle = fg; g.fillText(text, 0, 5); g.restore(); }
/** spelling tiles: one wooden letter tile pops in on each letter's spoken frame */
const TY = 595;
function tiles(g, f, letters, f1) { if (f > f1) return; const n = letters.length, sz = 132, gap = 14, x0 = W / 2 - (n * sz + (n - 1) * gap) / 2, out = clamp01((f1 - f) / 6);
  letters.forEach(([ch, t], i) => { if (f < t) return; const k = backOut((f - t) / 7, 2.2), x = x0 + i * (sz + gap) + sz / 2;
    g.save(); g.globalAlpha = out; g.translate(x, TY); g.scale(k, k); g.rotate(((i % 2) ? 0.04 : -0.04));
    g.fillStyle = '#f6d48a'; rr(g, -sz / 2, -sz / 2, sz, sz, 18); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
    g.fillStyle = 'rgba(160,100,40,0.25)'; rr(g, -sz / 2 + 10, sz / 2 - 22, sz - 20, 12, 6); g.fill();
    g.fillStyle = PLUM; g.font = '92px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 0, 6);
    g.restore(); }); }
/** red badge popping under the tiles */
function badge(g, f, f0, f1, text, bg = '#d64545', y = TY) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.05); g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 80; g.fillStyle = bg; rr(g, -w / 2, -52, w, 104, 52); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** champion rosette (gold ribbon) with the word CHAMPION, top of frame */
function rosette(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 4), cx = W / 2, cy = 200;
  g.save(); g.globalAlpha = out; g.translate(cx, cy); g.scale(k, k);
  for (const sd of [-1, 1]) { g.fillStyle = '#2f6fb3'; g.beginPath(); g.moveTo(sd * 20, 40); g.lineTo(sd * 70, 190); g.lineTo(sd * 45, 170); g.lineTo(sd * 30, 200); g.lineTo(sd * -10, 50); g.closePath(); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); }
  g.fillStyle = '#ffd23a'; g.beginPath(); for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, r = i % 2 ? 92 : 108; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.lineWidth = 7; g.stroke();
  g.fillStyle = '#fff4d6'; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.fill(); g.lineWidth = 6; g.stroke();
  g.fillStyle = '#e8a91a'; g.font = '84px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 0, 6);
  g.restore();
  label(g, f, f0 + 2, f1, 'CHAMPION', '#e8a91a', 400, 76, -0.04, '#ffffff'); }
/** phone overlay docked top-right at 0.56 scale (clear of every face); drawn whole offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = 0.56;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(W - 56 - 860 * s, 60 - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
const L = (pairs) => pairs.map(([c, s]) => [c, Math.round(s * 30)]);
const MALT = L([['M', 6.24], ['A', 6.84], ['L', 7.26], ['T', 7.82]]);
const SEITAN = L([['S', 12.6], ['E', 13.13], ['I', 13.5], ['T', 14.06], ['A', 14.6], ['N', 14.87]]);
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) label(g, f, 8, 126, 'SPELL IT: GLUTEN', '#2a1630', 300, 80, -0.04, '#ffd23a');
  if (st.shot === 2) { label(g, f, 136, 180, 'WORD: MALT', '#2f6fb3', TY, 72); tiles(g, f, MALT, 255); badge(g, f, 256, 283, 'CONTAINS GLUTEN'); }
  if (st.shot === 3) label(g, f, 290, 318, 'CORRECT!', '#2f9d6a', 300, 84);
  if (st.shot === 4) { label(g, f, 326, 372, 'WORD: SEITAN', '#2f6fb3', TY, 72); tiles(g, f, SEITAN, 467); badge(g, f, 468, 511, 'PURE GLUTEN'); }
  if (st.shot === 5) label(g, f, 516, 540, 'CORRECT!', '#2f9d6a', 300, 84);
  if (st.shot === 6) { label(g, f, 547, 610, 'FINAL ROUND: SNACK TABLE', '#d64545', 300, 64); phoneDocked(g, f); }
  if (st.shot === 7) rosette(g, f, 828, 856);
  if (st.shot === 8) label(g, f, 920, 986, 'NOBODY CAN TELL', '#2f9d6a', 300, 76);
  captions(g, f);
}
