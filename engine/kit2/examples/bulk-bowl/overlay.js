// The Bulk Bowl — broadcast overlays: LIVE bug, score bug with game clock, turnover flag, instant-replay telestrator,
// TIMEOUT, phone (Bulking preset + Sort by Calories), TOUCHDOWN confetti, FINAL, booth lower third + grape callout.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { SALAD } from './world.js';
import { SEATZ, GRAPE_UP } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 366, f1: 688, time: '12:04', sortBar: true, basis: 'Per Serving',
  macroRows: [['Calories (kcal) per 100 g', 0.45, 0.95], ['Protein (g) per 100 g', 0.25, 0.9]],
  steps: [{ f: 404, filters: true, tab: 'Macros' }, { f: 442, sel: 'preset:Bulking' }, { f: 460, filters: false }, { f: 482, sort: 'Calories' },
    { f: 512, hi: "Lenny & Larry's Cookie" }, { f: 592, hi: 'Clif Builders Bar' }],
  taps: [{ f: 402, id: 'filters' }, { f: 440, id: 'preset:Bulking' }, { f: 458, id: 'done' }, { f: 480, id: 'sort:Calories' }],
  products: [
    { name: "Jack Link's Jerky", kind: 'jerky', a: '80 cal', b: '12g protein', cal: 80 },
    { name: 'Fiber One 70 Calorie Bar', kind: 'fbar', a: '70 cal', b: '2g protein', cal: 70, fails: ['preset:Bulking'] },
    { name: 'Clif Builders Bar', kind: 'clif', a: '290 cal', b: '20g protein', cal: 290 },
    { name: "Lenny & Larry's Cookie", kind: 'cookie', a: '440 cal', b: '16g protein', cal: 440 },
  ],
};
const NAVY = '#1b2340', ORANGE = '#e8833a', YEL = '#ffd84a';
// ---- game state ----
function scoreAt(f) { if (f < 280) return 0; if (f < 735) return Math.round(90 * smooth((f - 280) / 10)); return Math.round(90 + 640 * smooth((f - 735) / 20)); }
function clockAt(f) { // seconds left
  if (f < 141) return 660; if (f < 335) return 660 - 168 * (f - 141) / 194; if (f < 701) return 492; return Math.max(0, 492 * (1 - (f - 701) / 95)); }
