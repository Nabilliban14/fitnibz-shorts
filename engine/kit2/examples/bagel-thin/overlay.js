// Bagel Thin — overlays: BULKING + 6:00 AM chips, bagel-thin callouts (110 cal · 5 g protein), ring on THIN, 90 MIN / 110 CAL chips,
// fuel gauge hitting E + DRILL 2, the Fitnibz phone (one layer), SAME CREAM CHEESE + ≈ ×3, REPLAY tag, captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady as uiFonts, setWords, captions, callout } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
export const fontsReady = uiFonts;
const HEB = img('assets/heb.png');
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Goal Presets → Bulking → Sort by: Calories → search "bagels" → Thomas' High Protein Bagels (300 cal, 21 g protein; Fitnibz DB id 68167795,
// H-E-B Bunker Hill $4.48, Aisle 3, B19). Rows are real DB rows that pass the Bulking preset, in true calorie order.
const HP = "Thomas' High Protein Bagels";
const PHONE = {
  f0: 575, f1: 864, time: '7:41', sortBar: true, basis: 'Per 100g',
  search: { a: 708, b: 720, text: 'bagels' },
  macroRows: [['Calories per 100g', 0.35, 1.0], ['Protein (g) per 100g', 0.25, 1.0]],
  steps: [{ f: 604, filters: true, tab: 'Macros' }, { f: 657, sel: 'preset:Bulking' }, { f: 678, filters: false }, { f: 698, sort: 'Calories' },
    { f: 738, hi: HP }, { f: 754, sheet: true }, { f: 800, verdict: true }],
  taps: [{ f: 602, id: 'filters' }, { f: 655, id: 'preset:Bulking' }, { f: 676, id: 'done' }, { f: 696, id: 'sort:Calories' }, { f: 705, id: 'search' }, { f: 750, id: 'row:' + HP }],
  products: [
    { name: 'H-E-B Jalapeño Bagels', kind: 'jalbag', a: '440 cal', b: '19g protein', cal: 440, from: 722 },
    { name: 'Rustik Oven Bagels', kind: 'rustbag', a: '330 cal', b: '14g protein', cal: 330, from: 724 },
    { name: HP, kind: 'hpbag', a: '300 cal', b: '21g protein', cal: 300, from: 726 },
    { name: "Thomas' Bagel Thins", kind: 'thinbag', a: '110 cal', b: '5g protein', cal: 110, from: 728 },
  ],
  detail: { name: HP, kind: 'hpbag', sub: '300 cal · 21g protein', extra: 'Everything · 1 bagel (110g)', verdict: 'Meets every filter',
    store: { logo: HEB, name: 'H-E-B', addr: 'Bunker Hill · Houston', aisle: 'Aisle 3, B19', dist: 'In stock', price: '$4.48', hiF: 836 } },
};
export const PH = { cx: 300, top: 110, s: 0.72 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = smooth((f1 - f) / 5);
  if (out <= 0.02) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k * out, k * out); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
// red ring around a projected rectangle (the THIN print), drawn on as a stroke
function ring(g, f, f0, f1, c, rx, ry) { if (f < f0 || f > f1) return; const k = smooth((f - f0) / 8), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.lineCap = 'round'; const a0 = -2.2, a1 = a0 + Math.PI * 2.1 * k;
  for (const [w, col] of [[18, PLUM], [9, '#e8483f']]) { g.lineWidth = w; g.strokeStyle = col; g.beginPath(); g.ellipse(c.x, c.y, rx, ry, -0.05, a0, a1); g.stroke(); }
  g.restore(); }
