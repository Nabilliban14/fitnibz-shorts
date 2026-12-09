import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
import { KX, KZ, MX, MZ } from './story.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 472, f1: 812, time: '5:41', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 524, screen: 'scan' }, { f: 600, screen: 'list' }],
  scan: { a: 524, hit: 592, pack: '#f4ecd8', band: '#56a85e', code: '8 50017 47301 2' },
  steps: [{ f: 604, sheet: true }, { f: 778, verdict: true }],
  taps: [{ f: 514, id: 'nav:Scan' }],
  products: [
    { name: 'Milk Chocolate Bar', kind: 'milkchoc', a: 'Contains milk', b: '210 cal' },
    { name: 'Whey Protein Bar', kind: 'wheybar', a: 'Contains whey', b: '200 cal' },
    { name: 'Honey Granola Bar', kind: 'honeybar', a: 'Contains honey', b: '190 cal' },
  ],
  detail: { name: 'No Cow Protein Bar', kind: 'nocow', sub: '200 cal · 20g plant protein', extra: '1g sugar · Dietary: Vegan ✓', verdict: 'Meets every filter' },
};
function xMark(g, f, f0, x, y, s = 1) { if (f < f0) return; const k = backOut((f - f0) / 7, 2.2); g.save(); g.translate(x, y); g.scale(k * s, k * s); g.lineCap = 'round';
  for (const [w, c] of [[44, PLUM], [26, '#e8483f']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); g.moveTo(-50, -50); g.lineTo(50, 50); g.moveTo(50, -50); g.lineTo(-50, 50); g.stroke(); } g.restore(); }
function check(g, f, f0, x, y, s = 1) { if (f < f0) return; const k = backOut((f - f0) / 6, 2.2); g.save(); g.translate(x, y); g.scale(k * s, k * s);
  g.fillStyle = '#22c55e'; g.beginPath(); g.arc(0, 0, 40, 0, 7); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-17, 0); g.lineTo(-5, 13); g.lineTo(18, -13); g.stroke(); g.restore(); }
function think(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; const x = Math.min(W - 230, p.x + 220), y = Math.max(330, p.y - 260);
  for (const [dx, dy, r] of [[-120, 150, 16], [-80, 110, 24]]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x + dx, y + dy, r * k, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); }
  g.translate(x, y); g.scale(k, k); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 170, 110, 0, 0, 7); g.fill(); g.lineWidth = 8; g.stroke(); productIcon(g, 'milkchoc', 0, 0, 1.7);
  g.fillStyle = '#e0457b'; g.font = '50px Archivo'; g.textAlign = 'center'; g.fillText('♥', 95, -50); g.restore(); }
function chip(g, f, f0, f1, text, bg) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 200); g.scale(k, k); g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 70;
  g.fillStyle = bg; rr(g, -w / 2, -52, w, 104, 52); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 4); g.restore(); }
function board(g, f) { const rows = [['LABELS READ', 40, 356], ['SNACKS EATEN', 0, 405]];
  rows.forEach(([l, n, t], i) => { if (f < t) return; const k = backOut((f - t) / 7, 2); const shown = n ? Math.round(n * clamp01((f - t) / 18)) : 0;
    g.save(); g.translate(W / 2, 300 + i * 140); g.scale(k, k); g.fillStyle = i ? '#e8483f' : '#ffffff'; rr(g, -330, -60, 660, 120, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
    g.fillStyle = i ? '#fff' : PLUM; g.font = '52px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(l, -295, 6); g.textAlign = 'right'; g.font = '72px Archivo'; g.fillText(String(shown), 295, 6); g.restore(); }); }
function mgrScan(g, f, proj) { if (f < 912) return; const c = proj(MX, 1.42, MZ), t = proj(MX, 1.75, MZ), r = Math.abs(c.y - t.y) * 1.15, k = easeOut((f - 912) / 8), hit = f >= 926;
  g.save(); g.strokeStyle = hit ? '#22c55e' : '#ffffff'; g.lineWidth = 12; g.lineCap = 'round'; const L = r * 0.45, s = r * (1.6 - 0.6 * k);
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const x = c.x + a * s, y = c.y + b * s; g.beginPath(); g.moveTo(x, y - b * L); g.lineTo(x, y); g.lineTo(x - a * L, y); g.stroke(); }
  if (hit) { const kk = backOut((f - 926) / 7, 2); g.translate(c.x, c.y + s + 80); g.scale(kk, kk); g.font = '50px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText('NOT A SNACK').width + 60;
    g.fillStyle = '#ffffff'; rr(g, -w / 2, -42, w, 84, 42); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#e8483f'; g.fillText('NOT A SNACK', 0, 4); }
  g.restore(); }
function nameTag(g, proj) { const p = proj(MX - 0.08, 1.12, MZ + 0.05); g.save(); g.translate(p.x, p.y); g.rotate(-0.05); g.fillStyle = '#ffffff'; rr(g, -78, -22, 156, 44, 10); g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#2a9d8f'; g.font = '26px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MANAGER', 0, 2); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 34, 66, 'MONDAY: VEGAN', '#56a85e'); chip(g, f, 68, 168, 'WEDNESDAY', '#4f8fd6'); think(g, f, 128, 168, proj(0.0, 1.5, -2.0)); }
  const hand = proj(KX - 0.34, 1.33, KZ + 0.1);
  if (st.shot === 2) xMark(g, f, 202, hand.x - 95, hand.y - 20, 0.5), f >= 202 && stamp(g, f, 202, 229, W / 2, 330, 'MILK', { size: 130, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 3) xMark(g, f, 266, hand.x - 95, hand.y - 20, 0.5), f >= 266 && stamp(g, f, 266, 291, W / 2, 330, 'WHEY', { size: 130, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 4) xMark(g, f, 329, hand.x - 95, hand.y - 20, 0.5), f >= 329 && stamp(g, f, 329, 352, W / 2, 330, 'HONEY', { size: 130, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 5) board(g, f);
  if (st.shot === 6 && f >= 788) stamp(g, f, 788, 825, W / 2, 1240, 'VEGAN ✓', { size: 90, fill: '#ffffff', box: '#56a85e' });
  if (st.shot === 7) [[-1.42, 1.3, KZ - 0.35], [-1.42, 0.85, KZ], [-1.42, 1.65, KZ - 0.2], [-1.42, 1.1, KZ + 0.35]].forEach(([x, y, z], i) => { const t = 836 + i * 20; if (f >= t) { const p = proj(x + 0.14, y + 0.18, z); check(g, f, t, p.x, p.y, 0.8); } });
  if (st.shot === 7 && f >= 840) stamp(g, f, 840, 905, W / 2, 330, 'SCAN EVERYTHING', { size: 84, fill: '#ffd84a' });
  if (st.shot === 8) { nameTag(g, proj); mgrScan(g, f, proj); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
