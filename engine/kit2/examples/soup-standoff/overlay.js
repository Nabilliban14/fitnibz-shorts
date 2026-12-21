import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone } from './phone.js';
import { CAN_A } from './story.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 21): Campbell's Chunky Classic Chicken Noodle Soup 18.6 oz — 120 cal, 790 mg sodium per 1 cup (no heart tag),
// UPC 051000038852; Campbell's Chunky Healthy Request Chicken Noodle Soup 18.6 oz — 110 cal, 410 mg sodium, tag heart_healthy,
// UPC 051000167750 (both at Walmart). App wording (ProductFitPanel): "Fits 0 of your 1 needs" / "Misses: Heart"; "A good fit for you".
const SCAN_A = { a: 432, hit: 456, pack: '#9b2335', band: '#f4ecd8', code: '0 51000 03885 2' };
const SCAN_B = { a: 684, hit: 702, pack: '#2a9d8f', band: '#f4ecd8', code: '0 51000 16775 0' };
const PA = {
  f0: 417, f1: 572, time: '12:00', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 432, screen: 'scan' }], scan: SCAN_A,
  products: [{ name: 'Chunky Chicken Noodle', kind: 'chunky', a: '120 cal', b: '790mg sodium' }],
  steps: [{ f: 466, sheet: true }, { f: 537, verdict: true }],
  taps: [{ f: 426, id: 'nav:Scan' }],
  detail: { name: 'Chunky Chicken Noodle', kind: 'chunky', sub: '120 cal · 790mg sodium', extra: 'Fits 0 of your 1 needs', verdict: 'Misses: Heart', bad: true },
};
const PB = {
  f0: 684, f1: 776, time: '12:01', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 684, screen: 'scan' }], scan: SCAN_B,
  products: [{ name: 'Chunky Healthy Request', kind: 'chunkyhr', a: '110 cal', b: '410mg sodium' }],
  steps: [{ f: 712, sheet: true }, { f: 766, verdict: true }],
  taps: [],
  detail: { name: 'Chunky Healthy Request', kind: 'chunkyhr', sub: '110 cal · 410mg sodium', extra: '✓ Heart', verdict: 'A good fit for you' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** cinematic letterbox for the stare-down */
function bars(g, f, f0, f1) { const k = Math.min(smooth((f - f0) / 6), smooth((f1 - f) / 6)); if (k <= 0) return; g.fillStyle = '#1a0d08'; g.fillRect(0, 0, W, 190 * k); g.fillRect(0, H - 190 * k, W, 190 * k); }
/** angry eyes on the hero can (projected from its 3D label) */
function glare(g, f, f0, proj, s = 1) { if (f < f0) return; const k = backOut((f - f0) / 6, 2.2);
  const p = proj(CAN_A[0] - 0.06, CAN_A[1] + 0.105, CAN_A[2]), q = proj(CAN_A[0] - 0.06, CAN_A[1] + 0.105, CAN_A[2] + 0.05);
  const sc = Math.abs(q.x - p.x) / 50 * s, r = 24 * sc * k;
  g.save(); g.translate(p.x, p.y);
  for (const dx of [-1, 1]) { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(dx * r * 1.15, 0, r, r * 0.85, 0, 0, 7); g.fill(); g.lineWidth = 5 * sc; g.strokeStyle = PLUM; g.stroke();
    g.fillStyle = PLUM; g.beginPath(); g.arc(dx * r * 1.15 - r * 0.25, r * 0.15, r * 0.42, 0, 7); g.fill();
    g.lineWidth = 8 * sc; g.lineCap = 'round'; g.beginPath(); g.moveTo(dx * r * 2.1, -r * 1.25); g.lineTo(dx * r * 0.35, -r * 0.65); g.stroke(); }
  g.restore(); }
/** sodium readout: big number + unit card */
function sodium(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 5);
  const n = Math.min(790, Math.round(790 * easeOut((f - f0) / 22)));
  g.save(); g.globalAlpha = out; g.translate(W / 2, 360); g.rotate(-0.04); g.scale(k, k);
  g.fillStyle = '#f4e1b8'; rr(g, -330, -120, 660, 240, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#9b2335'; g.font = '120px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(`${n} mg`, 0, -18);
  g.fillStyle = PLUM; g.font = '44px Archivo'; g.fillText('SODIUM · PER CUP', 0, 76); g.restore(); }
/** speedometer chip: "2 MPH" with a needle that barely moves */
function speedo(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 330); g.scale(k, k);
  g.fillStyle = '#ffffff'; rr(g, -250, -95, 500, 190, 95); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.save(); g.translate(-140, 30); g.lineWidth = 9; g.strokeStyle = '#e5d3b8'; g.beginPath(); g.arc(0, 0, 70, Math.PI, 2 * Math.PI); g.stroke();
  const a = Math.PI + 0.18 + 0.04 * Math.sin(f * 0.6); g.strokeStyle = '#d64545'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(62 * Math.cos(a), 62 * Math.sin(a)); g.stroke();
  g.fillStyle = PLUM; g.beginPath(); g.arc(0, 0, 10, 0, 7); g.fill(); g.restore();
  g.fillStyle = PLUM; g.font = '88px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('2 MPH', 60, 8); g.restore(); }
/** "squeak" word popping at the wobbling wheel */
function squeak(g, f, f0, proj, wheel) { const age = f - f0; if (age < 0 || age > 12) return; const p = proj(...wheel), k = backOut(age / 5, 2.2), out = clamp01((12 - age) / 4);
  g.save(); g.globalAlpha = out; g.translate(Math.min(W - 230, p.x + 120), Math.max(560, p.y - 360) - age * 3); g.rotate(-0.12); g.scale(k, k);
  g.font = '84px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = PLUM; g.strokeText('SQUEAK', 0, 0); g.fillStyle = '#ffd84a'; g.fillText('SQUEAK', 0, 0); g.restore(); }
/** the app phone, smaller and on the right third so Walt's face (left third) stays visible */
function phoneR(g, f, P) { g.save(); g.translate(W / 2 + 250, 260); g.scale(0.78, 0.78); g.translate(-W / 2, -250); drawPhone(g, f, P); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 4, 36, 'AISLE 12', '#8e3b1f'); if (f >= 30) stamp(g, f, 30, 65, W / 2, 340, 'HIGH NOON', { size: 124, fill: '#ffd84a' }); }
  if (st.shot === 2) { chip(g, f, 80, 148, 'BLOOD PRESSURE', '#d64545', 330, 60); bars(g, f, 150, 382); }
  if (st.shot === 3) { bars(g, f, 150, 382); glare(g, f, 206, proj); }
  if (st.shot === 4) { bars(g, f, 150, 382); glare(g, f, 281, proj); sodium(g, f, 284, 340); }
  if (st.shot === 5) bars(g, f, 150, 382);
  if (st.shot === 6) { bars(g, f, 150, 382); if (f >= 392) stamp(g, f, 392, 416, W / 2, 270, 'DRAW!', { size: 150, fill: '#ffd84a' }); }
  if (st.shot === 7) phoneR(g, f, PA);
  if (st.shot === 8) { if (f >= 650) stamp(g, f, 650, 683, W / 2, 1000, 'DRAW AGAIN!', { size: 110, fill: '#ffd84a' }); }
  if (st.shot === 9) phoneR(g, f, PB);
  if (st.shot === 10) { if (f >= 815 && f < 862) stamp(g, f, 815, 861, W / 2, 330, 'INTO THE SUNSET', { size: 96, fill: '#ffd84a' }); speedo(g, f, 866, 912); }
  if (st.shot === 11) { const c = st.cart; for (const f0 of [916, 932, 948]) squeak(g, f, f0, proj, [c[0] + 0.23, 0.06, c[1] + 0.34]); }
  captions(g, f);
}