/** fuel gauge insert (dashboard style): needle falls from half to E, the fuel light blinks once it is there */
function gauge(g, f, f0, f1, fE, x, y) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(0.56 * k, 0.56 * k);
  g.fillStyle = '#1d2230'; g.beginPath(); g.arc(0, 0, 230, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = PLUM; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#c9ced6'; g.beginPath(); g.arc(0, 0, 214, 0, 7); g.stroke();
  for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.15 + 0.7 * i / 8); g.strokeStyle = i === 0 ? '#e8483f' : '#ffffff'; g.lineWidth = i % 4 === 0 ? 12 : 6; g.beginPath(); g.moveTo(170 * Math.cos(a), 170 * Math.sin(a)); g.lineTo(140 * Math.cos(a), 140 * Math.sin(a)); g.stroke(); }
  g.fillStyle = '#ffffff'; g.font = '62px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('E', 118 * Math.cos(Math.PI * 1.15) + 6, 118 * Math.sin(Math.PI * 1.15) + 4); g.fillText('F', 118 * Math.cos(Math.PI * 1.85) - 6, 118 * Math.sin(Math.PI * 1.85) + 4);
  const d = smooth((f - f0 - 2) / (fE - f0 - 2)), a = Math.PI * (1.5 - 0.33 * d + (d >= 1 ? 0.02 * Math.sin(f * 0.6) : 0)); g.strokeStyle = '#e8483f'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(160 * Math.cos(a), 160 * Math.sin(a)); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill();
  if (f >= fE && Math.floor((f - fE) / 8) % 2 === 0) { g.fillStyle = '#ffb000'; g.translate(0, 95); rr(g, -32, -38, 44, 66, 8); g.fill(); g.fillRect(-26, -54, 32, 18); g.strokeStyle = '#ffb000'; g.lineWidth = 7; g.beginPath(); g.moveTo(12, -20); g.lineTo(30, -20); g.lineTo(30, 18); g.stroke(); }
  g.restore();
}
// TV-style replay tag (top left)
function replay(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 6), out = clamp01((f1 - f) / 4);
  g.save(); g.globalAlpha = out * k; g.translate(70, 190); g.font = '52px Archivo'; const tw = g.measureText('REPLAY').width + 120; g.fillStyle = '#1d2230'; rr(g, 0, -42, tw, 84, 20); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  if (Math.floor((f - f0) / 12) % 2 === 0) { g.fillStyle = '#e8483f'; g.beginPath(); g.arc(48, 0, 16, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; g.font = '52px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('REPLAY', 80, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const P = (v) => (v ? proj(v.x, v.y, v.z) : null);
  const bag = st.bagelP ? P(st.bagelP) : null;
  if (st.shot === 1) { chip(g, f, 6, 134, 'BULKING', '#e8833a', 560, 76); chip(g, f, 100, 134, '6:00 AM', '#2f5fb3', 720, 62, 0.03); }
  if (st.shot === 2) { chip(g, f, 140, 202, '1 BAGEL THIN', '#e8833a', 250, 58, -0.03); chip(g, f, 204, 288, '110 CAL · 5g PROTEIN', '#e8483f', 250, 52, 0.02); }
  if (st.shot === 3 && st.thinbag) { const b = st.thinbag.p, c = proj(b[0], b[1] + 0.135, b[2]), e = proj(b[0] + 0.12 * Math.cos(st.thinbag.ry), b[1] + 0.135, b[2] - 0.12 * Math.sin(st.thinbag.ry));
    const rx = Math.abs(e.x - c.x) * 1.05, ry = rx * 0.5; ring(g, f, 296, 359, c, rx, ry);
    chip(g, f, 326, 359, 'RIGHT ON THE BAG', '#e8483f', 160, 48, -0.02); }
  if (st.shot === 5) { chip(g, f, 407, 493, '90 MIN', '#2f5fb3', 200, 64, -0.03, 290); chip(g, f, 452, 493, 'ON 110 CAL', '#e8483f', 200, 58, 0.03, 760); }
  if (st.shot === 6) { gauge(g, f, 497, 565, 514, 215, 470); chip(g, f, 534, 565, 'DRILL 2', '#2f5fb3', 220, 72, -0.03); }
  if (st.shot === 7) phone(g, f, PHONE);
  if (st.shot === 8) {
    if (st.tub && f <= 912) { const t = proj(st.tub.p[0], st.tub.p[1] + 0.1, st.tub.p[2]); chip(g, f, 880, 912, 'SAME TUB', '#4f8fd6', t.y + 150, 44, -0.03, Math.min(W - 235, t.x)); }
    if (bag && st.bagel0P && f >= 913) { const a = P(st.bagel0P), m = { x: (a.x + bag.x) / 2, y: (a.y + bag.y) / 2 };
      chip(g, f, 913, 969, '≈ ×3', '#e8833a', m.y, 54, -0.03, m.x); }
  }
  if (st.shot === 9) replay(g, f, 1000, 1068);
  captions(g, f);
}
