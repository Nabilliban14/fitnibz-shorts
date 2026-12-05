import { clamp01, smooth, easeOut, backOut } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp, callout, banner, sparkle } from './ui.js';
import { drawPhone } from './phone.js';
export { fontsReady, setWords };
const PHONE = {
  f0: 484, f1: 810, time: '7:45', sortBar: false,
  steps: [{ f: 524, filters: true, tab: 'Macros' }, { f: 552, tab: 'Tags' }, { f: 606, sel: 'diet:Halal' }, { f: 622, filters: false },
    { f: 636, hi: 'Halal Gummy Bears' }, { f: 698, hi: 'Medjool Dates' }, { f: 737, hi: 'Pistachio Baklava' }, { f: 746, sheet: true }, { f: 786, verdict: true }],
  taps: [{ f: 522, id: 'filters' }, { f: 550, id: 'tab:Tags' }, { f: 604, id: 'diet:Halal' }, { f: 620, id: 'done' }, { f: 744, id: 'row:Pistachio Baklava' }],
  dietary: ['Halal', 'Kosher', 'Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free'],
  attributes: ['No Added Sugar', 'Whole Food', 'Plant Protein', 'Low Sodium'],
  products: [
    { name: 'Classic Gummy Bears', kind: 'gummy', a: 'Contains gelatin', b: '140 cal', fails: ['diet:Halal'] },
    { name: 'Halal Gummy Bears', kind: 'gummy', a: 'Halal-certified', b: '140 cal' },
    { name: 'Marshmallows', kind: 'mallow', a: 'Contains gelatin', b: '100 cal', fails: ['diet:Halal'] },
    { name: 'Medjool Dates', kind: 'dates', a: 'Halal ✓', b: '130 cal' },
    { name: 'Pistachio Baklava', kind: 'baklava', a: 'Halal ✓', b: '230 cal' },
  ],
  detail: { name: 'Pistachio Baklava', kind: 'baklava', sub: '230 cal · 2 pieces', extra: 'Dietary: Halal ✓', verdict: 'Meets every filter' },
};
const AX = -0.55;
function whisper(g, x, y, k, text) {
  g.save(); g.translate(x, y); g.scale(k, k);
  g.setLineDash([14, 10]); g.fillStyle = '#fff'; g.strokeStyle = PLUM; g.lineWidth = 7; rr(g, -240, -60, 480, 110, 50); g.fill(); g.stroke(); g.setLineDash([]);
  g.fillStyle = PLUM; g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, -4); g.restore();
}
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 3) { const p = proj(0.5 + 0.2, 1.05, -0.5); callout(g, f, 142, 180, p, 'GUMMY BEARS', { dx: -120, dy: 190, size: 56, accent: '#f06ea9' }); callout(g, f, 178, 250, p, 'GELATIN… FROM WHAT?', { dx: -120, dy: 190, size: 50, col: '#ffd84a', txt: PLUM, accent: '#d64545' }); }
  if (st.shot === 4) { const p = proj(0.5 + 0.2, 1.05, -0.5); callout(g, f, 255, 292, p, 'MARSHMALLOWS', { dx: -120, dy: 190, size: 56, accent: '#7cc36a' }); callout(g, f, 292, 330, p, 'SAME QUESTION', { dx: -120, dy: 190, size: 56, col: '#ffd84a', txt: PLUM, accent: '#d64545' }); }
  if (st.shot === 5) {
    if (f >= 368 && f < 400) { const p = proj(AX + 0.12, 1.42, -0.6); const k = 1 - (f - 368) / 32; sparkle(g, p.x, p.y, 40 * k + 10); }
    stamp(g, f, 410, 470, W / 2, 280, 'CAREERS ENDED: 47', { size: 74, fill: '#ffffff', box: '#2a1630', rot: -0.05, lw: 14 });
  }
  if (st.shot === 7) { stamp(g, f, 858, 882, W / 2, 270, 'BITE 1', { size: 100, fill: '#ffd84a', box: '#2a9d8f' }); stamp(g, f, 886, 967, W / 2, 270, 'BITE 2', { size: 100, fill: '#ffd84a', box: '#e8833a', rot: 0.05 }); }
  if (st.shot === 8 && f >= 972) { const p = proj(AX, 1.55, -0.6); whisper(g, Math.max(290, p.x + 120), p.y - 200, backOut((f - 972) / 8, 2), 'psst… which app?'); }
  drawPhone(g, f, PHONE);
  captions(g, f);
}
