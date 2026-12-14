import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = { // Nibz chat: sandwich cookies, no added sugar → HighKey
  f0: 360, f1: 580, time: '3:12', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 382, screen: 'chat' }],
  taps: [{ f: 378, id: 'nav:Chat' }, { f: 388, id: 'input' }, { f: 462, id: 'send' }],
  products: [],
  chat: { greeting: 'Hi Lucía! What are you shopping for?', typeA: 392, typeB: 456, text: 'Sandwich cookies with no added sugar?', sendF: 464, replyF: 482,
    reply: 'Sandwich cookies with no added sugar:', hi: [[505, 580, 0]],
    cards: [
      { name: 'HighKey Sandwich Cookies', kind: 'hkcook', sub: '70 cal · 0g sugar · No Added Sugar' },
      { name: 'Catalina Crunch Cookies', kind: 'ccrunch', sub: '90 cal · 2g sugar · No Added Sugar' },
    ] },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) banner(g, f, 6, 122, 'TYPE 2 DIABETES', { y: 330, size: 84, bg: '#4f8fd6' });
  if (st.shot === 2) { chip(g, f, 130, 227, 'SNACK BOSS', '#f06ea9', 300, 84); chip(g, f, 146, 227, 'AGE 9', '#2a9d8f', 440, 64); if (f >= 189) stamp(g, f, 189, 227, W / 2, 580, 'STRICT', { size: 110, fill: '#ffd84a' }); }
  if (st.shot === 3) { if (f >= 270) stamp(g, f, 270, 356, W / 2, 300, '14g SUGAR', { size: 100, fill: '#ffffff', box: '#e8483f' }); if (f >= 322) stamp(g, f, 322, 356, W / 2, 480, 'DENIED', { size: 150, fill: '#e8483f', rot: -0.12 }); }
  if (st.shot === 4) drawPhone(g, f, PHONE);
  if (st.shot === 5) stamp(g, f, 596, 640, W / 2, 330, 'APPROVED', { size: 140, fill: '#56c26a', rot: -0.1 });
  if (st.shot === 5 && f >= 648) chip(g, f, 648, 695, 'WHO TAUGHT YOU THIS?', '#4f8fd6', 330, 60);
  if (st.shot === 6 && f >= 726) chip(g, f, 726, 747, 'GRANDMA', '#b84a6a', 330, 84);
  if (st.shot === 7) { chip(g, f, 752, 833, 'THE REAL SNACK BOSS', '#b84a6a', 300, 66); chip(g, f, 806, 833, 'SINCE TUESDAY', '#2a9d8f', 450, 70); }
  captions(g, f);
}
