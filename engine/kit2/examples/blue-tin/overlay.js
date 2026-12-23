import { clamp01, easeOut, backOut, smooth } from './kit.js';
import { W, H, PLUM, rr, fontsReady, setWords, captions, stamp } from './ui.js';
import { drawPhone } from './phone.js';
import { TIN, RECL, CT, STAB, FX } from './world.js';
import { GX, GZ, D0, D1, D2 } from './story.js';
export { fontsReady, setWords };
// Real DB numbers (brief, Dec 23): Quest 15g Protein Cookies, Peanut Butter Chocolate Chip — 210 cal, 15 g protein.
// Quest 5g Protein Frosted Cookies — 90 cal, 5 g protein (DB, Dec 21). Butter cookies / Oreo shown as generic rows that fail Cutting.
const PHONE = {
  f0: 338, f1: 568, time: '6:42', sortBar: true, basis: 'Per Serving',
  macroRows: [['Protein (g) per 100 cal', 0.35, 1.0], ['Calories per serving', 0, 0.45]],
  steps: [{ f: 392, filters: true, tab: 'Macros' }, { f: 424, sel: 'preset:Cutting' }, { f: 440, filters: false }, { f: 452, sort: 'Protein' },
    { f: 492, hi: 'Quest Protein Cookie' }, { f: 508, sheet: true }, { f: 540, verdict: true }],
  taps: [{ f: 389, id: 'filters' }, { f: 421, id: 'preset:Cutting' }, { f: 437, id: 'done' }, { f: 449, id: 'sort:Protein' }, { f: 505, id: 'row:Quest Protein Cookie' }],
  products: [
    { name: 'Danish Butter Cookies', kind: 'cookie', a: '140 cal', b: '2g protein', cal: 140, protein: 2, fails: ['preset:Cutting'] },
    { name: 'Quest Frosted Cookies', kind: 'qcookie', a: '90 cal', b: '5g protein', cal: 90, protein: 5 },
    { name: 'Oreo Cookies', kind: 'oreo', a: '160 cal', b: '1g protein', cal: 160, protein: 1, fails: ['preset:Cutting'] },
    { name: 'Quest Protein Cookie', kind: 'qcookie', a: '210 cal', b: '15g protein', cal: 210, protein: 15 },
  ],
  detail: { name: 'Quest Protein Cookie', kind: 'qcookie', sub: '210 cal · 15g protein', extra: 'Peanut Butter Chocolate Chip', verdict: 'Meets every filter' },
};
/** label that fades/scales in place; auto-shrinks to keep >= 70 px side margins */
function label(g, f, f0, f1, text, bg, y = 300, size = 72, rot = -0.04, fg = '#ffffff') { if (f < f0 || f > f1) return;
  const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), sc = 0.92 + 0.08 * easeOut((f - f0) / 6);
  g.save(); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 90, fit = Math.min(1, (W - 140) / w);
  g.globalAlpha = a; g.translate(W / 2, y); g.rotate(rot); g.scale(sc * fit, sc * fit); g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.72, w, size * 1.44, size * 0.5); g.fill(); g.lineWidth = 10; g.strokeStyle = PLUM; g.stroke();
  g.lineWidth = 12; g.lineJoin = 'round'; g.strokeText(text, 0, 5); g.fillStyle = fg; g.fillText(text, 0, 5); g.restore(); }
