import { clamp01, easeOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 22): Lindsay Organic Pitted Greek Kalamata Olives, 6 oz (H-E-B 15918544) — 35 cal, tagged mediterranean;
// Triscuit Organic Thin Crisps Original, 6.5 oz (H-E-B 2242359) — 130 cal, tagged mediterranean. Cheetos Puffs party size — 160 cal
// (shown only as a plain PUFFS bag, no brand art).
const PHONE = {
  f0: 368, f1: 584, time: '1:12', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 396, screen: 'chat' }],
  taps: [{ f: 392, id: 'nav:Chat' }, { f: 420, id: 'input' }, { f: 484, id: 'send' }, { f: 556, id: 'card:Triscuit Thin Crisps' }],
  products: [{ name: 'Cheese Puffs', kind: 'puffs', a: '160 cal', b: '2g protein' }, { name: 'Lindsay Kalamata Olives', kind: 'olives', a: '35 cal', b: 'Mediterranean' }],
  chat: { greeting: 'Hi Kosta! What are you shopping for?', typeA: 428, typeB: 476, text: 'What would a Greek grandma snack on?', sendF: 486, replyF: 500, hiF: 512,
    reply: 'Two Mediterranean picks to try:',
    cards: [
      { name: 'Lindsay Kalamata Olives', kind: 'olives', sub: '35 cal · Mediterranean' },
      { name: 'Triscuit Thin Crisps', kind: 'triscuit', sub: '130 cal · Mediterranean' },
    ] },
};
/** label that fades/scales in place (never slides through the frame edge); auto-shrinks to keep >= 70 px side margins */
function label(g, f, f0, f1, text, bg, y = 300, size = 72, rot = -0.04, fg = '#ffffff') { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), sc = 0.92 + 0.08 * easeOut((f - f0) / 6);
  g.save(); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 90, fit = Math.min(1, (W - 140) / w);
  g.globalAlpha = a; g.translate(W / 2, y); g.rotate(rot); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.5); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 12; g.lineJoin = 'round'; g.strokeText(text, 0, 5); g.fillStyle = fg; g.fillText(text, 0, 5); g.restore(); }
/** phone overlay docked top-left at 0.56 scale (clear of every face); drawn whole offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = 0.56;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(56 - 220 * s, 60 - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { label(g, f, 10, 128, 'THE TOUGHEST JUDGE', '#2f6fb3', 300, 72); label(g, f, 140, 176, 'YIAYIA', '#1f1d26', 300, 84, -0.04, '#ffd84a'); }
  if (st.shot === 3) label(g, f, 186, 262, 'SNACK #1', '#e8483f', 300, 76);
  if (st.shot === 4) phoneDocked(g, f);
  if (st.shot === 5) label(g, f, 596, 640, 'ONE GROCERY RUN LATER', '#2f7d5b', 300, 64);
  if (st.shot === 6) label(g, f, 800, 850, 'ONE LAST CARD', '#1f1d26', 300, 72, -0.04, '#ffd84a');
  if (st.shot === 7) label(g, f, 866, 914, 'CALL YOUR GRANDMOTHER', '#e8483f', 300, 64);
  captions(g, f);
}
