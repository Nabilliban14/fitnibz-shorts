import { clamp01, easeOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 23 read-only query): Angie's BOOMCHICKAPOP Sea Salt Popcorn, 4.8 oz — 150 cal / 2 g protein;
// SKINNYPOP Original Popped Popcorn, 4.4 oz — 150 cal / 2 g protein. Chips shown only as a fictional "CHIPS" bag.
const PHONE = {
  f0: 344, f1: 452, time: '7:02', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 362, screen: 'chat' }],
  taps: [{ f: 358, id: 'nav:Chat' }, { f: 366, id: 'input' }, { f: 404, id: 'send' }, { f: 438, id: 'card:BoomChickaPop Sea Salt' }],
  products: [{ name: 'Potato Chips', kind: 'lays', a: '160 cal', b: '15 chips' }, { name: 'BoomChickaPop Sea Salt', kind: 'bcpop', a: '150 cal', b: 'High Volume' }],
  chat: { greeting: 'Hi Rocco! What are you shopping for?', typeA: 370, typeB: 400, text: "What's the most snack per calorie?", sendF: 406, replyF: 418, hiF: 432,
    reply: 'Try high-volume snacks:',
    cards: [
      { name: 'BoomChickaPop Sea Salt', kind: 'bcpop', sub: '150 cal · High Volume' },
      { name: 'SkinnyPop Original', kind: 'skpop', sub: '150 cal · High Volume' },
    ] },
};
/** label that fades/scales in place; auto-shrinks to keep >= 70 px side margins */
function label(g, f, f0, f1, text, bg, y = 300, size = 72, rot = -0.04, fg = '#ffffff') { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), sc = 0.92 + 0.08 * easeOut((f - f0) / 6);
  g.save(); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 90, fit = Math.min(1, (W - 140) / w);
  g.globalAlpha = a; g.translate(W / 2, y); g.rotate(rot); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.5); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 12; g.lineJoin = 'round'; g.strokeText(text, 0, 5); g.fillStyle = fg; g.fillText(text, 0, 5); g.restore(); }
/** phone overlay docked top-left at 0.56 scale (clear of Rocco's face on the right); drawn offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = 0.56;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(56 - 220 * s, 60 - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const Y = st.labelY ?? 1630;
  if (st.shot === 1) label(g, f, 8, 60, 'ATTEMPT: BIGGEST SNACK', '#1f3a6b', Y, 70, -0.04, '#ffd84a');
  if (st.shot === 2) label(g, f, 130, 182, '160 CALORIES', '#e8483f', Y, 76);
  if (st.shot === 3) label(g, f, 268, 336, 'POTATO CHIPS: 15', '#e8483f', Y, 72);
  if (st.shot === 4) phoneDocked(g, f);
  if (st.shot === 5) { label(g, f, 474, 510, '150 CAL OF POPCORN', '#2f7d5b', Y, 66);
    label(g, f, 512, 532, '1 CUP', '#1f3a6b', Y, 76, -0.04, '#ffd84a'); label(g, f, 534, 557, '2 CUPS', '#1f3a6b', Y, 76, -0.04, '#ffd84a'); }
  if (st.shot === 6) { label(g, f, 558, 576, '3 CUPS', '#1f3a6b', Y, 76, -0.04, '#ffd84a'); label(g, f, 578, 626, '4 CUPS', '#1f3a6b', Y, 76, -0.04, '#ffd84a');
    stamp(g, f, 630, 661, W / 2, Y, 'NEW RECORD', { size: 92, fill: '#ffd84a', rot: -0.08 }); }
  if (st.shot === 7) { stamp(g, f, 708, 742, W / 2, Y, 'ALSO A RECORD', { size: 80, fill: '#ffd84a', rot: -0.06 });
    label(g, f, 746, 829, 'SMALLEST SNACK EVER ATTEMPTED', '#e8483f', Y, 60); }
  captions(g, f);
}
