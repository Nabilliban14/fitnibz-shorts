import { clamp01, smooth, easeOut, backOut, lerp } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
export { setWords };
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
const panel = (name, x0, y0, x1, y1) => { if (globalThis.__OV) globalThis.__OV.push({ name, r: { x0, y0, x1, y1 } }); };
/** slammed word in a box: small settle (1.12 → 1), so it never grows past the frame margins */
function stamp(g, f, f0, f1, x, y, text, { size = 130, fill = '#ffd84a', stroke = PLUM, rot = -0.05, box = null, lw = 20 } = {}) {
  const L = f - f0; if (L < 0 || f > f1) return;
  const k = backOut(L / 7, 2.0), sc = 1.12 - 0.12 * k, out = clamp01((f1 - f) / 5);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp01(L / 3) * out;
  g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (box) { const w = g.measureText(text).width + 90; g.fillStyle = box; rr(g, -w / 2, -size * 0.72, w, size * 1.44, 28); g.fill(); g.lineWidth = 12; g.strokeStyle = stroke; g.stroke(); }
  g.lineWidth = lw; g.strokeStyle = stroke; g.strokeText(text, 0, 6); g.fillStyle = fill; g.fillText(text, 0, 6);
  g.restore();
}
// Sweet Loren's Gluten Free & Vegan Chocolate Chunk Cookie Dough (DB: 120 cal, tags nut_free; H-E-B 10604515):
// Mueller H-E-B, Aisle 12, A76, $5.98, in stock (product_store_junction, store 639).
const DETAIL = { name: "Sweet Loren's Dough", kind: 'sldough', sub: '120 cal · Chocolate Chunk', extra: 'Avoid: Peanuts, Tree Nuts ✓', verdict: 'Meets every filter',
  store: { name: 'Mueller H-E-B', logo: HEB, addr: 'In stock', dist: '', price: '$5.98', aisle: 'Aisle 12, A76', hiF: 897 } };
const PHONE = {
  f0: 646, f1: 916, time: '6:40', sortBar: false,
  allergens: ['Dairy', 'Eggs', 'Fish', 'Shellfish', 'Tree Nuts', 'Peanuts', 'Wheat', 'Soy', 'Sesame', 'Gluten'],
  dietary: ['Halal', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Nut-Free'],
  steps: [{ f: 690, filters: true, tab: 'Macros' }, { f: 708, tab: 'Tags' }, { f: 741, sel: 'allg:Peanuts' }, { f: 765, sel: 'allg:Tree Nuts' }, { f: 782, filters: false },
    { f: 798, hi: "Sweet Loren's Dough" }, { f: 812, sheet: true }, { f: 830, verdict: true }],
  taps: [{ f: 688, id: 'filters' }, { f: 706, id: 'tab:Tags' }, { f: 739, id: 'allg:Peanuts' }, { f: 763, id: 'allg:Tree Nuts' }, { f: 780, id: 'done' }, { f: 810, id: "row:Sweet Loren's Dough" }],
  products: [
    { name: 'Nutter Butter Cookies', kind: 'nbutter', a: 'Contains peanuts', b: '130 cal', fails: ['allg:Peanuts'] },
    { name: 'Pecan Sandies', kind: 'sandies', a: 'Contains pecans', b: '80 cal', fails: ['allg:Tree Nuts'] },
    { name: "Sweet Loren's Dough", kind: 'sldough', a: 'Nut-free', b: '120 cal' },
    { name: 'Almond Biscotti', kind: 'biscotti', a: 'Contains almonds', b: '110 cal', fails: ['allg:Tree Nuts'] },
    { name: 'H-E-B Snickerdoodles', kind: 'snick', a: 'Nut-free', b: '110 cal' },
  ],
  detail: DETAIL,
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 70) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }

