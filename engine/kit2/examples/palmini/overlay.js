// Palmini — overlays: BULKING chip, SUNDAY chip, pouch callout, the old numbers card, HEALTHY / FOR A CUT stamps, 2:00 PM + fuel gauge + growl,
// the Fitnibz phone (one layer), NEXT SUNDAY / SAME SAUCE, ×10 CALORIES, Rhonda's "SALAD?" bubble, captions.
import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { EX, EZ, PEX, RX, RZ } from './story.js';
import { PREP, SLOTX, CH } from './world.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const BAR = 'Barilla Protein+ Rotini';
const PHONE = {
  f0: 527, f1: 812, time: '2:04', sortBar: true, basis: 'Per Serving', search: { a: 541, b: 556, text: 'pasta' },
  macroRows: [['Calories per serving', 0.45, 1.0], ['Protein (g) per serving', 0.3, 1.0]],
  steps: [{ f: 566, filters: true, tab: 'Macros' }, { f: 602, sel: 'preset:Bulking' }, { f: 620, filters: false }, { f: 646, sort: 'Calories' },
    { f: 676, hi: BAR }, { f: 692, sheet: true }, { f: 748, verdict: true }],
  taps: [{ f: 539, id: 'search' }, { f: 564, id: 'filters' }, { f: 580, id: 'tab:Macros' }, { f: 600, id: 'preset:Bulking' }, { f: 618, id: 'done' }, { f: 644, id: 'sort:Calories' }, { f: 688, id: 'row:' + BAR }],
  // search "pasta" (Fitnibz DB rows; Palmini fails the Bulking preset; Sort by Calories puts 200 cal on top)
  products: [
    { name: 'Palmini Angel Hair', kind: 'palm', a: '20 cal', b: '1g protein', cal: 20, fails: ['preset:Bulking'], from: 557 },
    { name: 'Banza Chickpea Rotini', kind: 'banza', a: '190 cal', b: '11g protein', cal: 190, from: 557 },
    { name: 'Barilla Red Lentil Rotini', kind: 'redlen', a: '190 cal', b: '14g protein', cal: 190, from: 557 },
    { name: BAR, kind: 'bprot', a: '200 cal', b: '10g protein', cal: 200, from: 557 },
  ],
  detail: { name: BAR, kind: 'bprot', sub: '200 cal · 10g protein', extra: '1 serving · 2 oz (56 g)', verdict: 'Meets every filter',
    store: { name: 'Cypress Market H-E-B', logo: HEB, addr: '24224 Northwest Fwy', dist: '', price: '$2.88', aisle: 'Aisle 4, A4', hiF: 785 } },
};
const PH = { cx: 330, top: 96, s: 0.76 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
function chip(g, f, f0, f1, text, bg, y = 200, size = 70, rot = -0.03, x = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
// numbers card: header + "20 CAL" then "· 1g PROTEIN" pops in as it is said; leader to the containers
function numbers(g, f, f0, f1, fB, y, head, a, b, anchor, accent = '#3f8f4f', sep = ' · ') {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out;
  if (anchor) { g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(anchor.x, anchor.y); g.lineTo(W / 2 + (anchor.x - W / 2) * 0.3, y + 105); g.stroke();
    g.fillStyle = accent; g.beginPath(); g.arc(anchor.x, anchor.y, 13, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); }
  g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const w = 860, h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 76, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '50px Archivo'; g.fillText(head, 0, -h / 2 + 53);
  g.font = '58px Archivo'; g.fillStyle = PLUM; const tw = g.measureText(a + sep + b).width;
  g.textAlign = 'left'; g.fillText(a, -tw / 2, 46);
  if (f >= fB) { const kb = backOut((f - fB) / 7, 2.2), xa = -tw / 2 + g.measureText(a + sep).width; g.save(); g.translate(xa, 46); g.scale(kb, kb); g.fillStyle = '#e8483f'; g.fillText(b, 0, 0); g.restore();
    g.fillStyle = PLUM; g.fillText(sep, -tw / 2 + g.measureText(a).width, 46); }
  g.restore();
}
/** fuel gauge insert (dashboard style): needle falls from a quarter tank to E, fuel light blinks */
function gauge(g, f, f0, f1, cx, cy) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.8), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(cx, cy); g.scale(0.6 * k, 0.6 * k);
  g.fillStyle = '#1d2230'; g.beginPath(); g.arc(0, 0, 230, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = PLUM; g.stroke(); g.lineWidth = 8; g.strokeStyle = '#c9ced6'; g.beginPath(); g.arc(0, 0, 214, 0, 7); g.stroke();
  for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.15 + 0.7 * i / 8); g.strokeStyle = i === 0 ? '#e8483f' : '#ffffff'; g.lineWidth = i % 4 === 0 ? 12 : 6; g.beginPath(); g.moveTo(170 * Math.cos(a), 170 * Math.sin(a)); g.lineTo(140 * Math.cos(a), 140 * Math.sin(a)); g.stroke(); }
  g.fillStyle = '#ffffff'; g.font = '62px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('E', 118 * Math.cos(Math.PI * 1.15) + 6, 118 * Math.sin(Math.PI * 1.15) + 4); g.fillText('F', 118 * Math.cos(Math.PI * 1.85) - 6, 118 * Math.sin(Math.PI * 1.85) + 4);
  const fall = smooth((f - f0 - 4) / 18), a = Math.PI * (1.15 + 0.7 * (0.3 * (1 - fall)) + 0.02 + 0.012 * Math.sin(f * 0.6) * fall);
  g.strokeStyle = '#e8483f'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(160 * Math.cos(a), 160 * Math.sin(a)); g.stroke();
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill();
  if (fall > 0.95 && Math.floor((f - f0) / 8) % 2 === 0) { g.fillStyle = '#ffb000'; g.translate(0, 95); rr(g, -32, -38, 44, 66, 8); g.fill(); g.fillRect(-26, -54, 32, 18); g.strokeStyle = '#ffb000'; g.lineWidth = 7; g.beginPath(); g.moveTo(12, -20); g.lineTo(30, -20); g.lineTo(30, 18); g.stroke(); }
  g.restore();
}
// stomach growl: zig-zag arcs on both sides of the belly (never on the face)
function growl(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 4) * clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = a; g.strokeStyle = PLUM; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const side of [-1, 1]) for (let i = 0; i < 2; i++) { const r = 95 + i * 34 + 6 * Math.sin((f - f0) / 2.5 + i); g.beginPath();
    for (let j = 0; j <= 6; j++) { const t = -0.55 + j * 0.18, x = p.x + side * r * Math.cos(t), y = p.y + r * Math.sin(t) + (j % 2 ? 7 : -7); j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
  g.restore(); }
// speech bubble with a tail toward the speaker (placed beside the head, never on a face)
function bubble(g, f, f0, f1, x, y, text, tail) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = '64px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 90, h = 120;
  g.translate(x, y); g.scale(k, k); g.fillStyle = '#ffffff'; g.strokeStyle = PLUM; g.lineWidth = 9;
  g.beginPath(); g.moveTo(tail[0] - x + 0, tail[1] - y); g.lineTo(-w / 2 + 50, h / 2 - 6); g.lineTo(-w / 2 + 100, h / 2 - 6); g.closePath(); g.fill(); g.stroke();
  rr(g, -w / 2, -h / 2, w, h, 50); g.fill(); g.stroke(); g.fillStyle = '#ffffff'; g.fillRect(-w / 2 + 54, h / 2 - 14, 42, 12);
  g.fillStyle = PLUM; g.fillText(text, 0, 4); g.restore(); }
