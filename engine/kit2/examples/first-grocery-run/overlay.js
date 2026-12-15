import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = { // Chat tab → Nibz → Crescent halal chicken card → product sheet with the H-E-B locator row
  f0: 380, f1: 664, time: '6:40', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 404, screen: 'chat' }],
  taps: [{ f: 400, id: 'nav:Chat' }, { f: 410, id: 'input' }, { f: 466, id: 'send' }, { f: 566, id: 'card:Crescent Halal Chicken' }],
  products: [],
  chat: { greeting: 'Hi Yusuf! What are you shopping for?', typeA: 412, typeB: 462, text: 'Where do I find halal chicken near me?', sendF: 468, replyF: 484,
    reply: 'Halal chicken near you:', hi: [[500, 566, 0]],
    cards: [
      { name: 'Crescent Halal Chicken', kind: 'cchick', sub: '120 cal · 25g protein · Halal' },
      { name: 'Crescent Chicken Tenders', kind: 'cchick', sub: '120 cal · 26g protein · Halal' },
    ] },
  steps: [{ f: 572, sheet: true }, { f: 598, verdict: true }],
  detail: { name: 'Crescent Halal Chicken', kind: 'cchick', sub: '120 cal · 25g protein', extra: 'Halal ✓ · Breast fillets', verdict: 'A good fit for you',
    store: { name: 'H-E-B', addr: 'In stock', dist: '0.6 mi', price: '$11.14', aisle: 'Meat Market · Back Wall', hiF: 630 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
function qmarks(g, f, p) { g.save(); g.font = '120px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = PLUM; g.fillStyle = '#ffd84a';
  [[-150, -40, 0], [0, -120, 8], [150, -50, 16]].forEach(([dx, dy, d]) => { const k = backOut((f - 290 - d) / 8, 2); if (k <= 0) return; const b = 8 * Math.sin((f + d) * 0.25);
    g.save(); g.translate(p.x + dx, p.y + dy + b); g.scale(k, k); g.strokeText('?', 0, 0); g.fillText('?', 0, 0); g.restore(); }); g.restore(); }
function steam(g, f, p) { g.save(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 12; g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const x0 = p.x - 60 + i * 60; g.beginPath(); for (let y = 0; y < 170; y += 8) { const x = x0 + 16 * Math.sin((y + f * 5 + i * 40) * 0.06); y ? g.lineTo(x, p.y - y) : g.moveTo(x, p.y - y); } g.stroke(); } g.restore(); }
/** incoming-call card (iOS-like, no logos) */
function callCard(g, f, f0) { if (f < f0) return; const k = 0.85 * backOut((f - f0) / 8, 1.8), cx = W / 2, cy = 380;
  g.save(); g.translate(cx, cy); g.scale(k, k);
  for (let i = 0; i < 2; i++) { const t = ((f - f0 + i * 12) % 24) / 24; g.strokeStyle = `rgba(86,168,94,${0.8 * (1 - t)})`; g.lineWidth = 10; g.beginPath(); g.arc(0, -40, 120 + t * 90, 0, 7); g.stroke(); }
  g.fillStyle = '#1f2430'; rr(g, -330, -200, 660, 400, 60); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(0, -90, 62, 0, 7); g.fill(); g.fillStyle = '#2a1630'; g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('M', 0, -86);
  g.fillStyle = '#ffffff'; g.font = '76px Archivo'; g.fillText('Mom', 0, 20); g.fillStyle = '#aab2c0'; g.font = '600 30px Manrope'; g.fillText('incoming call…', 0, 78);
  for (const [x, c] of [[-170, '#e8483f'], [170, '#56a85e']]) { g.fillStyle = c; g.beginPath(); g.arc(x, 140, 40, 0, 7); g.fill(); }
  g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) chip(g, f, 30, 157, 'FIRST APARTMENT', '#4f8fd6', 330, 80);
  if (st.shot === 2) chip(g, f, 162, 282, "MOM'S LIST", '#e8483f', 330, 84);
  if (st.shot === 3) qmarks(g, f, proj(-0.3, 1.95, -1.45));
  if (st.shot === 4) drawPhone(g, f, PHONE);
  if (st.shot === 5) { steam(g, f, proj(0.05, 1.0, -2.65)); chip(g, f, 680, 712, 'DINNER: HANDLED', '#56a85e', 330, 76); }
  if (st.shot === 7) callCard(g, f, 840);
  captions(g, f);
}