/** stencil text: Archivo with a vertical bridge cut through every letter (drawn offscreen, then composited) */
const SC = document.createElement('canvas'); SC.width = W; SC.height = 400; const scg = SC.getContext('2d');
function stencil(g, text, x, y, size, col, { rot = 0, alpha = 1, scale = 1, stroke = null } = {}) {
  scg.setTransform(1, 0, 0, 1, 0, 0); scg.clearRect(0, 0, W, 400); scg.globalCompositeOperation = 'source-over';
  scg.font = `${size}px Archivo`; scg.textAlign = 'left'; scg.textBaseline = 'middle';
  const tw = scg.measureText(text).width, x0 = W / 2 - tw / 2;
  if (stroke) { scg.lineWidth = size * 0.16; scg.lineJoin = 'round'; scg.strokeStyle = stroke; scg.strokeText(text, x0, 200); }
  scg.fillStyle = col; scg.fillText(text, x0, 200);
  scg.globalCompositeOperation = 'destination-out'; let cx = x0;
  for (const ch of text) { const cw = scg.measureText(ch).width; if (ch !== ' ' && ch !== ':') { scg.fillRect(cx + cw * 0.47, 200 - size * 0.6, Math.max(3, size * 0.05), size * 1.2); } cx += cw; }
  scg.globalCompositeOperation = 'source-over';
  g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(rot); g.scale(scale, scale); g.drawImage(SC, -W / 2, -200); g.restore(); }
/** heist title card: OPERATION: / BLUE TIN in stencil on a dark strip, then a red TOP SECRET stamp slams on */
function titleCard(g, f, f0, f1) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), k = easeOut((f - f0) / 8);
  g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(14,16,28,0.86)'; g.translate(W / 2, 330); g.rotate(-0.03);
  rr(g, -430, -150, 860, 300, 24); g.fill(); g.lineWidth = 6; g.strokeStyle = '#e9c46a'; g.stroke();
  g.setLineDash([18, 12]); g.lineWidth = 3; g.strokeStyle = 'rgba(233,196,106,0.6)'; rr(g, -408, -128, 816, 256, 16); g.stroke(); g.setLineDash([]); g.restore();
  stencil(g, 'OPERATION:', W / 2, 262, 64, '#e9c46a', { rot: -0.03, alpha: a });
  stencil(g, 'BLUE TIN', W / 2, 362, 148, '#ffffff', { rot: -0.03, alpha: a, scale: 0.9 + 0.1 * k });
  if (f >= f0 + 18) stamp(g, f, f0 + 18, f1, 700, 470, 'TOP SECRET', { size: 52, fill: '#ffffff', box: '#c0392b', rot: 0.12, lw: 10 }); }
/** stencil chip (heist HUD tag) */
function tag(g, f, f0, f1, text, bg, y = 300, size = 60, x = W / 2, rot = -0.03) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 5) * clamp01((f1 - f) / 5), k = backOut((f - f0) / 7, 1.8);
  g.save(); g.font = `${size}px Archivo`; const w = g.measureText(text).width + 80; g.globalAlpha = a; g.translate(x, y); g.rotate(rot); g.scale(k, k);
  g.fillStyle = bg; rr(g, -w / 2, -size * 0.75, w, size * 1.5, 16); g.fill(); g.lineWidth = 8; g.strokeStyle = PLUM; g.stroke(); g.restore();
  stencil(g, text, x, y + 4, size, '#ffffff', { rot, alpha: a, scale: k }); }
/** the tin "calling her name": wavy DANAAA… lines rising from the tin */
function calling(g, f, f0, f1, p) { if (f < f0 || f > f1) return; const out = clamp01((f1 - f) / 6);
  for (let i = 0; i < 3; i++) { const L = f - f0 - i * 14; if (L < 0) continue; const t = clamp01(L / 40);
    const x = p.x + [-110, 110, -40][i] + 14 * Math.sin(L * 0.2), y = p.y - 170 - i * 120 - 30 * t;   // one fixed lane per line: never overlap
    g.save(); g.globalAlpha = Math.min(1, L / 6) * out * (1 - 0.4 * t); g.translate(x, y); g.rotate(0.08 * Math.sin(L * 0.15 + i));
    g.font = `${68 - i * 6}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; const txt = ['Daaana…', 'Danaaa…', 'Dana…'][i];
    g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = PLUM; g.strokeText(txt, 0, 0); g.fillStyle = '#ffe9a8'; g.fillText(txt, 0, 0); g.restore(); } }
/** Z z rising beside a sleeper's head (p = a point right of the head, above the face) */
function zzz(g, f, p, s = 1) { for (let i = 0; i < 3; i++) { const t = ((f * 0.018) + i / 3) % 1; g.save(); g.globalAlpha = Math.sin(Math.PI * t);
  g.translate(p.x - 60 * s * t + 14 * Math.sin(t * 6), p.y - 150 * s * t); g.font = `${(34 + 34 * t) * s}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = 10 * s; g.lineJoin = 'round'; g.strokeStyle = PLUM; const c = i % 2 ? 'z' : 'Z'; g.strokeText(c, 0, 0); g.fillStyle = '#ffffff'; g.fillText(c, 0, 0); g.restore(); } }
