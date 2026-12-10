import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 340, f1: 708, time: '7:58', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 398, screen: 'chat' }],
  taps: [{ f: 396, id: 'nav:Chat' }, { f: 418, id: 'input' }, { f: 490, id: 'send' }, { f: 600, id: 'card:Kashi GO Chocolate Crunch' }],
  products: [
    { name: 'Marshmallow Cereal', kind: 'mallowc', a: '1g fiber', b: '150 cal' },
    { name: 'Bran Flakes', kind: 'branc', a: '5g fiber', b: '120 cal' },
  ],
  chat: { greeting: 'Hi Rina! What are you shopping for?', typeA: 425, typeB: 485, text: 'High fiber cereal that tastes like dessert?', sendF: 492, replyF: 515, hiF: 540,
    reply: 'High fiber picks with a chocolate fix:',
    cards: [
      { name: 'Kashi GO Chocolate Crunch', kind: 'kashigo', sub: '10g fiber · 10g protein · 210 cal' },
      { name: 'Kashi GO Peanut Butter', kind: 'kashigo', sub: '10g fiber · 10g protein · 220 cal' },
    ] },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 74) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -60, w, 120, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function board(g, f, rows, y0 = 300) { rows.forEach(([l, v, t, col], i) => { if (f < t) return; const k = backOut((f - t) / 7, 2);
  g.save(); g.translate(W / 2, y0 + i * 140); g.scale(k, k); g.fillStyle = col; rr(g, -330, -60, 660, 120, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.font = '52px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(l, -295, 6); g.textAlign = 'right'; g.font = '72px Archivo'; g.fillText(v, 295, 6); g.restore(); }); }
function meter(g, f) { if (f < 820) return; }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) banner(g, f, 6, 49, 'MORE FIBER', { y: 330, size: 84, bg: '#56a85e' });
  if (st.shot === 2) { board(g, f, [['FIBER', '1g', 90, '#e8483f']]); chip(g, f, 150, 200, 'MOSTLY MARSHMALLOWS', '#f06ea9', 1180, 56); }
  if (st.shot === 3) { chip(g, f, 203, 262, 'HIGH FIBER CEREAL', '#c9a36a', 330, 66); if (f >= 266) stamp(g, f, 266, 328, W / 2, 330, 'TASTES LIKE THE BOX', { size: 70, fill: '#ffffff', box: '#7a4a2f' }); }
  if (st.shot === 5 && f >= 742) stamp(g, f, 742, 781, W / 2, 330, '10G FIBER', { size: 110, fill: '#ffffff', box: '#56a85e' });
  if (st.shot === 6) chip(g, f, 784, 819, 'BOWL #2', '#7a3b1f', 330, 84);
  if (st.shot === 7 && f >= 852) stamp(g, f, 852, 912, W / 2, 330, 'BEHIND THE FLOUR', { size: 84, fill: '#ffd84a' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
