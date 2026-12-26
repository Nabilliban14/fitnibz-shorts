import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { DX, DZ, BX, BZ, TX, TZ } from './story.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Filters → Health: Menopause → Sort by: Protein → Pure Protein Chocolate Mint Cookie bar (180 cal, 19 g protein, 2 g sugar; menopause_friendly in the DB)
const PP = 'Pure Protein Mint Cookie';
const PHONE = {
  f0: 528, f1: 835, time: '6:12', sortBar: true, health: ['Menopause', 'Sleep', 'Bones', 'Heart', 'Weight Loss', 'Gut'],
  steps: [{ f: 556, filters: true, tab: 'Macros' }, { f: 580, tab: 'Health' }, { f: 604, sel: 'health:Menopause' }, { f: 620, filters: false }, { f: 644, sort: 'Protein' },
    { f: 676, hi: PP }, { f: 694, sheet: true }, { f: 708, verdict: true }],
  taps: [{ f: 554, id: 'filters' }, { f: 578, id: 'tab:Health' }, { f: 602, id: 'health:Menopause' }, { f: 618, id: 'done' }, { f: 642, id: 'sort:Protein' }, { f: 690, id: 'row:' + PP }],
  products: [
    { name: 'Chips Ahoy! Chewy', kind: 'ahoy', a: '1g protein', b: '140 cal', protein: 1, fails: ['health:Menopause'] },
    { name: 'Whisps Cheddar Crisps', kind: 'whisps', a: '10g protein', b: '150 cal', protein: 10 },
    { name: PP, kind: 'ppmint', a: '19g protein', b: '180 cal', protein: 19 },
    { name: 'Glazed Honey Bun', kind: 'cake', a: '3g protein', b: '230 cal', protein: 3, fails: ['health:Menopause'] },
  ],
  detail: { name: PP, kind: 'ppmint', sub: '180 cal · 19g protein · 2g sugar', extra: 'Health: Menopause ✓', verdict: 'Meets every filter' },
};
export const PH = { cx: 330, top: 96, s: 0.78 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** MYTH / FACT card: coloured tag + a line of text on a white card, top of frame */
function card(g, f, f0, f1, tag, text, myth) { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 8, 1.3)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 250); g.scale(k, k); g.rotate(myth ? -0.025 : 0.02);
  g.fillStyle = '#ffffff'; rr(g, -440, -100, 880, 230, 30); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = myth ? '#d64545' : '#2f9d6a'; rr(g, -150, -150, 300, 96, 48); g.fill(); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '62px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tag, 0, -100);
  g.fillStyle = '#1f2937'; g.font = '50px Archivo'; text.split('\n').forEach((t, i, a) => g.fillText(t, 0, 30 + (i - (a.length - 1) / 2) * 62));
  if (myth && f > f0 + 34) { const x = clamp01((f - f0 - 34) / 6); g.strokeStyle = '#d64545'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-400, 60); g.lineTo(-400 + 800 * x, 0 - 20 * x); g.stroke(); }
  g.restore(); }
function sweat(g, f, p, k, seed = 0, r = 100) { if (k <= 0) return; const sc = Math.min(1, r / 100); for (let i = 0; i < 3; i++) { const t = ((f * 0.04 + i * 0.33 + seed) % 1), x = p.x + [-1.35, 1.35, 1.5][i] * r, y = p.y + [-0.2, 0.1, -0.6][i] * r + t * 70 * sc;
  g.save(); g.globalAlpha = k * (1 - t); g.fillStyle = '#4fb3e8'; g.strokeStyle = PLUM; g.lineWidth = 3; g.translate(x, y); g.scale(2.2 * Math.max(0.45, sc), 2.2 * Math.max(0.45, sc)); g.beginPath(); g.moveTo(0, -22); g.quadraticCurveTo(13, 0, 0, 10); g.quadraticCurveTo(-13, 0, 0, -22); g.fill(); g.stroke(); g.restore(); } }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 8, 142, 'MENOPAUSE', '#8f6ee0', 200, 70);
  if (st.shot === 2) card(g, f, 150, 243, 'MYTH', '"Skip snacks, you\'ll\nfeel lighter."', true);
  if (st.shot === 3) { card(g, f, 248, 357, 'FACT', 'Hangry by\ndownward dog.', false); }
  if (st.shot === 4) card(g, f, 362, 432, 'MYTH', '"It\'s all in\nyour head."', true);
  if (st.shot === 5) card(g, f, 437, 520, 'FACT', 'Her head\nis a sauna.', false);
  const hr = (x, z) => { const a = proj(x, 1.66, z), b = proj(x + 0.2, 1.66, z); return [a, Math.abs(b.x - a.x)]; };
  if (st.sweat) { const [d, r] = hr(DX, DZ); if (st.shot !== 6) sweat(g, f, d, st.sweat, 0, r);
    if (st.sweatAll) { const [b, rb] = hr(BX, BZ), [t, rt] = hr(TX, TZ); sweat(g, f, b, 1, 0.5, rb); sweat(g, f, t, 1, 0.2, rt); } }
  if (st.shot === 6) phone(g, f, PHONE);
  if (st.shot === 7) chip(g, f, 850, 956, 'FINAL FACT', '#2f9d6a', 230, 70);
  if (st.shot === 8) stamp(g, f, 962, 1004, W / 2, 1150, 'IT WAS HOT YOGA', { size: 76, fill: '#ffd84a', rot: -0.06 });
  captions(g, f);
}