const mmss = (s) => { s = Math.ceil(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function liveBug(g, f) { const a = clamp01(f / 6);
  g.save(); g.globalAlpha = a; g.translate(70, 168); g.fillStyle = '#e8483f'; rr(g, 0, 0, 170, 66, 33); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.globalAlpha = a * (0.55 + 0.45 * Math.abs(Math.sin(f * 0.12))); g.beginPath(); g.arc(36, 33, 11, 0, 7); g.fill(); g.globalAlpha = a;
  g.font = '40px Archivo'; g.textBaseline = 'middle'; g.fillText('LIVE', 58, 36); g.restore(); }
function scoreBug(g, f) { const a = easeOut(clamp01((f - 4) / 10)), sc = scoreAt(f), cl = clockAt(f);
  g.save(); g.translate(W / 2, 270 - (1 - a) * 160); g.globalAlpha = a;
  const w = 820, h = 112; g.fillStyle = NAVY; rr(g, -w / 2, -h / 2, w, h, 26); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = ORANGE; rr(g, -w / 2 + 10, -h / 2 + 10, 250, h - 20, 18); g.fill();
  g.font = '56px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('DEON', -w / 2 + 135, 4);
  const pop = f >= 280 && f < 292 ? 1 + 0.25 * Math.sin((f - 280) / 12 * Math.PI) : f >= 735 && f < 760 ? 1 + 0.3 * Math.sin((f - 735) / 25 * Math.PI) : 1;
  g.save(); g.translate(-40, 4); g.scale(pop, pop); g.font = '76px Archivo'; g.fillStyle = YEL; g.fillText(String(sc), 0, 0); g.restore();
  g.font = '700 30px Manrope'; g.fillStyle = '#c9d1e8'; g.fillText('CAL', 62, 8);
  const red = cl <= 0 && Math.floor(f / 6) % 2 === 0; g.fillStyle = '#0f1428'; rr(g, 150, -h / 2 + 12, 245, h - 24, 16); g.fill();
  g.font = '60px Archivo'; g.fillStyle = cl <= 0 ? (red ? '#e8483f' : '#ffffff') : '#ffffff'; g.fillText(mmss(cl), 272, 6);
  if (f >= 335 && f < 701) { g.font = '700 24px Manrope'; g.fillStyle = YEL; g.fillText('TIMEOUT', 272, h / 2 + 22); }
  g.restore(); }
/** yellow penalty flag thrown in from the top-left, lands beside the score bug */
function flag(g, f, f0, f1) { if (f < f0 || f > f1) return; const t = easeOut((f - f0) / 10), out = clamp01((f1 - f) / 6);
  const x = -80 + (W - 170 + 80) * t, y = 120 + 360 * t - 160 * Math.sin(t * Math.PI);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(-1.2 * (1 - t) + 0.15 * Math.sin(f * 0.4));
  g.fillStyle = YEL; g.beginPath(); g.moveTo(-60, -50); g.quadraticCurveTo(0, -70 + 10 * Math.sin(f * 0.6), 60, -50); g.lineTo(55, 50); g.quadraticCurveTo(0, 30, -60, 50); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.beginPath(); g.arc(-58, -48, 12, 0, 7); g.fill(); g.restore(); }
/** telestrator: hand-drawn yellow ellipse around the salad, arrow down-right to "90 CAL" */
function telestrator(g, f, p) {
  const draw = (pts, prog, w) => { const n = Math.max(2, Math.floor(pts.length * prog)); for (const [lw, c] of [[w + 9, PLUM], [w, YEL]]) { g.lineWidth = lw; g.strokeStyle = c; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < n; i++) i ? g.lineTo(...pts[i]) : g.moveTo(...pts[i]); g.stroke(); } };
  const ring = []; for (let i = 0; i <= 60; i++) { const a = -2.4 + i / 60 * Math.PI * 2.15; ring.push([p.x + 125 * Math.cos(a) + 4 * Math.sin(i * 0.9), p.y + 78 * Math.sin(a)]); }
  if (f >= 232) draw(ring, smooth((f - 232) / 14), 12);
  const s = [p.x + 130, p.y + 10], e = [Math.min(W - 170, p.x + 400), p.y - 40], arr = []; for (let i = 0; i <= 20; i++) { const t = i / 20; arr.push([s[0] + (e[0] - s[0]) * t, s[1] + (e[1] - s[1]) * t + 30 * Math.sin(t * Math.PI)]); }
  if (f >= 250) draw(arr, smooth((f - 250) / 10), 11);
  if (f >= 262) { const k = smooth((f - 262) / 6); const ang = Math.atan2(e[1] - arr[18][1], e[0] - arr[18][0]);
    for (const [lw, c] of [[20, PLUM], [11, YEL]]) { g.lineWidth = lw; g.strokeStyle = c; g.beginPath(); g.moveTo(e[0] - 40 * k * Math.cos(ang - 0.5), e[1] - 40 * k * Math.sin(ang - 0.5)); g.lineTo(...e); g.lineTo(e[0] - 40 * k * Math.cos(ang + 0.5), e[1] - 40 * k * Math.sin(ang + 0.5)); g.stroke(); } }
  if (f >= 280) { const k = backOut((f - 280) / 7, 2); g.save(); g.translate(e[0] - 10, e[1] - 70); g.scale(k, k); g.rotate(-0.08); g.font = '78px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = PLUM; g.strokeText('90 CAL', 0, 0); g.fillStyle = YEL; g.fillText('90 CAL', 0, 0); g.restore(); }
}
function chip(g, f, f0, f1, text, bg, y, size = 56) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 70;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 4); g.restore(); }
function whistle(g, f, f0, f1, x, y) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 6, 2.2), out = clamp01((f1 - f) / 4), sh = 0.12 * Math.sin(f * 1.3);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.rotate(-0.3 + sh); g.lineWidth = 8; g.strokeStyle = PLUM;
  g.fillStyle = '#c9ccd2'; g.beginPath(); g.ellipse(0, 0, 70, 54, 0, 0, 7); g.fill(); g.stroke(); rr(g, 30, -54, 110, 44, 12); g.fill(); g.stroke();
  g.fillStyle = PLUM; g.beginPath(); g.arc(-8, -6, 14, 0, 7); g.fill();
  for (let i = 0; i < 3; i++) { g.lineWidth = 9; g.beginPath(); g.moveTo(160, -70 + i * 30); g.lineTo(200 + 10 * Math.sin(f * 0.8 + i), -84 + i * 34); g.stroke(); }
  g.restore(); }
