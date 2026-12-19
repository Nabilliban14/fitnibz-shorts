import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
import { VEND, CTR } from './world.js';
import { VX, VZ, LX, LZ } from './story.js';
export { fontsReady, setWords };
// real DB numbers: David High Protein Bar, Salted Peanut Butter 150 cal, 28 g protein, 0 g sugar (4 ct);
// BUILT Puff Brownie Batter 140 cal, 17 g; One 20g Protein Bar Birthday Cake 220 cal, 20 g. Candy bar: generic.
const PRODUCTS = [
  { name: 'Chocolate Candy Bar', kind: 'candy', a: '4g protein', b: '250 cal', cal: 250, protein: 4, fails: ['preset:Cutting'] },
  { name: 'ONE Bar', kind: 'onebar', a: '20g protein', b: '220 cal', cal: 220, protein: 20 },
  { name: 'Built Puff', kind: 'builtpuff', a: '17g protein', b: '140 cal', cal: 140, protein: 17 },
  { name: 'David Bar', kind: 'davidbar', a: '28g protein', b: '150 cal', cal: 150, protein: 28 },
];
const PHONE = { // Goal Presets → Cutting, Sort → Protein → David Bar
  f0: 362, f1: 582, time: '4:02', sortBar: true,
  macroRows: [['Protein (g) per 100 cal', 0.45, 1.0], ['Calories per serving', 0.0, 0.55]],
  steps: [{ f: 387, filters: true, tab: 'Macros' }, { f: 425, sel: 'preset:Cutting' }, { f: 441, filters: false }, { f: 455, sort: 'Protein' }, { f: 488, hi: 'David Bar' }, { f: 498, sheet: true }, { f: 560, verdict: true }],
  taps: [{ f: 384, id: 'filters' }, { f: 423, id: 'preset:Cutting' }, { f: 439, id: 'done' }, { f: 453, id: 'sort:Protein' }, { f: 495, id: 'row:David Bar' }],
  products: PRODUCTS,
  detail: { name: 'David Bar', kind: 'davidbar', sub: '150 cal · 28g protein · 0g sugar', extra: 'Salted Peanut Butter · 4 ct', verdict: 'Meets every filter' },
};
// ---------- retro pixel text: draw small, scale up with no smoothing ----------
const PX = document.createElement('canvas'); PX.width = 600; PX.height = 40; const pg = PX.getContext('2d');
function pixText(g, text, x, y, scale = 6, col = '#ffffff', align = 'center', shadow = '#120b14') {
  pg.clearRect(0, 0, 600, 40); pg.font = '13px Archivo'; pg.textBaseline = 'middle'; pg.textAlign = 'left';
  const w = Math.ceil(pg.measureText(text).width) + 2;
  pg.fillStyle = col; pg.fillText(text, 1, 20);
  // harden the edges: alpha threshold
  const im = pg.getImageData(0, 0, w + 2, 40), d = im.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 110 ? 255 : 0;
  pg.putImageData(im, 0, 0);
  const dw = (w + 2) * scale, dx = align === 'center' ? x - dw / 2 : align === 'right' ? x - dw : x;
  g.save(); g.imageSmoothingEnabled = false;
  if (shadow) { g.globalCompositeOperation = 'source-over'; g.filter = 'none';
    // shadow: draw a dark copy offset by one pixel-block
    const sc = document.createElement('canvas'); sc.width = w + 2; sc.height = 40; const sg = sc.getContext('2d'); sg.drawImage(PX, 0, 0); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = shadow; sg.fillRect(0, 0, w + 2, 40);
    for (const [ox, oy] of [[1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]) g.drawImage(sc, 0, 0, w + 2, 40, dx + ox * scale, y - 20 * scale + oy * scale, dw, 40 * scale);
  }
  g.drawImage(PX, 0, 0, w + 2, 40, dx, y - 20 * scale, dw, 40 * scale);
  g.restore();
  return dw;
}
function hpBar(g, x, y, w, h, frac, col, segs = 12) {
  g.fillStyle = '#120b14'; g.fillRect(x - 6, y - 6, w + 12, h + 12); g.fillStyle = '#3b3f52'; g.fillRect(x, y, w, h);
  const sw = w / segs;
  for (let i = 0; i < segs; i++) if ((i + 0.5) / segs <= frac + 1e-6) { g.fillStyle = col; g.fillRect(x + i * sw + 2, y + 2, sw - 4, h - 4); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + i * sw + 2, y + 2, sw - 4, 5); }
}
const hpAt = (f) => f < 313 ? 1 : f < 320 ? 1 - 0.65 * (f - 313) / 7 : f < 562 ? 0.35 : f < 580 ? 0.35 + 0.65 * (f - 562) / 18 : 1;
const enemyAt = (f) => f < 660 ? 1 : f < 682 ? 1 - (f - 660) / 22 : 0;
function playerHud(g, f) {
  const a = clamp01((f - 122) / 6); if (a <= 0) return;
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(18,11,20,0.78)'; g.fillRect(40, 140, 470, 130); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.strokeRect(46, 146, 458, 118);
  pixText(g, 'BREE', 70, 182, 4, '#ffd84a', 'left'); pixText(g, 'LV 9', 486, 182, 4, '#ffffff', 'right');
  const hp = hpAt(f); hpBar(g, 70, 216, 410, 30, hp, hp < 0.5 ? '#e8483f' : '#56c46a');
  g.restore();
}
function enemyHud(g, f) {
  if (f < 229 || f > 714) return; const a = clamp01((f - 229) / 6);
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(18,11,20,0.78)'; g.fillRect(570, 140, 470, 130); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.strokeRect(576, 146, 458, 118);
  pixText(g, 'VENDING MACHINE', 1010, 182, 3, '#ff8a7a', 'right');
  hpBar(g, 600, 216, 410, 30, enemyAt(f), '#e8483f');
  g.restore();
}
function bossHud(g, f) {
  if (f < 783) return; const a = clamp01((f - 783) / 6), s = backOut((f - 783) / 8, 2);
  g.save(); g.globalAlpha = a; g.translate(W / 2, 1600); g.scale(s, s);
  g.fillStyle = 'rgba(18,11,20,0.85)'; g.fillRect(-490, -80, 980, 170); g.strokeStyle = '#ffd84a'; g.lineWidth = 7; g.strokeRect(-484, -74, 968, 158);
  pixText(g, 'BOSS: THE DONUT BOX', 0, -28, 4, '#ffd84a'); hpBar(g, -450, 18, 900, 44, 1, '#c03ad6', 20);
  pixText(g, 'x12', 430, -28, 3, '#ffffff', 'right', null);
  g.restore();
}
function pixPop(g, f, f0, f1, text, x, y, scale, col, shake = 0) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 6, 2.2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x + (shake && f - f0 < 10 ? (f % 2 ? shake : -shake) : 0), y); g.scale(k, k); pixText(g, text, 0, 0, scale, col); g.restore();
}
function band(g, f, f0, f1, y, h) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 4); g.save(); g.globalAlpha = a * 0.8; g.fillStyle = '#120b14'; g.fillRect(0, y - h / 2, W, h); g.restore(); }
function menu(g, f, f0, f1) {
  if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 4);
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(18,11,20,0.88)'; g.fillRect(140, 1490, 800, 220); g.strokeStyle = '#ffffff'; g.lineWidth = 7; g.strokeRect(148, 1498, 784, 204);
  const blink = Math.floor((f - f0) / 6) % 2 === 0;
  if (blink) pixText(g, '>', 200, 1556, 5, '#ffd84a', 'left');
  pixText(g, 'USE FITNIBZ', 270, 1556, 5, '#ffd84a', 'left'); pixText(g, 'RUN', 270, 1646, 5, '#9aa3ad', 'left');
  g.restore();
}
function scan(g) { g.save(); g.fillStyle = 'rgba(0,0,0,0.05)'; for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 2); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 330, size = 72, rot = -0.04) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (f >= 122) scan(g);
  if (st.shot === 1) chip(g, f, 34, 118, 'CUTTING', '#2a9d8f', 330);
  if (st.shot === 2) { band(g, f, 152, 183, 1580, 190); pixPop(g, f, 154, 183, 'HOUR 9', W / 2, 1580, 12, '#ffd84a'); }
  if (st.shot === 3) {
    pixPop(g, f, 188, 226, 'ENEMY APPEARS!', W / 2, 420, 6, '#ff8a7a');
    if (f >= 284 && f <= 312) { const p = proj(VEND.x, 2.05, VEND.z + 0.4); pixPop(g, f, 284, 312, 'CANDY BAR!', Math.min(W - 260, Math.max(260, p.x)), p.y - 60, 5, '#ffd84a'); const q = proj(VEND.x - 0.12, 0.21, VEND.z + 0.5); callout(g, f, 292, 312, q, 'CANDY', { dx: -150, dy: 160, accent: '#e8483f', size: 40 }); }
    pixPop(g, f, 313, 345, 'CRITICAL HIT!', W / 2, 420, 6.5, '#e8483f', 10);
    if (f >= 316 && f <= 345) { const p = proj(VX + 0.45, 1.75, VZ); const t = (f - 316) / 29; g.save(); g.globalAlpha = 1 - t; pixText(g, '-65 HP', p.x, p.y - 60 * t, 5, '#ff5a5a'); g.restore(); }
  }
  if (st.shot === 5) { menu(g, f, 346, 363); if (f <= 596) { g.save(); g.translate(-136, 100 + 900 * smooth((f - 582) / 10)); g.scale(0.8, 0.8); drawPhone(g, f, PHONE); g.restore(); } }
  if (st.shot === 6) { band(g, f, 622, 656, 420, 120); pixPop(g, f, 624, 656, 'ITEM STORED: DAVID BAR x4', W / 2, 420, 4, '#7cffc4'); }
  if (st.shot === 7) {
    band(g, f, 682, 714, 430, 200); pixPop(g, f, 682, 714, 'DEFEATED!', W / 2, 400, 9, '#ffd84a');
    pixPop(g, f, 690, 714, '+500 XP', W / 2, 490, 5, '#7cffc4');
    if (f >= 684) for (let i = 0; i < 5; i++) { const a = i * 1.26 + f * 0.05; sparkle(g, W / 2 + 330 * Math.cos(a), 430 + 110 * Math.sin(a), 18 + 6 * Math.sin(f * 0.4 + i)); }
  }
  if (st.shot === 8) {
    if (f >= 731 && f < 781 && Math.floor((f - 731) / 8) % 2 === 0) { band(g, f, 731, 780, 1580, 150); pixText(g, '! WARNING: BOSS !', W / 2, 1580, 6, '#ff5a5a'); }
    bossHud(g, f);
  }
  playerHud(g, f);
  if (st.shot === 3 || st.shot === 5 || st.shot === 7) enemyHud(g, f);
  captions(g, f);
}
