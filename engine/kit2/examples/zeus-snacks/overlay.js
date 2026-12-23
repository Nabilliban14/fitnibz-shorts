import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { COL, BOWL_Y } from './world.js';
import { ZAP, ZX9, ZZ9, BAGP } from './story.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 22): Lindsay Organic Pitted Greek Kalamata Olives, 6 oz (H-E-B 15918544) — 35 cal, tagged mediterranean;
// Triscuit Organic Thin Crisps Original, 6.5 oz (H-E-B 2242359) — 130 cal, 3 g protein, 0 g sugar, tagged mediterranean.
// Cheetos Puffs party size (H-E-B) — 160 cal, 2 g protein (the "ambrosia"; shown as a plain PUFFS bag, no brand art).
const PHONE = {
  f0: 506, f1: 782, time: '9:41', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 540, screen: 'chat' }],
  taps: [{ f: 536, id: 'nav:Chat' }, { f: 590, id: 'input' }, { f: 668, id: 'send' }, { f: 752, id: 'card:Lindsay Kalamata Olives' }],
  products: [{ name: 'Cheese Puffs', kind: 'puffs', a: '160 cal', b: '2g protein' }, { name: 'Lindsay Kalamata Olives', kind: 'olives', a: '35 cal', b: 'Mediterranean' }],
  chat: { greeting: 'Hi Zeus! What are you shopping for?', typeA: 598, typeB: 660, text: 'What does a Greek mortal snack on?', sendF: 670, replyF: 688, hiF: 704,
    reply: 'Two Mediterranean picks to try:',
    cards: [
      { name: 'Lindsay Kalamata Olives', kind: 'olives', sub: '35 cal · Mediterranean' },
      { name: 'Triscuit Thin Crisps', kind: 'triscuit', sub: '130 cal · Mediterranean' },
    ] },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** lightning bolt from p to q: a jagged yellow zigzag with a dark outline (fixed shape, no per-frame jitter) */
function bolt(g, f, p, q) {
  const n = 7, pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n, j = i === 0 || i === n ? 0 : (i % 2 ? 1 : -1) * 26; const nx = -(q.y - p.y), ny = q.x - p.x, l = Math.hypot(nx, ny) || 1; pts.push([p.x + (q.x - p.x) * t + nx / l * j, p.y + (q.y - p.y) * t + ny / l * j]); }
  const k = clamp01((f - ZAP + 3) / 4), shown = Math.max(1, Math.round(n * k));
  g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
  for (const [w, c] of [[26, PLUM], [14, '#ffe14a'], [5, '#ffffff']]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.slice(0, shown + 1).forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); }
  g.restore();
}
/** label that fades/scales in place (never slides through the frame edge); auto-shrinks to keep >= 60 px side margins */
function label(g, f, f0, f1, text, bg, y = 320, size = 80, rot = -0.04, fg = '#ffffff') { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), sc = 0.92 + 0.08 * easeOut((f - f0) / 6);
  g.save(); g.font = `${size}px Archivo`; let w = g.measureText(text).width + 90; const fit = Math.min(1, (W - 140) / w);
  g.globalAlpha = a; g.translate(W / 2, y); g.rotate(rot); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.5); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 12; g.lineJoin = 'round'; g.strokeText(text, 0, 5); g.fillStyle = fg; g.fillText(text, 0, 5); g.restore(); }
/** phone overlay docked top-left at 0.62 scale (clear of every face); drawn whole to an offscreen canvas and composited with ONE alpha so every element fades together */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = 0.56;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(56 - 220 * s, 60 - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) label(g, f, 4, 56, 'MOUNT OLYMPUS', '#2f6fb3', 300, 84);
  if (st.shot === 2) label(g, f, 140, 174, 'GOAL: EAT MEDITERRANEAN', '#2f7d5b', 320, 72);
  if (st.shot === 3) label(g, f, 188, 238, 'THE MORTALS', '#2f6fb3', 320, 72);
  if (st.shot === 4) { label(g, f, 250, 290, 'SMALL PROBLEM', '#e8483f', 320, 72); callout(g, f, 300, 404, proj(BAGP[0], BAGP[1] + 0.56, BAGP[2]), 'AMBROSIA?', { dx: 60, dy: -400, accent: '#ff8a1a', size: 56 }); }
  if (st.shot === 5) label(g, f, 430, 500, 'HERA', '#2f6fb3', 320, 72);
  if (st.shot === 6) phoneDocked(g, f);
  if (st.shot === 7) label(g, f, 815, 850, 'SHAKEN.', '#2a1630', 320, 96, -0.05, '#ffd84a');
  if (st.shot === 8) label(g, f, 862, 920, 'OLIVES + CRACKERS', '#2f7d5b', 320, 72);
  if (st.shot === 9) {
    if (st.zap) bolt(g, f, proj(ZX9 - 0.46, 1.86, ZZ9 + 0.06), proj(COL[0] + 0.05, BOWL_Y + 0.46, COL[1]));
    if (f >= ZAP + 6) { const p = proj(COL[0], BOWL_Y + 0.7, COL[1]); for (let i = 0; i < 6; i++) { const t = ((f - ZAP) * 0.04 + i / 6) % 1; g.save(); g.globalAlpha = Math.sin(Math.PI * t) * 0.9; sparkle(g, p.x + 110 * Math.cos(i * 1.05), p.y - 40 + 110 * Math.sin(i * 1.05), 14 + 16 * Math.sin(Math.PI * t), i % 2 ? '#fff3b0' : '#ffffff'); g.restore(); } }
    label(g, f, 1022, 1068, 'OLYMPIC FLAME', '#e8483f', 260, 84, -0.04, '#ffd84a');
  }
  captions(g, f);
}