/** blueprint floor plan of the living room: dotted path from Dana around the coffee table to the tin, TARGET circle */
function blueprint(g, f, f0, f1) { if (f < f0 || f > f1) return; const a = clamp01((f - f0) / 8) * clamp01((f1 - f) / 6), k = easeOut((f - f0) / 10);
  const X0 = 80, Y0 = 150, PW = 920, PH = 1060;
  const px = (x) => X0 + 70 + (x + 2.0) / 3.9 * (PW - 140), py = (z) => Y0 + 210 + (z + 3.0) / 3.1 * (PH - 470);
  g.save(); g.globalAlpha = a; g.translate(W / 2, Y0 + PH / 2); g.rotate(-0.02 * (1 - k)); g.scale(0.94 + 0.06 * k, 0.94 + 0.06 * k); g.translate(-W / 2, -(Y0 + PH / 2));
  g.fillStyle = '#1d4e89'; rr(g, X0, Y0, PW, PH, 18); g.fill(); g.lineWidth = 8; g.strokeStyle = '#0e2a4d'; g.stroke();
  g.save(); rr(g, X0, Y0, PW, PH, 18); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 2;
  for (let x = X0; x < X0 + PW; x += 40) { g.beginPath(); g.moveTo(x, Y0); g.lineTo(x, Y0 + PH); g.stroke(); }
  for (let y = Y0; y < Y0 + PH; y += 40) { g.beginPath(); g.moveTo(X0, y); g.lineTo(X0 + PW, y); g.stroke(); } g.restore();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff'; g.font = '30px Archivo'; g.fillText('LIVING ROOM — FLOOR PLAN', W / 2, Y0 + 150);
  g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,0.5)'; g.beginPath(); g.moveTo(X0 + 90, Y0 + 178); g.lineTo(X0 + PW - 90, Y0 + 178); g.stroke();
  // walls
  g.strokeStyle = '#ffffff'; g.lineWidth = 7; g.strokeRect(px(-2.0), py(-3.0), px(1.9) - px(-2.0), py(0.1) - py(-3.0));
  const lbl = (t, x, y, s = 24, c = '#cfe3ff') => { g.fillStyle = c; g.font = `${s}px Archivo`; g.fillText(t, x, y); };
  g.lineWidth = 4; g.strokeStyle = '#ffffff';
  // tree
  g.beginPath(); g.arc(px(-1.6), py(-2.3), (px(0.62) - px(0)), 0, 7); g.stroke(); lbl('TREE', px(-1.6), py(-2.3));
  // fireplace
  g.strokeRect(px(FX - 0.62), py(-3.0), px(FX + 0.62) - px(FX - 0.62), py(-2.65) - py(-3.0)); lbl('FIREPLACE', px(FX), py(-2.82), 20);
  // coffee table
  g.strokeRect(px(CT.x0), py(CT.z0), px(CT.x1) - px(CT.x0), py(CT.z1) - py(CT.z0)); lbl('COFFEE TABLE', (px(CT.x0) + px(CT.x1)) / 2, (py(CT.z0) + py(CT.z1)) / 2, 20);
  // recliner + guard
  g.strokeRect(px(RECL.x - 0.5), py(RECL.z - 0.9), px(RECL.x + 0.5) - px(RECL.x - 0.5), py(RECL.z) - py(RECL.z - 0.9)); lbl('GRANDPA', px(RECL.x), py(RECL.z - 0.5), 22); lbl('(GUARD)', px(RECL.x), py(RECL.z - 0.28), 18, '#9fc3ef');
  // side table + target
  g.beginPath(); g.arc(px(STAB.x), py(STAB.z), px(0.22) - px(0), 0, 7); g.stroke();
  const tk = backOut(clamp01((f - 268) / 8), 2);
  if (f >= 268) { g.save(); g.translate(px(STAB.x), py(STAB.z)); g.scale(tk, tk); g.strokeStyle = '#ff4d4d'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 70, 0, 7); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 44, 0, 7); g.stroke();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.beginPath(); g.moveTo(dx * 52, dy * 52); g.lineTo(dx * 92, dy * 92); g.stroke(); } g.restore();
    lbl('TARGET', px(STAB.x), py(STAB.z) - 108, 34, '#ff6b6b'); }
  // Dana's X + dotted path (draws on 218 → 266)
  const pts = [D0, [D0[0], D1[1] + 0.25], D1, [D1[0] + 0.3, D2[1] + 0.02], D2, [STAB.x - 0.12, STAB.z + 0.12]];
  const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(px(pts[i][0]) - px(pts[i - 1][0]), py(pts[i][1]) - py(pts[i - 1][1])); seg.push(l); tot += l; }
  const draw = tot * clamp01((f - 218) / 48);
  g.strokeStyle = '#ffd84a'; g.lineWidth = 7; g.setLineDash([14, 14]); g.lineCap = 'round'; g.beginPath(); g.moveTo(px(pts[0][0]), py(pts[0][1])); let acc = 0, end = [px(pts[0][0]), py(pts[0][1])];
  for (let i = 1; i < pts.length && acc < draw; i++) { const t = Math.min(1, (draw - acc) / seg[i - 1]); end = [lerp(px(pts[i - 1][0]), px(pts[i][0]), t), lerp(py(pts[i - 1][1]), py(pts[i][1]), t)]; g.lineTo(...end); acc += seg[i - 1]; }
  g.stroke(); g.setLineDash([]);
  g.strokeStyle = '#ffd84a'; g.lineWidth = 9; const xX = px(D0[0]), xY = py(D0[1]); g.beginPath(); g.moveTo(xX - 18, xY - 18); g.lineTo(xX + 18, xY + 18); g.moveTo(xX + 18, xY - 18); g.lineTo(xX - 18, xY + 18); g.stroke();
  lbl('DANA', xX, xY + 46, 26, '#ffd84a');
  // the swap: PROTEIN box → into the tin (two small icons + arrow) at the bottom of the plan
  const sw = clamp01((f - 236) / 10);
  if (sw > 0) { g.save(); g.globalAlpha = a * sw; const by = Y0 + PH - 165;
    g.fillStyle = '#2a9d8f'; rr(g, W / 2 - 300, by - 50, 150, 100, 12); g.fill(); g.lineWidth = 5; g.strokeStyle = '#ffffff'; g.stroke(); g.fillStyle = '#ffffff'; g.font = '26px Archivo'; g.fillText('PROTEIN', W / 2 - 225, by - 14); g.fillText('COOKIES', W / 2 - 225, by + 20);
    g.strokeStyle = '#ffd84a'; g.lineWidth = 9; g.beginPath(); g.moveTo(W / 2 - 120, by); g.lineTo(W / 2 + 90, by); g.stroke(); g.fillStyle = '#ffd84a'; g.beginPath(); g.moveTo(W / 2 + 110, by); g.lineTo(W / 2 + 80, by - 22); g.lineTo(W / 2 + 80, by + 22); g.fill();
    g.fillStyle = '#1f4f9e'; g.beginPath(); g.ellipse(W / 2 + 220, by, 90, 56, 0, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = '#ffffff'; g.stroke(); g.fillStyle = '#ffffff'; g.font = '24px Archivo'; g.fillText('THE TIN', W / 2 + 220, by + 2); g.restore(); }
  g.restore();
  stencil(g, 'THE PLAN', W / 2, Y0 + 84, 84, '#ffffff', { alpha: a });
  if (f >= 290) stamp(g, f, 290, f1, W / 2, Y0 + PH - 50, 'NOBODY GETS HURT', { size: 54, fill: '#ffffff', box: '#c0392b', rot: -0.07, lw: 10 }); }
