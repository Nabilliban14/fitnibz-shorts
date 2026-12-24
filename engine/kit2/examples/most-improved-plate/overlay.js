import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, note } from './ui.js';
import { drawPhone, productIcon } from './phone.js';
export { fontsReady, setWords };
// Real DB numbers (PlanetScale products, Dec 24): Gatorade 20g Protein Bar — 360 cal, 20 g protein; Clif Builders — 290 cal, 20 g.
// Barebells, Quest and RXBAR use their label numbers (200/20, 190/21, 210/12).
const PRODUCTS = [
  { name: 'Quest Bar', kind: 'qbar2', a: '190 cal', b: '21g protein', cal: 190, protein: 21 },
  { name: 'Gatorade Protein Bar', kind: 'gtbar', a: '360 cal', b: '20g protein', cal: 360, protein: 20 },
  { name: 'RXBAR', kind: 'rxbar', a: '210 cal', b: '12g protein', cal: 210, protein: 12, fails: ['preset:Bulking'] },
  { name: 'Barebells Bar', kind: 'bbar2', a: '200 cal', b: '20g protein', cal: 200, protein: 20 },
  { name: 'Clif Builders', kind: 'cbuild', a: '290 cal', b: '20g protein', cal: 290, protein: 20 },
];
const PHONE = { // Filters → Macros → Goal Presets → Bulking, Sort by: Calories → Gatorade Protein Bar → "Meets every filter"
  f0: 375, f1: 628, time: '12:14', basis: 'Per Serving',
  macroRows: [['Protein (g) per 100 cal', 0.28, 0.72], ['Calories per serving', 0.45, 1.0]],
  steps: [{ f: 386, filters: true, tab: 'Macros' }, { f: 420, sel: 'preset:Bulking' }, { f: 440, filters: false }, { f: 460, sort: 'Calories' }, { f: 484, hi: 'Gatorade Protein Bar' }, { f: 496, sheet: true }, { f: 540, verdict: true }],
  taps: [{ f: 384, id: 'filters' }, { f: 418, id: 'preset:Bulking' }, { f: 438, id: 'done' }, { f: 458, id: 'sort:Calories' }, { f: 492, id: 'row:Gatorade Protein Bar' }],
  products: PRODUCTS,
  detail: { name: 'Gatorade Protein Bar', kind: 'gtbar', sub: '360 cal · 20g protein', extra: 'Whey protein bar', verdict: 'Meets every filter' },
};
const pop = (f, f0, f1) => ({ k: backOut(clamp01((f - f0) / 8), 1.8), a: clamp01((f - f0) / 4) * clamp01((f1 - f) / 6) });
const txt = (g, t, x, y, size, fill = '#ffffff', lw = 12) => { g.font = `${size}px Archivo`; g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = PLUM; g.strokeText(t, x, y); g.fillStyle = fill; g.fillText(t, x, y); };
/** award card: gold frame, "AND THE AWARD FOR" / MOST IMPROVED / PLATE */
function award(g, f, f0, f1, cy = 330) { if (f < f0 || f > f1) return; const { k, a } = pop(f, f0, f1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, cy); g.rotate(-0.025); g.scale(0.92 * Math.min(k, 1.06), 0.92 * Math.min(k, 1.06));
  const w = 800, h = 380; g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, -w / 2 + 12, -h / 2 + 14, w, h, 30); g.fill();
  g.fillStyle = '#7a1f2e'; rr(g, -w / 2, -h / 2, w, h, 30); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = '#f2c14e'; g.lineWidth = 7; rr(g, -w / 2 + 22, -h / 2 + 22, w - 44, h - 44, 18); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '700 34px Manrope'; g.fillStyle = '#ffe9b0'; g.fillText('AND THE AWARD FOR', 0, -118);
  txt(g, 'MOST IMPROVED', 0, -30, 100, '#ffd84a', 14); txt(g, 'PLATE', 0, 82, 100, '#ffd84a', 14);
  for (const s of [-1, 1]) { g.fillStyle = '#f2c14e'; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 13 : 30, an = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(s * 280 + r * Math.cos(an), -118 + r * Math.sin(an)); } g.closePath(); g.fill(); g.lineWidth = 4; g.strokeStyle = PLUM; g.stroke(); }
  g.restore(); }
/** name reveal chip */
function chip(g, f, f0, f1, text, bg, cy, size = 84, rot = -0.04, fg = '#ffffff') { if (f < f0 || f > f1) return; const { k, a } = pop(f, f0, f1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, cy); g.rotate(rot); g.scale(k, k);
  g.font = `${size}px Archivo`; const w0 = g.measureText(text).width + 100, fit = Math.min(1, (W - 160) / w0), w = w0;
  g.scale(fit, fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.5); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  txt(g, text, 0, 5, size, fg, 12); g.restore(); }
