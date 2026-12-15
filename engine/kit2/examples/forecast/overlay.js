import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, banner, callout } from './ui.js';
import { drawPhone } from './phone.js';
import { DX, DZ } from './story.js';
export { fontsReady, setWords };
const PHONE = { // Health → Menopause, Sort → Protein → H-E-B sockeye salmon, then steamable edamame
  f0: 412, f1: 725, time: '6:14', sortBar: true,
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Diabetes', 'PCOS', 'Menopause', 'Sleep', 'Bones'],
  steps: [{ f: 458, filters: true, tab: 'Macros' }, { f: 472, tab: 'Health' }, { f: 490, sel: 'health:Menopause' }, { f: 510, filters: false }, { f: 532, sort: 'Protein' },
    { f: 568, hi: 'H-E-B Sockeye Salmon' }, { f: 598, sheet: true }, { f: 636, verdict: true }, { f: 676, sheet: false }, { f: 686, hi: 'H-E-B Steamable Edamame' }],
  taps: [{ f: 456, id: 'filters' }, { f: 470, id: 'tab:Health' }, { f: 488, id: 'health:Menopause' }, { f: 508, id: 'done' }, { f: 530, id: 'sort:Protein' }, { f: 596, id: 'row:H-E-B Sockeye Salmon' }, { f: 684, id: 'row:H-E-B Steamable Edamame' }],
  products: [
    { name: 'Frozen Cheese Pizza', kind: 'box', a: '300 cal', b: '12g protein', cal: 300, protein: 12, fails: ['health:Menopause'] },
    { name: 'H-E-B Steamable Edamame', kind: 'frozen', a: '140 cal', b: '13g protein', cal: 140, protein: 13 },
    { name: 'Central Market Skyr', kind: 'yogurt', a: '110 cal', b: '19g protein', cal: 110, protein: 19 },
    { name: 'H-E-B Sockeye Salmon', kind: 'sockeye', a: '160 cal', b: '24g protein', cal: 160, protein: 24 },
  ],
  detail: { name: 'H-E-B Sockeye Salmon', kind: 'sockeye', sub: '160 cal · 24g protein', extra: 'Wild caught · Alaska portions', verdict: 'Meets every filter' },
};
function chip(g, f, f0, f1, text, bg, y = 330, size = 78) { if (f < f0 || f > f1) return; const k = backOut((f - f0) / 7, 2), out = clamp01((f1 - f) / 5);
  g.save(); g.globalAlpha = out; g.translate(W / 2, y); g.scale(k, k); g.font = `${size}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(text).width + 80;
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.77, w, size * 1.54, size * 0.77); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke(); g.fillStyle = '#fff'; g.fillText(text, 0, 5); g.restore(); }
/** TV lower third (chyron) */
function chyron(g, f, f0, line1, line2) { const k = easeOut((f - f0) / 10); if (k <= 0) return; const x = -700 * (1 - k) + 60, y = 1560;
  g.save(); g.fillStyle = '#e8483f'; rr(g, x, y, 640, 86, 18); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#ffffff'; rr(g, x + 40, y + 78, 560, 62, 14); g.fill(); g.stroke();
  g.fillStyle = '#fff'; g.font = '50px Archivo'; g.textBaseline = 'middle'; g.fillText(line1, x + 30, y + 46); g.fillStyle = PLUM; g.font = '700 32px Manrope'; g.fillText(line2, x + 64, y + 110); g.restore(); }
function heat(g, f, p) { g.save(); g.strokeStyle = '#e8483f'; g.lineWidth = 10; g.lineCap = 'round';
  for (const side of [-1, 1]) for (let i = 0; i < 2; i++) { const x0 = p.x + side * (190 + i * 50); g.beginPath(); for (let y = 0; y < 120; y += 8) { const x = x0 + 12 * Math.sin((y + f * 6 + i * 30) * 0.08); y ? g.lineTo(x, p.y - y) : g.moveTo(x, p.y - y); } g.stroke(); } g.restore(); }
function timer(g, f, f0) { const t = Math.max(0, 120 - Math.floor((f - f0) / 30 * 8)); const m = Math.floor(t / 60), s = String(t % 60).padStart(2, '0');
  chip(g, f, f0, 404, `${m}:${s}`, '#2f3b57', 520, 110); }
function bug(g, on) { const x = W - 190, y = 170; g.save(); g.fillStyle = on ? '#e8483f' : '#5a5f6b'; rr(g, x, y, 150, 58, 29); g.fill(); g.lineWidth = 6; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(x + 30, y + 29, 9, 0, 7); g.fill(); g.font = '32px Archivo'; g.textBaseline = 'middle'; g.fillText(on ? 'LIVE' : 'OFF', x + 50, y + 31); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot !== 5) bug(g, st.onair !== false);
  if (st.shot === 1 || st.shot === 2 || st.shot === 3) chyron(g, f, 6, 'CHANNEL 5', 'Weather with Denise');
  if (st.shot === 2) chip(g, f, 100, 150, 'MENOPAUSE', '#d6336c', 330, 92);
  if (st.shot === 3) { chip(g, f, 156, 230, 'TONIGHT', '#2f3b57', 330, 92); if (f > 262) heat(g, f, proj(DX, 1.55, DZ)); if (f > 270) chip(g, f, 270, 318, 'HOT FRONT', '#e8483f', 330, 92); }
  if (st.shot === 4) { chip(g, f, 324, 404, 'COMMERCIAL BREAK', '#2f3b57', 330, 76); if (f >= 362) timer(g, f, 362); }
  if (st.shot === 5) drawPhone(g, f, PHONE);
  if (st.shot === 6) { chip(g, f, 742, 770, 'BACK ON AIR', '#e8483f', 330, 88); chyron(g, f, 744, 'CHANNEL 5', 'Weather with Denise'); }
  if (st.shot === 7) { chyron(g, f, 771 - 10, 'TOMORROW', 'Hot front · 90% salmon'); }
  captions(g, f);
}
