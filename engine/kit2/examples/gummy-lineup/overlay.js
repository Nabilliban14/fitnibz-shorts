// The Gummy Bears Did It — overlays: lineup spotlight, chips, the Sergeant's speech bubble, DAIRY-FREE / CLEAN / BOOKED stamps,
// GELATIN callout, the Fitnibz phone (one layer), captions.
import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp, callout, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
export const fontsReady = uiFonts;
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Filters → Tags → Dietary: Vegan → search "gummies" → Annie's Bunny Fruit Snacks (vegan in the Fitnibz DB; 70 cal as voiced) → "Meets every filter"
const ANNIE = "Annie's Bunny Fruit Snacks";
export const PHONE = {
  f0: 700, f1: 975, time: '9:05', sortBar: false, nav: true, navActive: 'Search',
  allergens: ['Dairy', 'Eggs', 'Peanuts', 'Tree Nuts', 'Soy', 'Wheat'],
  dietary: ['Halal', 'Vegan', 'Vegetarian', 'Pescatarian', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo'],
  search: { a: 810, b: 830, text: 'gummies' },
  steps: [{ f: 716, filters: true, tab: 'Macros' }, { f: 746, tab: 'Tags' }, { f: 783, sel: 'diet:Vegan' }, { f: 799, filters: false },
    { f: 836, sel: 'q:gummies' }, { f: 850, hi: ANNIE }, { f: 864, sheet: true }, { f: 948, verdict: true }],
  taps: [{ f: 714, id: 'filters' }, { f: 744, id: 'tab:Tags' }, { f: 781, id: 'diet:Vegan' }, { f: 797, id: 'done' }, { f: 806, id: 'search' }, { f: 860, id: 'row:' + ANNIE }],
  products: [
    { name: 'Classic Gummy Bears', kind: 'gummyb', a: '100 cal', b: 'Contains gelatin', fails: ['diet:Vegan'] },
    { name: 'Dark Chocolate Bar', kind: 'darkchoc', a: '170 cal', b: 'Dairy-free', fails: ['q:gummies'] },
    { name: 'Sour Gummy Worms', kind: 'gworm', a: '110 cal', b: 'Contains gelatin', fails: ['diet:Vegan'] },
    { name: 'Trail Mix', kind: 'trailv', a: '150 cal', b: '5g protein', fails: ['q:gummies'] },
    { name: ANNIE, kind: 'bunnyfs', a: '70 cal', b: '0g gelatin', from: 838 },
  ],
  detail: { name: ANNIE, kind: 'bunnyfs', sub: '70 cal · 0g gelatin', extra: 'Vegan · per pouch', verdict: 'Meets every filter' },
};
export const PH = { cx: 330, top: 110, s: 0.76 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800) + 6 * Math.sin(f / 30 * 2.2)); drawPhone(o, f, P); // gentle hand-held bob o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, cx = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(cx, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function bubble(g, f, f0, f1, x, y, lines, tx, ty, size = 56) { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 7, 1.6)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 80, h = lines.length * size * 1.2 + 50;
  g.translate(x, y); g.scale(k, k);
  g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 9;
  g.beginPath(); g.moveTo(-30, h / 2 - 6); g.lineTo((tx - x) / k, (ty - y) / k); g.lineTo(30, h / 2 - 6); g.closePath(); g.fill(); g.stroke();
  rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-26, h / 2 - 4); g.lineTo(26, h / 2 - 4); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.stroke();
  g.fillStyle = '#1f2937'; lines.forEach((l, i) => g.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.2 + 4));
  g.restore(); }
/** label pill below the suspect with a leader line up to a point on it (dot + line + pill) */
function tag(g, f, f0, f1, p, text, bx, by, size = 70) { const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 60, h = size * 1.5;
  g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (bx - p.x) * k, p.y + (by - h / 2 - p.y) * k); g.stroke();
  g.fillStyle = '#e8483f'; g.beginPath(); g.arc(p.x, p.y, 13, 0, 7); g.fill(); g.lineWidth = 5; g.stroke();
  g.translate(bx, by); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#d63a3a'; g.fillText(text, 0, 4); g.restore(); }
/** lineup spotlight: the room dims (max 28% so the edges stay light), a soft pool around the suspect */
function spotlight(g, st, proj) { if (!st.spot || st.spot.k <= 0) return; const p = proj(...st.spot.at), k = st.spot.k;
  const gr = g.createRadialGradient(p.x, p.y, 120, p.x, p.y, 620); gr.addColorStop(0, 'rgba(10,12,24,0)'); gr.addColorStop(1, `rgba(10,12,24,${0.28 * k})`);
  g.save(); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  spotlight(g, st, proj);
  if (st.shot === 1) chip(g, f, 22, 76, 'VEGAN', '#3f8f4f', 210, 76);
  if (st.shot === 2) chip(g, f, 100, 135, 'ONE IS A FAKE', '#d63a3a', 1640, 70);
  if (st.shot === 4) { const sg = st.actors.find((a) => a.id === 'sarge'), hp = proj(sg.x, 1.84, sg.z);
    bubble(g, f, 258, 320, 560, 300, ["It's always", 'the chocolate.'], hp.x, hp.y); }
  if (st.shot === 5) { stamp(g, f, 350, 412, W / 2, 1610, 'DAIRY-FREE', { size: 84, fill: '#7ddc8a', rot: -0.05 }); stamp(g, f, 382, 412, W / 2, 1770, 'CLEAN', { size: 84, fill: '#ffffff', rot: 0.04 }); }
  if (st.shot === 6 && f >= 518) { const p = proj(0.76, 0.5, -3.13); for (const [dx, dy, r, ph] of [[-250, -200, 34, 0], [250, -240, 28, 2], [-260, 130, 24, 4], [270, 60, 30, 1]]) { const a = clamp01((f - 518 - ph * 2) / 5); if (a > 0) sparkle(g, p.x + dx, p.y + dy, r * a * (0.9 + 0.1 * Math.sin(f * 0.6 + ph))); } }
  if (st.shot === 7) { tag(g, f, 563, 634, proj(0.66, 0.2, -3.13), 'GELATIN', W / 2, 1620); chip(g, f, 592, 634, 'FROM ANIMAL BONES', '#d63a3a', 1780, 52, 0.02); }
  if (st.shot === 9) phone(g, f, PHONE);
  if (st.shot === 10) stamp(g, f, 1010, 1030, W / 2, 1660, 'BOOKED', { size: 120, fill: '#ff6b5e', rot: -0.07 });
  if (st.shot === 11) chip(g, f, 1057, 1080, 'FREE TO GO', '#3f8f4f', 210, 74, 0.03);
  if (st.shot === 12) chip(g, f, 1122, 1139, 'STILL SUSPICIOUS', '#2f3f6b', 210, 64, -0.02);
  if (st.shot === 13) chip(g, f, 1140, 1177, 'STILL SUSPICIOUS', '#2f3f6b', 1650, 60, -0.02);
  if (!(f >= 988 && f < 992)) captions(g, f); // 'zero gelatin.' must not linger over the mugshot cut
}
