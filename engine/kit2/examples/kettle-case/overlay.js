import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { VX, VZ, TX, TZ } from './story.js';
export { setWords };
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; // whole phone composited with one alpha
const ATTR = ['No Seed Oils', 'Whole Food', 'Minimally Processed', 'No Added Sugar', 'Plant Protein', 'Low Sodium'];
const KB = 'Kettle Brand Sea Salt', SI = 'Siete Chile Lime Kettle';
// 1) Scan tab → Kettle Brand Sea Salt (no seed_oil_free tag in the DB): Misses: No Seed Oils
const SCAN = {
  f0: 312, f1: 404, time: '9:14', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 0, screen: 'scan' }, { f: 350, screen: 'list' }],
  scan: { a: 312, hit: 336, pack: '#f2ead2', band: '#2f6b3f', code: '0 84114 03252 4' },
  taps: [],
  products: [{ name: KB, kind: 'kettleb', a: '150 cal', b: '2g protein' }],
  steps: [{ f: 350, hi: KB }, { f: 351, sheet: true }, { f: 356, verdict: true }],
  detail: { name: KB, kind: 'kettleb', sub: '150 cal · 2g protein', extra: 'Ingredients: potatoes, sunflower oil, salt', verdict: 'Misses: No Seed Oils', bad: true },
};
// 2) Filters → Tags → Attributes: No Seed Oils → Siete Chile Lime Kettle Cooked Potato Chips (140 cal, 2 g protein, avocado oil)
//    → product locator: Clear Lake Marketplace H-E-B, Aisle 10, B5, $3.94
const FILT = {
  f0: 510, f1: 758, time: '9:15', sortBar: false, attributes: ATTR,
  steps: [{ f: 528, filters: true, tab: 'Macros' }, { f: 552, tab: 'Tags' }, { f: 590, sel: 'attr:No Seed Oils' }, { f: 606, filters: false }, { f: 628, hi: SI }, { f: 648, sheet: true }, { f: 664, verdict: true }],
  taps: [{ f: 526, id: 'filters' }, { f: 550, id: 'tab:Tags' }, { f: 588, id: 'attr:No Seed Oils' }, { f: 604, id: 'done' }, { f: 644, id: 'row:' + SI }],
  products: [
    { name: KB, kind: 'kettleb', a: '150 cal', b: 'sunflower oil', fails: ['attr:No Seed Oils'] },
    { name: "Lay's Classic", kind: 'lays2', a: '160 cal', b: 'vegetable oil', fails: ['attr:No Seed Oils'] },
    { name: SI, kind: 'siete', a: '140 cal', b: 'avocado oil' },
    { name: 'Pringles Original', kind: 'pringles', a: '150 cal', b: 'vegetable oil', fails: ['attr:No Seed Oils'] },
  ],
  detail: { name: SI, kind: 'siete', sub: '140 cal · 2g protein', extra: 'Cooked in avocado oil', verdict: 'Meets every filter',
    store: { name: 'Clear Lake Marketplace H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$3.94', aisle: 'Aisle 10, B5', hiF: 712 } },
};
export const PH = { cx: 330, top: 96, s: 0.78 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
/** noir title card: cream caps on a black band */
function title(g, f, f0, f1, lines, y = 330) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 6) * clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(0,0,0,0.72)'; rr(g, 70, y - 80, W - 140, lines.length * 96 + 60, 24); g.fill();
  g.fillStyle = '#f4ecd8'; g.font = '68px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((t, i) => g.fillText(t, W / 2, y + i * 96)); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 74, rot = -0.03) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { title(g, f, 2, 42, ['THE CASE OF THE', 'KETTLE CHIPS']); chip(g, f, 46, 122, 'SEED-OIL-FREE', '#2f6b3f', 330, 70); }
  if (st.shot === 3 && st.bag) { const b = st.bag, p = proj(b[0], b[1] + 0.2, b[2]); callout(g, f, 232, 280, p, 'ALL NATURAL', { dx: 280, dy: 300, size: 50, accent: '#2f6b3f' }); }
  if (st.shot === 4) phone(g, f, SCAN);
  if (st.shot === 5 && st.bag) { const b = st.bag, p = proj(b[0], b[1] + 0.12, b[2]); callout(g, f, 428, 500, p, 'SUNFLOWER OIL', { dx: 40, dy: 440, size: 52, accent: '#e8483f' }); }
  if (st.shot === 6) phone(g, f, FILT);
  if (st.shot === 7) stamp(g, f, 781, 812, W / 2, 1580, 'CASE CLOSED', { size: 84, fill: '#ffffff', box: '#a33a3a' });
  if (st.shot === 9) { if (st.rcpt) { const r = st.rcpt.p, p = proj(r[0], r[1] + 0.09, r[2]); callout(g, f, 920, 974, p, 'PAID: CASH', { dx: 60, dy: -420, size: 48, accent: '#a33a3a' }); }
    stamp(g, f, 944, 974, W / 2, 1150, 'THE CLIENT DID IT', { size: 68, fill: '#ffffff', box: '#a33a3a', lw: 12, rot: -0.06 }); }
  captions(g, f);
}