// ---------------- road-trip map card ----------------
const PINS = { home: [140, 560, 'HOME', '#4f8fd6'], heb: [255, 470, 'H-E-B', '#2a9d8f'], bakery: [430, 330, 'BAKERY', '#e0457b'], gas: [650, 470, 'GAS', '#e8483f'], almond: [790, 215, 'ALMONDS', '#c98a4a'] };
const ROUTE = ['home', 'heb', 'bakery', 'gas', 'almond'];
const STAGE = { 1: { upto: 2, title: 'STOP 1: BAKERY', mile: 6 }, 2: { upto: 3, title: 'STOP 2: GAS STATION', mile: 17 }, 3: { upto: 4, title: 'STOP 3: ALMOND SHOP', mile: 31 }, 4: { upto: 4, title: 'WAIT...', mile: 40 } };
function pathPts(i0, i1) { return ROUTE.slice(i0, i1 + 1).map((k) => PINS[k]); }
function drawPath(g, pts, k, col, dash = true) {
  const segs = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); tot += d; }
  let left = tot * clamp01(k), head = pts[0];
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = col; if (dash) g.setLineDash([28, 20]);
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && left > 0; i++) { const t = Math.min(1, left / segs[i - 1]); head = [lerp(pts[i - 1][0], pts[i][0], t), lerp(pts[i - 1][1], pts[i][1], t)]; g.lineTo(head[0], head[1]); left -= segs[i - 1]; }
  g.stroke(); g.restore(); return head;
}
function pin(g, x, y, label, col, s = 1, lab = true) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = col; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-34, -40, -30, -78, 0, -80); g.bezierCurveTo(30, -78, 34, -40, 0, 0); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, -52, 12, 0, 7); g.fill();
  if (lab && label === 'H-E-B') { const bw = 120, bh = bw * 174 / 500; g.fillStyle = '#ffffff'; rr(g, -bw / 2 - 8, 12, bw + 16, bh + 12, 14); g.fill(); g.lineWidth = 4; g.strokeStyle = PLUM; g.stroke(); g.drawImage(HEB, -bw / 2, 18, bw, bh); }
  else if (lab) { g.font = '30px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(label).width + 26; g.fillStyle = '#ffffff'; rr(g, -w / 2, 12, w, 42, 14); g.fill(); g.lineWidth = 4; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.fillText(label, 0, 34); }
  g.restore();
}
function carIcon(g, x, y) { g.save(); g.translate(x, y); g.fillStyle = '#2a9d8f'; rr(g, -30, -18, 60, 30, 10); g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#1d2230'; for (const dx of [-16, 16]) { g.beginPath(); g.arc(dx, 13, 8, 0, 7); g.fill(); } g.restore(); }
function drawMap(g, f, stage, f0, f1) {
  if (f < f0 || f > f1) return;
  const S = STAGE[stage], inK = Math.min(1.03, backOut((f - f0) / 9, 1.3)), out = clamp01((f1 - f) / 6);
  panel('map', W / 2 - 460 * 0.62 * inK, 395 - 350 * 0.62 * inK, W / 2 + 460 * 0.62 * inK, 395 + 350 * 0.62 * inK);
  const cw = 920, ch = 700, x0 = W / 2 - cw / 2, y0 = 420;
  g.save(); g.globalAlpha = out; g.translate(W / 2, 395); g.scale(inK * 0.62, inK * 0.62); g.rotate(-0.02); g.translate(-W / 2, -(y0 + ch / 2)); // small, in the sky band above the car roof
  // paper
  g.fillStyle = '#f6ecd2'; rr(g, x0, y0, cw, ch, 36); g.fill(); g.lineWidth = 12; g.strokeStyle = PLUM; g.stroke();
  g.save(); rr(g, x0, y0, cw, ch, 36); g.clip(); g.translate(x0, y0);
  // roads, park, river (simple map art)
  g.fillStyle = '#cfe8b0'; g.beginPath(); g.ellipse(560, 620, 200, 90, 0.2, 0, 7); g.fill();
  g.strokeStyle = '#9fd0e6'; g.lineWidth = 34; g.beginPath(); g.moveTo(-20, 250); g.bezierCurveTo(220, 180, 330, 640, 960, 610); g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 22; for (const [a, b, c, d] of [[0, 520, 920, 420], [300, 0, 420, 700], [0, 150, 920, 260], [700, 0, 620, 700]]) { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  // title + mile chip
  g.font = '50px Archivo'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = PLUM; g.fillText(S.title, 40, 70);
  g.font = '36px Archivo'; const mt = `MILE ${S.mile}`, mw = g.measureText(mt).width + 40; g.fillStyle = '#ffd84a'; rr(g, cw - mw - 36, 40, mw, 60, 30); g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.textAlign = 'center'; g.fillText(mt, cw - mw / 2 - 36, 72);
  // route so far (previous legs full, this leg animates)
  const L = f - f0, prevK = 1, legK = stage === 4 ? 1 : smooth((L - 4) / 22);
  const upto = S.upto;
  if (upto - 1 >= 1) drawPath(g, pathPts(0, upto - 1), prevK, '#f2a02c');
  const head = drawPath(g, pathPts(upto - 1, upto), legK, '#f2a02c');
  // pins
  let back = null;
  if (stage === 4) back = drawPath(g, [PINS.almond, PINS.gas, PINS.heb], smooth((L - 6) / 20), '#e8483f', false);
  for (let i = 0; i <= Math.min(upto, 4); i++) { const p = PINS[ROUTE[i]]; const isHeb = ROUTE[i] === 'heb'; const bob = isHeb && stage === 4 && L > 26 ? 1 + 0.25 * Math.abs(Math.sin((L - 26) * 0.3)) : 1; pin(g, p[0], p[1], stage === 4 && ROUTE[i] === 'almond' ? 'YOU · MILE 40' : p[2], p[3], bob, true); }
  if (stage === 4) {
    carIcon(g, back[0], back[1] - 4);
    if (L > 28) { const k2 = backOut((L - 28) / 8, 2); g.save(); g.translate(470, 640); g.scale(k2, k2); g.rotate(-0.05); g.font = '38px Archivo'; g.textAlign = 'center'; const t = '0.4 MI FROM HOME', w = g.measureText(t).width + 50; g.fillStyle = '#e8483f'; rr(g, -w / 2, -34, w, 68, 34); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(t, 0, 4); g.restore(); }
  } else carIcon(g, head[0], head[1] - 4);
  g.restore(); g.restore();
}
function smell(g, f, f0, f1, p0, p1) {
  if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 6), L = f - f0;
  g.save(); g.globalAlpha = out; g.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const o = (i - 1) * 46, k = clamp01((L - i * 3) / 14);
    g.beginPath(); for (let t = 0; t <= k; t += 0.04) { const x = lerp(p0.x + o, p1.x + o * 0.4, t) + 22 * Math.sin(t * 12 + f * 0.25 + i), y = lerp(p0.y, p1.y, t); if (t === 0) g.moveTo(x, y); else g.lineTo(x, y); }
    g.lineWidth = 20; g.strokeStyle = PLUM; g.stroke(); g.lineWidth = 11; g.strokeStyle = '#f2d3a0'; g.stroke();
  }
  g.restore();
}
const PC = document.createElement('canvas'); PC.width = W; PC.height = H;
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { chip(g, f, 40, 98, 'PEANUT ALLERGY', '#e8483f', 1200, 76); chip(g, f, 102, 152, 'COOKIE SWAP: TOMORROW', '#4f8fd6', 1200, 58); }
  if (st.map) drawMap(g, f, st.map, { 1: 156, 2: 327, 3: 466, 4: 929 }[st.map], { 1: 200, 2: 370, 3: 505, 4: 990 }[st.map]);
  if (st.shot === 3 && f >= 289) stamp(g, f, 289, 326, W / 2, 1240, 'MAY CONTAIN PEANUTS', { size: 64, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 5 && f >= 400) stamp(g, f, 400, 465, 300, 860, 'NOPE', { size: 120, fill: '#ffffff', box: '#e8483f' });
  if (st.shot === 7) smell(g, f, 512, 577, proj(300.75, 0.85, -1.8), proj(300.62, 1.45, -0.9));
  if (st.shot === 8) { chip(g, f, 580, 620, 'MILE 40', '#2a1630', 330, 96); chip(g, f, 604, 620, 'PULLED OVER', '#f2a02c', 470, 56); }
  if (st.shot === 9) { // smaller, on the left so Marco's face stays clear; fades in/out in place (never slides across the frame edge)
    const a = smooth((f - PHONE.f0) / 10) * (1 - smooth((f - PHONE.f1) / 10)); if (a > 0.003) {
      const fe = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)); PHONE.y = 250 + 6 * Math.sin((f - 646) * 0.11);
      const pg = PC.getContext('2d'); pg.setTransform(1, 0, 0, 1, 0, 0); pg.clearRect(0, 0, W, H); pg.save(); pg.translate(-108, 120); pg.scale(0.72, 0.72);
      drawPhone(pg, fe, PHONE); pg.restore();
      g.save(); g.globalAlpha = a; g.drawImage(PC, 0, 0); g.restore(); panel('phone', 50, 120 + 0.72 * (PHONE.y - 6), 50 + 0.72 * 640, 120 + 0.72 * (PHONE.y + 6 + 1080)); } }
  if (st.shot === 11 && f >= 1026) { stamp(g, f, 1026, 1063, W / 2, 605, 'CHECK THE LABEL', { size: 70, fill: '#ffffff', box: '#2a9d8f' }); }
  captions(g, f);
}
