import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, ICON, rr, fontsReady, setWords, captions, stamp, banner, callout, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { SPOT, CLOCK } from './world.js';
import { ROBP } from './story.js';
export { fontsReady, setWords };
const NSO = 'attr:No Seed Oils';
const PHONE = { // intel: Filters → Tags → Attributes: No Seed Oils → Boulder Canyon Kettle
  f0: 346, f1: 538, time: '11:48', sortBar: false,
  attributes: ['Sugar-Free', 'No Added Sugar', 'Low Sodium', 'Whole Food', 'No Seed Oils', 'Minimally Processed', 'Anti-Inflammatory'],
  steps: [{ f: 370, filters: true, tab: 'Macros' }, { f: 386, tab: 'Tags' }, { f: 410, sel: NSO }, { f: 434, filters: false },
    { f: 452, hi: 'Boulder Canyon Kettle' }, { f: 478, sheet: true }, { f: 512, verdict: true }],
  taps: [{ f: 368, id: 'filters' }, { f: 384, id: 'tab:Tags' }, { f: 408, id: NSO }, { f: 432, id: 'done' }, { f: 476, id: 'row:Boulder Canyon Kettle' }],
  products: [
    { name: "Lay's Classic", kind: 'lays', a: '160 cal', b: '2g protein', fails: [NSO] },
    { name: 'Boulder Canyon Kettle', kind: 'bcanyon', a: '160 cal', b: 'avocado oil' },
    { name: 'Tostitos Scoops', kind: 'nacho', a: '140 cal', b: '2g protein', fails: [NSO] },
    { name: 'Boulder Canyon Blue Corn', kind: 'bcblue', a: '140 cal', b: 'avocado oil' },
  ],
  detail: { name: 'Boulder Canyon Kettle', kind: 'bcanyon', sub: '160 cal · 3g protein · 0g sugar', extra: 'Cooked in avocado oil', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** heist target marker: dashed blueprint frame around a projected box + red X + tag */
function target(g, f, f0, f1, a, b, text) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 10), out = clamp01((f1 - f) / 5);
  const x0 = Math.min(a.x, b.x), x1 = Math.max(a.x, b.x), y0 = Math.min(a.y, b.y), y1 = Math.max(a.y, b.y), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  g.save(); g.globalAlpha = out;
  g.setLineDash([34, 20]); g.lineDashOffset = -f * 2; g.lineWidth = 12; g.strokeStyle = PLUM; g.strokeRect(x0, y0, x1 - x0, y1 - y0); g.lineWidth = 6; g.strokeStyle = '#7fd3ff'; g.strokeRect(x0, y0, x1 - x0, y1 - y0); g.setLineDash([]);
  const r = 70 * backOut(clamp01((f - f0 - 8) / 8), 2);
  if (r > 1) { g.lineCap = 'round'; for (const [w, c] of [[30, PLUM], [18, '#ff3b3b']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(cx - r, cy - r); g.lineTo(cx + r, cy + r); g.moveTo(cx + r, cy - r); g.lineTo(cx - r, cy + r); g.stroke(); } }
  g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const tw = g.measureText(text).width + 60, ty = Math.max(500, y0 - 70);
  g.translate(cx, ty); g.scale(k, k); g.fillStyle = '#123a5c'; rr(g, -tw / 2, -50, tw, 100, 24); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#ffffff'; g.fillText(text, 0, 5);
  g.restore(); }
/** Zzz rising from a projected head point */
function zzz(g, f, p) { g.save(); g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  for (let i = 0; i < 3; i++) { const t = ((f / 40) + i / 3) % 1, x = p.x + 40 + 70 * t, y = p.y - 40 - 160 * t, s = 0.6 + 0.6 * t;
    g.globalAlpha = Math.sin(Math.PI * t); g.save(); g.translate(x, y); g.scale(s, s); g.lineWidth = 12; g.strokeStyle = PLUM; g.strokeText('Z', 0, 0); g.fillStyle = '#ffffff'; g.fillText('Z', 0, 0); g.restore(); }
  g.restore(); }
/** drawn thumbs-up over the guard's raised hand (skin fist + thumb, plum outline) */
function thumb(g, f, f0, p, skin = '#dba67c') { const k = backOut(clamp01((f - f0) / 7), 2.2); if (k <= 0) return;
  g.save(); g.translate(p.x, p.y); g.scale(k, k); g.rotate(-0.12); g.lineWidth = 9; g.strokeStyle = PLUM; g.fillStyle = skin;
  rr(g, -46, -10, 92, 78, 24); g.fill(); g.stroke(); // fist
  rr(g, -30, -86, 36, 92, 18); g.fill(); g.stroke(); // thumb
  g.lineWidth = 6; for (const y of [12, 32, 50]) { g.beginPath(); g.moveTo(8, y); g.lineTo(40, y); g.stroke(); }
  g.restore(); }
/** little phone-screen bubble with the Fitnibz app icon, leader to the held phone */
function appBubble(g, f, f0, p) { if (f < f0) return; const k = backOut((f - f0) / 8, 2); const bx = Math.max(230, p.x - 80), by = 470;
  g.save(); g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (bx - p.x) * k, p.y + (by + 90 - p.y) * k); g.stroke();
  g.translate(bx, by); g.scale(k, k); g.fillStyle = '#ffffff'; rr(g, -190, -95, 380, 190, 40); g.fill(); g.lineWidth = 8; g.stroke();
  g.drawImage(ICON, -165, -65, 130, 130); g.fillStyle = '#1f2937'; g.font = '56px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('Fitnibz', -22, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) banner(g, f, 4, 64, 'SEED-OIL-FREE', { y: 330, size: 92, bg: '#2f7a3a' });
  if (st.shot === 2) { banner(g, f, 69, 145, 'OPERATION: AVOCADO OIL', { y: 300, size: 70, bg: '#2a2f45', fill: '#a8e063' });
    target(g, f, 82, 145, proj(2.1, 2.1, -2.85), proj(3.5, 0.0, -2.85), 'TARGET: PANTRY'); }
  if (st.shot === 3 && f >= 212) callout(g, f, 212, 286, proj(SPOT[0], SPOT[1] + 0.3, SPOT[2] + 0.05), 'CANOLA + SUNFLOWER OIL', { dx: 0, dy: -330, size: 50, accent: '#e8483f' });
  if (st.shot === 3) chip(g, f, 150, 205, 'THE PROBLEM', '#d64545');
  if (st.shot === 4) { chip(g, f, 290, 340, 'STEP ONE: INTEL', '#2a2f45'); drawPhone(g, f, PHONE); }
  if (st.shot === 5) chip(g, f, 556, 616, 'STEP TWO: THE SWAP', '#2f7a3a');
  if (st.shot === 6) { timestamp(g, f, [[619, 700, '12:00', 'AM']], 230); zzz(g, f, proj(ROBP[0], 1.5, ROBP[1])); }
  if (st.shot === 7) { if (f >= 701 && f < 728) chip(g, f, 701, 727, 'BAGS OUT', '#d64545', 330, 70); if (f >= 729 && f < 757) chip(g, f, 729, 756, 'BAGS IN', '#2f7a3a', 330, 70); stamp(g, f, 760, 798, W / 2, 330, 'MISSION COMPLETE', { size: 92, fill: '#a8e063' }); }
  if (st.shot === 8) { if (f < 822) zzz(g, f, proj(ROBP[0], 1.42, ROBP[1])); if (st.thumb) { const p = proj(...st.thumb); thumb(g, f, 866, p); } }
  if (st.shot === 9) { chip(g, f, 899, 960, 'THE INSIDE MAN', '#2a2f45'); if (st.phone) appBubble(g, f, 958, proj(...st.phone)); }
  captions(g, f);
}
