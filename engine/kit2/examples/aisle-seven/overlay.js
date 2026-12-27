import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { cart, cartPuffs, DISP } from './world.js';
import * as THREE from 'three';
export { setWords };
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
// Filters → Tags → Attributes: Anti-Inflammatory → Wonderful Lightly Salted No Shell Pistachios (DB: 160 cal, 6 g protein, 2 g sugar,
// tag anti_inflammatory) → product locator: Lincoln Heights Market H-E-B, "In Produce, A11", $7.29
const WP = 'Wonderful Pistachios';
const PHONE = {
  f0: 236, f1: 502, time: '4:12', sortBar: true,
  attributes: ['No Added Sugar', 'Low Sodium', 'Anti-Inflammatory', 'Whole Food', 'Omega-3', 'Plant Protein'],
  steps: [{ f: 262, filters: true, tab: 'Macros' }, { f: 280, tab: 'Tags' }, { f: 306, sel: 'attr:Anti-Inflammatory' }, { f: 326, filters: false },
    { f: 350, hi: WP }, { f: 364, sheet: true }, { f: 384, verdict: true }],
  taps: [{ f: 260, id: 'filters' }, { f: 278, id: 'tab:Tags' }, { f: 304, id: 'attr:Anti-Inflammatory' }, { f: 324, id: 'done' }, { f: 360, id: 'row:' + WP }],
  products: [
    { name: 'Cheese Puffs', kind: 'cpuffs', a: '2g protein', b: '160 cal', fails: ['attr:Anti-Inflammatory'] },
    { name: WP, kind: 'pist', a: '6g protein', b: '160 cal' },
    { name: 'Wild Blueberries', kind: 'bluebs', a: '0g protein', b: '80 cal' },
    { name: 'Party Mix', kind: 'chips', a: '3g protein', b: '150 cal', fails: ['attr:Anti-Inflammatory'] },
  ],
  detail: { name: WP, kind: 'pist', sub: '160 cal · 6g protein · 2g sugar', extra: 'Anti-Inflammatory ✓', verdict: 'Meets every filter',
    store: { name: 'Lincoln Heights Market H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$7.29', aisle: 'In Produce, A11', hiF: 470 } },
};
export const PH = { cx: 330, top: 150, s: 0.78 };
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
/** LIVE bug + scorebug (top) */
function scoreBug(g, f, st) {
  const td = f >= 586, fin = f >= 779;
  g.save(); g.textBaseline = 'middle';
  if (st.replay) { g.fillStyle = '#ffd84a'; rr(g, 60, 120, 330, 72, 16); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.font = '42px Archivo'; g.fillText('↺ REPLAY', 88, 158); g.restore(); return; }
  g.fillStyle = '#e8483f'; rr(g, 60, 120, 150, 72, 16); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.font = '42px Archivo'; g.fillText('LIVE', 86, 158);
  g.fillStyle = '#1d2230'; rr(g, 224, 120, 796, 72, 16); g.fill(); g.stroke();
  g.font = '36px Archivo'; g.fillStyle = '#7fb3ff'; g.fillText('TASHA', 250, 158);
  const pop = td ? backOut((f - 586) / 8, 2.4) : 1;
  g.save(); g.translate(420, 158); g.scale(pop, pop); g.fillStyle = td ? '#ffd84a' : '#ffffff'; g.font = '44px Archivo'; g.textAlign = 'center'; g.fillText(td ? '7' : '0', 0, 2); g.restore();
  g.fillStyle = '#ff9a3c'; g.fillText('PUFFS', 500, 158); g.fillStyle = '#ffffff'; g.font = '44px Archivo'; g.fillText('0', 660, 158);
  g.fillStyle = '#c9ccd2'; g.font = '30px Archivo'; g.textAlign = 'right'; g.fillText(fin ? 'FINAL' : 'AISLE 7 · Q4', 990, 158);
  g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 72, rot = -0.04) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.6)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** player lower third */
function lowerThird(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 9), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out * k; g.translate(0, (1 - k) * 60);
  g.fillStyle = '#2456b8'; rr(g, 70, 1540, 940, 96, 18); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffd84a'; rr(g, 70, 1540, 150, 96, 18); g.fill(); g.stroke();
  g.fillStyle = PLUM; g.font = '58px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('#7', 145, 1591);
  g.textAlign = 'left'; g.fillStyle = '#ffffff'; g.font = '44px Archivo'; g.fillText('TASHA', 250, 1572); g.font = '30px Archivo'; g.fillStyle = '#cfe0ff'; g.fillText('DIET: ANTI-INFLAMMATORY · MONTH 1', 250, 1614);
  g.restore(); }
/** telestrator arrows: the puff "blitz" from the display toward Tasha */
function blitz(g, f, f0, f1, p0, p1) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 12), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.strokeStyle = '#ffd84a'; g.fillStyle = '#ffd84a'; g.lineWidth = 12; g.lineCap = 'round';
  for (let i = 0; i < 2; i++) { const a = { x: p0.x + 40 - i * 70, y: p0.y - 80 + i * 70 }, b = { x: p1.x + 140 - i * 20, y: p1.y - 40 + i * 90 };
    const e = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k }; g.setLineDash([26, 18]); g.beginPath(); g.moveTo(a.x, a.y); g.quadraticCurveTo((a.x + e.x) / 2, Math.min(a.y, e.y) - 60, e.x, e.y); g.stroke(); g.setLineDash([]);
    if (k > 0.95) { const ang = Math.atan2(e.y - a.y, e.x - a.x) + 0.25; g.beginPath(); g.moveTo(e.x, e.y); g.lineTo(e.x - 40 * Math.cos(ang - 0.45), e.y - 40 * Math.sin(ang - 0.45)); g.lineTo(e.x - 40 * Math.cos(ang + 0.45), e.y - 40 * Math.sin(ang + 0.45)); g.closePath(); g.fill(); }
    g.font = '56px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = PLUM; g.strokeText('X', a.x, a.y); g.fillText('X', a.x, a.y); g.strokeStyle = '#ffd84a'; g.lineWidth = 12; }
  g.restore(); }
