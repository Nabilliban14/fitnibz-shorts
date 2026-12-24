import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady as fr, setWords, captions, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { DX, DZ, OX, OZ } from './story.js';
export { setWords };
const HEB = img('assets/heb.png');
export const fontsReady = Promise.all([fr, new Promise((r) => { if (HEB.complete) r(); else { HEB.onload = r; HEB.onerror = r; } })]);
// Chobani Zero Sugar Strawberry Cheesecake (5.3 oz cup): 60 cal, 12 g protein (numbers given in the brief).
const PHONE = {
  f0: 552, f1: 786, time: '10:46', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 567, screen: 'chat' }],
  taps: [{ f: 563, id: 'nav:Chat' }, { f: 571, id: 'input' }, { f: 603, id: 'send' }, { f: 742, id: 'card:Chobani Zero Sugar' }],
  products: [],
  chat: { greeting: 'Hi Omar! What are you shopping for?', typeA: 573, typeB: 600, text: 'Something like cheesecake, but with protein?', sendF: 604, replyF: 624, hiF: 668,
    reply: 'Try this one. Cheesecake flavor, high protein:',
    cards: [{ name: 'Chobani Zero Sugar', kind: 'chobstraw', sub: 'Strawberry Cheesecake', sub2: '60 cal · 12g protein' }] },
  steps: [{ f: 745, sheet: true }, { f: 757, verdict: true }],
  detail: { name: 'Chobani Zero Sugar', kind: 'chobstraw', sub: 'Strawberry Cheesecake', extra: '60 cal · 12g protein', verdict: 'A good fit for you',
    store: { name: 'H-E-B', logo: HEB, addr: 'In stock', aisle: 'In Dairy', dist: '', price: '' } },
};
/** phone overlay docked on the right at 0.62 scale (clear of Omar's face); drawn whole offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
export const DOCK = { s: 0.62, x: 618, y: 190 };
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = DOCK.s;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(DOCK.x - 220 * s, DOCK.y - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
/** stopwatch chip: "alone with the cheesecake" timer counting up to 6:00 */
function timer(g, f, f0, f1, fHit) { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), secs = Math.min(360, 352 + Math.floor((f - f0) / ((fHit - f0) / 8))), hit = f >= fHit;
  const txt = Math.floor(secs / 60) + ':' + String(secs % 60).padStart(2, '0'), sc = hit ? 1 + 0.12 * Math.max(0, 1 - (f - fHit) / 6) : 1;
  g.save(); g.globalAlpha = a; g.translate(W / 2, 360); g.scale(sc, sc); g.font = '76px Archivo'; const tw = g.measureText(txt).width, bw = tw + 150;
  g.fillStyle = hit ? '#e8483f' : 'rgba(18,11,20,0.82)'; rr(g, -bw / 2, -54, bw, 108, 30); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  // stopwatch icon
  const ix = -bw / 2 + 56; g.strokeStyle = '#ffffff'; g.fillStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.arc(ix, 6, 24, 0, 7); g.stroke();
  g.fillRect(ix - 7, -30, 14, 8); g.beginPath(); g.moveTo(ix, 6); g.lineTo(ix + 10 * Math.sin(f * 0.4), 6 - 14 * Math.cos(f * 0.4)); g.stroke();
  g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(txt, ix + 42, 6); g.restore(); }
/** sound waves out of the megaphone bell toward Dana (stop well short of her face) */
const TALK = [[295, 311], [318, 377], [381, 421]];
function waves(g, f, st, proj) { if (!st.bell || !TALK.some(([a, b]) => f >= a && f <= b + 8)) return;
  const p = proj(...st.bell.p), q = proj(...st.bell.to), dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy), th = Math.atan2(dy, dx);
  for (let i = 0; i < 3; i++) { const ph = ((f * 0.06 + i / 3) % 1), r = 30 + ph * d * 0.42, al = (0.45 + 0.55 * (1 - ph)) * (TALK.some(([a, b]) => f >= a && f <= b) ? 1 : clamp01(1 - (f - 421) / 8));
    g.save(); g.globalAlpha = al; g.lineCap = 'round';
    g.strokeStyle = PLUM; g.lineWidth = 17; g.beginPath(); g.arc(p.x, p.y, r, th - 0.55, th + 0.55); g.stroke();
    g.strokeStyle = '#fff7d6'; g.lineWidth = 9; g.beginPath(); g.arc(p.x, p.y, r, th - 0.55, th + 0.55); g.stroke(); g.restore(); } }
