import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { SZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 305, f1: 571, time: '8:14', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 336, screen: 'chat' }],
  taps: [{ f: 334, id: 'nav:Chat' }, { f: 356, id: 'input' }, { f: 404, id: 'send' }, { f: 532, id: 'card:ChocZero Sea Salt Caramels' }],
  products: [
    { name: 'Milk Duds', kind: 'duds', a: '22g net carbs', b: '130 cal' },
    { name: 'Movie Popcorn', kind: 'chips', a: '18g net carbs', b: '150 cal' },
  ],
  chat: { greeting: 'Hi Kev! What are you shopping for?', typeA: 362, typeB: 398, text: 'Keto candy for movie night?', sendF: 406, replyF: 422, hiF: 532,
    reply: 'Low-carb picks for movie night:',
    cards: [
      { name: 'ChocZero Sea Salt Caramels', kind: 'czcar', sub: '1g net carbs · 30 cal' },
      { name: "Hershey's Zero Sugar Caramel", kind: 'hzero', sub: '1g net carbs · 120 cal' },
    ] },
};
function meter(g, f) { if (f < 220) return; const k = backOut((f - 220) / 8, 2), fill = smooth((f - 268) / 14);
  g.save(); g.translate(W / 2, 360); g.scale(k, k); g.fillStyle = '#ffffff'; rr(g, -380, -110, 760, 220, 34); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '48px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('DAILY CARB LIMIT', -340, -55); g.textAlign = 'right'; g.fillText('~20g', 340, -55);
  g.fillStyle = '#e5e7eb'; rr(g, -340, 0, 600, 60, 30); g.fill(); g.lineWidth = 6; g.stroke();
  const w = 600 * (22 / 20) * fill; g.save(); rr(g, -340, 0, Math.max(60, w), 60, 30); g.fillStyle = fill > 0.9 ? '#e8483f' : '#f2c14e'; g.fill(); g.restore();
  g.strokeStyle = PLUM; g.lineWidth = 6; g.beginPath(); g.moveTo(260, -12); g.lineTo(260, 72); g.stroke();
  if (fill > 0.9) { g.fillStyle = '#e8483f'; g.font = '40px Archivo'; g.textAlign = 'right'; g.fillText('1 SERVING', 330, 112); }
  g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = '78px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -60, w, 120, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 12, 55, 'KETO', { y: 330, size: 110, bg: '#e8833a' }); if (f >= 57) stamp(g, f, 57, 83, W / 2, 330, 'MOVIE NIGHT', { size: 100, fill: '#ffd84a' }); }
  if (st.shot === 2 && st.duds && f >= 139) callout(g, f, 139, 211, proj(st.duds[0], st.duds[1] + 0.05, st.duds[2] + 0.03), '22g NET CARBS / SERVING', { dx: 0, dy: -560, size: 46 });
  if (st.shot === 2 && f < 139 && f >= 100) stamp(g, f, 100, 138, W / 2, 330, 'MILK DUDS', { size: 100, fill: '#ffffff', box: '#7a3b1f' });
  if (st.shot === 3) meter(g, f);
  if (st.shot === 5 && f >= 600) stamp(g, f, 600, 633, W / 2, 330, 'BROUGHT HIS OWN', { size: 84, fill: '#ffffff', box: '#2a1630' });
  if (st.shot === 6) { chip(g, f, 636, 680, '+10 MINUTES', '#4f8fd6'); if (f >= 692) stamp(g, f, 692, 712, W / 2, 330, 'EMPTY', { size: 140, fill: '#ffffff', box: '#e8483f' }); }
  if (st.shot === 7 && f >= 728) stamp(g, f, 728, 759, W / 2, 330, "IT WASN'T KEV", { size: 90, fill: '#ffd84a' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