// pill on the empty counter below the containers (never over the food), leader up to a lid
function pill(g, f, f0, f1, p, text, x, y, size = 42, accent = '#3f8f4f') {
  const L = f - f0; if (L < 0 || f > f1) return; const k = backOut(L / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(text).width + 60, h = size * 1.5;
  g.strokeStyle = PLUM; g.lineWidth = 7; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x + (x - p.x) * k, p.y + (y - h / 2 - p.y) * k); g.stroke();
  g.fillStyle = accent; g.beginPath(); g.arc(p.x, p.y, 12, 0, 7); g.fill(); g.lineWidth = 5; g.stroke();
  g.translate(x, y); g.scale(k, k); g.rotate(-0.03); g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, h / 2); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#1f2937'; g.fillText(text, 0, 4); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const slotP = (i, up = CH) => proj(PEX + SLOTX[i], PREP.top + up, PREP.zc);
  if (st.shot === 1) chip(g, f, 6, 99, 'BULKING', '#e8833a', 380, 76);
  if (st.shot === 2) { chip(g, f, 104, 249, 'SUNDAY', '#2f6fb3', 1640, 76);
    pill(g, f, 206, 249, slotP(0, CH + 0.014), 'HEARTS OF PALM PASTA', 440, 1252, 40, '#3f8f4f'); }
  if (st.shot === 3) numbers(g, f, 252, 335, 296, 1640, '1 SERVING OF PALMINI', '20 CAL', '1g PROTEIN', null);
  if (st.shot === 4) { stamp(g, f, 348, 392, W / 2, 1640, 'HEALTHY ✓', { size: 100, fill: '#ffffff', box: '#3f8f4f' });
    stamp(g, f, 394, 424, W / 2, 1640, 'FOR A CUT', { size: 100, fill: '#ffffff', box: '#e8483f', rot: 0.05 }); }
  if (st.shot === 5) { chip(g, f, 429, 522, '2:00 PM', '#2f6fb3', 395, 60, 0.03, 800);
    gauge(g, f, 488, 522, 250, 760); growl(g, f, 500, 520, proj(EX, 1.0, EZ)); }
  if (st.shot === 6) phone(g, f, PHONE);
  if (st.shot === 7) { chip(g, f, 834, 905, 'NEXT SUNDAY', '#2f6fb3', 1640, 72);
    pill(g, f, 841, 870, slotP(2, CH + 0.014), 'SAME SAUCE', 540, 1252, 44, '#c8402c');
    pill(g, f, 872, 905, slotP(4, CH + 0.014), 'SAME 5 CONTAINERS', 600, 1252, 40, '#2f6fb3'); }
  if (st.shot === 8) { stamp(g, f, 908, 964, W / 2, 1530, '×10 CALORIES', { size: 74, fill: '#ffffff', box: '#e8833a' });
    numbers(g, f, 918, 964, 932, 1725, 'PER SERVING', '20 CAL', '200 CAL', null, '#e8833a', ' → '); }
  if (st.shot === 9) { const hd = proj(RX, 1.95, RZ); bubble(g, f, 1018, 1050, hd.x + 60, hd.y - 150, 'SALAD?', [hd.x + 20, hd.y - 40]); }
  captions(g, f);
}
