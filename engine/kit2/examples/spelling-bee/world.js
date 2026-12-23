// Spell It: Gluten (Dec 24, gluten-free) — set: community-center auditorium stage (new).
// Stage floor y 0 (wood boards). Red curtain backdrop (front face z -2.2) with a SPELLING BEE banner (front face z -2.13).
// Sam's standing microphone centre stage (Sam card at x 0, z 0.2; stand base at x -0.16, z 0.5).
// Two contestants seated on folding chairs behind Sam (x -0.62 / +0.62, card z -1.05 / -1.3).
// Judges' table stage-right (x 0.9..1.7, z -0.3..0.3, top 0.76) with a front skirt, JUDGE nameplate, desk bell; judge chair behind (front edge z -0.36).
// After-party snack table stage-left (x -2.6..-1.4, z 0.3..0.85, top 0.76): bowl of pretzels, PRETZELS bag, GLUTEN-FREE PRETZELS bag (open top).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = []; // {name, set, obj}: text-bearing props checked by main.js checkFrame
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);

// ---- stage floor (warm wood boards) ----
const boards = ctex('sbFloor', 512, 512, (g, w, h) => { g.fillStyle = '#b9803f'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(120,70,30,0.10)' : 'rgba(255,220,160,0.08)'; g.fillRect(0, i * 64, w, 64); g.fillStyle = 'rgba(80,45,20,0.45)'; g.fillRect(0, i * 64, w, 3); } }, [6, 6]);
add(G, new THREE.PlaneGeometry(12, 12), mat('#ffffff', boards), 0, 0, 1.5, { rx: -Math.PI / 2, cast: false });
// ---- back curtain (red, painted folds) + side legs + valance ----
const folds = ctex('sbCurt', 512, 256, (g, w, h) => { for (let x = 0; x < w; x++) { const k = 0.5 + 0.5 * Math.sin(x / w * Math.PI * 2 * 8); g.fillStyle = `rgb(${Math.round(150 + 60 * k)},${Math.round(22 + 16 * k)},${Math.round(34 + 14 * k)})`; g.fillRect(x, 0, 1, h); } });
box(G, mat('#ffffff', folds), -4.5, 0, -2.35, 9, 4.6, 0.15);
const legs = ctex('sbLeg', 256, 256, (g, w, h) => { for (let x = 0; x < w; x++) { const k = 0.5 + 0.5 * Math.sin(x / w * Math.PI * 2 * 3); g.fillStyle = `rgb(${Math.round(120 + 50 * k)},${Math.round(18 + 12 * k)},${Math.round(30 + 10 * k)})`; g.fillRect(x, 0, 1, h); } });
for (const s of [-1, 1]) box(G, mat('#ffffff', legs), s > 0 ? 3.0 : -3.9, 0, -1.6, 0.9, 4.6, 0.12);
box(G, mat('#8f1424'), -4.5, 3.35, -1.95, 9, 0.5, 0.12);
for (let i = 0; i < 18; i++) sph(G, 0.05, '#e9b949', -4.25 + i * 0.5, 3.33, -1.86);     // gold tassels on the valance
// ---- SPELLING BEE banner (cream, gold border, two little bees) ----
const banT = ctex('sbBanner', 1024, 216, (g, w, h) => { g.fillStyle = '#fff4d6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e9b949'; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(24, 24, w - 48, h - 48);
  g.fillStyle = '#2a1630'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SPELLING BEE', w / 2, h / 2 + 6);
  for (const x of [84, w - 84]) { g.fillStyle = '#ffd23a'; g.beginPath(); g.ellipse(x, h / 2, 36, 26, 0, 0, 7); g.fill(); g.lineWidth = 5; g.stroke(); g.fillStyle = '#2a1630'; g.fillRect(x - 8, h / 2 - 25, 8, 50); g.fillRect(x + 10, h / 2 - 23, 7, 46);
    g.fillStyle = 'rgba(220,240,255,0.95)'; g.beginPath(); g.ellipse(x - 6, h / 2 - 36, 14, 20, -0.4, 0, 7); g.fill(); g.lineWidth = 3; g.stroke(); } });
export const BANNER = reg('SPELLING BEE banner', 'stage', add(G, new THREE.BoxGeometry(2.0, 0.42, 0.03), [mat('#fff4d6'), mat('#fff4d6'), mat('#fff4d6'), mat('#fff4d6'), flat('#ffffff', banT), mat('#fff4d6')], 0, 3.0, -2.14, { cast: false }));
for (const s of [-1, 1]) add(G, new THREE.CylinderGeometry(0.008, 0.008, 0.3, 6), mat('#3b3f52'), s * 0.92, 3.35, -2.15);   // hanging wires
// ---- microphone on a stand ----
export const MIC = { x: -0.27, z: 0.5 };
cyl(G, 0.16, 0.16, 0.025, '#2b2d33', MIC.x, 0, MIC.z);
cyl(G, 0.012, 0.012, 1.12, '#9aa0aa', MIC.x, 0.02, MIC.z);
add(G, new THREE.CylinderGeometry(0.01, 0.01, 0.2, 8), mat('#9aa0aa'), MIC.x + 0.05, 1.2, MIC.z - 0.05, { rz: -0.55, rx: 0.4 });
const micHead = new THREE.Group(); micHead.position.set(MIC.x + 0.1, 1.3, MIC.z - 0.1); micHead.rotation.set(0.5, 0, -0.5); G.add(micHead);
add(micHead, new THREE.CylinderGeometry(0.022, 0.016, 0.12, 14), mat('#2b2d33'), 0, 0, 0);
sph(micHead, 0.034, '#7d838d', 0, 0.08, 0);
// ---- folding chairs (seat 0.46) ----
export const SEAT = 0.46;
function chair(x, zf) { const c = mat('#5b6270');
  box(G, c, x - 0.2, 0.42, zf - 0.42, 0.4, 0.04, 0.42); box(G, c, x - 0.2, 0.5, zf - 0.46, 0.4, 0.34, 0.035);
  for (const [dx, dz] of [[-0.17, -0.4], [0.17, -0.4], [-0.17, -0.03], [0.17, -0.03]]) box(G, mat('#3b3f48'), x + dx - 0.015, 0, zf + dz - 0.015, 0.03, 0.42, 0.03); }
export const C1 = { x: -0.62, z: -1.05 }, C2 = { x: 0.62, z: -1.3 };
chair(C1.x, C1.z - 0.02); chair(C2.x, C2.z - 0.02);
// ---- judges' table (top 0.76) + skirt + nameplate + bell ----
export const TT = 0.76, JT = { x: 1.3, z: 0 };
const cloth = mat('#2f4f8f');
box(G, cloth, JT.x - 0.42, TT - 0.04, -0.3, 0.84, 0.04, 0.6);
box(G, cloth, JT.x - 0.42, 0.04, 0.3, 0.84, TT - 0.08, 0.03);                         // front skirt
for (const s of [-1, 1]) box(G, cloth, JT.x + s * 0.42 - (s > 0 ? 0.03 : 0), 0.04, -0.3, 0.03, TT - 0.08, 0.6);   // side skirts
box(G, mat('#f2c14e'), JT.x - 0.42, TT - 0.12, 0.33, 0.84, 0.04, 0.03);             // gold trim strip 0.03 m in front of the skirt
const npT = ctex('sbJudge', 320, 96, (g, w, h) => { g.fillStyle = '#1f2937'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e9b949'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#ffffff'; g.font = 'bold 60px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('JUDGE', w / 2, h / 2 + 3); });
const np = new THREE.Group(); np.position.set(JT.x - 0.1, TT, 0.2); np.rotation.x = -0.25; G.add(np);
reg('JUDGE nameplate', 'stage', add(np, new THREE.BoxGeometry(0.3, 0.09, 0.012), [mat('#1f2937'), mat('#1f2937'), mat('#1f2937'), mat('#1f2937'), flat('#ffffff', npT), mat('#1f2937')], 0, 0.045, 0, { cast: false }));
add(np, new THREE.BoxGeometry(0.3, 0.012, 0.08), mat('#1f2937'), 0, 0.006, -0.03);
export const BELL = { x: JT.x + 0.29, z: -0.18 };
cyl(G, 0.055, 0.06, 0.015, '#3b3f48', BELL.x, TT, BELL.z);
add(G, new THREE.SphereGeometry(0.05, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e9c25a'), BELL.x, TT + 0.015, BELL.z);
export const PLUNGER = new THREE.Group(); PLUNGER.position.set(BELL.x, TT + 0.065, BELL.z); G.add(PLUNGER);
cyl(PLUNGER, 0.006, 0.006, 0.02, '#9aa0aa', 0, 0, 0); cyl(PLUNGER, 0.014, 0.014, 0.008, '#9aa0aa', 0, 0.02, 0);
// judge's water glass + papers (dressing)
cyl(G, 0.03, 0.026, 0.11, mat('#cfe8f5', null, { transparent: true, opacity: 0.7 }), JT.x - 0.32, TT, -0.12);
box(G, mat('#ffffff'), JT.x + 0.0, TT, -0.2, 0.2, 0.006, 0.14);
// judge's chair (behind the table)
export const JC = { x: JT.x, z: -0.36 };
chair(JC.x, JC.z - 0.02);
// ---- snack table stage-left ----
export const ST = { x: -2.6, z: 0.58 };
const white = mat('#fbf7ef');
box(G, white, ST.x - 0.6, TT - 0.04, ST.z - 0.28, 1.2, 0.04, 0.56);
box(G, white, ST.x - 0.6, 0.06, ST.z + 0.28, 1.2, TT - 0.1, 0.03);
for (const s of [-1, 1]) box(G, white, ST.x + s * 0.6 - (s > 0 ? 0.03 : 0), 0.06, ST.z - 0.28, 0.03, TT - 0.1, 0.56);
box(G, mat('#e8483f'), ST.x - 0.6, TT - 0.16, ST.z + 0.31, 1.2, 0.05, 0.03);         // red bunting strip in front of the skirt
// bowl of (regular) pretzels
const knot = (g, x, y, z, s, ry, rx = -1.2) => { const k = new THREE.Group(); k.position.set(x, y, z); k.rotation.set(rx, ry, 0); k.scale.setScalar(s); g.add(k);
  const m = mat('#a8642a');
  for (const sd of [-1, 1]) add(k, new THREE.TorusGeometry(0.018, 0.006, 6, 14), m, sd * 0.014, 0.004, 0, { cast: false });
  add(k, new THREE.TorusGeometry(0.03, 0.006, 6, 16, Math.PI), m, 0, -0.004, 0, { rz: Math.PI, cast: false }); return k; };
export const BOWL = { x: ST.x - 0.4, z: ST.z + 0.02 };
add(G, new THREE.SphereGeometry(0.15, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#4f8fd6', null, { side: THREE.DoubleSide }), BOWL.x, TT + 0.11, BOWL.z);
for (let i = 0; i < 11; i++) knot(G, BOWL.x - 0.09 + (i * 0.047) % 0.18, TT + 0.1 + (i % 3) * 0.012, BOWL.z - 0.07 + ((i * 0.061) % 0.14), 1.4, i * 0.9, -1.2 + (i % 4) * 0.25);
// PRETZELS bag (regular) and GLUTEN-FREE PRETZELS bag (open top, a few pretzels showing); origin at the bag's bottom centre
const bagTex = (key, bg, band, lines, fg) => ctex(key, 256, 340, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, 96, w, 120);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const fit = (t, px, y) => { let s = px; g.font = `bold ${s}px sans-serif`; while (g.measureText(t).width > w * 0.78 && s > 10) { s -= 1; g.font = `bold ${s}px sans-serif`; } g.fillText(t, w / 2, y); };
  if (lines.length === 1) fit(lines[0], 46, 156);
  else { fit(lines[0], 34, 130); fit(lines[1], 40, 178); }
  // drawn pretzel
  g.strokeStyle = '#8a4a1e'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(w / 2 - 24, 268, 26, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(w / 2 + 24, 268, 26, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(w / 2, 276, 52, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); });
function bag(tex, side, open) { const B = new THREE.Group(); G.add(B);
  const S = mat(side), F = flat('#ffffff', tex);
  const m = add(B, new THREE.BoxGeometry(0.22, 0.3, 0.09), [S, S, open ? mat('#3a2a1e') : S, S, F, S], 0, 0.15, 0);
  if (!open) { add(B, new THREE.BoxGeometry(0.23, 0.025, 0.03), mat(side), 0, 0.31, -0.03, { rx: -0.25 }); add(B, new THREE.BoxGeometry(0.23, 0.025, 0.03), mat(side), 0, 0.31, 0.03, { rx: 0.25 }); }
  else { add(B, new THREE.BoxGeometry(0.22, 0.04, 0.004), mat(side), 0, 0.31, 0.047, { rx: 0.35 });   // front lip folded open
    for (let i = 0; i < 3; i++) knot(B, -0.06 + i * 0.06, 0.305, -0.005 + (i % 2) * 0.01, 1.25, i * 1.3, -0.5); }
  return { B, m }; }
const reg1 = bag(bagTex('sbBagR', '#2f6fb3', '#ffd23a', ['PRETZELS'], '#1f2a44'), '#2f6fb3', false);
const gf1 = bag(bagTex('sbBagG', '#2f9d6a', '#ffffff', ['GLUTEN-FREE', 'PRETZELS'], '#1d6a45'), '#2f9d6a', true);
export const RBAG = reg1.B, GBAG = gf1.B;
reg('PRETZELS bag', 'stage', reg1.m); reg('GLUTEN-FREE bag', 'stage', gf1.m);
export const RB = { x: ST.x - 0.02, z: ST.z + 0.06 }, GB = { x: ST.x + 0.3, z: ST.z + 0.04 };
RBAG.position.set(RB.x, TT, RB.z); RBAG.rotation.y = 0.12; GBAG.position.set(GB.x, TT, GB.z); GBAG.rotation.y = -0.12;
// cups + napkins (dressing)
for (let i = 0; i < 3; i++) cyl(G, 0.035, 0.028, 0.1, '#e8483f', ST.x - 0.12 + i * 0.075, TT, ST.z - 0.16);
box(G, mat('#ffd23a'), ST.x + 0.48, TT, ST.z - 0.2, 0.1, 0.02, 0.1);
// ---- stage-side dressing: plant + flag-free easel with a word list board (no text) ----
cyl(G, 0.2, 0.15, 0.38, '#7a4a2f', 2.4, 0, -1.2); sph(G, 0.38, '#4f8f3f', 2.4, 0.78, -1.2); sph(G, 0.28, '#5f9f4a', 2.25, 1.05, -1.1);
cyl(G, 0.2, 0.15, 0.38, '#7a4a2f', -3.4, 0, -1.4); sph(G, 0.38, '#4f8f3f', -3.4, 0.78, -1.4);
// footlights along the stage front (just dressing, far below every shot)
for (let i = 0; i < 9; i++) sph(G, 0.04, '#ffe9a8', -3.2 + i * 0.8, 0.04, 3.0);

export const SETS = { stage: { group: G, light: { dir: [0.35, 0.85, 0.6], tgt: [0, 0, 0], lit: [1.38, 1.24, 1.04], shade: [0.55, 0.47, 0.6], lift: [0.05, 0.03, 0.04], bg: '#2a1424', sat: 1.06, tint: '#fff1e0' } } };
export function setWorld(st) {
  PLUNGER.position.y = TT + 0.065 - 0.012 * (st.press || 0);
  GBAG.position.set(GB.x, TT, GB.z);
}
