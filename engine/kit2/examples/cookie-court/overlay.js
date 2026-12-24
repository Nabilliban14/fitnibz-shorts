import { clamp01, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { IX, IZ, DX, DZ } from './story.js';
export { fontsReady, setWords };
// App moment 1 — Scan tab (barcode scanner) on the Exhibit A box with the user's need Health → Gut set:
// ProductFitPanel wording for a miss: "Fits 0 of your 1 needs" / "Misses: Gut". Moment 2 — product sheet for
// Alyssa's Chocobites (100 cal · 8g fiber · 2g sugar, Prebiotic) → "A good fit for you". No health claims, filter fit only.
const PHONE1 = {
  f0: 356, f1: 532, time: '10:15', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 0, screen: 'list' }, { f: 372, screen: 'scan' }, { f: 446, screen: 'list' }],
  scan: { a: 372, hit: 408, pack: '#f8bbd0', band: '#e8483f', code: '0 41498 18842 6', chip: 'Health: Gut', chipHi: [424, 449] },
  taps: [{ f: 367, id: 'nav:Scan' }],
  steps: [{ f: 446, sheet: true }, { f: 476, verdict: true }],
  products: [
    { name: 'Plain Kefir', kind: 'kefir', a: '110 cal', b: 'Probiotic' },
    { name: 'Napa Kimchi', kind: 'kimchi', a: '20 cal', b: 'Fermented' },
  ],
  detail: { name: 'Mini Frosted Sugar Cookies', kind: 'sugcook', sub: '130 cal · 12g sugar · 0g fiber', extra: 'Fits 0 of your 1 needs', verdict: 'Misses: Gut', bad: true },
};
const CHOCO = { name: "Alyssa's Chocobites", kind: 'chocob', sub: '100 cal · 8g fiber · 2g sugar', verdict: 'A good fit for you' };
const PHONE2 = {
  f0: 756, f1: 862, time: '10:16', sortBar: false, nav: true, navActive: 'Search',
  screens: [{ f: 0, screen: 'list' }],
  taps: [{ f: 763, id: "row:Alyssa's Chocobites" }],
  steps: [{ f: 767, sheet: true }, { f: 836, verdict: true }],
  products: [{ name: "Alyssa's Chocobites", kind: 'chocob', a: '100 cal', b: '8g fiber' }, { name: 'Plain Kefir', kind: 'kefir', a: '110 cal', b: 'Probiotic' }],
  detail: (f) => (f >= 800 ? { ...CHOCO, tags: ['Prebiotic'] } : CHOCO),
};
/** phone overlay docked top-right at scale s (clear of every face); drawn whole offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f, P, s = 0.6, left = false) { if (f < P.f0 || f > P.f1 + 8) return;
  const a = clamp01((f - P.f0) / 8) * clamp01((P.f1 + 8 - f) / 8), fd = Math.max(P.f0 + 12, Math.min(P.f1, f));
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(left ? 56 - 220 * s : W - 56 - 860 * s, 70 - 250 * s); phg.scale(s, s); drawPhone(phg, fd, P); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
/** label that fades/scales in place; auto-shrinks to keep >= 70 px side margins */
function label(g, f, f0, f1, text, bg, y = 300, size = 72, rot = -0.04, fg = '#ffffff') { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), sc = 0.92 + 0.08 * easeOut((f - f0) / 6);
  g.save(); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 90, fit = Math.min(1, (W - 140) / w);
  g.globalAlpha = a; g.translate(W / 2, y); g.rotate(rot); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.5); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 12; g.lineJoin = 'round'; g.strokeText(text, 0, 5); g.fillStyle = fg; g.fillText(text, 0, 5); g.restore(); }
/** "gurgle" squiggle icon by the stomach: three wobbly waves + two bubbles, pulsing */
function gurgle(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), k = backOut((f - f0) / 8, 2);
  g.save(); g.globalAlpha = a; g.translate(p.x, p.y); g.scale(k, k); g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < 3; i++) { const y = -36 + i * 34, ph = f * 0.45 + i * 1.3, wd = 92 - i * 10;
    g.beginPath(); for (let x = -wd / 2; x <= wd / 2; x += 4) g.lineTo(x, y + Math.sin(x * 0.16 + ph) * 9); g.lineWidth = 17; g.strokeStyle = PLUM; g.stroke(); g.lineWidth = 9; g.strokeStyle = '#9be37a'; g.stroke(); }
  for (const [x, y, r, d] of [[56, -52, 13, 0], [72, -10, 9, 7]]) { const pr = 1 + 0.18 * Math.sin((f + d) * 0.5); g.beginPath(); g.arc(x, y, r * pr, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); }
  g.restore(); }
