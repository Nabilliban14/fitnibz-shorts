import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; // whole phone composited with one alpha
// Filters → Macros → Goal Presets: Bulking → Done → Sort by: Calories → Power Crunch Pro 20g Protein Bar (French Vanilla Crème:
// 330 cal, 20 g protein, 7 g sugar) → Meets every filter → Manvel H-E-B · In stock · $6.98 · Aisle 4, A13 (highlighted on "aisle four").
const PCP = 'Power Crunch Pro 20g', CB = 'Clif Builders Bar', QRC = 'Quaker Rice Cakes', F1 = 'Fiber One 70 Cal Bar';
export const PHONE = {
  f0: 472, f1: 778, time: '7:30', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories (kcal) per serving', 0.45, 0.95], ['Protein (g) per serving', 0.3, 0.9]],
  steps: [{ f: 488, filters: true, tab: 'Macros' }, { f: 542, sel: 'preset:Bulking' }, { f: 562, filters: false }, { f: 576, sort: 'Calories' },
    { f: 602, hi: PCP }, { f: 612, sheet: true }, { f: 648, verdict: true }],
  taps: [{ f: 486, id: 'filters' }, { f: 540, id: 'preset:Bulking' }, { f: 560, id: 'done' }, { f: 574, id: 'sort:Calories' }, { f: 608, id: 'row:' + PCP }],
  products: [
    { name: QRC, kind: 'ricecake', a: '35 cal', b: '1g protein', cal: 35, protein: 1, fails: ['preset:Bulking'] },
    { name: CB, kind: 'builders', a: '290 cal', b: '20g protein', cal: 290, protein: 20 },
    { name: F1, kind: 'fbar', a: '70 cal', b: '2g protein', cal: 70, protein: 2, fails: ['preset:Bulking'] },
    { name: PCP, kind: 'pcrunch', a: '330 cal', b: '20g protein', cal: 330, protein: 20 },
  ],
  detail: { name: 'Power Crunch Pro 20g Protein Bar', kind: 'pcrunch', sub: '330 cal · 20g protein · 7g sugar', extra: 'French Vanilla Crème', verdict: 'Meets every filter',
    store: { name: 'Manvel H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$6.98', aisle: 'Aisle 4, A13', hiF: 731 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = 0, cx = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(cx, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** confetti that never lands on a face (pieces inside a head box are skipped) */
function confetti(g, f, f0, heads) { if (f < f0) return; const t = f - f0; const C = ['#ffd84a', '#e8483f', '#4f8fd6', '#56a85e', '#f06ea9', '#ffffff'];
  for (let i = 0; i < 80; i++) { const x = 110 + ((i * 157) % (W - 220)) + 24 * Math.sin(t * 0.08 + i), y = 120 + ((t * (5 + (i % 5))) + i * 61) % 1640, a = t * 0.15 + i;
    if (y < 1120 && x > 200 && x < 880) continue;
    if (heads.some((h) => x > h.x0 - 30 && x < h.x1 + 30 && y > h.y0 - 30 && y < h.y1 + 30)) continue;
    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = C[i % C.length]; g.fillRect(-12, -7, 24, 14); g.lineWidth = 3; g.strokeStyle = PLUM; g.strokeRect(-12, -7, 24, 14); g.restore(); } }
function headBoxes(st, proj) { return st.actors.map((a) => { const pts = [[-0.24, 1.38], [0.24, 1.38], [-0.24, 2.1], [0.24, 2.1]].map(([dx, y]) => proj(a.x + dx, y, a.z));
  return { x0: Math.min(...pts.map((p) => p.x)), x1: Math.max(...pts.map((p) => p.x)), y0: Math.min(...pts.map((p) => p.y)), y1: Math.max(...pts.map((p) => p.y)) }; }); }
export function drawOverlay(g, f, st, proj) {
  const capY = [1, 3, 5, 7, 8].includes(st.shot) ? 1730 : 1365;
  if (st.capOnly) { captions(g, f, capY); return; }
  if (st.shot === 2) { chip(g, f, 68, 166, 'BULKING', '#e8483f', 1570, 72, -0.03); chip(g, f, 74, 166, 'ONE ANSWER FROM THE PRIZE', '#1d4fb0', 1700, 46); }
  if (st.shot === 5) { chip(g, f, 368, 403, 'SURVEY SAYS…', '#1d4fb0', 190, 64); chip(g, f, 412, 436, '#2 ANSWER!', '#2a9d8f', 190, 64, -0.03); }
  if (st.shot === 6) { chip(g, f, 440, 468, 'FITNIBZ LIFELINE', '#f08a24', 300, 66, -0.02);
    if (f >= PHONE.f0 && f <= PHONE.f1 + 12) {
      const up = easeOut((f - PHONE.f0) / 12), down = smooth((f - PHONE.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down;
      const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
      o.save(); o.translate(44 + 256 * (1 - k), 100 + 432 * (1 - k)); o.scale(0.8 * k, 0.8 * k); o.translate(-W / 2 + 320, -250);
      o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, PHONE); o.restore();
      g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); } }
  if (st.shot === 7) chip(g, f, 802, 862, 'THE #1 ANSWER…', '#b8467a', 190, 64);
  if (st.shot === 8) { confetti(g, f, 884, headBoxes(st, proj)); chip(g, f, 890, 959, 'SURVEY SAYS: TOO SMALL', '#e8483f', 200, 54, -0.03); }
  captions(g, f, capY);
}
