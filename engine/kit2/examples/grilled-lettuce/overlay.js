import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { GRILL } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 262, f1: 636, time: '1:05', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 286, screen: 'chat' }],
  taps: [{ f: 282, id: 'nav:Chat' }, { f: 292, id: 'input' }, { f: 384, id: 'send' }],
  products: [],
  chat: { greeting: 'Hi Kai! What are you shopping for?', typeA: 296, typeB: 380, text: 'Something vegetarian I can grill, with real protein?', sendF: 386, replyF: 410,
    reply: 'Two vegetarian picks for the grill:', hi: [[440, 556, 0], [560, 636, 1]],
    cards: [
      { name: "Dr. Praeger's Grillhouse", kind: 'vburger', sub: '190 cal · 20g protein · Vegetarian' },
      { name: 'MorningStar Grillers', kind: 'grillers', sub: '140 cal · 16g protein · Vegetarian' },
    ] },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** Dad's typed question in a chat bubble (top of frame) */
function bubble(g, f, f0, text) { if (f < f0) return; const k = backOut((f - f0) / 8, 1.8), n = Math.min(text.length, Math.floor((f - f0 - 6) * 1.6));
  g.save(); g.translate(W / 2, 300); g.scale(k, k); g.font = '50px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#ffffff'; rr(g, -440, -110, 880, 220, 50); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#f97316'; g.font = '34px Archivo'; g.fillText('DAD → NIBZ', 0, -62);
  g.fillStyle = PLUM; g.font = '50px Archivo'; g.fillText(text.slice(0, Math.max(0, n)) + (n < text.length && Math.floor(f / 6) % 2 ? '|' : ''), 0, 20); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) banner(g, f, 6, 108, 'VEGETARIAN', { y: 330, size: 96, bg: '#56a85e' });
  if (st.shot === 2) { chip(g, f, 116, 214, 'DAD\'S PLAN FOR KAI:', '#4f8fd6', 300, 62); if (f >= 162) callout(g, f, 162, 214, proj(GRILL[0], GRILL[1] + 0.04, GRILL[2] + 0.1), 'GRILLED LETTUCE', { dx: -120, dy: 300, accent: '#56a85e' }); }
  if (st.shot === 3) stamp(g, f, 217, 256, W / 2, 330, "THAT'S THE PLAN", { size: 92, fill: '#ffd84a' });
  if (st.shot === 4) drawPhone(g, f, PHONE);
  if (st.shot === 5 && f >= 700) stamp(g, f, 700, 754, W / 2, 330, '"NOT REAL BURGERS"', { size: 80, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 6) { if (f >= 773) stamp(g, f, 773, 847, W / 2 - 250, 330, '1', { size: 150, fill: '#ffd84a' }); if (f >= 814) stamp(g, f, 814, 847, W / 2 + 250, 330, '2', { size: 150, fill: '#ffd84a' }); }
  if (st.shot === 7) bubble(g, f, 852, 'What else can I grill?');
  captions(g, f);
}
