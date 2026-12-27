import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; // whole phone composited with one alpha
const GB = 'Haribo Goldbears', YE = 'YumEarth Fruit Snacks', WF = "Welch's Fruit Snacks";
// 1) Scan tab → Haribo Goldbears (DB halal_status: haram; gelatin) → Misses: Halal
const SCAN = {
  f0: 205, f1: 340, time: '12:04', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 0, screen: 'scan' }, { f: 262, screen: 'list' }],
  scan: { a: 214, hit: 232, pack: '#f06ea9', band: '#ffd24a', code: '0 42238 30214 6' },
  taps: [],
  products: [{ name: GB, kind: 'goldb', a: '100 cal', b: '14g sugar' }],
  steps: [{ f: 262, hi: GB }, { f: 263, sheet: true }, { f: 270, verdict: true }],
  detail: { name: GB, kind: 'goldb', sub: '100 cal · 2g protein', extra: 'Contains gelatin', verdict: 'Misses: Halal', bad: true },
};
// 2) Filters → Tags → Dietary: Halal → YumEarth Organic Fruit Snacks (70 cal, 0 g protein, halal + vegan, no gelatin; at H-E-B)
const FILT = {
  f0: 388, f1: 600, time: '12:05', sortBar: false, dietary: ['Halal', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Nut-Free'],
  steps: [{ f: 402, filters: true, tab: 'Macros' }, { f: 416, tab: 'Tags' }, { f: 466, sel: 'diet:Halal' }, { f: 482, filters: false }, { f: 498, hi: YE }, { f: 512, sheet: true }, { f: 546, verdict: true }],
  taps: [{ f: 400, id: 'filters' }, { f: 414, id: 'tab:Tags' }, { f: 464, id: 'diet:Halal' }, { f: 480, id: 'done' }, { f: 508, id: 'row:' + YE }],
  products: [
    { name: GB, kind: 'goldb', a: '100 cal', b: 'gelatin', fails: ['diet:Halal'] },
    { name: WF, kind: 'welchfs', a: '80 cal', b: 'gelatin', fails: ['diet:Halal'] },
    { name: YE, kind: 'yumfs', a: '70 cal', b: 'no gelatin' },
  ],
  detail: { name: YE, kind: 'yumfs', sub: '70 cal · 0g protein', extra: 'Dietary: Halal ✓ · no gelatin', verdict: 'Meets every filter' },
};
export const PH = { cx: 330, top: 96, s: 0.78 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 74, rot = -0.03) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** stock ticker board: three equal cells in a dark rounded strip (y 210..330), values change per frame range */
function ticker(g, f, f0, f1, cells, y = 205) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 6) * clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = a; const x0 = 70, w = W - 140, h = 110; g.fillStyle = '#14202e'; rr(g, x0, y - h / 2, w, h, 26); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  const cw = w / cells.length; cells.forEach(([name, val, up, hot], i) => { const cx = x0 + cw * i + cw / 2; if (i) { g.fillStyle = '#2b3a4f'; g.fillRect(x0 + cw * i - 2, y - 36, 4, 72); }
    const pulse = hot ? 1 + 0.06 * Math.sin(f / 4) : 1; g.save(); g.translate(cx, y); g.scale(pulse, pulse);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#e5e7eb'; g.font = '30px Archivo'; g.fillText(name, 0, -20);
    g.fillStyle = up ? '#4ade80' : '#f87171'; g.font = '34px Archivo'; g.fillText((up ? '▲ ' : '▼ ') + val, 0, 22); g.restore(); });
  g.restore(); }
/** big stock chart card: line shooting up, FRUIT SNACKS ▲300% (top of frame, above the faces) */
function chart(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 8, 1.3)), out = clamp01((f1 - f) / 6), x0 = 110, y0 = 140, w = W - 220, h = 330;
  g.save(); g.globalAlpha = out; g.translate(W / 2, y0 + h / 2); g.scale(k, k); g.translate(-W / 2, -(y0 + h / 2));
  g.fillStyle = '#14202e'; rr(g, x0, y0, w, h, 30); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#e5e7eb'; g.font = '46px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('FRUIT SNACKS', x0 + 40, y0 + 60);
  g.fillStyle = '#4ade80'; g.textAlign = 'right'; g.font = '54px Archivo'; const pct = Math.round(300 * smooth((f - f0 - 4) / 40)); g.fillText('▲ ' + pct + '%', x0 + w - 40, y0 + 62);
  g.strokeStyle = '#2b3a4f'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(x0 + 40, y0 + 130 + i * 70); g.lineTo(x0 + w - 40, y0 + 130 + i * 70); g.stroke(); }
  const pts = [[0, 0.1], [0.12, 0.14], [0.24, 0.08], [0.36, 0.16], [0.48, 0.12], [0.6, 0.3], [0.72, 0.52], [0.84, 0.78], [0.96, 0.97]], prog = smooth((f - f0 - 2) / 40);
  g.strokeStyle = '#4ade80'; g.lineWidth = 12; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
  const P = (p) => [x0 + 40 + p[0] * (w - 80), y0 + h - 40 - p[1] * (h - 160)];
  let last = P(pts[0]); g.moveTo(...last);
  for (let i = 1; i < pts.length; i++) { const t = clamp01(prog * (pts.length - 1) - (i - 1)); if (t <= 0) break; const a = P(pts[i - 1]), b = P(pts[i]); last = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; g.lineTo(...last); }
  g.stroke(); g.fillStyle = '#4ade80'; g.beginPath(); g.arc(last[0], last[1], 14, 0, 7); g.fill(); g.restore(); }
export function drawOverlay(g, f, st) {
  if (st.shot === 1) ticker(g, f, 40, 125, [['GUMMY', '12%', true], ['CHIPS', '3%', false], ['COOKIES', '4%', true]]);
  if (st.shot === 2) ticker(g, f, 126, 200, [['GUMMY', '41%', true, f > 148], ['CHIPS', '5%', false], ['COOKIES', '1%', true]]);
  if (st.shot === 3) phone(g, f, SCAN);
  if (st.shot === 4) stamp(g, f, 362, 385, W / 2, 1620, 'NO DEAL', { size: 100, fill: '#ffffff', box: '#c0392b' });
  if (st.shot === 5) phone(g, f, FILT);
  if (st.shot === 6) chip(g, f, 616, 700, 'NEXT DAY', '#3b3f52', 300, 74);
  if (st.shot === 7) ticker(g, f, 713, 785, [['GUMMY', '9%', false], ['CHIPS', '7%', false], ['FRUIT SNACKS', f > 745 ? '88%' : '20%', true, true]]);
  if (st.shot === 8) chart(g, f, 788, 868);
  if (st.shot === 9) stamp(g, f, 900, 936, W / 2, 1620, 'NOT SELLING', { size: 86, fill: '#ffffff', box: '#2f6b3f' });
  captions(g, f);
}
