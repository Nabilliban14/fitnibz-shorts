import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions } from './ui.js';
import { drawPhone } from './phone.js';
import { WIPES } from './story.js';
export { fontsReady, setWords };
// Real DB numbers (Dec 23): Sweet Logic Chocolate Muffin Mug Mix — 180 cal, 11.5 g protein, 2 g sugar, tagged pcos_friendly.
// Ozery Bakery Blueberry Muffin Snacking Rounds — 60 cal, 2 g protein, 3 g sugar (pcos_friendly); Simple Mills Apple Cinnamon Muffin Mix —
// 80 cal, 1 g protein, 7 g sugar (pcos_friendly); Freshness Guaranteed Blueberry Muffin Bites — 110 cal, 1.5 g protein, 8 g sugar;
// Cafe Valley Blueberry Mini Muffins — 100 cal, 1 g protein, 6 g sugar (neither tagged pcos_friendly).
const PRODUCTS = [
  { name: 'Blueberry Muffin Bites', kind: 'mufbite', a: '110 cal', b: '1.5g protein · 8g sugar', cal: 110, protein: 1.5, fails: ['health:PCOS'] },
  { name: 'Cafe Valley Mini Muffins', kind: 'mufmini', a: '100 cal', b: '1g protein · 6g sugar', cal: 100, protein: 1, fails: ['health:PCOS'] },
  { name: 'Ozery Muffin Rounds', kind: 'ozery', a: '60 cal', b: '2g protein · 3g sugar', cal: 60, protein: 2 },
  { name: 'Simple Mills Muffin Mix', kind: 'smills', a: '80 cal', b: '1g protein · 7g sugar', cal: 80, protein: 1 },
  { name: 'Sweet Logic Muffin', kind: 'mugmuf', a: '180 cal', b: '11g protein · 2g sugar', cal: 180, protein: 11.5 },
];
const PHONE = { // Filters → Health → PCOS, Sort by: Protein → Sweet Logic Muffin → "Meets every filter"
  f0: 588, f1: 846, time: '10:24',
  health: ['Heart', 'Cholesterol', 'Blood Pressure', 'Triglycerides', 'Diabetes', 'Prediabetes', 'PCOS', 'Weight Loss', 'Gut', 'Acid Reflux', 'IBD', 'Kidneys', 'Liver'],
  steps: [{ f: 603, filters: true, tab: 'Macros' }, { f: 617, tab: 'Health' }, { f: 642, sel: 'health:PCOS' }, { f: 664, filters: false }, { f: 684, sort: 'Protein' }, { f: 728, hi: 'Sweet Logic Muffin' }, { f: 742, sheet: true }, { f: 790, verdict: true }],
  taps: [{ f: 600, id: 'filters' }, { f: 614, id: 'tab:Health' }, { f: 640, id: 'health:PCOS' }, { f: 662, id: 'done' }, { f: 682, id: 'sort:Protein' }, { f: 738, id: 'row:Sweet Logic Muffin' }],
  products: PRODUCTS,
  detail: { name: 'Sweet Logic Muffin', kind: 'mugmuf', sub: '180 cal · 11g protein · 2g sugar', extra: 'Chocolate muffin mug mix', verdict: 'Meets every filter' },
};
/** label that fades/scales in place; auto-shrinks to keep >= 70 px side margins */
function label(g, f, f0, f1, text, bg, y = 300, size = 72, rot = -0.04, fg = '#ffffff') { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), sc = 0.92 + 0.08 * easeOut((f - f0) / 6);
  g.save(); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 90, fit = Math.min(1, (W - 140) / w);
  g.globalAlpha = a; g.translate(W / 2, y); g.rotate(rot); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.5); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 12; g.lineJoin = 'round'; g.strokeText(text, 0, 5); g.fillStyle = fg; g.fillText(text, 0, 5); g.restore(); }
