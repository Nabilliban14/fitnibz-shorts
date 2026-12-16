import { clamp01, backOut } from './kit.js';
import { W, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { BREAD, SOUP, PASTA, BOARD } from './world.js';
export { fontsReady, setWords };
const PHONE = { // Nibz chat: "Low FODMAP pasta sauce?" → Fody Tomato Basil
  f0: 441, f1: 656, time: '7:48', sortBar: false, nav: true, screens: [{ f: 0, screen: 'chat' }],
  chat: { greeting: 'Hi Nadia! What are you shopping for?', text: 'Low FODMAP pasta sauce?', typeA: 448, typeB: 478, sendF: 486, replyF: 512,
    reply: 'Fody Tomato Basil is tagged Low FODMAP. No onion, no garlic.', hiF: 562,
    cards: [{ name: 'Fody Tomato Basil', kind: 'sauce', sub: '130 cal · Low FODMAP', price: '' }] },
  taps: [{ f: 444, id: 'input' }, { f: 484, id: 'send' }, { f: 600, id: 'card:Fody Tomato Basil' }],
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 20, 128, 'IBS', '#2a9d8f', 330, 96); chip(g, f, 136, 182, 'ANNIVERSARY DINNER', '#d6457a', 330, 76); }
  if (st.shot === 2) {
    const at = (p) => proj(p[0], p[1] + 0.1, p[2]);
    callout(g, f, 186, 212, at(BREAD), 'GARLIC', { dx: 250, dy: -120, accent: '#e8483f', size: 60 });
    callout(g, f, 220, 256, at(SOUP), 'ONION', { dx: 250, dy: -120, accent: '#e8483f', size: 60 });
    callout(g, f, 266, 330, at(PASTA), 'EXTRA GARLIC', { dx: 250, dy: -120, accent: '#e8483f', size: 60 });
  }
  if (st.shot === 4) drawPhone(g, f, PHONE);
  if (st.shot === 5) { stamp(g, f, 676, 722, W / 2, 330, 'DINNER: SAVED', { size: 96, fill: '#ffffff', box: '#2a9d8f' }); stamp(g, f, 724, 781, W / 2, 330, 'ANNIVERSARY: SAVED', { size: 80, fill: '#ffffff', box: '#d6457a' }); }
  if (st.shot === 6 && f >= 826) stamp(g, f, 826, 853, W / 2, 330, 'NOT SAVED', { size: 110, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 7) { chip(g, f, 911, 938, 'ALONE.', '#3b3f52', 330, 92); chip(g, f, 940, 983, 'VERY HAPPY', '#f2a02c', 330, 92); }
  captions(g, f);
}
