import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
const SNAP = document.createElement('canvas'); SNAP.width = 620; SNAP.height = 620;
// Filters → Tags → Dietary: Pescatarian → Sort by: Protein → Arctic Fish Smoked Roasted Salmon Bites (200 cal, 26.7 g protein)
const AF = 'Arctic Fish Salmon Bites';
const PHONE = {
  f0: 362, f1: 615, time: '5:48', sortBar: true, dietary: ['Pescatarian', 'Vegetarian', 'Vegan', 'Halal', 'Gluten-Free', 'Dairy-Free'],
  steps: [{ f: 382, filters: true, tab: 'Macros' }, { f: 396, tab: 'Tags' }, { f: 416, sel: 'diet:Pescatarian' }, { f: 432, filters: false }, { f: 456, sort: 'Protein' },
    { f: 488, hi: AF }, { f: 502, sheet: true }, { f: 516, verdict: true }],
  taps: [{ f: 380, id: 'filters' }, { f: 394, id: 'tab:Tags' }, { f: 414, id: 'diet:Pescatarian' }, { f: 430, id: 'done' }, { f: 454, id: 'sort:Protein' }, { f: 498, id: 'row:' + AF }],
  products: [
    { name: 'Beef Jerky Original', kind: 'beefj', a: '15g protein', b: '80 cal', protein: 15, fails: ['diet:Pescatarian'] },
    { name: 'Foppen Hot Smoked Salmon', kind: 'foppen', a: '14g protein', b: '140 cal', protein: 14 },
    { name: AF, kind: 'arctic', a: '27g protein', b: '200 cal', protein: 27 },
    { name: 'Chicken Bites', kind: 'chickb', a: '12g protein', b: '190 cal', protein: 12, fails: ['diet:Pescatarian'] },
  ],
  detail: { name: AF, kind: 'arctic', sub: '200 cal · 27g protein', extra: 'Dietary: Pescatarian ✓', verdict: 'Meets every filter' },
};
export const PH = { cx: 330, top: 96, s: 0.78 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, logo = null) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const lw = logo ? size * 2.6 : 0, w = g.measureText(text).width + 80 + lw;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  if (logo) { g.fillStyle = '#ffffff'; rr(g, w / 2 - lw - 30, -size * 0.55, lw, size * 1.1, 14); g.fill(); g.drawImage(logo, w / 2 - lw - 22, -size * 0.45, lw - 16, (lw - 16) * 174 / 500); }
  g.fillStyle = '#fff'; g.fillText(text, -lw / 2, 5); g.restore(); }
/** the photo he posts: a square crop of the frame in a white card with the caption */
const CROP = [550, 700, 440];
function post(g, f, f0) { if (f < f0) return; const k = Math.min(1.03, backOut((f - f0) / 9, 1.3));
  const sg = SNAP.getContext('2d'); sg.drawImage(g.canvas, CROP[0], CROP[1], CROP[2], CROP[2], 0, 0, 620, 620);
  g.save(); g.translate(300, 640); g.scale(0.62 * k, 0.62 * k); g.rotate(-0.04);
  g.fillStyle = '#ffffff'; rr(g, -360, -400, 720, 900, 26); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.drawImage(SNAP, -310, -350, 620, 620); g.lineWidth = 4; g.strokeRect(-310, -350, 620, 620);
  g.fillStyle = '#1f2937'; g.font = '50px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('Caught these myself.', -310, 330);
  g.fillStyle = '#e8483f'; g.font = '40px Archivo'; g.fillText('♥ 3 likes', -310, 410); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 8, 116, 'PESCATARIAN', '#2f6fb3', 200, 66);
  if (st.shot === 2) chip(g, f, 122, 178, 'HOUR 1', '#3b3f52', 200, 74);
  if (st.shot === 3) chip(g, f, 184, 268, 'HOUR 3', '#3b3f52', 200, 74);
  if (st.shot === 4) chip(g, f, 274, 353, 'HOUR 5', '#e8833a', 200, 74);
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) chip(g, f, 634, 680, 'TO', '#c8102e', 200, 66, -0.03, HEB);
  if (st.shot === 8) post(g, f, 776);
  captions(g, f);
}
