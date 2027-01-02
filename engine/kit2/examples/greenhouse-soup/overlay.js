// Only Thing Not Growing — overlays: BULKING chip, PROGRESSO LIGHT numbers card, 10:00 / 12:00 FEED timestamps, JUST THE SOUP pill,
// 400 PLANTS counter, FED EVERY 2 HRS / LUNCH: 140 CAL chips, the Fitnibz phone (Nibz chat → Campbell's Chunky → sheet + Far West H-E-B;
// one opaque sliding layer), NEXT DAY chip + PER LUNCH 140 → 310 CAL card + SAME THERMOS pill, TOMATOES 1 · LUCA 0.5 chip, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
// Real DB numbers (PlanetScale read-only, Jan 2): Progresso Light Chicken & Dumpling Soup 18.5 oz (id 175465, H-E-B 1280657) 70 cal / 5 g per cup;
// Campbell's Chunky Creamy Chicken & Dumplings Soup 15.25 oz bowl (id 170848, H-E-B 569229) 310 cal / 12 g; Far West H-E-B (store 96): Aisle 5, B6, $1.98, in stock.
const CHUNKY = "Campbell's Chunky Chicken & Dumplings", LIGHT = 'Progresso Light Chicken & Dumpling';
const PHONE = {
  f0: 534, f1: 714, time: '12:20', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 556, screen: 'chat' }],
  taps: [{ f: 552, id: 'nav:Chat' }, { f: 561, id: 'input' }, { f: 603, id: 'send' }, { f: 668, id: 'card:' + CHUNKY }],
  steps: [{ f: 672, sheet: true }, { f: 688, verdict: true }],
  products: [{ name: 'Progresso Light Soups', kind: 'soup', a: '70 cal', b: '5g protein' }, { name: 'Vegetable Soups', kind: 'soupc', a: '90 cal', b: '3g protein' }],
  chat: { greeting: 'Hi Luca! What are you shopping for?', typeA: 565, typeB: 598, text: "I'm bulking. Soup with more calories?", sendF: 605, replyF: 632,
    reply: 'Try a heartier soup. These have more calories per serving:', hiF: 668,
    cards: [{ name: CHUNKY, kind: 'soupc2', sub: '310 cal · 12g protein' }, { name: LIGHT, kind: 'soup', sub: '70 cal · 5g protein per cup' }] },
  detail: { name: CHUNKY, kind: 'soupc2', sub: '310 cal · 12g protein', extra: '15.25 oz bowl · 1 serving', verdict: 'Meets every filter',
    store: { name: 'Far West H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$1.98', aisle: 'Aisle 5, B6', hiF: 700 } },
};
const PH = { cx: 300, top: 90, s: 0.72 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.drawImage(PH_OFF, 0, 0); } // one opaque layer that slides in/out (no alpha fade)
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function numbers(g, f, f0, f1, fB, y, head, a, b, accent = '#3f8f4f', sep = ' · ') {
  if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 8, 2)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 880, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '48px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; g.fillStyle = PLUM; const tw = g.measureText(a + sep + b).width;
  g.textAlign = 'left'; g.fillText(a, -tw / 2, 46);
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xa = -tw / 2 + g.measureText(a + sep).width; g.save(); g.translate(xa, 46); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(b, 0, 0); g.restore();
    g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(a).width, 46); }
  g.restore();
}
/** little FEED timestamp chip: clock time + a green FEED tag */
function feed(g, f, f0, f1, x, y, time) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.5)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.rotate(-0.03);
  g.font = '62px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'left'; const tw = g.measureText(time).width; g.font = '40px Archivo'; const fw = g.measureText('FEED').width;
  const w = tw + fw + 130, h = 104; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 52); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.font = '62px Archivo'; g.fillStyle = PLUM; g.fillText(time, -w / 2 + 38, 5);
  g.fillStyle = '#3f8f4f'; rr(g, -w / 2 + 58 + tw, -30, fw + 36, 60, 30); g.fill(); g.font = '40px Archivo'; g.fillStyle = '#fff'; g.fillText('FEED', -w / 2 + 76 + tw, 3);
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 8, 141, 'BULKING', '#e8833a', 190, 70);
  if (st.shot === 2) numbers(g, f, 146, 218, 172, 1650, 'PROGRESSO LIGHT · 2 CUPS', '140 CAL', '10g PROTEIN', '#2f6fb3');
  if (st.shot === 3) { feed(g, f, 300, 339, 300, 330, '10:00'); feed(g, f, 316, 339, 780, 330, '12:00'); }
  if (st.shot === 4) chip(g, f, 348, 392, 'JUST THE SOUP', '#d9557a', 1640, 66, 0.03);
  if (st.shot === 5) { const n = Math.round(400 * smooth((f - 398) / 40)); chip(g, f, 404, 457, n + ' PLANTS', '#3f8f4f', 1640, 76); }
  if (st.shot === 6) { chip(g, f, 470, 527, 'FED EVERY 2 HRS', '#3f8f4f', 330, 62, -0.03); chip(g, f, 492, 527, 'LUCA: 140 CAL SOUP', '#e8833a', 1640, 62, 0.03); }
  if (st.shot === 7) phone(g, f, PHONE);
  if (st.shot === 8) { chip(g, f, 738, 770, 'NEXT DAY', '#3b3f52', 190, 64); numbers(g, f, 742, 809, 752, 1650, 'PER LUNCH', '140 cal', '310 CAL', '#3f8f4f', ' → ');
    chip(g, f, 786, 809, 'SAME THERMOS', '#2f6f5e', 190, 62); }
  if (st.shot === 9) chip(g, f, 876, 911, 'TOMATOES 1 · LUCA 0.5', '#d64545', 330, 62);
  captions(g, f, st.shot === 1 ? 1560 : 1365); // shot 1: captions below the crate top so they never sit on the thermos being set down
}