const pop = (f, f0, f1) => ({ k: backOut(clamp01((f - f0) / 8), 1.8), a: clamp01((f - f0) / 4) * clamp01((f1 - f) / 6) });
/** storybook cover: green cloth, gold border, CHOOSE HER / ADVENTURE */
function cover(g, f, f0, f1, cy = 330) { if (f < f0 || f > f1) return; const { k, a } = pop(f, f0, f1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, cy); g.rotate(-0.03); g.scale(k, k);
  const w = 760, h = 400; g.fillStyle = 'rgba(0,0,0,0.25)'; rr(g, -w / 2 + 12, -h / 2 + 14, w, h, 26); g.fill();
  g.fillStyle = '#2f6b4f'; rr(g, -w / 2, -h / 2, w, h, 26); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = '#244f3b'; rr(g, -w / 2, -h / 2, 56, h, 26); g.fill(); g.fillRect(-w / 2 + 30, -h / 2, 26, h);
  g.strokeStyle = '#f2c14e'; g.lineWidth = 6; rr(g, -w / 2 + 80, -h / 2 + 24, w - 104, h - 48, 16); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const cx = 28;
  g.font = '86px Archivo'; g.lineWidth = 12; g.strokeStyle = PLUM; g.fillStyle = '#ffd84a';
  g.strokeText('CHOOSE HER', cx, -78); g.fillText('CHOOSE HER', cx, -78); g.strokeText('ADVENTURE', cx, 26); g.fillText('ADVENTURE', cx, 26);
  g.font = '700 32px Manrope'; g.fillStyle = '#fff3dd'; g.fillText('A HOLIDAY BRUNCH STORY', cx, 120);
  g.restore(); }
/** option card: cream paper, the choice + "TURN TO PAGE n" */
function option(g, f, f0, f1, text, page, col, cy = 320) { if (f < f0 || f > f1) return; const { k, a } = pop(f, f0, f1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, cy); g.rotate(0.02); g.scale(k, k);
  g.font = '74px Archivo'; const w = Math.min(W - 140, Math.max(g.measureText(text).width + 100, 700)), h = 250, fit = Math.min(1, (w - 80) / g.measureText(text).width);
  g.fillStyle = '#fff8e6'; rr(g, -w / 2, -h / 2, w, h, 26); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = '#e6d3a8'; g.lineWidth = 4; rr(g, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, 16); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = PLUM; g.save(); g.scale(fit, fit); g.fillText(text, 0, -38); g.restore();
  g.font = '54px Archivo'; g.fillStyle = col; g.fillText('→ TURN TO PAGE ' + page, 0, 58); g.restore(); }
/** big page-number tab (bookmark ribbon) */
function pageTab(g, f, f0, f1, n, col, x = W / 2, y = 250) { if (f < f0 || f > f1) return; const { k, a } = pop(f, f0, f1);
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(-0.04); g.scale(k, k);
  g.font = '84px Archivo'; const txt = 'PAGE ' + n, tw = g.measureText(txt).width, h = 150, blk = 62, pad = 34, w = 16 + blk + pad + tw + pad;   // badge sized from the measured text
  g.fillStyle = '#fff8e6'; rr(g, -w / 2, -h / 2, w, h, 22); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.fillStyle = col; rr(g, -w / 2 + 16, -h / 2 + 16, blk, h - 32, 12); g.fill();
  g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = PLUM; g.fillText(txt, -w / 2 + 16 + blk + pad, 8); g.restore(); }
function theEnd(g, f, f0, f1, cy = 320) { if (f < f0 || f > f1) return; const { k, a } = pop(f, f0, f1);
  g.save(); g.globalAlpha = a; g.translate(W / 2, cy); g.scale(k, k); const w = 640, h = 220;
  g.fillStyle = '#fff8e6'; rr(g, -w / 2, -h / 2, w, h, 26); g.fill(); g.lineWidth = 9; g.strokeStyle = PLUM; g.stroke();
  g.strokeStyle = '#c0392b'; g.lineWidth = 5; rr(g, -w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 14); g.stroke();
  g.font = '120px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = PLUM; g.fillText('THE END', 0, 8);
  g.restore(); }
