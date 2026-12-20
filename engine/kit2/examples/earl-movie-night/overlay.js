import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner } from './ui.js';
import { drawPhone } from './phone.js';
import { EX, EZ, UX, UZ } from './story.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 20): Ricos White Cheddar Popcorn 4.4 oz — 160 cal, 250 mg sodium, tag contains_phosphate_additives, not kidney_friendly;
// SKINNYPOP White Cheddar Popped Popcorn 4.4 oz — 150 cal, 120 mg sodium, tag kidney_friendly (H-E-B 1848100).
// App wording (ProductFitPanel): a product that misses a need reads "Fits 0 of your 1 needs" / "Misses: Kidneys"; a full fit "A good fit for you".
const SCAN_A = { a: 412, hit: 462, pack: '#ffffff', band: '#f2a02c', code: '0 41570 05132 4' };
const SCAN_B = { a: 540, hit: 556, pack: '#ffffff', band: '#2bb3a3', code: '8 50251 00412 8' };
const PHONE = {
  f0: 392, f1: 632, time: '7:52', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 410, screen: 'scan' }],
  products: [
    { name: 'White Cheddar Popcorn', kind: 'ricos', a: '160 cal', b: '250mg sodium' },
    { name: 'SkinnyPop White Cheddar', kind: 'skpop', a: '150 cal', b: '120mg sodium' },
  ],
  steps: [{ f: 470, sheet: true }, { f: 499, verdict: true }, { f: 536, sheet: false }, { f: 566, sheet: true }, { f: 608, verdict: true }],
  taps: [{ f: 404, id: 'nav:Scan' }],
  detail: (f) => f < 540
    ? { name: 'White Cheddar Popcorn', kind: 'ricos', sub: '160 cal · 250mg sodium', extra: 'Fits 0 of your 1 needs', verdict: 'Misses: Kidneys', bad: true }
    : { name: 'SkinnyPop White Cheddar', kind: 'skpop', sub: '150 cal · 120mg sodium', extra: '✓ Kidneys', verdict: 'A good fit for you' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 64, rot = -0.04, x = W / 2) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** how-to title card: "EARL'S GUIDE TO MOVIE NIGHT" on a ticket stub */
function ticket(g, f, f0, f1) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 330); g.rotate(-0.03); g.scale(k, k);
  g.fillStyle = '#f4d35e'; rr(g, -430, -120, 860, 240, 26); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#17132a'; for (const sx of [-430, 430]) { g.beginPath(); g.arc(sx, 0, 34, 0, 7); g.fill(); }
  g.setLineDash([14, 12]); g.lineWidth = 5; g.beginPath(); g.moveTo(-330, -100); g.lineTo(-330, 100); g.stroke(); g.setLineDash([]);
  g.fillStyle = '#8e1f3a'; g.font = '40px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("EARL'S GUIDE TO", 45, -42);
  g.fillStyle = PLUM; g.font = '76px Archivo'; g.fillText('MOVIE NIGHT', 45, 32);
  g.save(); g.translate(-380, 0); g.rotate(-Math.PI / 2); g.font = '30px Archivo'; g.fillStyle = '#8e1f3a'; g.fillText('ADMIT ONE', 0, 0); g.restore();
  g.restore(); }
/** numbered step header: orange STEP pill with the number in a circle */
function step(g, f, f0, f1, n, text) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2 + (1 - k) * -W, 300); g.rotate(-0.03); g.font = '62px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle';
  const tw = g.measureText(text).width, w = tw + 200;
  g.fillStyle = '#ffffff'; rr(g, -w / 2, -64, w, 128, 64); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ea580c'; g.beginPath(); g.arc(-w / 2 + 66, 0, 48, 0, 7); g.fill(); g.lineWidth = 7; g.stroke();
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(String(n), -w / 2 + 66, 4);
  g.fillStyle = PLUM; g.textAlign = 'left'; g.fillText(text, -w / 2 + 134, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { ticket(g, f, 4, 121); chip(g, f, 20, 118, 'KIDNEY DISEASE', '#8e1f3a', 560, 54, 0.03); }
  if (st.shot === 2) step(g, f, 122, 195, 1, 'THE BIG COAT');
  if (st.shot === 3) { step(g, f, 196, 295, 2, 'POPCORN → POCKET'); callout(g, f, 262, 295, proj(-2.2 - 0.22, 0.84, -2.6), 'LEFT POCKET', { dx: 150, dy: 260, accent: '#ea580c', size: 52 }); }
  if (st.shot === 4) { step(g, f, 296, 388, 3, 'SCAN IT FIRST'); chip(g, f, 304, 388, 'NEW THIS YEAR', '#2a9d8f', 470, 50, 0.04); }
  if (st.shot === 5) { step(g, f, 646, 715, 4, 'ACT NATURAL'); }
  if (st.shot === 6) step(g, f, 716, 788, 5, 'SHARE WITH THE USHER');
  if (st.shot === 7) callout(g, f, 795, 825, proj(UX, 1.62, UZ), 'GRANDSON', { dx: 150, dy: -300, accent: '#b3263f', size: 58 });
  if (st.shot === 8) stamp(g, f, 828, 850, W / 2, 380, 'SAME COAT', { size: 120, fill: '#f4d35e', rot: -0.07 });
  if (st.shot === 4) { PHONE.scan = f < 538 ? SCAN_A : SCAN_B; drawPhone(g, f, PHONE); }
  captions(g, f);
}