/** speech bubble chant "SPEECH!" with a tail toward a point */
function bubble(g, f, f0, f1, x, y, text, tx, ty, rot = 0.05) { if (f < f0 || f > f1) return; const { k, a } = pop(f, f0, f1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(k, k);
  g.font = '64px Archivo'; const w = g.measureText(text).width + 70, h = 110;
  g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(-30, h / 2 - 6); g.lineTo(tx, ty); g.lineTo(30, h / 2 - 6); g.closePath(); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke();
  rr(g, -w / 2, -h / 2, w, h, 40); g.fill(); g.stroke();
  g.fillStyle = '#ffffff'; g.fillRect(-26, h / 2 - 10, 52, 12);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c0392b'; g.fillText(text, 0, 4); g.restore(); }
/** flashback grade: sepia wash + soft vignette + cream photo border (no text; skipped by the text checker) */
function sepia(g) { if (globalThis.__noCaptions) return;
  g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'color'; g.fillStyle = 'rgba(150,105,55,0.85)'; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'source-over';
  const v = g.createRadialGradient(W / 2, H / 2, 380, W / 2, H / 2, 1150); v.addColorStop(0, 'rgba(60,35,15,0)'); v.addColorStop(1, 'rgba(60,35,15,0.55)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.fillStyle = '#f3e7cf'; g.fillRect(0, 0, W, 34); g.fillRect(0, H - 34, W, 34); g.fillRect(0, 0, 34, H); g.fillRect(W - 34, 0, 34, H);
  g.strokeStyle = 'rgba(80,55,30,0.6)'; g.lineWidth = 4; g.strokeRect(34, 34, W - 68, H - 68);
  g.restore(); }
/** "Breakfast · bar · Lunch · bar · Dinner" timeline */
function timeline(g, f, f0, f1, cy = 300) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 6);
  g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle';
  const items = ['Breakfast', 'bar', 'Lunch', 'bar', 'Dinner'], gap = 18; g.font = '46px Archivo';
  const ws = items.map((t) => (t === 'bar' ? 96 : g.measureText(t).width + 44)), tot = ws.reduce((p, q) => p + q, 0) + gap * 4;
  let x = W / 2 - tot / 2;
  g.strokeStyle = PLUM; g.lineWidth = 8; g.beginPath(); g.moveTo(x + 20, cy); g.lineTo(x + tot - 20, cy); g.stroke();
  items.forEach((t, i) => { const k = backOut(clamp01((f - f0 - i * 5) / 8), 2), cx = x + ws[i] / 2;
    g.save(); g.translate(cx, cy); g.scale(k, k);
    if (t === 'bar') { g.fillStyle = '#ffedd5'; g.beginPath(); g.arc(0, 0, 46, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); productIcon(g, 'gtbar', 0, 0, 0.85); }
    else { g.fillStyle = '#ffffff'; rr(g, -ws[i] / 2, -40, ws[i], 80, 40); g.fill(); g.lineWidth = 7; g.strokeStyle = PLUM; g.stroke(); g.font = '46px Archivo'; g.fillStyle = PLUM; g.fillText(t, 0, 4); }
    g.restore(); x += ws[i] + gap; });
  g.restore(); }
/** music notes rising from grandma's phone */
function notes(g, f, n, proj) { if (!n) return; const p = proj(n.x, n.y, n.z);
  for (let i = 0; i < 4; i++) { const t = ((f - n.f0) * 0.03 + i / 4) % 1; if (f - n.f0 < i * 7) continue;
    note(g, p.x + 30 + 60 * t + 22 * Math.sin(t * 9 + i), p.y - 30 - 230 * t, Math.sin(Math.PI * t), ['#e0457b', '#4f8fd6', '#f2a02c', '#2a9d8f'][i]); } }
/** phone overlay docked right at 0.62 scale; drawn whole offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = 0.9;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(W / 2 - 540 * s, 130 - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.flashback) { sepia(g); chip(g, f, 136, 232, 'LAST CHRISTMAS', '#8a6a3a', 250, 80, -0.03, '#fff3dd'); }
  if (st.shot === 1) { award(g, f, 8, 96, 330); chip(g, f, 102, 129, 'MALIK!', '#2f6b3f', 300, 110); }
  if (st.shot === 3) bubble(g, f, 240, 278, 790, 520, 'SPEECH!', 70, 110);
  if (st.shot === 5) phoneDocked(g, f);
  if (st.shot === 9) timeline(g, f, 645, 690, 300);
  if (st.shot === 7) { chip(g, f, 812, 850, '♪ PLAY-OFF ♪', '#c0392b', 300, 80); notes(g, f, st.notes, proj); }
  captions(g, f);
}
