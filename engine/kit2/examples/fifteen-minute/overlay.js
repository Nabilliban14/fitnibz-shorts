import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, timestamp, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; // whole phone composited with one alpha
// Filters → Macros → Goal Presets: Cutting → Sort by: Protein → Atkins 15g High Protein Bar – Brownie Delight (200 cal, 15 g protein,
// 2 g sugar) → I 35 and William Cannon H-E-B: in stock, $7.67, Aisle 25, A13.
const ATK = 'Atkins Brownie Delight';
export const PHONE = {
  f0: 548, f1: 796, time: '12:41', sortBar: true, basis: 'Per Serving',
  macroRows: [['Protein (g) per 100 cal', 0.4, 1.0], ['Calories per serving', 0, 0.45]],
  steps: [{ f: 584, filters: true, tab: 'Macros' }, { f: 606, sel: 'preset:Cutting' }, { f: 628, filters: false }, { f: 646, sort: 'Protein' },
    { f: 684, hi: ATK }, { f: 706, sheet: true }, { f: 722, verdict: true }],
  taps: [{ f: 582, id: 'filters' }, { f: 604, id: 'preset:Cutting' }, { f: 626, id: 'done' }, { f: 644, id: 'sort:Protein' }, { f: 702, id: 'row:' + ATK }],
  products: [
    { name: 'Fudge Gift Tin', kind: 'fudgeb', a: '4g protein', b: '440 cal', protein: 4, fails: ['preset:Cutting'] },
    { name: 'KIND Dark Chocolate Nuts', kind: 'kindd', a: '6g protein', b: '200 cal', protein: 6, fails: ['preset:Cutting'] },
    { name: ATK, kind: 'atkins', a: '15g protein', b: '200 cal', protein: 15 },
    { name: 'Fiber One Fudge Brownie', kind: 'fiberb', a: '1g protein', b: '90 cal', protein: 1, fails: ['preset:Cutting'] },
  ],
  detail: { name: ATK, kind: 'atkins', sub: '200 cal · 15g protein · 2g sugar', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter',
    store: { name: 'I-35 & William Cannon H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$7.67', aisle: 'Aisle 25, A13', hiF: 760 } },
};
export const PH = { cx: 330, top: 96, s: 0.78 };
function chip(g, f, f0, f1, text, bg, y = 330, size = 70, rot = 0, cx = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(cx, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** name lower third (two lines) */
function nameCard(g, f, f0, f1, name, role) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.4), out = clamp01((f1 - f) / 5), y = 1590;
  g.save(); g.globalAlpha = clamp01((f - f0) / 4) * out; g.translate(W / 2, y); g.scale(0.9 + 0.1 * k, 0.9 + 0.1 * k);
  g.fillStyle = '#1f2d4f'; rr(g, -420, -70, 840, 92, 16); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffffff'; g.font = '60px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name, 0, -22);
  g.fillStyle = '#c6ef3a'; rr(g, -330, 24, 660, 64, 12); g.fill(); g.lineWidth = 5; g.stroke(); g.fillStyle = '#1f2d4f'; g.font = '40px Archivo'; g.fillText(role, 0, 58); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) {
    chip(g, f, 8, 126, 'CUTTING', '#2a9d8f', 330, 74, -0.03);
    if (st.tin) { const t = st.tin.p, p = proj(t[0] + 0.07, t[1] + 0.04, t[2] + 0.13); callout(g, f, 40, 126, p, 'OFFICE GIFT EXCHANGE', { dx: 400, dy: -300, size: 40, accent: '#2f8a4c' }); }
  }
  if (st.shot === 3) timestamp(g, f, [[222, 297, 'MINUTE 40']], 190);
  if (st.shot === 4) nameCard(g, f, 334, 398, 'OFFICER REYES', 'PARKING ENFORCEMENT');
  if (st.shot === 61 && f >= PHONE.f0 && f <= PHONE.f1 + 12) {
    const up = easeOut((f - PHONE.f0) / 12), down = smooth((f - PHONE.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
    const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
    o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
    o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, PHONE); o.restore();
    g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
  if (st.shot === 9 && st.tin) { const t = st.tin.p, p = proj(t[0], t[1] + 0.04, t[2]); stamp(g, f, 986, 1019, p.x + 20, p.y - 10, 'IMPOUNDED', { size: 58, fill: '#ffffff', box: '#c8102e', rot: -0.12, lw: 10 }); }
  captions(g, f);
}
