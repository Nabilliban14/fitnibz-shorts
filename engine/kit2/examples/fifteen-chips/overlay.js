import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
import { SZ, TX, LX } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 285, f1: 626, time: '9:12', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 330, screen: 'chat' }],
  taps: [{ f: 328, id: 'nav:Chat' }, { f: 348, id: 'input' }, { f: 400, id: 'send' }, { f: 538, id: 'card:SkinnyPop Original Popcorn' }],
  products: [
    { name: "Lay's Classic Chips", kind: 'lays', a: '160 cal', b: '15 chips' },
  ],
  chat: { greeting: 'Hi Theo! What are you shopping for?', typeA: 352, typeB: 396, text: 'What snack can I eat a lot of?', sendF: 402, replyF: 428, hiF: 499,
    reply: 'Try the High Volume filter: ≤40 cal per 100 mL. Big bowls, small numbers.',
    cards: [
      { name: 'SkinnyPop Original Popcorn', kind: 'spop', sub: '150 cal · 3.75 cups' },
      { name: 'SkinnyPop 100 Calorie Packs', kind: 'spop', sub: '100 cal · 1 bag' },
    ] },
  steps: [{ f: 541, sheet: true }, { f: 600, verdict: true }],
  detail: { name: 'SkinnyPop Popcorn', kind: 'spop', sub: '150 cal · 3.75 cups per serving', extra: 'High Volume ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** chip counter: 15 little chips pop in a grid, then "= 1 SERVING" */
function counter(g, f) { if (f < 88) return; const n = Math.min(15, Math.floor((f - 88) / 2.2) + 1);
  g.save(); g.translate(W / 2, 330); const k = backOut((f - 88) / 7, 2); g.scale(k, k);
  g.fillStyle = '#ffffff'; rr(g, -400, -120, 800, 240, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  for (let i = 0; i < n; i++) { const x = -330 + (i % 8) * 72 + (i >= 8 ? 36 : 0), y = -60 + Math.floor(i / 8) * 64; const kk = backOut(clamp01((f - 88 - i * 2.2) / 5), 2.4);
    g.save(); g.translate(x, y); g.scale(kk, kk); g.fillStyle = '#f2c14e'; g.beginPath(); g.ellipse(0, 0, 28, 22, 0.3, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(-6, -4, 4, 0, 7); g.fill(); g.restore(); }
  g.fillStyle = PLUM; g.font = '50px Archivo'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText(n >= 15 ? '= 1 SERVING' : String(n), 370, 70); g.restore(); }
function zzz(g, f, p) { for (let i = 0; i < 3; i++) { const t = ((f - 821) / 30 + i / 3) % 1; if (f < 826) return; g.save(); g.globalAlpha = Math.sin(Math.PI * t); g.translate(p.x + 30 + 60 * t + i * 8, p.y - 40 - 120 * t); g.font = `${46 + 20 * t}px Archivo`; g.lineWidth = 10; g.strokeStyle = PLUM; g.lineJoin = 'round'; g.strokeText('z', 0, 0); g.fillStyle = '#ffffff'; g.fillText('z', 0, 0); g.restore(); } }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1 && f >= 14) stamp(g, f, 14, 86, W / 2, 330, 'LOVES CHIPS', { size: 110, fill: '#ffd84a' });
  if (st.shot === 2) { counter(g, f); if (f >= 180 && st.bag) callout(g, f, 180, 211, proj(st.bag[0], st.bag[1] + 0.2, st.bag[2]), '160 CAL', { dx: 170, dy: -300, size: 60 }); }
  if (st.shot === 3) { chip(g, f, 231, 272, '0:40', '#e8483f', 330, 96); if (f >= 248) stamp(g, f, 248, 272, W / 2, 520, 'GONE', { size: 120, fill: '#ffffff', box: '#2a1630' }); }
  if (st.shot === 5 && f >= 686) stamp(g, f, 686, 723, W / 2, 330, 'WAY BIGGER BOWL', { size: 90, fill: '#ffd84a' });
  if (st.shot === 6) { chip(g, f, 728, 790, 'MOVIE NIGHT', '#4f8fd6'); if (f >= 794) stamp(g, f, 794, 820, W / 2, 330, 'THE CREDITS', { size: 100, fill: '#ffffff', box: '#2a1630' }); }
  if (st.shot === 7) { zzz(g, f, proj(LX + 0.1, 1.85, SZ)); if (f >= 852) chip(g, f, 852, 886, '1 HOUR AGO', '#c39be0'); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
