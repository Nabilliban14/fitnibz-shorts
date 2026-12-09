import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { CLX, CLZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 380, f1: 724, time: '4:26', sortBar: false,
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Triglycerides', 'Diabetes', 'Weight Loss', 'Kidneys'],
  attributes: ['Low Sodium', 'Omega-3', 'No Added Sugar', 'High Satiety', 'Whole Food'],
  steps: [{ f: 422, filters: true, tab: 'Macros' }, { f: 436, tab: 'Health' }, { f: 458, sel: 'health:Blood Pressure' }, { f: 472, tab: 'Tags' }, { f: 488, sel: 'attr:Low Sodium' },
    { f: 503, filters: false }, { f: 520, hi: 'H-E-B Unsalted Peanuts' }, { f: 546, sheet: true }, { f: 578, verdict: true }],
  taps: [{ f: 420, id: 'filters' }, { f: 434, id: 'tab:Health' }, { f: 456, id: 'health:Blood Pressure' }, { f: 470, id: 'tab:Tags' }, { f: 486, id: 'attr:Low Sodium' }, { f: 501, id: 'done' }, { f: 544, id: 'row:H-E-B Unsalted Peanuts' }],
  products: [
    { name: 'Planters Heat Peanuts', kind: 'pnut', a: '300mg sodium', b: '290 cal', fails: ['health:Blood Pressure'] },
    { name: 'Planters Sweet & Spicy', kind: 'pnut', a: '200mg sodium', b: '160 cal', fails: ['attr:Low Sodium'] },
    { name: 'H-E-B Lightly Salted Peanuts', kind: 'pnutl', a: '70mg sodium', b: '160 cal' },
    { name: 'H-E-B Unsalted Peanuts', kind: 'pnutu', a: '0mg sodium', b: '170 cal' },
  ],
  detail: { name: 'H-E-B Unsalted Peanuts', kind: 'pnutu', sub: '170 cal · 0mg sodium · 7g protein', extra: 'Health: Blood Pressure ✓', verdict: 'Meets every filter',
    store: { name: 'H-E-B', addr: 'In stock', dist: '0.8 mi', price: '$2.37', aisle: 'Aisle 9 · B5', hiF: 703 } },
};
function bubble(g, p, text, f, f0, f1, size = 52) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; const w = g.measureText(text).width + 70, x = Math.min(W - w / 2 - 30, Math.max(w / 2 + 30, p.x)), y = Math.max(300, p.y - 200);
  g.translate(x, y); g.scale(k, k); g.fillStyle = '#fff'; rr(g, -w / 2, -size, w, size * 2, size); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
  g.beginPath(); g.moveTo(-20 + (p.x - x) * 0.2, size - 2); g.lineTo((p.x - x) * 0.5, size + 60); g.lineTo(20 + (p.x - x) * 0.2, size - 2); g.fill(); g.stroke();
  g.fillStyle = PLUM; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 4); g.restore();
}
function chip(g, f, f0, f1, text, bg, y = 330) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = '78px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -60, w, 120, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function qmarks(g, f, f0, p) { if (f < f0) return; [[-70, 0], [0, -40], [70, 0]].forEach(([dx, dy], i) => { const k = backOut(clamp01((f - f0 - i * 4) / 7), 2.4); if (k <= 0) return;
  g.save(); g.translate(p.x + dx, p.y + dy + 6 * Math.sin(f * 0.3 + i)); g.scale(k, k); g.font = '90px Archivo'; g.textAlign = 'center'; g.lineWidth = 14; g.strokeStyle = PLUM; g.lineJoin = 'round'; g.strokeText('?', 0, 0); g.fillStyle = '#ffd84a'; g.fillText('?', 0, 0); g.restore(); }); }
function scribble(g, f, p) { if (f < 820) return; g.save(); g.strokeStyle = '#2f6fb3'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); const n = Math.min(14, Math.floor((f - 820) / 2)); for (let i = 0; i < n; i++) { const x = p.x - 70 + i * 10, y = p.y - 120 + 8 * Math.sin(i * 1.7); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 14, 84, 'HIGH BLOOD PRESSURE', { y: 330, size: 70, bg: '#e8483f' }); bubble(g, proj(100.55, 1.75, -1.25), 'Go easy on the salt.', f, 87, 133, 48); }
  if (st.shot === 2) { if (f >= 179) chip(g, f, 179, 224, 'UNSALTED PEANUTS?', '#2a9d8f'); }
  if (st.shot === 3) { chip(g, f, 226, 252, '20 MINUTES', '#4f8fd6'); chip(g, f, 255, 291, '6 AISLES', '#e8833a'); }
  if (st.shot === 4) { bubble(g, proj(-0.22, 1.7, -2.35), 'Unsalted peanuts?', f, 294, 318, 46); qmarks(g, f, 320, proj(CLX, 1.85, CLZ)); if (f >= 334) stamp(g, f, 334, 367, W / 2, 1180, 'VERY CONFUSED', { size: 80, fill: '#ffffff', box: '#56a85e' }); }
  if (st.shot === 6 && f >= 740) stamp(g, f, 740, 785, W / 2, 330, 'STRAIGHT TO AISLE 9', { size: 70, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 7) { if (f >= 823) stamp(g, f, 823, 861, W / 2, 330, 'TAKING NOTES', { size: 90, fill: '#ffd84a' }); if (st.pad) scribble(g, f, proj(...st.pad)); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
