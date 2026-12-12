import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, timestamp } from './ui.js';
import { drawPhone } from './phone.js';
import { LX, LZ, CANF } from './story.js';
import { CANS, DESKY } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 425, f1: 778, time: '12:31', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 452, screen: 'chat' }],
  taps: [{ f: 448, id: 'nav:Chat' }, { f: 458, id: 'input' }, { f: 498, id: 'send' }],
  products: [{ name: 'Energy Drink', kind: 'soda2', a: '210 cal', b: '0g protein' }],
  chat: { greeting: 'Hi Leo! What are you shopping for?', typeA: 462, typeB: 494, text: 'Gut-friendly snacks?', sendF: 500, replyF: 516,
    reply: 'Here are two probiotic picks:', hi: [[538, 660, 0], [662, 778, 1]],
    cards: [
      { name: 'Lifeway Kefir', kind: 'fshake', sub: '150 cal · 10g protein · Probiotic' },
      { name: 'Cleveland Kitchen Kimchi', kind: 'kimchi', sub: '10 cal · Fermented · Probiotic' },
    ] },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function tag(g, f, f0, p, text, bg = '#ffd84a', col = PLUM, size = 50) { if (f < f0) return; const k = backOut((f - f0) / 6, 2.4);
  g.save(); g.translate(p.x, p.y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = Math.max(size * 1.3, g.measureText(text).width + 34);
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.7, w, size * 1.4, size * 0.7); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = col; g.fillText(text, 0, 3); g.restore(); }
/** "38,000,000,000,000" ticking up (scale-flip hook) */
function counter(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  const n = Math.round(38 * smooth((f - f0) / 26) * 1000) / 1000, digits = Math.floor(38e12 * smooth((f - f0) / 26)).toLocaleString('en-US');
  g.save(); g.globalAlpha = out; g.translate(W / 2, 175); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '88px Archivo'; const w = g.measureText('38,000,000,000,000').width + 90;
  g.fillStyle = '#2a1630'; rr(g, -w / 2, -78, w, 156, 40); g.fill(); g.fillStyle = '#ffd84a'; g.fillText(digits, 0, 4);
  g.font = '40px Archivo'; g.fillStyle = '#ffffff'; g.fillText('TINY WORKERS', 0, 108 + 4 * Math.sin(f * 0.3)); g.restore(); void n; }
/** dotted zoom ring on Leo's stomach */
function zoomRing(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const k = smooth((f - f0) / (f1 - f0)), r = 70 + 900 * k * k;
  g.save(); g.globalAlpha = 1 - 0.6 * k; g.setLineDash([26, 18]); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.stroke();
  g.setLineDash([]); g.lineWidth = 4; g.strokeStyle = PLUM; g.beginPath(); g.arc(p.x, p.y, r + 8, 0, 7); g.stroke(); g.restore(); }
function confetti(g, f, f0, f1) { if (f < f0 || f > f1) return; const L = f - f0;
  for (let i = 0; i < 90; i++) { const seed = (i * 9301 + 49297) % 233280 / 233280, sx = (i * 137.5) % W, sp = 9 + 7 * seed, y = -60 + ((L * sp + seed * 1900) % 2050);
    const x = sx + 40 * Math.sin(L * 0.08 + i), a = L * 0.15 + i;
    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = ['#e8483f', '#ffd84a', '#4f8fd6', '#56a85e', '#f06ea9', '#ffffff'][i % 6]; g.fillRect(-9, -5, 18, 10 * Math.abs(Math.cos(a * 0.7)) + 2); g.restore(); } }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) banner(g, f, 6, 62, 'GUT HEALTH', { y: 330, size: 100, bg: '#2a9d8f' });
  if (st.shot === 2) zoomRing(g, f, 72, 118, proj(LX, 0.92, LZ));
  if ((st.shot === 2 && f >= 84) || (st.shot === 3 && f <= 182)) counter(g, f, 84, 182);
  if (st.shot === 3 && f >= 191) stamp(g, f, 191, 219, W / 2, 330, 'ON STRIKE!', { size: 130, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 5) { chip(g, f, 330, 416, 'LEO\'S LUNCH', '#4f8fd6', 330, 72); CANS.forEach(([x, z], i) => tag(g, f, CANF[i] + 3, proj(x, DESKY + 0.34, z), String(i + 1))); }
  timestamp(g, f, [[796, 897, 'DAY 1'], [900, 973, 'DAY 3']], 250);
  if (st.shot === 9) confetti(g, f, 902, 973);
  if (st.shot === 10) { if (f >= 977 && f < 1000) chip(g, f, 977, 1000, 'NEXT DEMAND:', '#2a1630', 300, 66); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
