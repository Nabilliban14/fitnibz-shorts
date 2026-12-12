import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { FX, FZ, PX, BZ } from './story.js';
import { CHIPB, KIMB, STACKP } from './world.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 328, f1: 616, time: '11:41', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 356, screen: 'chat' }],
  taps: [{ f: 354, id: 'nav:Chat' }, { f: 366, id: 'input' }, { f: 428, id: 'send' }, { f: 546, id: 'card:Cleveland Kitchen Kimchi' }],
  products: [{ name: "Lay's Classic Chips", kind: 'lays', a: '160 cal', b: '15 chips' }, { name: 'SkinnyPop Popcorn', kind: 'spop', a: '150 cal', b: '3.75 cups' }],
  chat: { greeting: 'Hi Priya! What are you shopping for?', typeA: 370, typeB: 424, text: 'A fermented side I can bring to a potluck?', sendF: 430, replyF: 462, hiF: 520,
    reply: 'Kimchi is fermented and easy to share. Here are two picks:',
    cards: [
      { name: 'Cleveland Kitchen Kimchi', kind: 'kimchi', sub: '10 cal · Probiotic · Fermented' },
      { name: 'Cleveland Kitchen Garlic Kraut', kind: 'kraut', sub: '10 cal · Probiotic · Fermented' },
    ] },
  steps: [{ f: 550, sheet: true }, { f: 584, verdict: true }],
  detail: { name: 'Cleveland Kitchen Kimchi', kind: 'kimchi', sub: '10 cal per serving · 16 oz', extra: 'Probiotic ✓ · Fermented ✓', verdict: 'A good fit for you' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** the fridge sign-up sheet, zoomed (same paper as the 3D sheet: cream, blue lines, POTLUCK header) */
const NAMES = [['Dale', 'chips'], ['Kim', 'chips'], ['Tom', 'chips'], ['Ana', 'chips'], ['Raj', 'chips'], ['Lou', 'chips'], ['Priya', 'something fermented']];
function signup(g, f, f0, f1, from) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 9, 1.8), out = clamp01((f1 - f) / 5);
  const x0 = W / 2 + 120, y0 = 440; g.save(); g.globalAlpha = out;
  g.strokeStyle = 'rgba(42,22,48,0.6)'; g.lineWidth = 6; g.setLineDash([12, 10]); g.beginPath(); g.moveTo(from.x, from.y); g.lineTo(x0, y0 + 234 * k); g.stroke(); g.setLineDash([]);
  g.translate(x0, y0); g.scale(0.78 * k, 0.78 * k); g.rotate(-0.03);
  g.fillStyle = '#fffdf6'; rr(g, -330, -300, 660, 600, 16); g.fill(); g.lineWidth = 12; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '58px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('POTLUCK', 0, -235);
  g.textAlign = 'left';
  NAMES.forEach(([n, d], i) => { const y = -150 + i * 64; g.strokeStyle = '#9fc3e6'; g.lineWidth = 3; g.beginPath(); g.moveTo(-290, y + 26); g.lineTo(290, y + 26); g.stroke();
    const me = i === 6, hi = me && f >= 206 ? clamp01((f - 206) / 6) : 0;
    if (hi) { g.fillStyle = `rgba(255,216,74,${0.9 * hi})`; rr(g, -300, y - 26, 600 * hi, 52, 10); g.fill(); }
    g.fillStyle = '#3b3f52'; g.font = '600 38px Manrope'; g.fillText(n, -280, y); g.fillStyle = me ? '#c2410c' : '#6b7280'; g.font = `${me ? 700 : 600} 38px Manrope`; g.fillText(d, -110, y); });
  g.restore(); }
function qmarks(g, f, p) { for (let i = 0; i < 3; i++) { const t = f - 252 - i * 7; if (t < 0) continue; const k = backOut(t / 8, 2.4), bob = 8 * Math.sin((f + i * 9) * 0.2);
  g.save(); g.translate(p.x + (i - 1) * 150, p.y - 60 - (i === 1 ? 70 : 0) + bob); g.rotate((i - 1) * 0.25); g.scale(k, k); g.font = '120px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 16; g.lineJoin = 'round'; g.strokeStyle = PLUM; g.strokeText('?', 0, 0); g.fillStyle = ['#ffd84a', '#ffffff', '#4fb3d9'][i]; g.fillText('?', 0, 0); g.restore(); } }
function tag(g, f, f0, p, text, bg = '#ffffff', col = PLUM, size = 46) { if (f < f0) return; const k = backOut((f - f0) / 6, 2.4);
  g.save(); g.translate(p.x, p.y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = Math.max(size * 1.3, g.measureText(text).width + 34);
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.7, w, size * 1.4, size * 0.7); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = col; g.fillText(text, 0, 3); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { banner(g, f, 8, 62, 'GUT HEALTH', { y: 330, size: 100, bg: '#2a9d8f' }); chip(g, f, 66, 148, 'POTLUCK IN 20 MIN', '#e8483f', 330, 72); }
  if (st.shot === 2) signup(g, f, 172, 244, proj(0.55, 1.38, -2.44));
  if (st.shot === 3) qmarks(g, f, proj(FX, 1.95, FZ));
  if (st.shot === 5) { CHIPB.forEach(([x, z], i) => tag(g, f, 677 + i * 4, proj(x, 1.2, z), String(i + 1), '#ffd84a'));
    tag(g, f, 734, proj(KIMB[0], 1.13, KIMB[1]), '1 KIMCHI', '#e2553a', '#ffffff', 46); }
  if (st.shot === 6) { chip(g, f, 776, 842, 'DALE · ACCOUNTING', '#4f8fd6', 330, 66); if (f >= 850) stamp(g, f, 850, 884, W / 2, 330, '"GROSS."', { size: 120, fill: '#ffffff', box: '#2a1630' }); }
  if (st.shot === 7) tag(g, f, 924, proj(STACKP[0], 1.02, STACKP[1]), 'PLATES 1 + 2', '#ffffff', PLUM, 40);
  if (st.shot === 7 && f >= 919) stamp(g, f, 919, 953, W / 2, 330, 'PLATE #3', { size: 140, fill: '#ffd84a' });
  drawPhone(g, f, PHONE);
  captions(g, f);
}
