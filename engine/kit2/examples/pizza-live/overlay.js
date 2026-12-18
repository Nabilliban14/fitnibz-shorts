import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner } from './ui.js';
import { drawPhone } from './phone.js';
import { T } from './world.js';
import { RX, RZ, OX, DX, DZ } from './story.js';
export { fontsReady, setWords };
// real DB numbers (per serving): ThinSlim Zero Net Carb Pizza Crust 90 cal, 0 g net carbs, 14 g protein (tagged keto)
const PRODUCTS = [
  { name: 'Boboli Original Crust', kind: 'crust', a: '23g net carbs', b: '140 cal', carbs: 23, fails: ['diet:Keto'] },
  { name: 'Boboli White Thin Crust', kind: 'crust', a: '28g net carbs', b: '160 cal', carbs: 28, fails: ['diet:Keto'] },
  { name: 'Outer Aisle Cauli Thins', kind: 'cthins', a: '4g net carbs', b: '120 cal', carbs: 4 },
  { name: 'ThinSlim Zero Carb Crust', kind: 'crust', a: '0g net carbs', b: '90 cal', carbs: 0 },
];
const PHONE = { // Tags → Dietary: Keto, Sort → Carbs → ThinSlim Zero Net Carb Pizza Crust
  f0: 192, f1: 392, time: '6:48', sortBar: true,
  dietary: ['Halal', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo', 'Mediterranean'],
  steps: [{ f: 240, filters: true, tab: 'Tags' }, { f: 280, sel: 'diet:Keto' }, { f: 294, filters: false }, { f: 304, sort: 'Carbs' }, { f: 338, hi: 'ThinSlim Zero Carb Crust' }, { f: 348, sheet: true }, { f: 366, verdict: true }],
  taps: [{ f: 237, id: 'filters' }, { f: 278, id: 'diet:Keto' }, { f: 292, id: 'done' }, { f: 302, id: 'sort:Carbs' }, { f: 345, id: 'row:ThinSlim Zero Carb Crust' }],
  products: PRODUCTS,
  detail: { name: 'ThinSlim Zero Carb Crust', kind: 'crust', sub: '90 cal · 0g net carbs · 14g protein', extra: 'Zero Net Carb Pizza Crust', verdict: 'Meets every filter' },
};
/** oven: 8:00 set at 486, a slow first minute of broadcast, then the clock races to 0:00 at the doorbell/beep (~596); delivery matches it */
const ovenS = (f) => (f < 545 ? 480 - (f - 486) * 0.5 : Math.max(0, 450.5 - (f - 545) * 8.83));
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/** LIVE bug + score bug (top), sports-broadcast style */
function scoreBug(g, f, st) {
  g.save(); g.fillStyle = '#e8483f'; rr(g, 50, 140, 150, 66, 14); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.font = '40px Archivo'; g.textBaseline = 'middle'; g.fillText('LIVE', 78, 175);
  g.fillStyle = '#1d2230'; rr(g, 214, 140, 816, 66, 14); g.fill(); g.lineWidth = 6; g.stroke();
  // clocks: delivery counts down from 12:00 (compressed broadcast time), oven from 8:00 once it is in
  const ov = f < 486 ? 480 : ovenS(f), del = f < 486 ? 720 - 240 * Math.max(0, f - 85) / 401 : ov;
  g.font = '34px Archivo'; g.fillStyle = '#c39be0'; g.fillText('RENEE', 238, 175); g.fillStyle = '#ffffff'; g.fillText(f < 486 ? '--:--' : fmt(ov), 380, 175);
  g.fillStyle = '#ffd84a'; g.fillText('VS', 520, 175);
  g.fillStyle = '#ff7a6b'; g.fillText('DELIVERY', 600, 175); g.fillStyle = '#ffffff'; g.fillText(fmt(del), 840, 175);
  g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 80, rot = -0.04) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** telestrator circle drawn on around a point */
function tele(g, f, f0, f1, p, r, label) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 10), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.lineCap = 'round'; g.strokeStyle = '#ffd84a'; g.lineWidth = 14; g.beginPath(); g.ellipse(p.x, p.y, r, r * 1.25, -0.2, -1.2, -1.2 + 6.4 * k); g.stroke();
  if (label && k > 0.9) { g.font = '58px Archivo'; g.textAlign = 'center'; g.lineWidth = 14; g.strokeStyle = PLUM; g.strokeText(label, p.x, p.y - r * 1.25 - 40); g.fillStyle = '#ffd84a'; g.fillText(label, p.x, p.y - r * 1.25 - 40); } g.restore(); }
