import { clamp01, easeOut, backOut } from './kit.js';
import { W, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = { // Filters → Tags → Dietary: Vegan, then Scan tab → Lenny & Larry's Complete Cookie → Meets every filter
  f0: 482, f1: 755, time: '8:02', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 0, screen: 'list' }, { f: 520, screen: 'scan' }, { f: 592, screen: 'list' }],
  dietary: ['Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Halal', 'Keto', 'Paleo'],
  steps: [{ f: 494, filters: true, tab: 'Tags' }, { f: 508, sel: 'diet:Vegan' }, { f: 514, filters: false }, { f: 596, sheet: true }, { f: 728, verdict: true }],
  scan: { a: 520, hit: 588, pack: '#ffffff', band: '#4f8fd6', code: '7 87692 83501 6' },
  taps: [{ f: 492, id: 'filters' }, { f: 506, id: 'diet:Vegan' }, { f: 513, id: 'done' }, { f: 518, id: 'nav:Scan' }],
  products: [],
  detail: { name: "Lenny & Larry's Cookie", kind: 'bakery', sub: '200 cal · 8g plant protein', extra: 'Vegan · no butter, no eggs', verdict: 'Meets every filter' },
};
function timer(g, f) { // a fresh 10-second clock each round (shown full during the intro), frozen when she buzzes in (reviewer, Dec 16: one clock ran out before the final answer)
  if (f < 112 || f > 476) return;
  const R = [[151, 200], [240, 296], [344, 99999]], r = [...R].reverse().find(([a]) => f >= a);
  const el = r ? Math.min(f, r[1]) - r[0] : 0, left = Math.max(0, 10 - Math.floor(el / 30)), k = backOut((f - 112) / 8, 2), tick = r ? (el % 30) / 30 : 0;
  g.save(); g.translate(W - 150, 470); g.scale(k, k);
  g.fillStyle = '#1d2230'; g.beginPath(); g.arc(0, 0, 98, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = left <= 3 ? '#e8483f' : '#ffd84a'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, 76, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (left - tick) / 10); g.stroke();
  g.fillStyle = '#ffffff'; g.font = '84px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(left), 0, 6); g.restore(); }
function bigX(g, f, f0, f1, x, y) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2.2), out = clamp01((f1 - f) / 5); g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.lineCap = 'round';
  for (const [w, c] of [[64, PLUM], [38, '#e8483f']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(-90, -90); g.lineTo(90, 90); g.moveTo(90, -90); g.lineTo(-90, 90); g.stroke(); } g.restore(); }
function confetti(g, f, f0) { if (f < f0) return; const t = f - f0; const C = ['#ffd84a', '#e8483f', '#4f8fd6', '#56a85e', '#f06ea9', '#ffffff'];
  for (let i = 0; i < 70; i++) { const x = (i * 157) % W, y = -60 + ((t * (6 + (i % 5))) + i * 61) % 1500, a = t * 0.15 + i; g.save(); g.translate(x + 30 * Math.sin(t * 0.08 + i), y); g.rotate(a); g.fillStyle = C[i % C.length]; g.fillRect(-12, -7, 24, 14); g.lineWidth = 3; g.strokeStyle = PLUM; g.strokeRect(-12, -7, 24, 14); g.restore(); } }
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 2) chip(g, f, 74, 150, 'VEGAN', '#56a85e', 330, 96);
  if (st.shot === 3) { chip(g, f, 152, 200, 'ROUND 1', '#4f8fd6', 330, 80); stamp(g, f, 206, 239, W / 2, 330, 'NOT VEGAN', { size: 100, fill: '#ffffff', box: '#e8483f' }); bigX(g, f, 206, 239, W * 0.74, 700); }
  if (st.shot === 4) { chip(g, f, 242, 296, 'ROUND 2', '#4f8fd6', 330, 80); stamp(g, f, 303, 343, W / 2, 330, 'NOT VEGAN', { size: 100, fill: '#ffffff', box: '#e8483f' }); bigX(g, f, 303, 343, W * 0.74, 700); }
  if (st.shot === 5) banner(g, f, 345, 410, 'FINAL ROUND', { y: 330, bg: '#b8467a', size: 96 });
  if (st.shot >= 2 && st.shot <= 5) timer(g, f);
  if (st.shot === 6) drawPhone(g, f, PHONE);
  if (st.shot === 7) { confetti(g, f, 770); stamp(g, f, 772, 860, W / 2, 330, 'CORRECT!', { size: 130, fill: '#ffffff', box: '#2a9d8f' }); }
  if (st.shot === 8) { confetti(g, f, 770); chip(g, f, 880, 937, 'LIFETIME SUPPLY', '#f06ea9', 330, 84); }
  captions(g, f);
}