function confetti(g, f, f0, f1) { if (f < f0 || f > f1) return; const L = f - f0, out = clamp01((f1 - f) / 8); const cols = ['#e8483f', YEL, '#4f8fd6', '#7cc36a', ORANGE, '#ffffff'];
  g.save(); g.globalAlpha = out; for (let i = 0; i < 70; i++) { const r = (n) => { const s = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return s - Math.floor(s); };
    const x = r(1) * W + 60 * Math.sin(L * 0.08 + i), y = -60 + (L * (9 + 9 * r(2))) - r(3) * 500; if (y < -40 || y > H) continue;
    g.save(); g.translate(x, y); g.rotate(L * 0.15 * (r(4) - 0.5) * 2 + i); g.fillStyle = cols[i % 6]; g.fillRect(-11, -6, 22, 12); g.lineWidth = 3; g.strokeStyle = PLUM; g.strokeRect(-11, -6, 22, 12); g.restore(); }
  g.restore(); }
function lowerThird(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 10), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(-W * (1 - k), 0);
  g.fillStyle = NAVY; rr(g, 60, 190, 640, 100, 20); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#e8483f'; rr(g, 70, 200, 26, 80, 10); g.fill();
  g.font = '50px Archivo'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('BACK IN THE BOOTH', 120, 236); g.font = '700 26px Manrope'; g.fillStyle = YEL; g.fillText('THE BULK BOWL · LIVE COVERAGE', 122, 274);
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const phoneUp = f >= 368 && f <= 690;
  if (st.shot <= 6 && !phoneUp) { liveBug(g, f); scoreBug(g, f); }
  if (st.shot === 1) { chip(g, f, 20, 104, 'LIVE FROM THE CAFETERIA', '#e8483f', 440, 54); chip(g, f, 112, 162, '11 MINUTES FOR LUNCH', ORANGE, 440, 58); }
  if (st.shot === 2) chip(g, f, 186, 217, 'SIDE SALAD', '#56a85e', 440, 60);
  if (st.shot === 3) { chip(g, f, 220, 330, 'INSTANT REPLAY', NAVY, 400, 46); telestrator(g, f, proj(SALAD[0], SALAD[1], SALAD[2])); flag(g, f, 256, 334); if (f >= 258) stamp(g, f, 258, 300, W / 2, 505, 'TURNOVER', { size: 80, fill: YEL, box: PLUM }); }
  if (st.shot === 4) { stamp(g, f, 336, 357, W / 2, 470, 'TIMEOUT!', { size: 140, fill: '#ffffff', box: '#e8483f' }); whistle(g, f, 338, 357, 860, 1090); }
  if (st.shot === 6) {
    confetti(g, f, 702, 790); if (f >= 702) stamp(g, f, 702, 744, W / 2, 1170, 'TOUCHDOWN!', { size: 120, fill: YEL, box: '#e8483f' });
    if (f >= 796) stamp(g, f, 796, 819, W / 2, 470, 'FINAL: 730 CAL', { size: 100, fill: '#ffffff', box: NAVY });
  }
  if (st.shot === 7) { lowerThird(g, f, 824, 932); if (f >= 906) callout(g, f, 906, 940, proj(99.58 + 0.2 * 0.95, 1.31, -0.9), '1 GRAPE', { dx: 170, dy: -330, size: 60, accent: '#7b3fa0' }); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