/** delivery tracker card: a little street map with the car icon turning the corner */
function tracker(g, f, f0, f1, k0, k1, y = 1080) { if (f < f0 || f > f1) return; const a = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y + (1 - a) * 300); const w = 760, h = 300;
  g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#e9eef2'; rr(g, -w / 2 + 20, -h / 2 + 20, w - 40, h - 90, 18); g.fill();
  g.strokeStyle = '#c9ccd2'; g.lineWidth = 36; g.lineCap = 'round'; g.beginPath(); g.moveTo(-300, -40); g.lineTo(150, -40); g.lineTo(150, 80); g.stroke();
  g.fillStyle = '#56a85e'; g.beginPath(); g.arc(150, 80, 24, 0, 7); g.fill(); g.fillStyle = '#fff'; g.font = '26px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('⌂', 150, 82);
  const t = clamp01(k0 + (k1 - k0) * clamp01((f - f0) / (f1 - f0))), L1 = 450, L2 = 120, d = t * (L1 + L2);
  const cx = d < L1 ? -300 + d : 150, cy = d < L1 ? -40 : -40 + (d - L1), rot = d < L1 ? 0 : Math.PI / 2;
  g.save(); g.translate(cx, cy); g.rotate(rot); g.fillStyle = '#e8483f'; rr(g, -26, -15, 52, 30, 8); g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke(); g.restore();
  g.fillStyle = '#1f2937'; g.font = '40px Archivo'; g.textAlign = 'left'; g.fillText('DELIVERY TRACKER', -w / 2 + 34, h / 2 - 36);
  g.textAlign = 'right'; g.fillStyle = '#e8483f'; g.fillText(t < 0.5 ? '12 MIN' : 'TURNING!', w / 2 - 34, h / 2 - 36); g.restore(); }
/** big oven-timer readout */
function timer(g, f, f0, f1) { if (f < f0 || f > f1) return; const a = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5), s = ovenS(f);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 420); g.scale(a, a); g.fillStyle = '#1d2230'; rr(g, -260, -110, 520, 220, 34); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ff9a3c'; g.font = '150px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(fmt(s), 0, 8); g.restore(); }
/** photo-finish frame: freeze lines + finish line */
function photoFinish(g, f, st) { if (!st.freeze) return; g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.setLineDash([26, 18]); g.lineWidth = 10; g.beginPath(); g.moveTo(W / 2 + 160, 260); g.lineTo(W / 2 + 160, 1250); g.stroke(); g.setLineDash([]);
  g.lineWidth = 16; g.strokeStyle = '#ffd84a'; for (const [x, y, sx, sy] of [[40, 240, 1, 1], [W - 40, 240, -1, 1], [40, 1290, 1, -1], [W - 40, 1290, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * 90); g.lineTo(x, y); g.lineTo(x + sx * 90, y); g.stroke(); } g.restore(); }
function sfxWord(g, f, f0, f1, p, text, col) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 6, 2.4), out = clamp01((f1 - f) / 4);
  g.save(); g.globalAlpha = out; g.translate(p.x, p.y); g.rotate(-0.12); g.scale(k, k); g.font = '84px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 18; g.strokeStyle = PLUM; g.strokeText(text, 0, 0); g.fillStyle = col; g.fillText(text, 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot !== 4) scoreBug(g, f, st);
  if (st.shot === 1) banner(g, f, 10, 84, 'PIZZA NIGHT', { bg: '#e8483f', size: 92, y: 360 });
  if (st.shot === 1) chip(g, f, 18, 84, 'RENEE: KETO', '#c39be0', 1220, 56);
  if (st.shot === 2) tracker(g, f, 88, 140, 0, 0.05, 440);
  if (st.shot === 3) tele(g, f, 146, 185, proj(RX, 1.45, RZ), 170, 'THE PLAY');
  if (st.shot === 4) { drawPhone(g, f, PHONE); chip(g, f, 190, 234, 'TUESDAY', '#2a9d8f', 1500, 60); }
  if (st.shot === 5) { chip(g, f, 410, 434, 'SAUCE', '#d64545', 1500, 60); chip(g, f, 436, 462, 'CHEESE', '#f2a02c', 1500, 60); }
  if (st.shot === 6) sfxWord(g, f, 478, 485, proj(OX, 0.55, -2.7), 'IN!', '#ffd84a');
  if (st.shot === 7) tracker(g, f, 488, 535, 0.3, 1.0);
  if (st.shot === 8) timer(g, f, 538, 578);
  if (st.shot === 9) { sfxWord(g, f, 581, 600, { x: W / 2 + 120, y: 360 }, 'DING DONG!', '#ffd84a'); sfxWord(g, f, 602, 626, { x: W / 2 - 150, y: 470 }, 'BEEP BEEP!', '#ff9a3c'); }
  if (st.shot === 10) { photoFinish(g, f, st); if (st.freeze) banner(g, f, 641, 662, 'PHOTO FINISH', { bg: '#1d2230', fill: '#ffd84a', size: 84, y: 360 }); }
  if (st.shot === 11) { callout(g, f, 720, 760, proj(DX, 1.7, DZ), 'THE DRIVER', { dx: 120, dy: -330, accent: '#e8483f', size: 50 });
    stamp(g, f, 790, 819, W / 2, 420, 'PLAY OF THE NIGHT', { size: 70, fill: '#ffd84a', rot: -0.08, box: '#1d2230', lw: 10 }); }
  captions(g, f);
}
