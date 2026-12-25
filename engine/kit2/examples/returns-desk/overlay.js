import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady as fr, setWords, captions, timestamp, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { QX, QZ, GX, GZ, HOLD } from './story.js';
import { SIGN5 } from './world.js';
import { packCenters, TOWER } from './art.js';
export { setWords };
const HEB = img('assets/heb.png');
export const fontsReady = Promise.all([fr, new Promise((r) => { if (HEB.complete) r(); else { HEB.onload = r; HEB.onerror = r; } })]);
// It's Jerky Y'all Plant-Based Jerky, Black Pepper & Sea Salt: 140 cal, 7 g protein, 0.5 g sugar per serving; SoCo H-E-B, Aisle 5, B18, $7.98.
const IJ = "It's Jerky Y'all";
const PHONE = {
  f0: 548, f1: 798, time: '11:12', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 562, screen: 'chat' }],
  taps: [{ f: 558, id: 'nav:Chat' }, { f: 565, id: 'input' }, { f: 594, id: 'send' }, { f: 722, id: 'card:' + IJ }],
  products: [],
  chat: { greeting: 'Hi Lila! What are you shopping for?', typeA: 567, typeB: 592, text: "Jerky with no meat? I'm vegetarian", sendF: 596, replyF: 620, hiF: 690,
    reply: 'Try this plant-based jerky:',
    cards: [{ name: IJ, kind: 'itsjerky', sub: 'Plant-based · 140 cal · 7g protein', price: '$7.98' }] },
  steps: [{ f: 726, sheet: true }, { f: 738, verdict: true }],
  detail: { name: IJ, kind: 'itsjerky', sub: 'Plant-Based Jerky', extra: 'Black Pepper & Sea Salt · 140 cal · 7g protein', verdict: 'A good fit for you',
    store: { name: 'SoCo H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$7.98', aisle: 'Aisle 5, B18', hiF: 765 } },
};
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
export const DOCK = { s: 0.62, x: 600, y: 600 };
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = DOCK.s;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(DOCK.x - 220 * s, DOCK.y - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = 0, cx = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(cx, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** leaf icon chip: "Vegetarian · 6 years" */
function vegChip(g, f, f0, f1, y) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = '54px Archivo'; g.textBaseline = 'middle'; const t = 'VEGETARIAN · 6 YEARS', tw = g.measureText(t).width, w = tw + 170;
  g.fillStyle = '#2f9d5a'; rr(g, -w / 2, -54, w, 108, 54); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.save(); g.translate(-w / 2 + 62, 2); g.rotate(-0.6); g.fillStyle = '#c8f2a8'; g.beginPath(); g.ellipse(0, 0, 17, 30, 0, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); g.beginPath(); g.moveTo(0, -24); g.lineTo(0, 26); g.stroke(); g.restore();
  g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(t, -w / 2 + 110, 5); g.restore(); }
/** shot 2: each BEEF pack gets a pop ring + number, in order */
function packPops(g, f, st, proj) { const P = packCenters(); const c = st.actors.find((a) => a.id === 'lila'); if (!c) return;
  const cy = HOLD[1] + TOWER.h * 0.08;
  P.forEach(([dx, dy], i) => { const f0 = 182 + i * 4; if (f < f0) return; const p = proj(c.x + dx, cy + dy, c.z), k = backOut((f - f0) / 6, 2), out = clamp01((249 - f) / 5);
    g.save(); g.globalAlpha = out; g.translate(p.x, p.y); g.scale(k, k); g.lineWidth = 7; g.strokeStyle = '#ffd84a'; g.beginPath(); g.arc(0, 0, 54, 0, 7); g.stroke();
    g.fillStyle = '#e8483f'; g.beginPath(); g.arc(40, -40, 22, 0, 7); g.fill(); g.lineWidth = 4; g.strokeStyle = PLUM; g.stroke();
    g.fillStyle = '#fff'; g.font = '26px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 40, -38); g.restore(); }); }
/** shot 6: highlight the AISLE 5 sign behind her ("right here") */
function aisleHi(g, f, proj) { if (f < 768 || f > 815) return; const a = clamp01((f - 768) / 5) * clamp01((815 - f) / 4), k = backOut((f - 768) / 7, 2);
  const p = proj(SIGN5.x, SIGN5.y - SIGN5.h / 2, SIGN5.z), bob = 8 * Math.sin(f * 0.5), y0 = p.y + 22 + bob;
  g.save(); g.globalAlpha = a; g.translate(p.x, y0); g.scale(k, k); g.fillStyle = '#ffd84a'; g.strokeStyle = PLUM; g.lineWidth = 7;
  g.beginPath(); g.moveTo(0, 0); g.lineTo(34, 42); g.lineTo(13, 42); g.lineTo(13, 86); g.lineTo(-13, 86); g.lineTo(-13, 42); g.lineTo(-34, 42); g.closePath(); g.fill(); g.stroke(); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { vegChip(g, f, 8, 96, 1580); if (f >= 104) { const c = st.actors[0]; callout(g, f, 104, 172, proj(c.x + 0.16, 1.2, c.z), 'FROM: HER UNCLE', { dx: 250, dy: 230, size: 46 }); } }
  if (st.shot === 2) { packPops(g, f, st, proj); chip(g, f, 182, 249, '9 FLAVORS', '#3b3f52', 250, 60); if (f >= 217) stamp(g, f, 217, 249, W / 2, 1600, 'ALL BEEF', { size: 120, fill: '#e8483f' }); }
  if (st.shot === 3) timestamp(g, f, [[254, 338, 'DEC 26', 'RETURNS DESK']], 1560);
  if (st.shot === 5) chip(g, f, 456, 522, 'STORE CREDIT: $24.00', '#2a9d8f', 1580, 58);
  if (st.shot === 6) { phoneDocked(g, f); aisleHi(g, f, proj); }
  if (st.shot === 7) chip(g, f, 922, 991, 'GIFT FROM: LILA', '#2f9d5a', 1580, 58);
  if (!globalThis.__noCaptions) captions(g, f);
}
