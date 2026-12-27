import { clamp01, backOut, easeOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady as fr, setWords, captions, stamp, callout, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { CHIPS, SALSA0, TOP } from './world.js';
export { setWords };
const HEB = img('assets/heb.png');
export const fontsReady = Promise.all([fr, new Promise((r) => { if (HEB.complete) r(); else { HEB.onload = r; HEB.onerror = r; } })]);
// Nibz chat → Fody Medium Salsa (16 oz jar): 10 cal, Low FODMAP; H-E-B $5.98 (DB product_store_junction, heb 2467011; no aisle listed)
const FD = 'Fody Medium Salsa';
const PHONE = {
  f0: 336, f1: 586, time: '7:42', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 350, screen: 'chat' }],
  taps: [{ f: 345, id: 'nav:Chat' }, { f: 356, id: 'input' }, { f: 437, id: 'send' }, { f: 518, id: 'card:' + FD }],
  products: [],
  chat: { greeting: 'Hi Nadia! What are you shopping for?', typeA: 362, typeB: 432, text: 'Salsa without onion or garlic?', sendF: 439, replyF: 452, hiF: 470,
    reply: 'This one skips both. Low FODMAP:',
    cards: [{ name: FD, kind: 'fody', sub: '10 cal · Low FODMAP', price: '$5.98' }] },
  steps: [{ f: 522, sheet: true }, { f: 534, verdict: true }],
  detail: { name: FD, kind: 'fody', sub: '16 oz jar · 10 cal', extra: 'Dietary: Low FODMAP ✓', verdict: 'A good fit for you',
    store: { name: 'H-E-B', logo: HEB, addr: 'In stock', aisle: '', dist: '', price: '$5.98' } },
};
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
export const DOCK = { s: 0.66, x: 600, y: 200 };
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = DOCK.s;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(DOCK.x - 220 * s, DOCK.y - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 210, size = 66, rot = -0.03, logo = null, tail = '') { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const lw = logo ? size * 2.6 : 0, tw = g.measureText(text).width, tw2 = tail ? g.measureText(tail).width + 24 : 0, w = tw + 80 + lw + tw2 + (logo ? 24 : 0);
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  let x = -w / 2 + 40; g.fillStyle = '#fff'; g.textAlign = 'left'; g.fillText(text, x, 5); x += tw + 24;
  if (logo) { g.fillStyle = '#ffffff'; rr(g, x - 8, -size * 0.55, lw, size * 1.1, 14); g.fill(); g.drawImage(logo, x, -size * 0.45, lw - 16, (lw - 16) * 174 / 500); x += lw + 16; }
  if (tail) { g.fillStyle = '#fff'; g.fillText(tail, x, 5); }
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 10, 135, 'TACO NIGHT', '#e8833a', 200, 62); chip(g, f, 104, 135, 'ROSE CEREMONY', '#c0405a', 330, 62, 0.02); }
  if (st.shot === 2) { const p = proj(CHIPS.x, TOP + 0.3, CHIPS.z); stamp(g, f, 177, 193, Math.max(620, Math.min(W - 260, p.x + 80)), p.y - 260, 'SAFE', { fill: '#7ee08a', size: 120 }); }
  if (st.shot === 3) callout(g, f, 240, 275, proj(SALSA0[0], TOP + 0.19, SALSA0[2]), 'onion + garlic', { dy: -330, accent: '#e8483f' });
  if (st.shot === 5) phoneDocked(g, f);
  if (st.shot === 6) chip(g, f, 598, 660, 'AFTER ONE', '#3b3f52', 200, 58, -0.03, HEB, 'RUN');
  if (st.shot === 7 && f >= 726) { const p = proj(CHIPS.x, TOP + 0.2, CHIPS.z), k = clamp01((f - 726) / 6) * clamp01((744 - f) / 5);
    g.save(); g.globalAlpha = k; for (let i = 0; i < 5; i++) { const a = i * 1.26 + f * 0.05, r = 110 + 20 * Math.sin(f * 0.3 + i); sparkle(g, p.x + r * Math.cos(a), p.y - 40 + 0.6 * r * Math.sin(a), 26 + 10 * ((i + Math.floor(f / 4)) % 2)); } g.restore(); }
  if (st.shot === 8) stamp(g, f, 783, 804, W / 2, 300, 'NO DRAMA', { fill: '#ffd84a', size: 100, box: '#c0405a' });
  if (!globalThis.__noCaptions) captions(g, f);
}
