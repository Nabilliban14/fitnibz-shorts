import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { VX, VZ } from './story.js';
export { fontsReady, setWords };
const PHONE = { // Nibz chat: "Cereal with more iron?" → Total Whole Grain (18mg iron a serving)
  f0: 463, f1: 654, time: '11:58', sortBar: false, nav: true, navActive: 'Chat', screens: [{ f: 0, screen: 'chat' }],
  chat: { greeting: 'Hi Vera! What are you shopping for?', text: 'Cereal with more iron?', typeA: 470, typeB: 494, sendF: 500, replyF: 522,
    reply: 'Total Whole Grain has 18mg of iron per serving, with 5g sugar.', hiF: 566,
    cards: [{ name: 'Total Whole Grain', kind: 'cereal', sub: '140 cal · 18mg iron', price: '' }] },
  taps: [{ f: 466, id: 'input' }, { f: 498, id: 'send' }, { f: 612, id: 'card:Total Whole Grain' }],
};
/** noir title card: white serif-ish caps on a black band */
function title(g, f, f0, f1, lines, y = 330) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 6) * clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(0,0,0,0.7)'; g.fillRect(0, y - 80, W, lines.length * 96 + 60);
  g.fillStyle = '#f4ecd8'; g.font = '68px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach((t, i) => g.fillText(t, W / 2, y + i * 96)); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 80) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) title(g, f, 4, 74, ['THE CASE OF THE', 'TIRED CLIENT']);
  if (st.shot === 2) chip(g, f, 100, 203, 'LOW IRON', '#a33a3a');
  if (st.shot === 4) callout(g, f, 306, 383, proj(VX - 0.16, 1.14, VZ + 0.12), '0.36 MG IRON', { dx: -200, dy: -330, accent: '#a33a3a', size: 56 });
  if (st.shot === 6) drawPhone(g, f, PHONE);
  if (st.shot === 7) stamp(g, f, 672, 705, W / 2, 360, 'CASE CLOSED', { size: 110, fill: '#ffffff', box: '#a33a3a' });
  if (st.shot === 8) chip(g, f, 712, 769, 'FEE: ONE BOX', '#2f6fb3');
  if (f >= 818) { g.fillStyle = `rgba(5,8,16,${0.62 * clamp01((f - 818) / 3)})`; g.fillRect(0, 0, W, H); }
  captions(g, f);
}
