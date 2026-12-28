// Grandpa's Secret Is Ice Cream — overlays: report chip, speech bubbles, the Fitnibz phone (one layer), MONDAY chip, KIND OF. stamp, captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady as uiFonts, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
const HEB = img('assets/heb.png');
export const fontsReady = Promise.all([uiFonts, new Promise((r) => { if (HEB.complete) r(); else HEB.onload = r; })]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Fitnibz DB (read-only, Dec 28): Enlightened Chocolate Peanut Butter Frozen Yogurt 1 pt — 150 cal, 10 g protein, tags high_calcium +
// bone_health_friendly; Kyle H-E-B plus! $4.97 in store (no aisle data), Riverside H-E-B plus! $4.97.
// Fails: Blue Bell Cookies 'n Cream 1 pt (240 cal, 4 g; no bone tags), Breyers Natural Vanilla (170 cal, 3 g; no bone tags),
// Keto Pint Cookie Dough 1 pt (190 cal, 5 g; bone_health_friendly but not high_calcium → drops on Calcium).
const ENL = 'Enlightened Frozen Yogurt';
const PHONE = {
  f0: 292, f1: 696, time: '4:05', sortBar: false, nav: true, navActive: 'Search',
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Diabetes', 'Bones', 'Gut', 'Kidneys', 'Liver'],
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Sodium', 'Calcium', 'Iron', 'Vitamin D', 'High Satiety'],
  screens: [{ f: 0, screen: 'list' }, { f: 600, screen: 'where' }],
  steps: [{ f: 320, filters: true, tab: 'Macros' }, { f: 338, tab: 'Health' }, { f: 360, sel: 'health:Bones' }, { f: 390, tab: 'Tags' }, { f: 416, sel: 'attr:Calcium' },
    { f: 432, filters: false }, { f: 448, hi: ENL }, { f: 462, sheet: true }, { f: 574, verdict: true }, { f: 598, sheet: false }],
  taps: [{ f: 318, id: 'filters' }, { f: 336, id: 'tab:Health' }, { f: 358, id: 'health:Bones' }, { f: 388, id: 'tab:Tags' }, { f: 414, id: 'attr:Calcium' }, { f: 430, id: 'done' },
    { f: 458, id: 'row:' + ENL }, { f: 596, id: 'nav:Search' }, { f: 615, id: 'search' }, { f: 622, id: 'match:0' }],
  products: [
    { name: "Blue Bell Cookies 'n Cream", kind: 'bbcnc', a: '240 cal', b: '4g protein', fails: ['health:Bones'] },
    { name: 'Keto Pint Cookie Dough', kind: 'ketop', a: '190 cal', b: '5g protein', fails: ['attr:Calcium'] },
    { name: ENL, kind: 'enl', a: '150 cal', b: '10g protein' },
    { name: 'Breyers Natural Vanilla', kind: 'brey2', a: '170 cal', b: '3g protein', fails: ['health:Bones'] },
  ],
  detail: { name: ENL, kind: 'enl', sub: '150 cal · 10g protein', extra: 'Chocolate Peanut Butter · Calcium', verdict: 'Meets every filter' },
  where: {
    radius: 20, radiusF: 0, typeA: 602, typeB: 612, text: 'enlightened', submitF: 616, matchHi: 620, storesF: 626, sortF: 99999, hi: [636, 710, 'Kyle H-E-B plus!'],
    product: { name: 'Enlightened Frozen Yogurt, 1 pt', kind: 'enl' },
    matches: [{ name: 'Enlightened Frozen Yogurt, 1 pt', kind: 'enl', sub: 'Chocolate Peanut Butter · 150 cal' }],
    stores: [
      { name: 'Kyle H-E-B plus!', addr: '5401 S FM 1626', dist: 1.1, price: 4.97, brand: 'H-E-B', logo: HEB },
      { name: 'Riverside H-E-B plus!', addr: '2508 E Riverside Dr', dist: 18.4, price: 4.97, brand: 'H-E-B', logo: HEB },
    ],
  },
};
export const PH = { cx: 775, top: 100, s: 0.72 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** speech bubble: lines centred at (x, y), tail toward (tx, ty) */
function bubble(g, f, f0, f1, x, y, lines, tx, ty, size = 54) { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 7, 1.6)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 80, h = lines.length * size * 1.2 + 50;
  g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 9;
  g.beginPath(); g.moveTo(-30, h / 2 - 6); g.lineTo((tx - x) / k, (ty - y) / k); g.lineTo(30, h / 2 - 6); g.closePath(); g.fill(); g.stroke();
  rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-26, h / 2 - 4); g.lineTo(26, h / 2 - 4); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.stroke();
  g.fillStyle = '#1f2937'; lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.2 + 4));
  g.restore(); }
const head = (st, id, proj, up = 0) => { const a = st.actors.find((x) => x.id === id); const top = a.op.mode === 'sit' ? (a.op.seat ?? 0.51) + 1.06 : 1.86 * (a.scale ?? 1); return proj(a.x, top + up, a.z); };
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 8, 156, 'SCHOOL REPORT:', '#4f8fd6', 190, 60); chip(g, f, 14, 156, 'STRONG BONES', '#e8833a', 330, 70, 0.02); }
  if (st.shot === 2) { const h = head(st, 'lily', proj); bubble(g, f, 164, 216, 560, 420, ['Grandpa, what\'s', 'your secret?'], h.x - 10, h.y + 10); }
  if (st.shot === 3) { const h = head(st, 'gus', proj); bubble(g, f, 223, 284, 540, 380, ['Ice cream.', 'Every night.'], h.x + 10, h.y - 50, 60); }
  if (st.shot === 4) phone(g, f, PHONE);
  if (st.shot === 5) chip(g, f, 716, 776, 'MONDAY', '#2a9d8f', 230, 84);
  if (st.shot === 7 && f >= 881) stamp(g, f, 881, 903, W / 2, 300, 'KIND OF.', { size: 120, fill: '#ffd84a', rot: -0.07 });
  if (!globalThis.__noCaptions) captions(g, f);
}