const lerp = (a, b, t) => a + (b - a) * t;
/** phone overlay docked top-left at 0.6 scale (clear of every face); drawn whole offscreen, composited with ONE alpha */
const PH_OFF = document.createElement('canvas'); PH_OFF.width = W; PH_OFF.height = H; const phg = PH_OFF.getContext('2d');
function phoneDocked(g, f) { if (f < PHONE.f0 || f > PHONE.f1 + 8) return;
  const a = clamp01((f - PHONE.f0) / 8) * clamp01((PHONE.f1 + 8 - f) / 8), fd = Math.max(PHONE.f0 + 12, Math.min(PHONE.f1, f)), s = 0.68;
  phg.setTransform(1, 0, 0, 1, 0, 0); phg.clearRect(0, 0, W, H); phg.globalAlpha = 1;
  phg.save(); phg.translate(56 - 220 * s, 100 - 250 * s); phg.scale(s, s); drawPhone(phg, fd, PHONE); phg.restore();
  g.save(); g.globalAlpha = a; g.drawImage(PH_OFF, 0, 0); g.restore(); }
/** red alert frame (inside the 40 px margin) */
function alert(g, f, a, b) { if (f < a || f > b) return; const on = Math.floor((f - a) / 8) % 2 === 0, out = clamp01((b - f) / 5);
  g.save(); g.globalAlpha = (on ? 0.85 : 0.3) * out; g.lineWidth = 22; g.strokeStyle = '#ff3b3b'; g.strokeRect(56, 56, W - 112, H - 112); g.restore(); }
