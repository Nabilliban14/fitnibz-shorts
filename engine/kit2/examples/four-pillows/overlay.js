import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { BED } from './world.js';
import { STX, STZ, HX3, HZ3, BOXBED, NX, BX, SZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 588, f1: 786, time: '10:47', nav: true, navActive: 'Search', sortBar: false,
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Diabetes', 'Gut', 'Acid Reflux', 'IBS', 'Kidneys', 'Sleep'],
  steps: [{ f: 616, filters: true, tab: 'Macros' }, { f: 630, tab: 'Health' }, { f: 652, sel: 'health:Acid Reflux' }, { f: 668, filters: false }, { f: 690, hi: "Alyssa's Oatmeal Bites" }, { f: 702, sheet: true }, { f: 762, verdict: true }],
  taps: [{ f: 614, id: 'filters' }, { f: 628, id: 'tab:Health' }, { f: 650, id: 'health:Acid Reflux' }, { f: 666, id: 'done' }, { f: 700, id: "row:Alyssa's Oatmeal Bites" }],
  products: [
    { name: 'Mint Chocolate Cookies', kind: 'mintcookie', a: '160 cal', b: 'mint · chocolate', fails: ['health:Acid Reflux'] },
    { name: "Alyssa's Oatmeal Bites", kind: 'oatbite', a: '90 cal', b: '4g protein' },
    { name: 'Sea Salt Pretzel Crisps', kind: 'pretzel', a: '110 cal', b: '3g protein' },
    { name: 'Lightly Salted Rice Cakes', kind: 'ricecake', a: '35 cal', b: '1g protein' },
  ],
  detail: { name: "Alyssa's Oatmeal Bites", kind: 'oatbite', sub: '90 cal · 4g protein · 2g sugar', extra: 'Acid Reflux ✓', verdict: 'A good fit for you' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** list number badge (top-left) */
function num(g, f, f0, f1, n) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2.2);
  g.save(); g.translate(120, 175); g.scale(k * 0.8, k * 0.8); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(0, 0, 82, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '110px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 0, 8); g.restore(); }
function tag(g, f, f0, p, text, bg = '#ffffff', size = 40) { if (f < f0) return; const k = backOut((f - f0) / 6, 2.4);
  g.save(); g.translate(p.x, p.y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = Math.max(size * 1.4, g.measureText(text).width + 34);
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.7, w, size * 1.4, size * 0.7); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.fillText(text, 0, 3); g.restore(); }
function crown(g, f, f0, p) { if (f < f0) return; const k = backOut((f - f0) / 7, 2.2), b = 4 * Math.sin(f * 0.3);
  g.save(); g.translate(p.x, p.y + b); g.scale(k, k); g.fillStyle = '#ffd84a'; g.beginPath(); g.moveTo(-70, 30); g.lineTo(-70, -30); g.lineTo(-35, 0); g.lineTo(0, -45); g.lineTo(35, 0); g.lineTo(70, -30); g.lineTo(70, 30); g.closePath(); g.fill();
  g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); for (const [x, c] of [[-35, '#e8483f'], [0, '#4f8fd6'], [35, '#56a85e']]) { g.fillStyle = c; g.beginPath(); g.arc(x, 12, 9, 0, 7); g.fill(); } g.restore(); }
function say(g, f, f0, f1, x, y, text, tailX) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2);
  g.save(); g.translate(x, y); g.scale(k, k); g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 60;
  g.fillStyle = '#ffffff'; rr(g, -w / 2, -48, w, 96, 40); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.beginPath(); g.moveTo(tailX - 18, 44); g.lineTo(tailX, 92); g.lineTo(tailX + 18, 44); g.fill(); g.fillStyle = PLUM; g.fillText(text, 0, 3); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 4, 135, 'THINGS NOBODY TELLS YOU', '#2a1630', 230, 58); banner(g, f, 48, 135, 'ACID REFLUX', { y: 380, size: 104, bg: '#e8483f' }); if (f >= 94) chip(g, f, 94, 135, 'NORA HAS IT', '#2a9d8f', 560, 56); }
  if (st.shot === 2) { num(g, f, 138, 252, 1); [0, 1, 2, 3].forEach((i) => { const p = proj(-0.4, BED.top + 0.065 + i * 0.135, BED.head + 0.53); tag(g, f, 176 + i * 6, { x: p.x, y: p.y }, String(i + 1), '#ffd84a', 40); });
    if (f >= 214) { const p = proj(STX, 1.74, STZ); crown(g, f, 214, p); } }
  if (st.shot === 3) { num(g, f, 255, 451, 2); chip(g, f, 273, 451, 'MINT', '#56a85e', 500, 62, W / 2 - 230); chip(g, f, 289, 451, 'CHOCOLATE', '#6b3e22', 500, 62, W / 2 + 190);
    if (f >= 330) stamp(g, f, 330, 366, W / 2, 350, 'TRIGGER LIST', { size: 104, fill: '#ffffff', box: '#e8483f' });
    if (f >= 368) stamp(g, f, 368, 396, W / 2, 350, 'EVEN TOGETHER', { size: 96, fill: '#ffd84a' });
    if (f >= 397) stamp(g, f, 397, 451, W / 2, 350, 'ESPECIALLY', { size: 120, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 4) { num(g, f, 454, 555, 3); const b = proj(BOXBED[0], BOXBED[1] + 0.32, BOXBED[2]);
    say(g, f, 490, 555, W / 2 - 150, 360, 'ONE COOKIE?', -30); say(g, f, 518, 555, Math.min(W - 230, b.x + 40), Math.max(520, b.y - 120), 'THE WHOLE SLEEVE.', -60); }
  if (st.shot === 5) drawPhone(g, f, PHONE);
  if (st.shot === 6) { num(g, f, 802, 910, 4); if (f >= 880) { const a = proj(-0.4, BED.top + 0.68, BED.head + 0.32), b = proj(0.4, BED.top + 0.68, BED.head + 0.32); tag(g, f, 880, { x: a.x, y: a.y - 30 }, 'HERS', '#f8bbd0', 36); tag(g, f, 886, { x: b.x, y: b.y - 30 }, 'HIS', '#9fd0e6', 36); } }
  if (st.shot === 7) { if (f >= 930) stamp(g, f, 930, 988, W / 2, 300, 'NO REFLUX', { size: 104, fill: '#ffffff', box: '#2a9d8f' }); if (f >= 965) chip(g, f, 965, 988, 'JUST LIKES IT UP THERE', '#c39be0', 460, 52); }
  captions(g, globalThis.CAPF ?? f);
}
