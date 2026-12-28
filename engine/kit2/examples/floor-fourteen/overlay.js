// Fourteen Floors of Donuts — overlays: CUTTING chip, vanilla smell lines, the Fitnibz phone (Nibz chat, one layer), Greg's Nibz chip, captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, ICON, rr, fontsReady as uiFonts, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Chat tab → Nibz ("Talk to Nibz about groceries") → "A donut that fits my cut?" → Legendary Protein Donuts (160 cal, 20 g protein)
const LPD = 'Legendary Protein Donuts';
const PHONE = {
  f0: 334, f1: 558, time: '5:02', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 352, screen: 'chat' }],
  taps: [{ f: 348, id: 'nav:Chat' }, { f: 358, id: 'input' }, { f: 392, id: 'send' }, { f: 494, id: 'card:' + LPD }],
  steps: [{ f: 498, sheet: true }, { f: 520, verdict: true }],
  products: [{ name: 'Glazed Donut', kind: 'lpdonut', a: '240 cal', b: '3g protein' }, { name: 'Chocolate Frosted Donut', kind: 'lpdonut', a: '270 cal', b: '3g protein' }],
  chat: { greeting: 'Hi Dana! What are you shopping for?', typeA: 362, typeB: 388, text: 'A donut that fits my cut?', sendF: 394, replyF: 426,
    reply: 'This one fits your cut:', hiF: 494, cards: [{ name: LPD, kind: 'lpdonut', sub: '160 cal · 20g protein' }] },
  detail: { name: LPD, kind: 'lpdonut', sub: '160 cal · 20g protein', extra: 'Vanilla Glazed · 1 donut', verdict: 'A good fit for you' },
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
/** wavy "smell" lines drifting from the box toward a point (stop short of the face) */
function smell(g, f, f0, f1, a, b) { if (f < f0 || f > f1) return; const k = clamp01((f - f0) / 10) * clamp01((f1 - f) / 8);
  g.save(); g.globalAlpha = k; g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const off = (i - 1) * 34, ph = f * 0.25 + i * 2;
    const L = Math.hypot(b.x - a.x, b.y - a.y), nx = -(b.y - a.y) / L, ny = (b.x - a.x) / L;
    g.beginPath(); for (let t = 0; t <= 1.001; t += 0.04) { const w = off * (1 - t * 0.7) + 22 * Math.sin(ph + t * 11), x = a.x + (b.x - a.x) * t + nx * w, y = a.y + (b.y - a.y) * t + ny * w; if (t === 0) g.moveTo(x, y); else g.lineTo(x, y); }
    g.lineWidth = 14; g.strokeStyle = 'rgba(42,22,48,0.55)'; g.stroke(); g.lineWidth = 7; g.strokeStyle = '#fff6e0'; g.stroke(); }
  g.restore(); }
/** small Nibz chat chip: what Greg asked */
function nibzChip(g, f, f0, f1, x, y, text) { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 7, 1.6)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.font = '700 36px Manrope'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 150, h = 104;
  g.fillStyle = '#ffffff'; g.strokeStyle = '#ea580c'; g.lineWidth = 6; rr(g, -w / 2, -h / 2, w, h, 30); g.fill(); g.stroke();
  g.drawImage(ICON, -w / 2 + 22, -34, 68, 68); g.fillStyle = '#431407'; g.textAlign = 'left'; g.fillText(text, -w / 2 + 110, 3);
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 10, 132, 'CUTTING', '#2a9d8f', 175, 66);
  if (st.shot === 2 && st.box) { const a = proj(st.box.p[0], st.box.p[1] + 0.16, st.box.p[2]), d = st.actors.find((x) => x.id === 'dana'), m = proj(d.x, 1.5, d.z); smell(g, f, 168, 214, a, { x: a.x + (m.x - a.x) * 0.72, y: a.y + (m.y - a.y) * 0.72 }); }
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 9) nibzChip(g, f, 866, 910, W / 2, 1610, 'Greg: Birthday donuts that fit her cut?');
  captions(g, f);
}