export function drawOverlay(g, f, st, proj) {
  const head = (x, z, y) => proj(x + 0.28, y, z);
  if (st.shot === 1) { titleCard(g, f, 4, 56); if (f > 30) zzz(g, f, proj(GX - 0.05, 1.64, GZ), 0.6); }
  if (st.shot === 2) { tag(g, f, 62, 92, 'AGENT: DANA', '#1f2a44', 300, 64); tag(g, f, 93, 126, 'STATUS: CUTTING', '#2a9d8f', 300, 64); }
  if (st.shot === 3) { calling(g, f, 140, 193, proj(TIN[0], TIN[1] + 0.12, TIN[2])); tag(g, f, 131, 172, "GRANDMA'S TIN", '#1f4f9e', 300, 58); }
  if (st.shot === 4) blueprint(g, f, 198, 328);
  if (st.shot === 5) phoneDocked(g, f);
  if (st.shot === 6) { zzz(g, f, proj(GX - 0.08, 1.64, GZ), 0.8); tag(g, f, 594, 626, 'GUARD: ASLEEP', '#1f2a44', 300, 60); }
  if (st.shot === 7) { zzz(g, f, proj(GX - 0.05, 1.64, GZ), 0.6); tag(g, f, 632, 668, 'COAST: CLEAR', '#2f9e5a', 300, 60); }
  if (st.shot === 9) { alert(g, f, 716, 750); stamp(g, f, 718, 756, W / 2, 330, 'NO COOKIES', { size: 84, fill: '#ffffff', box: '#c0392b', rot: -0.06 }); }
  if (st.shot === 10) label(g, f, 766, 834, "IT'S ALWAYS SEWING SUPPLIES", '#1f4f9e', 250, 64);
  captions(g, f);
}
