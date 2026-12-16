import { clamp01, easeOut, backOut } from './kit.js';
import { W, PLUM, rr, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = { // Scan tab → Pure Protein bar → Meets every filter
  f0: 415, f1: 696, time: '2:17', sortBar: false, nav: true, navActive: 'Home',
  screens: [{ f: 0, screen: 'list' }, { f: 452, screen: 'scan' }, { f: 548, screen: 'list' }],
  scan: { a: 452, hit: 520, pack: '#3b3f52', band: '#2f6fb3', code: '7 49826 57521 1' },
  steps: [{ f: 552, sheet: true }, { f: 668, verdict: true }],
  taps: [{ f: 448, id: 'nav:Scan' }],
  products: [{ name: 'Candy Bar', kind: 'candy', a: '250 cal', b: '4g protein' }],
  detail: { name: 'Pure Protein Bar', kind: 'pbar', sub: '200 cal · 20g protein', extra: 'Chocolate Peanut Butter · 2g sugar', verdict: 'Meets every filter' },
};
/** GPS banner (car-nav style card at the top): arrow icon + distance + street text */
function gps(g, f, f0, f1, big, small, icon = 'right', col = '#1f6f5c') {
  if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = out; g.translate(0, (1 - k) * -260);
  const x = 70, y = 200, w = W - 140, h = 190;
  g.shadowColor = 'rgba(0,0,0,0.35)'; g.shadowBlur = 30; g.fillStyle = col; rr(g, x, y, w, h, 40); g.fill(); g.shadowBlur = 0; g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  const cx = x + 110, cy = y + h / 2; g.strokeStyle = '#ffffff'; g.fillStyle = '#ffffff'; g.lineWidth = 16; g.lineCap = 'round'; g.lineJoin = 'round';
  if (icon === 'right') { g.beginPath(); g.moveTo(cx - 25, cy + 50); g.lineTo(cx - 25, cy - 5); g.lineTo(cx + 25, cy - 5); g.stroke(); g.beginPath(); g.moveTo(cx + 22, cy - 32); g.lineTo(cx + 52, cy - 5); g.lineTo(cx + 22, cy + 22); g.closePath(); g.fill(); }
  else if (icon === 'flag') { g.beginPath(); g.moveTo(cx - 30, cy + 55); g.lineTo(cx - 30, cy - 50); g.stroke(); g.beginPath(); g.moveTo(cx - 24, cy - 50); g.lineTo(cx + 45, cy - 30); g.lineTo(cx - 24, cy - 8); g.closePath(); g.fill(); }
  else if (icon === 'spin') { g.lineWidth = 14; g.beginPath(); g.arc(cx, cy, 40, f * 0.25, f * 0.25 + 4.6); g.stroke(); }
  else { g.beginPath(); g.moveTo(cx, cy + 55); g.lineTo(cx, cy - 40); g.stroke(); g.beginPath(); g.moveTo(cx - 30, cy - 20); g.lineTo(cx, cy - 55); g.lineTo(cx + 30, cy - 20); g.closePath(); g.fill(); }
  g.fillStyle = '#ffffff'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '68px Archivo'; g.fillText(big, x + 200, cy - 28);
  g.font = '700 40px Manrope'; g.fillStyle = 'rgba(255,255,255,0.88)'; g.fillText(small, x + 202, cy + 42);
  g.restore();
}
function chip(g, f, f0, f1, text, bg, y = 480, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** fuel gauge insert (dashboard style), needle on E, fuel light blinking */
function gauge(g, f, f0, f1) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8);
  const cx = W * 0.77, cy = 1080; g.save(); g.translate(cx, cy); g.scale(0.62 * k, 0.62 * k);
  g.fillStyle = '#1d2230'; g.beginPath(); g.arc(0, 0, 230, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = PLUM; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#c9ced6'; g.beginPath(); g.arc(0, 0, 214, 0, 7); g.stroke();
  for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.15 + 0.7 * i / 8); g.strokeStyle = i === 0 ? '#e8483f' : '#ffffff'; g.lineWidth = i % 4 === 0 ? 12 : 6; g.beginPath(); g.moveTo(170 * Math.cos(a), 170 * Math.sin(a)); g.lineTo(140 * Math.cos(a), 140 * Math.sin(a)); g.stroke(); }
  g.fillStyle = '#ffffff'; g.font = '62px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('E', 118 * Math.cos(Math.PI * 1.15) + 6, 118 * Math.sin(Math.PI * 1.15) + 4); g.fillText('F', 118 * Math.cos(Math.PI * 1.85) - 6, 118 * Math.sin(Math.PI * 1.85) + 4);
  const a = Math.PI * (1.17 + 0.02 * Math.sin(f * 0.6)); g.strokeStyle = '#e8483f'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(160 * Math.cos(a), 160 * Math.sin(a)); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill();
  if (Math.floor((f - f0) / 8) % 2 === 0) { g.fillStyle = '#ffb000'; g.translate(0, 95); rr(g, -32, -38, 44, 66, 8); g.fill(); g.fillRect(-26, -54, 32, 18); g.strokeStyle = '#ffb000'; g.lineWidth = 7; g.beginPath(); g.moveTo(12, -20); g.lineTo(30, -20); g.lineTo(30, 18); g.stroke(); }
  g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) gps(g, f, 2, 101, '0.5 mi', 'Turn right · Gas station', 'right');
  if (st.shot === 2) { chip(g, f, 116, 160, 'CUTTING', '#2a9d8f', 330, 92); chip(g, f, 162, 206, 'ROAD TRIP', '#e8833a', 330, 92); }
  if (st.shot === 3) gps(g, f, 214, 288, 'Arrived', 'Candy aisle', 'flag', '#b8467a');
  if (st.shot === 4) callout(g, f, 292, 373, proj(200.72, 1.2, -1.78), '250 CAL · 4G PROTEIN', { dx: -60, dy: 330, accent: '#e8483f', size: 50 });
  if (st.shot === 5) gps(g, f, 374, 411, 'Recalculating', 'Finding a better route...', 'spin', '#3b3f52');
  if (st.shot === 6) drawPhone(g, f, PHONE);
  if (st.shot === 7) stamp(g, f, 716, 751, W / 2, 330, 'ROUTE COMPLETE', { size: 96, fill: '#ffffff', box: '#1f6f5c' });
  if (st.shot === 8) gps(g, f, 756, 808, '48 mi', 'Continue on the highway', 'up');
  if (st.shot === 9) gauge(g, f, 826, 859);
  captions(g, f);
}
