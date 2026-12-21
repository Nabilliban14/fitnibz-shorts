import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { TOP, BTRAY } from './world.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 21): Milton's 10g Protein Crackers - Salt & Pepper, 4.25 oz (H-E-B 15559014) — 140 cal, 10 g protein, 3 g fiber, 0 g sugar;
// Quest 10g Protein Cheese Crackers - Cheddar Blast (H-E-B 9484516) — 130 cal, 10 g protein, 5 g fiber. Ritz Original (buttery crackers) — 80 cal, 1 g protein.
const PHONE = {
  f0: 562, f1: 822, time: '7:42', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 586, screen: 'chat' }],
  taps: [{ f: 584, id: 'nav:Chat' }, { f: 596, id: 'input' }, { f: 650, id: 'send' }, { f: 726, id: "card:Milton's Protein Crackers" }],
  products: [{ name: 'Buttery Crackers', kind: 'butcr', a: '80 cal', b: '1g protein' }, { name: "Milton's Protein Crackers", kind: 'milton', a: '140 cal', b: '10g protein' }],
  chat: { greeting: 'Hi Gloria! What are you shopping for?', typeA: 600, typeB: 644, text: 'A filling, high-protein swap for buttery crackers?', sendF: 652, replyF: 676, hiF: 698,
    reply: 'More protein and fiber per bite. Two crackers to try:',
    cards: [
      { name: "Milton's Protein Crackers", kind: 'milton', sub: '140 cal · 10g protein · 3g fiber' },
      { name: 'Quest Cheese Crackers', kind: 'qcrack', sub: '130 cal · 10g protein · 5g fiber' },
    ] },
  steps: [{ f: 730, sheet: true }, { f: 770, verdict: true }],
  detail: { name: "Milton's Protein Crackers", kind: 'milton', sub: '140 cal · 10g protein · 3g fiber', extra: 'Salt & Pepper · 4.25 oz · at H-E-B', verdict: 'A good fit for you' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** auction lot card: LOT #1 · FOUR BITES with four little bite dots */
function lot(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 330); g.rotate(-0.03); g.scale(k, k);
  g.fillStyle = '#fffdf2'; rr(g, -330, -120, 660, 240, 26); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#7a2232'; rr(g, -324, -114, 648, 74, 20); g.fill();
  g.fillStyle = '#f2c14e'; g.font = '46px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LOT #1', 0, -76);
  g.fillStyle = PLUM; g.font = '70px Archivo'; g.fillText('FOUR BITES', 0, 6);
  for (let i = 0; i < 4; i++) { const on = f >= f0 + 6 + i * 4; g.fillStyle = on ? '#2f7d5b' : '#e5e0d0'; g.beginPath(); g.arc(-90 + i * 60, 76, 18, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke(); }
  g.restore(); }
/** the complaint form, zoomed from the tent card */
function complaint(g, f, f0, f1, from) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 9, 1.7), out = clamp01((f1 - f) / 5);
  const x0 = 430, y0 = 500; g.save(); g.globalAlpha = out;
  g.strokeStyle = 'rgba(42,22,48,0.6)'; g.lineWidth = 6; g.setLineDash([12, 10]); g.beginPath(); g.moveTo(from.x, from.y); g.lineTo(x0 - 100, y0 + 205 * k); g.stroke(); g.setLineDash([]);
  g.translate(x0, y0); g.rotate(0.03); g.scale(0.82 * k, 0.82 * k);
  g.fillStyle = '#fffdf6'; rr(g, -380, -250, 760, 500, 18); g.fill(); g.lineWidth = 12; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#c0392b'; g.font = '58px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FORMAL COMPLAINT', 0, -180);
  g.textAlign = 'left'; const rows = [['To:', 'Management'], ['From:', 'The Buttery Crackers'], ['Re:', 'Lot #1 (four bites)']];
  rows.forEach(([a, b], i) => { const y = -90 + i * 66; g.strokeStyle = '#9fc3e6'; g.lineWidth = 3; g.beginPath(); g.moveTo(-330, y + 28); g.lineTo(330, y + 28); g.stroke();
    g.fillStyle = '#6b7280'; g.font = '600 38px Manrope'; g.fillText(a, -330, y); g.fillStyle = '#3b3f52'; g.font = '700 40px Manrope'; g.fillText(b, -200, y); });
  const t = clamp01((f - f0 - 22) / 26), line = '"We were at going twice."', n = Math.round(line.length * t);
  g.fillStyle = '#c2410c'; g.font = '700 42px Manrope'; g.textAlign = 'center'; g.fillText(line.slice(0, n), 0, 170);
  g.restore(); }
function shine(g, f, p) { for (let i = 0; i < 6; i++) { const t = ((f - 150) * 0.045 + i / 6) % 1; g.save(); g.globalAlpha = Math.sin(Math.PI * t); sparkle(g, p.x + 210 * Math.cos(i * 1.05 + 0.3), p.y - 40 + 120 * Math.sin(i * 1.05 + 0.3), 16 + 20 * Math.sin(Math.PI * t), i % 2 ? '#fff3b0' : '#ffffff'); g.restore(); } }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 6, 66, 'GLP-1', { y: 330, size: 110, bg: '#2f7d5b' }); chip(g, f, 72, 138, 'TINY APPETITE', '#e8833a', 330, 70); }
  if (st.shot === 2) { const p = st.plate ? proj(st.plate[0], st.plate[1], st.plate[2]) : { x: W / 2, y: 1000 }; if (f >= 182) shine(g, f, p); chip(g, f, 186, 220, 'PRECIOUS SPACE', '#7a2232', 330, 66); }
  if (st.shot === 3) lot(g, f, 292, 320);
  if (st.shot === 4) { chip(g, f, 324, 360, 'BIDDER #7', '#2a1630', 330, 60, -0.04, 330); callout(g, f, 366, 452, proj(BTRAY[0], TOP + 0.08, BTRAY[1]), 'BUTTERY · 1G PROTEIN', { dx: -110, dy: -300, accent: '#e9b24f', size: 52 }); }
  if (st.shot === 5) { stamp(g, f, 456, 486, W / 2, 330, 'GOING ONCE…', { size: 104, fill: '#ffd84a', rot: -0.06 }); stamp(g, f, 490, 533, W / 2, 330, 'GOING TWICE…', { size: 104, fill: '#ffb347', rot: 0.05 }); }
  if (st.shot === 6) stamp(g, f, 535, 559, W / 2, 330, 'WAIT!', { size: 150, fill: '#ffffff', box: '#2f7d5b', rot: -0.07 });
  if (st.shot === 7) drawPhone(g, f, PHONE);
  if (st.shot === 8) stamp(g, f, 846, 873, W / 2, 330, 'SOLD!', { size: 170, fill: '#ffd84a', rot: -0.08 });
  if (st.shot === 9) chip(g, f, 876, 927, 'SOLD: PROTEIN CRACKERS', '#2f7d5b', 330, 58);
  captions(g, f);
}
