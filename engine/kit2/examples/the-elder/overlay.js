import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
import { CRISPS } from './world.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 20): LÄRABAR Fruit & Nut Bar, Peanut Butter Cookie (6 ct, H-E-B 5436087) — 230 cal, 7 g protein, 4 g fiber,
// longevity_friendly (ingredients: dates, peanuts, sea salt); Cashew Cookie (H-E-B 8795003) — 230 cal, 4 g protein, 3 g fiber, longevity_friendly.
const PHONE = {
  f0: 604, f1: 906, time: '6:48', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 640, screen: 'chat' }],
  taps: [{ f: 636, id: 'nav:Chat' }, { f: 652, id: 'input' }, { f: 724, id: 'send' }, { f: 790, id: 'card:Larabar PB Cookie' }],
  products: [{ name: 'Sandwich Cookies', kind: 'oreo', a: '140 cal', b: '1g fiber' }],
  chat: { greeting: 'Hi Opal! What are you shopping for?', typeA: 656, typeB: 718, text: 'Something like sandwich cookies, but Longevity friendly?', sendF: 726, replyF: 744, hiF: 770,
    reply: 'Longevity-friendly picks with a cookie feel:',
    cards: [
      { name: 'Larabar PB Cookie', kind: 'larab', sub: '230 cal · 4g fiber · 7g protein' },
      { name: 'Larabar Cashew Cookie', kind: 'larab', sub: '230 cal · 3g fiber · 4g protein' },
    ] },
};
/** nature-documentary lower third */
function lowerThird(g, f, f0, f1, title, sub) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 12), out = clamp01((f1 - f) / 8);
  g.save(); g.globalAlpha = out; const x = 70 - (1 - k) * 600, y = 1560;
  g.fillStyle = '#f2c14e'; g.fillRect(x, y - 70, 10, 150);
  g.fillStyle = 'rgba(20,24,18,0.72)'; rr(g, x + 22, y - 70, 880, 150, 14); g.fill();
  g.fillStyle = '#ffffff'; g.font = '46px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(title, x + 50, y - 22);
  g.fillStyle = '#f2c14e'; g.font = 'italic 600 34px Manrope'; g.fillText(sub, x + 52, y + 40); g.restore(); }
function iconChip(g, f, f0, f1, text, icon, x, y, bg) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.scale(k, k); g.font = '52px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 150;
  g.fillStyle = bg; rr(g, -w / 2, -54, w, 108, 54); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(-w / 2 + 58, 0, 42, 0, 7); g.fill(); productIcon(g, icon, -w / 2 + 58, 2, 0.8); g.fillStyle = '#fff'; g.fillText(text, -w / 2 + 116, 4); g.restore(); }
/** thought bubble with a sandwich cookie + heart */
function think(g, f, f0, f1, x, y) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out;
  for (const [dx, dy, r] of [[-150, 160, 16], [-110, 115, 24]]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + dx, y + dy, r * k, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); }
  g.translate(x, y); g.scale(k, k); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 170, 110, 0, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#2a1630'; g.beginPath(); g.arc(-10, 4, 56, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(-66, -4, 112, 16); g.lineWidth = 6; g.strokeRect(-66, -4, 112, 16);
  g.fillStyle = '#e0457b'; g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('♥', 100, -48); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) lowerThird(g, f, 20, 138, 'THE PRODUCE SECTION', '6:42 a.m. · the store is still asleep');
  if (st.shot === 2) lowerThird(g, f, 150, 215, 'THE ELDER', 'Homo longaevus · 92 years old');
  if (st.shot === 3) { lowerThird(g, f, 220, 290, 'OPAL', 'chasing longevity since 1934'); iconChip(g, f, 298, 345, 'LONGEVITY', 'salad', W / 2, 330, '#3f8f4f'); }
  if (st.shot === 4) iconChip(g, f, 347, 373, 'KALE', 'salad', W / 2, 330, '#3f8f4f');
  if (st.shot === 5) iconChip(g, f, 375, 399, 'BEANS', 'lentil', W / 2, 330, '#c98a4a');
  if (st.shot === 6) iconChip(g, f, 401, 430, 'BLUEBERRIES', 'yogurt', W / 2, 330, '#3b4fa8');
  if (st.shot === 7) stamp(g, f, 434, 472, W / 2, 330, 'FLAWLESS', { size: 120, fill: '#ffd84a', rot: -0.07 });
  if (st.shot === 8) { lowerThird(g, f, 478, 548, 'A WEAKNESS', 'the cookie aisle'); think(g, f, 556, 603, 760, 520); }
  if (st.shot === 9) drawPhone(g, f, PHONE);
  if (st.shot === 10) stamp(g, f, 926, 967, W / 2, 330, 'APPROVED', { size: 116, fill: '#ffffff', box: '#3f8f4f' });
  if (st.shot === 13) { callout(g, f, 1150, 1207, proj(CRISPS[0], CRISPS[1] + 0.22, CRISPS[2]), "NARRATOR'S CRISPS", { dx: -60, dy: -420, accent: '#d63a3a', size: 50 }); }
  captions(g, f);
}
