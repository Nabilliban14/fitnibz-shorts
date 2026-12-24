import { clamp01, backOut, easeOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady as uiFonts, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
import { CUPS } from './world.js';
export { setWords };
const HEB = new Image(); HEB.src = 'assets/heb.png';
export const fontsReady = Promise.all([uiFonts, HEB.decode()]);
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; // whole phone composited with one alpha
// Filters → Macros → Protein Focused: Lean Protein (Protein ≥10g per 100 cal) → Sort by Price → Hill Country Fare Chunk Light Lemon
// Pepper Tuna Pouch 2.5 oz (70 cal, 16 g protein, $0.85, Kyle H-E-B plus!, Aisle 10, B4); Yoplait Protein Yogurt ($0.97, 15 g).
const TUNA = 'Hill Country Fare Tuna Pouch', YOP = 'Yoplait Protein Yogurt';
const PHONE = {
  f0: 378, f1: 614, time: '9:48', sortBar: true, basis: 'Per 100 Cal',
  macroRows: [['Protein (g) per 100 cal', 0.3, 1.0]],
  macroLabels: [['Protein Focused', ['Lean Protein', 'Protein-Dense Foods']], ['Other Filters', ['Low Fat', 'High Fiber', 'Low Sugar', 'High Volume']]],
  steps: [{ f: 394, filters: true, tab: 'Macros' }, { f: 422, sel: 'mlab:Lean Protein' }, { f: 440, filters: false }, { f: 470, sort: 'Price' },
    { f: 494, hi: TUNA }, { f: 504, sheet: true }, { f: 520, verdict: true }],
  taps: [{ f: 390, id: 'filters' }, { f: 420, id: 'mlab:Lean Protein' }, { f: 438, id: 'done' }, { f: 468, id: 'sort:Price' }, { f: 500, id: 'row:' + TUNA }],
  products: [
    { name: YOP, kind: 'yogurt', a: '15g protein', b: '$0.97', price: 0.97, protein: 15 },
    { name: TUNA, kind: 'tuna', a: '16g protein', b: '70 cal · $0.85', price: 0.85, protein: 16 },
  ],
  detail: { name: TUNA, kind: 'tuna', sub: '70 cal · 16g protein · $0.85', extra: 'Chunk Light Lemon Pepper, 2.5 oz', verdict: 'Meets every filter',
    store: { name: 'Kyle H-E-B plus!', logo: HEB, addr: 'In stock', dist: '', price: '$0.85', aisle: 'Aisle 10, B4', hiF: 601 } },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 70, rot = 0, cx = W / 2) { if (f < f0 || f > f1) return; const k = Math.min(1.04, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(cx, y); g.rotate(rot); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.8, w, size * 1.6, size * 0.8); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** station bug (top right) */
function bug(g) { g.save(); g.globalAlpha = 0.92; const x = 812, y = 108; g.fillStyle = '#d63a3a'; rr(g, x, y, 86, 64, 12); g.fill(); g.fillStyle = '#ffffff'; rr(g, x + 80, y, 128, 64, 12); g.fill();
  g.font = '40px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.fillText('FN', x + 43, y + 34); g.fillStyle = '#1f2b55'; g.fillText('7', x + 104, y + 34); g.font = '28px Archivo'; g.fillText('NEWS', x + 160, y + 34); g.restore(); }
/** LIVE bug (top left) */
function live(g, f) { g.save(); const x = 70, y = 108; g.fillStyle = '#d63a3a'; rr(g, x, y, 172, 64, 12); g.fill(); g.fillStyle = 'rgba(17,24,39,0.88)'; rr(g, x + 166, y, 300, 64, 12); g.fill();
  g.fillStyle = f % 30 < 18 ? '#ffffff' : 'rgba(255,255,255,0.35)'; g.beginPath(); g.arc(x + 32, y + 32, 11, 0, 7); g.fill();
  g.fillStyle = '#ffffff'; g.font = '38px Archivo'; g.textBaseline = 'middle'; g.fillText('LIVE', x + 54, y + 35); g.font = '30px Archivo'; g.fillText("JAY'S KITCHEN", x + 188, y + 35); g.restore(); }
/** BREAKING NEWS lower third (pops in with a small settle; never slides through the frame edge) */
function lower(g, f, f0, f1, tag, line, tagCol = '#d63a3a') { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 8, 1.4), out = clamp01((f1 - f) / 5), y = 1540;
  g.save(); g.globalAlpha = clamp01((f - f0) / 4) * out; g.translate(W / 2, y); g.scale(0.9 + 0.1 * k, 0.9 + 0.1 * k);
  g.fillStyle = tagCol; rr(g, -470, -60, 500, 76, 10); g.fill(); g.fillStyle = '#ffffff'; g.font = '44px Archivo'; g.textBaseline = 'middle'; g.textAlign = 'center'; g.fillText(tag, -220, -20);
  g.fillStyle = '#ffffff'; rr(g, -470, 16, 940, 104, 12); g.fill(); g.lineWidth = 6; g.strokeStyle = '#1f2b55'; g.stroke();
  g.fillStyle = '#1f2b55'; g.font = '62px Archivo'; { const tw = g.measureText(line).width; if (tw > 860) g.font = `${Math.floor(62 * 860 / tw)}px Archivo`; } g.fillText(line, 0, 70); g.restore(); }
/** ticker chip with an animated arrow (down red / up green) */
function ticker(g, f, f0, f1, label, value, up, y) { if (f < f0 || f > f1) return; const k = Math.min(1.03, backOut((f - f0) / 7, 1.4)), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.textBaseline = 'middle';
  g.font = '52px Archivo'; const wl = g.measureText(label).width; g.font = '64px Archivo'; const wv = g.measureText(value).width; const w = wl + wv + 170, x0 = -w / 2;
  g.fillStyle = 'rgba(17,24,39,0.94)'; rr(g, x0, -62, w, 124, 20); g.fill(); g.lineWidth = 8; g.strokeStyle = up ? '#22c55e' : '#ef4444'; g.stroke();
  g.fillStyle = '#ffffff'; g.font = '52px Archivo'; g.textAlign = 'left'; g.fillText(label, x0 + 36, 4);
  const ax = x0 + 36 + wl + 46, bob = 6 * Math.sin((f - f0) * 0.4); g.fillStyle = up ? '#22c55e' : '#ef4444'; g.beginPath();
  if (up) { g.moveTo(ax - 24, 18 + bob); g.lineTo(ax + 24, 18 + bob); g.lineTo(ax, -24 + bob); } else { g.moveTo(ax - 24, -18 + bob); g.lineTo(ax + 24, -18 + bob); g.lineTo(ax, 24 + bob); } g.fill();
  g.font = '64px Archivo'; g.fillText(value, ax + 40, 6); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot !== 5) bug(g);
  if (st.shot === 3 || st.shot === 4 || st.shot === 6) live(g, f);
  if (st.shot === 1) lower(g, f, 4, 61, 'BREAKING NEWS', 'LOCAL MAN HAS $14');
  if (st.shot === 2) ticker(g, f, 129, 188, "JAY'S WALLET:", '$14.00', false, 330);
  if (st.shot === 4) { // ramen count: a marker on each projected cup, 1 → 12
    const n = Math.max(0, Math.min(12, Math.floor((f - 250) / 5) + 1));
    for (let i = 0; i < n; i++) { const c = CUPS[i], p = proj(c[0], c[1] + 0.02, c[2]), a = backOut((f - 250 - i * 5) / 5, 2);
      g.save(); g.translate(p.x, p.y - 26); g.scale(a, a); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = PLUM; g.stroke();
      g.fillStyle = PLUM; g.font = '24px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 0, 2); g.restore(); }
    if (f >= 250) chip(g, f, 250, 368, 'RAMEN CUPS: ' + n, '#e8483f', 330, 52, 0, 370);
    chip(g, f, 314, 368, '6 G PROTEIN EACH', '#3b3f52', 1580, 60, 0.02);
  }
  if (st.shot === 5 && f >= PHONE.f0 && f <= PHONE.f1 + 12) {
    const up = easeOut((f - PHONE.f0) / 12), down = smooth((f - PHONE.f1) / 10), k = 0.94 + 0.06 * up - 0.06 * down;
    const o = PH_OFF.getContext('2d'); o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, W, H); o.globalAlpha = 1;
    o.save(); o.translate(350 + 262 * (1 - k), 70 + 443 * (1 - k)); o.scale(0.8 * k, 0.8 * k);
    o.translate(0, -((1 - up) * 1500 + down * 1800)); drawPhone(o, f, PHONE); o.restore();
    g.save(); g.globalAlpha = clamp01(up * (1 - down)); g.drawImage(PH_OFF, 0, 0); g.restore(); }
  if (st.shot === 6) chip(g, f, 668, 704, 'PROTEIN: IN', '#2a9d8f', 330, 64, -0.03);
  if (st.shot === 7) { lower(g, f, 708, 748, 'BREAKING NEWS', 'UPDATE: JAY BOUGHT TUNA'); ticker(g, f, 749, 829, "JAY'S NET WORTH", '$0.40', true, 1600); }
  captions(g, f);
}