/** yard markers while she crosses the store */
function yards(g, f, f0, f1) { if (f < f0 || f > f1) return; const t = clamp01((f - f0) / (f1 - f0)), n = Math.max(0, Math.round(5 * (1 - smooth(t))) * 10);
  g.save(); g.translate(W / 2, 400); const out = clamp01((f1 - f) / 4); g.globalAlpha = out; g.font = '110px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const label = n > 0 ? `${n} YD` : 'END ZONE'; g.lineWidth = 18; g.strokeStyle = PLUM; g.strokeText(label, 0, 0); g.fillStyle = '#ffffff'; g.fillText(label, 0, 0); g.restore(); }
/** confetti burst from the top */
function confetti(g, f, f0) { if (f < f0) return; const L = f - f0; const C = ['#ffd84a', '#e8483f', '#4f8fd6', '#56a85e', '#f06ea9', '#ffffff'];
  g.save(); for (let i = 0; i < 90; i++) { const sx = 70 + (i * 137) % 940, v = 9 + (i % 7) * 2.2, y = -30 + L * v - ((i * 53) % 260), x = sx + 30 * Math.sin(L * 0.18 + i);
    if (y < 70 || y > 1250) continue; g.translate(x, y); g.rotate(L * 0.2 + i); g.fillStyle = C[i % C.length]; g.fillRect(-11, -6, 22, 12); g.setTransform(1, 0, 0, 1, 0, 0); } g.restore(); }
/** replay look: partial desaturation + scanlines + border */
function replayLook(g) { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,0.35)'; g.fillRect(0, 0, W, H); g.restore();
  g.save(); g.fillStyle = 'rgba(20,24,40,0.10)'; for (let y = 0; y < H; y += 8) g.fillRect(0, y, W, 3); g.restore(); }
/** telestrator circle */
function tele(g, f, f0, f1, p, r) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 10), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.lineCap = 'round'; g.strokeStyle = '#ffd84a'; g.lineWidth = 14; g.beginPath(); g.ellipse(p.x, p.y, r, r * 1.2, -0.2, -1.2, -1.2 + 6.4 * k); g.stroke(); g.restore(); }
/** referee ruling card */
function ruling(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 9, 1.6), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 1600); g.scale(k, k);
  g.fillStyle = '#ffffff'; rr(g, -440, -120, 880, 240, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  for (let i = 0; i < 11; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#1f2937'; g.fillRect(-440 + 20 + i * 76, -120 + 10, 76, 26); }
  g.fillStyle = '#6b7280'; g.font = '38px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RULING ON THE FIELD', 0, -28);
  g.fillStyle = '#e8483f'; g.font = '60px Archivo'; g.fillText(f >= 740 ? 'FOR HER HUSBAND' : '· · ·', 0, 50); g.restore(); }
const V3 = new THREE.Vector3();
export function drawOverlay(g, f, st, proj) {
  if (st.replay && !globalThis.__noCaptions) replayLook(g);
  if (st.shot !== 5 || f < 230 || f > 516) scoreBug(g, f, st);
  if (st.shot === 2) lowerThird(g, f, 68, 124);
  if (st.shot === 3) blitz(g, f, 150, 193, proj(DISP.x, 1.0, DISP.z), proj(-0.05, 1.0, -1.87));
  if (st.shot === 4) chip(g, f, 203, 226, 'FAKE LEFT!', '#2456b8', 400);
  if (st.shot === 5) phone(g, f, PHONE);
  if (st.shot === 6) yards(g, f, 519, 566);
  if (st.shot === 7) { confetti(g, f, 586); stamp(g, f, 586, 602, W / 2, 420, 'TOUCHDOWN!', { size: 84, fill: '#ffd84a', box: '#2456b8' }); }
  if (st.shot === 8) { banner(g, f, 607, 652, 'INSTANT REPLAY', { y: 400, bg: '#1d2230', size: 84 });
    cartPuffs.getWorldPosition(V3); const p = proj(V3.x, V3.y, V3.z); tele(g, f, 655, 703, p, 120); }
  if (st.shot === 9) ruling(g, f, 706, 776);
  if (st.shot === 10) stamp(g, f, 779, 809, W / 2, 420, 'THE CALL STANDS', { size: 58, fill: '#ffffff', box: '#e8483f' });
  captions(g, f);
}
function banner(g, f, f0, f1, text, { y = 330, fill = '#ffffff', bg = '#d64545', size = 96 } = {}) {
  const L = f - f0; if (L < 0 || f > f1) return;
  const k = easeOut(L / 8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); g.globalAlpha = out * k; g.rotate(-0.04);
  g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 120;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.7, w, size * 1.4, 22); g.fill(); g.lineWidth = 12; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = fill; g.fillText(text, 0, 6); g.restore();
}
