// The Case of the Soy Sauce — overlays: noir grade (blue-grey multiply, venetian-blind light), mugshot spotlight + suspect
// eyes + CLEAN stamps, the soy-sauce scan (conflict verdict), Filters → Gluten-Free → San-J Tamari, CASE CLOSED.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { SUS, SOY } from './world.js';
import { T, COLOR_F } from './story.js';
export { fontsReady, setWords };
const ALLG = ['Dairy', 'Eggs', 'Peanuts', 'Tree Nuts', 'Wheat', 'Soy', 'Sesame', 'Gluten'];
const PHONE_A = { // scan the soy sauce
  f0: 300, f1: 462, time: '8:47', sortBar: false, nav: true, navActive: 'Home', allergens: ALLG,
  screens: [{ f: 320, screen: 'scan' }, { f: 374, screen: 'list' }],
  scan: { a: 320, hit: 360, pack: '#3a2418', band: '#d63a3a', code: '0 41390 00001 2' },
  steps: [{ f: 300, sel: 'allg:Gluten' }, { f: 300, sel: 'allg:Wheat' }, { f: 376, sheet: true }, { f: 412, verdict: true }],
  taps: [{ f: 306, id: 'nav:Scan' }],
  products: [],
  detail: { name: 'Kikkoman Soy Sauce', kind: 'soysauce', sub: '10 cal · 1 Tbsp', extra: 'Allergens: Wheat, Soy', bad: true, verdict: 'Contains gluten, wheat,\nwhich you avoid' },
};
const PHONE_B = { // Filters → Tags → Dietary: Gluten-Free → San-J Tamari
  f0: 552, f1: 660, time: '8:49', sortBar: false, nav: true, navActive: 'Search', allergens: ALLG,
  dietary: ['Gluten-Free', 'Dairy-Free', 'Vegan', 'Vegetarian', 'Halal', 'Keto', 'Paleo'],
  steps: [{ f: 552, sel: 'allg:Gluten' }, { f: 552, sel: 'allg:Wheat' }, { f: 566, filters: true, tab: 'Tags' }, { f: 586, sel: 'diet:Gluten-Free' }, { f: 600, filters: false },
    { f: 612, hi: 'San-J Tamari' }, { f: 616, sheet: true }, { f: 635, verdict: true }],
  taps: [{ f: 564, id: 'filters' }, { f: 584, id: 'diet:Gluten-Free' }, { f: 598, id: 'done' }, { f: 612, id: 'row:San-J Tamari' }],
  products: [
    { name: 'Kikkoman Soy Sauce', kind: 'soysauce', a: '10 cal', b: 'Contains wheat', fails: ['diet:Gluten-Free'] },
    { name: 'San-J Tamari', kind: 'tamari', a: '10 cal', b: 'Gluten-Free' },
  ],
  detail: { name: 'San-J Tamari', kind: 'tamari', sub: '10 cal · Gluten Free Tamari', extra: 'Gluten-Free ✓', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 74, fg = '#fff') { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  if (w > 1000) g.scale(1000 / w, 1000 / w);
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = fg; g.fillText(text, 0, 5); g.restore(); }
/** case-file placard (typed label on a manila tab) */
function placard(g, f, f0, f1, text) { if (f < f0 || f > f1) return; const k = easeOut((f - f0) / 8), out = clamp01((f1 - f) / 4);
  g.save(); g.globalAlpha = out; g.translate(W / 2, 300 - (1 - k) * 40); g.rotate(-0.025); g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 90; g.fillStyle = '#e9d8a6'; rr(g, -w / 2, -56, w, 112, 14); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#2a1630'; g.fillText(text, 0, 4); g.restore(); }
/** noir grade: blue-grey multiply + film-style dark edges; venetian-blind light bands on room shots */
function noir(g, k, blinds, f) {
  if (k <= 0.001) return;
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgba(150,168,205,${0.55 * k})`; g.fillRect(0, 0, W, H); g.restore();
  if (blinds) { g.save(); g.translate(W / 2, H / 2); g.rotate(-0.42); g.fillStyle = `rgba(8,10,22,${0.3 * k})`;
    for (let i = -14; i <= 14; i++) { const y = i * 118 + 30; g.fillRect(-1500, y, 3000, 54); } g.restore(); }
}
/** interrogation spotlight: everything darkens outside a soft circle */
function spot(g, p, r, k) { if (k <= 0) return; const gr = g.createRadialGradient(p.x, p.y, r * 0.55, p.x, p.y, r * 1.7); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${0.62 * k})`);
  g.save(); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
/** cartoon eyes on a suspect: s = px size, mood: 'nervous' | 'happy' | 'shock' */
function eyes(g, p, s, mood, f, seed = 0) {
  g.save(); g.translate(p.x, p.y); g.lineWidth = Math.max(3, s * 0.16); g.strokeStyle = PLUM; g.lineCap = 'round';
  for (const sd of [-1, 1]) { const x = sd * s * 0.95;
    if (mood === 'happy') { g.beginPath(); g.arc(x, s * 0.25, s * 0.55, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); continue; }
    const big = mood === 'shock' ? 1.18 : 1;
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, 0, s * 0.62 * big, s * 0.8 * big, 0, 0, 7); g.fill(); g.stroke();
    const dart = mood === 'nervous' ? Math.sin(f * 0.35 + seed) * s * 0.22 : 0;
    g.fillStyle = PLUM; g.beginPath(); g.arc(x + dart, s * 0.12, s * 0.28 * (mood === 'shock' ? 0.7 : 1), 0, 7); g.fill(); }
  if (mood === 'nervous' || mood === 'shock') { g.fillStyle = '#9fd4ff'; g.beginPath(); const sx = s * 1.9, sy = -s * 0.6 + ((f + seed * 9) % 24) * s * 0.03; g.moveTo(sx, sy - s * 0.4); g.quadraticCurveTo(sx + s * 0.3, sy + s * 0.1, sx, sy + s * 0.25); g.quadraticCurveTo(sx - s * 0.3, sy + s * 0.1, sx, sy - s * 0.4); g.fill(); g.lineWidth = Math.max(2, s * 0.08); g.stroke(); }
  g.restore();
}
// where each suspect's face sits (front of the item)
const FACE = [[SUS[0][0], T + 0.075, SUS[0][1] + 0.1], [SUS[1][0], T + 0.06, SUS[1][1] + 0.03], [SUS[2][0], T + 0.035, SUS[2][1] + 0.13]];
const pxPerM = (proj, x, y, z) => { const a = proj(x, y, z), b = proj(x + 0.1, y, z); return Math.hypot(b.x - a.x, b.y - a.y) / 0.1; };
const NAMES = ['RICE', 'SALMON', 'SEAWEED'], CLEANF = [163, 206, 258], SHOT0 = [138, 185, 232];
export function drawOverlay(g, f, st, proj) {
  const k = st.noir;
  noir(g, k, st.shot === 1 || st.shot === 5 || st.shot === 7, f);
  if (st.shot === 1) { chip(g, f, 14, 74, 'CELIAC DISEASE', '#8a2a2a', 330, 76); placard(g, f, 79, 137, 'CASE FILE: SUSHI NIGHT'); }
  if (st.shot >= 2 && st.shot <= 4) {
    const i = st.shot - 2, [x, y, z] = FACE[i], p = proj(x, y, z), s = pxPerM(proj, x, y, z) * 0.022;
    spot(g, proj(x, y + 0.03, z), 300, 1);
    const clean = f >= CLEANF[i] + 2;
    eyes(g, p, s, clean ? 'happy' : 'nervous', f, i * 3);
    placard(g, f, SHOT0[i] + 1, SHOT0[i] + 60, `SUSPECT #${i + 1}: ${NAMES[i]}`);
    stamp(g, f, CLEANF[i], SHOT0[i] + 60, W / 2, 560, 'CLEAN', { size: 130, fill: '#ffffff', box: '#2a9d8f', rot: -0.1 });
    if (i === 2 && f >= 272) chip(g, f, 272, 293, 'AS A WHISTLE', '#4f8fd6', 700, 60);
  }
  if (st.shot === 6) {
    const p = proj(SOY[0], T + 0.205, SOY[1] + 0.04), s = pxPerM(proj, SOY[0], T + 0.2, SOY[1]) * 0.014;
    spot(g, proj(SOY[0], T + 0.15, SOY[1]), 340, 1);
    eyes(g, p, s, f >= 503 ? 'shock' : 'nervous', f, 5);
    placard(g, f, 477, 547, 'SUSPECT #4: SOY SAUCE');
    stamp(g, f, 503, 547, W / 2, 520, 'CONTAINS WHEAT', { size: 86, fill: '#ffffff', box: '#c0392b', rot: -0.08 });
  }
  if (st.shot === 8) {
    if (f >= COLOR_F) stamp(g, f, COLOR_F, 716, W / 2, 330, 'CASE CLOSED', { size: 120, fill: '#ffd84a', box: '#2a1630', rot: -0.06 });
    if (f >= 730) {
      for (let i = 0; i < 3; i++) { const [x, y, z] = FACE[i]; eyes(g, proj(x, y, z), pxPerM(proj, x, y, z) * 0.03, 'calm', f); }
      chip(g, f, 730, 783, 'INNOCENT ALL ALONG', '#2a9d8f', 330, 66);
    }
  }
  drawPhone(g, f, PHONE_A);
  drawPhone(g, f, PHONE_B);
  captions(g, f);
}