/** Dana's list of demands: a speech bubble beside her head (never over it) */
function demands(g, f, st, proj) { if (f < 462 || f > 545) return;
  const a = clamp01((f - 462) / 6) * clamp01((545 - f) / 5), k = backOut((f - 462) / 8, 1.6);
  const head = proj(DX, 1.62, DZ), bw = 430, bh = 290, x0 = 64, y0 = 120;
  g.save(); g.globalAlpha = a; g.translate(x0 + bw / 2, y0 + bh / 2); g.scale(k, k); g.translate(-(x0 + bw / 2), -(y0 + bh / 2));
  g.fillStyle = '#fffdf3'; g.strokeStyle = PLUM; g.lineWidth = 8; rr(g, x0, y0, bw, bh, 34); g.fill(); g.stroke();
  // tail toward her head
  g.beginPath(); g.moveTo(x0 + bw - 70, y0 + bh - 4); g.lineTo(Math.min(head.x - 40, x0 + bw + 40), Math.min(proj(DX, 1.9, DZ).y - 18, y0 + bh + 90)); g.lineTo(x0 + bw - 140, y0 + bh - 4); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#fffdf3'; g.fillRect(x0 + bw - 146, y0 + bh - 14, 82, 12);
  g.textAlign = 'left'; g.textBaseline = 'middle';
  g.fillStyle = '#e8483f'; g.font = '62px Archivo'; g.fillText('DEMANDS:', x0 + 34, y0 + 62);
  g.fillStyle = PLUM; g.font = '800 54px Manrope';
  if (f >= 474) { g.globalAlpha = a * clamp01((f - 474) / 5); g.fillText('1. cheesecake', x0 + 34, y0 + 150); }
  if (f >= 514) { g.globalAlpha = a * clamp01((f - 514) / 5); g.fillText('2. protein', x0 + 34, y0 + 230); }
  g.restore(); }
/** the deal: H-E-B (real logo) · 9:00 AM */
function deal(g, f, f0, f1, fTime) { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), k = backOut((f - f0) / 8, 1.6), bw = 640, bh = 250, x0 = W / 2 - bw / 2, y0 = 230;
  g.save(); g.globalAlpha = a; g.translate(W / 2, y0 + bh / 2); g.scale(k, k); g.rotate(-0.03); g.translate(-W / 2, -(y0 + bh / 2));
  g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 10; rr(g, x0, y0, bw, bh, 36); g.fill(); g.stroke();
  g.fillStyle = '#2a9d8f'; rr(g, x0, y0, bw, 78, 36); g.fill(); g.fillRect(x0, y0 + 40, bw, 38); g.lineWidth = 10; rr(g, x0, y0, bw, bh, 36); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '56px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('THE DEAL', W / 2, y0 + 42);
  const lh = 92, lw = lh * (HEB.naturalWidth || 500) / (HEB.naturalHeight || 174), tx = '9:00 AM'; g.font = '74px Archivo'; const tw = g.measureText(tx).width, tot = lw + 40 + tw, lx = W / 2 - tot / 2;
  if (HEB.naturalWidth) g.drawImage(HEB, lx, y0 + 116, lw, lh);
  if (f >= fTime) { g.globalAlpha = a * clamp01((f - fTime) / 4); g.fillStyle = PLUM; g.textAlign = 'left'; g.fillText(tx, lx + lw + 40, y0 + 166); }
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { timestamp(g, f, [[6, 228, '10:45 PM', 'DEC 25']], 150); timer(g, f, 130, 228, 189); }
  if (st.shot === 3) waves(g, f, st, proj);
  if (st.shot === 4) demands(g, f, st, proj);
  if (st.shot === 5) phoneDocked(g, f);
  if (st.shot === 6) deal(g, f, 803, 849, 817);
  if (!globalThis.__noCaptions) captions(g, f);
}
