import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { TIN, OTHERS, BOXH } from './world.js';
import { NX, DX, SZ, TX, LAUNCH } from './story.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 21): Quest 5g Protein Frosted Cookies (Birthday Cake / Chocolate Cake, 8 ct) — 90 cal, 5 g protein, 0–0.5 g sugar per cookie;
// Walmart Supercenter 13484 Northwest Fwy, Houston (WALMART:2257): $9.72, in stock (Walmart rows carry no aisle).
// Walmart bakery holiday white frosted sugar cookies, 10 ct — 180 cal, 1 g protein, 16 g sugar per cookie (shown unbranded).
const ROWS = [['Protein (g) per 100 cal', 0.5, 1.0], ['Calories per serving', 0.0, 0.45]];
const PHONE = {
  f0: 438, f1: 712, time: '1:58', macroRows: ROWS, basis: 'Per 100 Cal',
  steps: [{ f: 448, filters: true, tab: 'Macros' }, { f: 469, sel: 'preset:Cutting' }, { f: 482, filters: false }, { f: 500, sort: 'Protein' }, { f: 528, hi: 'Quest Frosted Cookies' }, { f: 545, sheet: true }, { f: 600, verdict: true }],
  taps: [{ f: 445, id: 'filters' }, { f: 467, id: 'preset:Cutting' }, { f: 480, id: 'done' }, { f: 498, id: 'sort:Protein' }, { f: 543, id: 'row:Quest Frosted Cookies' }],
  products: [
    { name: 'Frosted Sugar Cookies', kind: 'sugcook', a: '180 cal', b: '1g protein', cal: 180, protein: 0.6, fails: ['preset:Cutting'] },
    { name: 'Quest Frosted Choc Cake', kind: 'qfrost2', a: '90 cal', b: '5g protein', cal: 90, protein: 5.5 },
    { name: 'Chocolate Chip Cookies', kind: 'ccookie', a: '160 cal', b: '2g protein', cal: 160, protein: 1.2, fails: ['preset:Cutting'] },
    { name: 'Quest Frosted Cookies', kind: 'qfrost', a: '90 cal', b: '5g protein', cal: 90, protein: 5.6 },
  ],
  detail: { name: 'Quest Frosted Cookies', kind: 'qfrost', sub: '90 cal · 5g protein · 0.5g sugar', extra: 'Birthday Cake · 8 ct', verdict: 'Meets every filter',
    store: { name: 'Walmart Supercenter', addr: '13484 Northwest Fwy, Houston', aisle: 'In stock', dist: '', price: '$9.72', hiF: 655 } },
};
/** mission-control countdown panel (top): T-MINUS hh:mm:ss ticking down from 1:00:00 at frame 0 */
function hud(g, f, a, b, label = 'COOKIE EXCHANGE') {
  if (f < a || f > b) return; const k = backOut(clamp01((f - a) / 8), 1.8), out = clamp01((b - f) / 5);
  const sec = 3600 - Math.floor(f / 30), hh = String(Math.floor(sec / 3600)).padStart(2, '0'), mm = String(Math.floor(sec % 3600 / 60)).padStart(2, '0'), ss = String(sec % 60).padStart(2, '0');
  g.save(); g.globalAlpha = out; g.translate(W / 2, 250); g.scale(k, k);
  g.fillStyle = 'rgba(12,18,32,0.9)'; rr(g, -330, -88, 660, 176, 26); g.fill(); g.lineWidth = 6; g.strokeStyle = '#59c36a'; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#59c36a'; g.font = '34px Archivo'; g.fillText('MISSION: ' + label, 0, -46);
  g.fillStyle = '#ffffff'; g.font = '84px Archivo'; g.fillText(`T-${hh}:${mm}:${ss}`, 0, 22);
  const on = Math.floor(f / 10) % 2 === 0; g.fillStyle = on ? '#ff3b3b' : 'rgba(255,59,59,0.3)'; g.beginPath(); g.arc(-290, -46, 12, 0, 7); g.fill();
  g.restore();
}
/** red alert frame */
function alert(g, f, a, b) { if (f < a || f > b) return; const on = Math.floor((f - a) / 5) % 2 === 0, out = clamp01((b - f) / 5);
  g.save(); g.globalAlpha = (on ? 0.9 : 0.35) * out; g.lineWidth = 36; g.strokeStyle = '#ff3b3b'; g.strokeRect(18, 18, W - 36, H - 36); g.restore(); }
