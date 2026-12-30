import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, img, fontsReady, setWords, captions, stamp, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { KIDX, TAB, PCH, SEAT } from './world.js';
export { fontsReady, setWords };
const HEB = img('assets/heb.png');
const PHONE = {
  f0: 512, f1: 768, time: '2:45', sortBar: true, basis: 'Per Serving',
  search: { a: 524, b: 540, text: 'pudding' },
  steps: [{ f: 550, filters: true, tab: 'Macros' }, { f: 600, sel: 'preset:Cutting' }, { f: 614, filters: false }, { f: 632, sort: 'Protein' },
    { f: 656, hi: 'Winky Protein Pudding' }, { f: 666, sheet: true }, { f: 704, verdict: true }],
  taps: [{ f: 520, id: 'search' }, { f: 548, id: 'filters' }, { f: 598, id: 'preset:Cutting' }, { f: 612, id: 'done' }, { f: 630, id: 'sort:Protein' }, { f: 664, id: 'row:Winky Protein Pudding' }],
  macroRows: [['Protein (g) per 100 cal', 0.4, 1.0], ['Calories per serving', 0, 0.45]],
  // real DB rows (PlanetScale main): search "pudding"; Snack Pack fails Cutting; Sort by Protein = true protein order
  products: [
    { name: 'Snack Pack Pudding Cups', kind: 'snackp', a: '1g protein', b: '100 cal', protein: 1, cal: 100, fails: ['preset:Cutting'] },
    { name: 'Winky Protein Pudding', kind: 'winky', a: '10g protein', b: '90 cal', protein: 10, cal: 90 },
    { name: 'Reina Protein Pudding', kind: 'reina', a: '10g protein', b: '83 cal', protein: 10, cal: 83 },
    { name: 'Petit Pot Protein Pudding', kind: 'ppot', a: '8g protein', b: '120 cal', protein: 8, cal: 120 },
    { name: 'H-E-B Banana Pudding Yogurt', kind: 'hebbp', a: '13g protein', b: '100 cal', protein: 13, cal: 100 },
  ],
  detail: { name: 'Winky Protein Pudding', kind: 'winky', sub: '1 cup · 90 cal · 10g protein', extra: 'Goal: Cutting ✓', verdict: 'Meets every filter',
    store: { name: 'H-E-B', addr: 'In stock · 4 ct', aisle: 'Aisle: Dairy, A5', price: '$4.98', dist: '', logo: HEB, hiF: 0 } },
};
const PH = { cx: 340, top: 120, s: 0.74 };
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H;
function phone(g, f, P) { if (f < P.f0 || f > P.f1 + 12) return;
  const up = easeOut((f - P.f0) / 12), down = smooth((f - P.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down, s = PH.s * k;
  const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
  o.save(); o.translate(PH.cx - (W / 2) * s, PH.top - 250 * s); o.scale(s, s);
  o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, P); o.restore();
  g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
/** two-line info card (pops in, fades out) */
function card(g, f, f0, f1, y, l1, l2, { accent = '#7a4a2f', l2f = f0, w = 860 } = {}) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.rotate(-0.025);
  const h = 210; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = accent; rr(g, -w / 2 + 14, -h / 2 + 14, w - 28, 78, 24); g.fill();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '52px Archivo'; g.fillText(l1, 0, -h / 2 + 55);
  if (f >= l2f) { const k2 = backOut((f - l2f) / 7, 2); g.save(); g.translate(0, 48); g.scale(k2, k2); g.fillStyle = PLUM; g.font = '58px Archivo'; g.fillText(l2, 0, 0); g.restore(); }
  g.restore();
}
/** quote card: speech bubble with curly quotes */
function quote(g, f, f0, f1, y, l1, l2) {
  if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2 - 90, y); g.scale(k, k); g.rotate(0.02);
  const w = 700, h = 220; g.fillStyle = '#fffdf6'; rr(g, -w / 2, -h / 2, w, h, 60); g.fill();
  g.beginPath(); g.moveTo(140, h / 2 - 4); g.lineTo(220, h / 2 + 60); g.lineTo(230, h / 2 - 4); g.closePath(); g.fill();
  g.lineWidth = 10; g.strokeStyle = PLUM; rr(g, -w / 2, -h / 2, w, h, 60); g.stroke(); g.beginPath(); g.moveTo(140, h / 2); g.lineTo(220, h / 2 + 60); g.lineTo(230, h / 2); g.stroke();
  g.fillStyle = '#fffdf6'; g.fillRect(146, h / 2 - 12, 80, 14);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = PLUM; g.font = '60px Archivo'; g.fillText('“' + l1, 0, -40);
  if (f >= f0 + 30) { g.globalAlpha = out * clamp01((f - f0 - 30) / 5); g.fillStyle = '#e8483f'; g.fillText(l2 + '”', 0, 44); }
  g.restore();
}
/** 5 × ½ cup = 2½ cups, then the totals */
function math(g, f, f0, f1, y) {
  if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 5), k = backOut((f - f0) / 8, 2);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k);
  const w = 840, h = 250; g.fillStyle = '#ffffff'; rr(g, -w / 2, -h / 2, w, h, 36); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = PLUM; g.font = '66px Archivo';
  const parts = ['5 × ½ CUP', ' = ', '2½ CUPS'], ts = [f0 + 2, f0 + 16, f0 + 26]; let s = ''; for (let i = 0; i < 3; i++) if (f >= ts[i]) s += parts[i];
  g.fillText(s, 0, -52);
  if (f >= f0 + 40) { const k2 = backOut((f - f0 - 40) / 7, 2); g.save(); g.translate(0, 54); g.scale(k2, k2); g.fillStyle = '#e8483f'; rr(g, -380, -42, 760, 84, 26); g.fill();
    g.fillStyle = '#ffffff'; g.font = '48px Archivo'; g.fillText('= 250 CAL · 2.5 g PROTEIN', 0, 3); g.restore(); }
  g.restore();
}
/** 11-inch bracket beside the chair (projected from the chair's height) */
function bracket(g, f, f0, f1, a, b) {
  if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 5), k = smooth((f - f0) / 8);
  g.save(); g.globalAlpha = out; g.lineCap = 'round';
  const ym = lerp(a.y, b.y, k);
  for (const [lw, c] of [[14, PLUM], [7, '#ffd84a']]) { g.lineWidth = lw; g.strokeStyle = c; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, ym); g.moveTo(a.x - 22, a.y); g.lineTo(a.x + 22, a.y); if (k > 0.98) { g.moveTo(b.x - 22, b.y); g.lineTo(b.x + 22, b.y); } g.stroke(); }
  if (f >= f0 + 6) { const k2 = backOut((f - f0 - 6) / 7, 2); g.save(); g.translate(Math.max(170, a.x - 140), b.y - 40); g.scale(k2, k2); g.rotate(-0.05);
    g.font = '62px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const tw = g.measureText('11 IN').width + 50;
    g.fillStyle = '#ffd84a'; rr(g, -tw / 2, -46, tw, 92, 30); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = PLUM; g.fillText('11 IN', 0, 4); g.restore(); }
  g.restore();
}
const lerp = (a, b, t) => a + (b - a) * t;
export function drawOverlay(g, f, st, proj) {
  const TOPY = 300;
  if (st.shot === 1) stamp(g, f, 6, 46, W / 2, TOPY, 'CUTTING', { size: 96, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 2) card(g, f, 146, 214, TOPY, '1 PUDDING CUP', '100 CAL · 1 g PROTEIN', { l2f: 150 });
  if (st.shot === 3 && f >= 228) callout(g, f, 228, 277, proj(KIDX[4] + 0.06, TAB.top + 0.05, -2.02), 'HALF EATEN', { dx: -260, dy: -330, size: 52, accent: '#7a4a2f' });
  if (st.shot === 41) stamp(g, f, 282, 317, 300, 330, 'CUP 1', { size: 100, fill: '#ffd84a', rot: -0.06 });
  if (st.shot === 42) stamp(g, f, 320, 362, 300, 330, 'CUP 5', { size: 100, fill: '#ffd84a', rot: 0.05 });
  if (st.shot === 5) quote(g, f, 366, 424, TOPY + 10, "They're tiny.", "They don't count.");
  if (st.shot === 6) math(g, f, 428, 506, TOPY);
  if (st.shot === 8 && st.winky && f >= 786 && f <= 846) { const w = st.winky; callout(g, f, 786, 846, proj(w.p[0], w.p[1] + 0.03, w.p[2]), 'WINKY PROTEIN PUDDING', { dx: -320, dy: -330, size: 20, accent: '#1f2f5e' }); }
  if (st.shot === 8 && f >= 852) stamp(g, f, 852, 893, W / 2, TOPY, 'FULL TILL PICKUP', { size: 60, fill: '#ffffff', box: '#2a9d8f' });
  if (st.shot === 9) bracket(g, f, 926, 1022, proj(PCH.x - 0.34, 0.0, PCH.front + 0.02), proj(PCH.x - 0.34, SEAT, PCH.front + 0.02));
  phone(g, f, PHONE);
  captions(g, f);
}