/** floating "Z z" above a sleeping head */
function zzz(g, f, p) { for (let i = 0; i < 3; i++) { const t = ((f * 0.025) + i / 3) % 1, s = [70, 54, 42][i];
  g.save(); g.globalAlpha = Math.sin(Math.PI * t); g.translate(p.x + 30 + i * 46 + 20 * Math.sin(t * 6), p.y - 40 - t * 150 - i * 30); g.rotate(-0.15);
  g.font = `${s}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 10; g.strokeStyle = PLUM; g.strokeText(i ? 'z' : 'Z', 0, 0); g.fillStyle = '#ffffff'; g.fillText(i ? 'z' : 'Z', 0, 0); g.restore(); } }
/** 2D page turn: a paper page with a curled leading edge sweeps across (dir 1 right→left, -1 left→right); fully covers the frame on the cut */
function pageTurn(g, f) { for (const w of WIPES) { const t = (f - (w.f - 8)) / 16; if (t <= 0 || t >= 1) continue;
  g.save(); if (w.dir < 0) { g.translate(W, 0); g.scale(-1, 1); }
  const lead = W - t * 2 * W, trail = lead + W, bulge = 140 * Math.sin(Math.PI * t);
  // shadow cast ahead of the page
  const sh = g.createLinearGradient(lead - 160, 0, lead, 0); sh.addColorStop(0, 'rgba(20,12,24,0)'); sh.addColorStop(1, 'rgba(20,12,24,0.35)'); g.fillStyle = sh; g.fillRect(lead - 160 - bulge, 0, 160 + bulge, H);
  g.beginPath(); g.moveTo(trail, 0); g.lineTo(lead, 0); g.quadraticCurveTo(lead - bulge, H / 2, lead, H); g.lineTo(trail, H); g.closePath();
  const pg = g.createLinearGradient(lead - bulge, 0, lead + 260, 0); pg.addColorStop(0, '#d9c9a3'); pg.addColorStop(0.35, '#fff8e6'); pg.addColorStop(1, '#f7edd4'); g.fillStyle = pg; g.fill();
  g.lineWidth = 6; g.strokeStyle = 'rgba(42,22,48,0.6)'; g.beginPath(); g.moveTo(lead, 0); g.quadraticCurveTo(lead - bulge, H / 2, lead, H); g.stroke();
  g.save(); g.clip(); g.fillStyle = 'rgba(120,100,80,0.18)'; for (let i = 0; i < 22; i++) g.fillRect(lead + 120, 300 + i * 62, (W - 260) * (i % 5 === 4 ? 0.6 : 1), 14); g.restore();
  g.restore(); } }
/** phone overlay docked top-right at 0.6 scale (Amara is on the left); drawn whole offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = 0.6;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(W - 60 - 640 * s - 220 * s, 70 - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  if (st.shot === 1) { label(g, f, 18, 112, 'AMARA HAS PCOS', '#8a2232', 300, 72); cover(g, f, 120, 165, 330); }
  if (st.shot === 2) option(g, f, 176, 289, 'GRAB THE MUFFIN', 10, '#3b3f8f');
  if (st.shot === 3) pageTab(g, f, 296, 404, 10, '#3b3f8f');
  if (st.shot === 4) pageTab(g, f, 396, 478, 10, '#3b3f8f', 346, 236);
  if (st.shot === 5) { option(g, f, 514, 590, 'OPEN FITNIBZ', 12, '#ea580c'); phoneDocked(g, f); }
  if (st.shot === 9) pageTab(g, f, 872, 905, 12, '#ea580c', 346, 236);
  if (st.shot === 6) { pageTab(g, f, 894, 990, 12, '#ea580c'); theEnd(g, f, 998, 1036); }
  if (st.shot === 7) pageTab(g, f, 1086, 1129, 10, '#3b3f8f', 346, 236);
  if (st.sleep) zzz(g, f, proj(st.sleep.x, st.sleep.y, st.sleep.z));
  if (!globalThis.__noCaptions) pageTurn(g, f);   // transitions are skipped by the text checker (full-frame wipes on the cut)
  captions(g, f);
}