/** manila evidence tag with a string to the held box */
function evTag(g, f, f0, f1, p, text) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 5), k = backOut((f - f0) / 8, 2);
  const tx = p.x - 315, ty = p.y + 90; g.save(); g.globalAlpha = a;
  g.beginPath(); g.moveTo(p.x - 125, p.y - 20); g.quadraticCurveTo(p.x - 170, p.y + 60, tx + 100, ty); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke();
  g.translate(tx, ty); g.rotate(0.12 * Math.sin((f - f0) * 0.15) * clamp01((f1 - f) / 30)); g.scale(k, k);
  g.font = '44px Archivo'; const w = g.measureText(text).width + 64, h = 84;
  g.beginPath(); g.moveTo(-w / 2, -h / 2 + 22); g.lineTo(-w / 2 + 22, -h / 2); g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2 + 22, h / 2); g.lineTo(-w / 2, h / 2 - 22); g.closePath();
  g.fillStyle = '#f3d58a'; g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.beginPath(); g.arc(-w / 2 + 22, 0, 9, 0, 7); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 4; g.stroke();
  g.fillStyle = PLUM; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 14, 4); g.restore(); }
/** speech bubble with a tail toward the speaker */
function bubble(g, f, f0, f1, x, y, tail, text, size = 76) { if (f < f0 || f > f1) return; const a = clamp01((f1 - f) / 5), k = backOut((f - f0) / 7, 2.4);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-0.05); g.scale(k, k); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 80, h = size * 1.7;
  g.beginPath(); g.moveTo(-w / 2 + 70, h / 2 - 4); g.lineTo(tail[0] - x, tail[1] - y); g.lineTo(-w / 2 + 140, h / 2 - 4); g.closePath(); g.fillStyle = '#ffffff'; g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(-w / 2 + 74, h / 2 - 9); g.lineTo(-w / 2 + 136, h / 2 - 9); g.lineWidth = 12; g.strokeStyle = '#ffffff'; g.stroke();
  g.fillStyle = '#d64545'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = PLUM; g.lineJoin = 'round'; g.strokeText(text, 0, 5); g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) stamp(g, f, 8, 44, W / 2, 215, 'ORDER!', { size: 120, fill: '#ffffff', box: '#7a4524' });
  if (st.shot === 2) gurgle(g, f, 64, 146, proj(IX + 0.36, 1.0, IZ));
  if (st.shot === 3) stamp(g, f, 194, 230, W / 2, 215, 'ON TRIAL', { size: 116, fill: '#ffffff', box: '#c0262d' });
  if (st.shot === 4 && st.exA) evTag(g, f, 250, 338, proj(st.exA[0], st.exA[1], st.exA[2]), 'EXHIBIT A');
  if (st.shot === 5) phoneDocked(g, f, PHONE1, 0.72);
  if (st.shot === 6) { const m = proj(DX + 0.42, 1.95, DZ); bubble(g, f, 566, 600, W / 2 + 130, 215, [m.x, m.y], 'OBJECTION!'); }
  if (st.shot === 7) stamp(g, f, 606, 634, W / 2, 215, 'OVERRULED', { size: 112, fill: '#ffd84a' });
  if (st.shot === 8) label(g, f, 662, 745, 'NEW WITNESS', '#2f6fb3', 210, 80);
  if (st.shot === 9) phoneDocked(g, f, PHONE2, 0.72);
  if (st.shot === 10) label(g, f, 898, 944, 'CHANGING SIDES', '#c0262d', 210, 72);
  captions(g, f, st.shot === 5 || st.shot === 9 ? 1480 : st.shot === 11 ? 1640 : 1365);   // clear of faces and of the box labels   // Imani's phone close-ups: captions clear her face
}