/** giant countdown digit */
function digit(g, f, a, b, txt, col = '#ffffff') { if (f < a || f > b) return; const L = f - a, k = backOut(clamp01(L / 6), 2.2), out = clamp01((b - f) / 4);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 240); g.scale(0.6 + 0.4 * k, 0.6 + 0.4 * k); g.font = '190px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = 30; g.strokeStyle = PLUM; g.strokeText(txt, 0, 10); g.fillStyle = col; g.fillText(txt, 0, 10); g.restore(); }
/** launch smoke puffs billowing out from the base of the box after it lands */
function smoke(g, f, p, scale) { const L = f - (LAUNCH + 8); if (L < 0 || L > 30) return;
  g.save(); for (let i = 0; i < 9; i++) { const side = i % 2 ? 1 : -1, t = clamp01((L - (i >> 1) * 2) / 22); if (t <= 0) continue;
    const x = p.x + side * (40 + 260 * easeOut(t)) * scale * (0.6 + 0.15 * (i >> 1)), y = p.y - 20 * scale - 60 * t * scale * (i % 3) / 2, r = (26 + 46 * t) * scale;
    g.globalAlpha = 1 - t; g.fillStyle = '#ffffff'; g.lineWidth = 6; g.strokeStyle = '#c9c2cf'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); }
  g.restore(); }
function confetti(g, f, a) { if (f < a) return; g.save(); for (let i = 0; i < 46; i++) { const L = f - a - (i % 6); if (L < 0) continue;
  const x = (i * 197) % W + Math.sin(L * 0.12 + i) * 30, y = -40 + L * (10 + (i % 5) * 2.4); if (y > 1250) continue;
  g.fillStyle = ['#ff5a4f', '#ffd84a', '#59c36a', '#5aa9ff', '#f48fb1'][i % 5]; g.translate(x, y); g.rotate(L * 0.2 + i); g.fillRect(-10, -5, 20, 10); g.setTransform(1, 0, 0, 1, 0, 0); }
  g.restore(); }
/** numbered badge over a 3D point */
function badge(g, f, f0, p, n) { if (f < f0) return; const k = backOut(clamp01((f - f0) / 6), 2.2);
  g.save(); g.translate(p.x, p.y - 70); g.scale(k, k); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(0, 0, 44, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = PLUM; g.font = '58px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 0, 4);
  g.beginPath(); g.moveTo(-14, 40); g.lineTo(0, 62); g.lineTo(14, 40); g.closePath(); g.fillStyle = '#ffd84a'; g.fill(); g.stroke(); g.restore(); }
/** radio waves beside Dev's headset */
function waves(g, f, p) { g.save(); g.lineWidth = 9; g.strokeStyle = '#59c36a'; g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const t = ((f * 0.06) + i / 3) % 1; g.globalAlpha = 1 - t; g.beginPath(); g.arc(p.x, p.y, 40 + 80 * t, -0.7 + Math.PI, 0.7 + Math.PI); g.stroke(); } g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) hud(g, f, 4, 92);
  if (st.shot === 2) banner(g, f, 118, 151, 'CUTTING', { y: 260, size: 100, bg: '#2a9d8f' });
  if (st.shot === 3) { hud(g, f, 152, 223); callout(g, f, 160, 223, proj(TIN[0], 0.88, TIN[2]), 'PAYLOAD', { dx: 260, dy: 260, accent: '#c0392b', size: 60 }); }
  if (st.shot === 4) stamp(g, f, 226, 292, W / 2, 380, '180 CAL EACH', { size: 108, fill: '#ffffff', box: '#c0392b' });
  if (st.shot === 5) { alert(g, f, 300, 355); stamp(g, f, 324, 355, W / 2, 380, 'PROBLEM', { size: 120, fill: '#ffd84a', rot: -0.06 }); }
  if (st.shot === 6) { hud(g, f, 356, 430); callout(g, f, 362, 430, proj(DX, 1.55, SZ), 'MISSION CONTROL', { dx: -40, dy: -260, accent: '#59c36a', size: 50 }); }
  if (st.shot === 7) drawPhone(g, f, PHONE);
  if (st.shot === 8) {
    stamp(g, f, 733, 764, W / 2, 1170, 'PAYLOAD SWAPPED', { size: 76, fill: '#ffffff', box: '#2a9d8f' });
    digit(g, f, 767, 790, '3'); digit(g, f, 791, 811, '2'); digit(g, f, 812, 834, '1');
    stamp(g, f, LAUNCH, 862, W / 2, 1170, 'LAUNCH!', { size: 120, fill: '#ffd84a', rot: -0.07 });
    const p = proj(TX + 0.05, 0.93, -0.38), q = proj(TX + 0.15, 0.93, -0.38); smoke(g, f, p, Math.abs(q.x - p.x) / 70); confetti(g, f, LAUNCH + 4);
  }
  if (st.shot === 9) waves(g, f, proj(DX - 0.24, 1.36, SZ));
  if (st.shot === 10) OTHERS.forEach(([x, z], i) => badge(g, f, 899 + i * 5, proj(x, 0.92 + BOXH, z), i + 1));
  if (st.shot === 11) { if (f < 986) OTHERS.forEach(([x, z], i) => badge(g, f, 960, proj(x, 0.92 + BOXH, z), i + 1)); confetti(g, f, 1000); }
  captions(g, f);
}
