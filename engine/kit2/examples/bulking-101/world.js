// Bulking 101 — college lecture hall (new set, x 0): chalkboard wall at z -4 (BULKING 101), wooden lectern, tiered rows of long desks
// facing the board (front row desk at z 0), back wall at z 5.2 with an exit door that swings open. Grocery aisle 13 (makeAisle, x 100)
// for the payoff, with its own AISLE 13 sign. Hero props: Rafael's salad bowl (front-row desk), granola box (shelf / held).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
import { makeAisle } from './sets.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 12, 8), mat(c), x, y, z);
box(G, mat('#ffffff', P.carpet('#5a6fa8')), -7, -0.1, -4.2, 14, 0.1, 9.6, 1.5, { cast: false });
const wallM = mat('#ffffff', P.plaster('#efe2c8', 'lecw')), sideM = mat('#ffffff', P.plaster('#e6d4b2', 'lecs'));
box(G, wallM, -7, 0, -4.4, 14, 4, 0.2, 2.5, { cast: false });
box(G, wallM, -7, 0, 5.2, 14, 4, 0.2, 2.5, { cast: false });
box(G, sideM, -7.2, 0, -4.4, 0.2, 4, 9.8, 2.5, { cast: false }); box(G, sideM, 7, 0, -4.4, 0.2, 4, 9.8, 2.5, { cast: false });
box(G, mat('#f6f3ec'), -7, 4, -4.4, 14, 0.1, 9.8, 0, { cast: false });
for (const z of [-2.5, 0.5, 3.5]) for (const x of [-3, 0, 3]) box(G, flat('#fffbe8'), x - 0.7, 3.95, z, 1.4, 0.04, 0.3, 0, { cast: false });
// chalkboard (board face 4 cm in front of its frame, frame 4 cm in front of the wall)
box(G, mat('#7a4a2f'), -2.6, 0.95, -4.2, 5.2, 1.9, 0.06, 0, { cast: false });
box(G, mat('#ffffff', ctex('chalkb', 1024, 384, (g, w, h) => { g.fillStyle = '#2f5a45'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.06)'; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * w, Math.random() * h, 120, 6);
  g.fillStyle = '#f4f1ea'; g.font = 'bold 118px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BULKING 101', w * 0.36, 110);
  g.font = 'bold 44px sans-serif'; g.fillStyle = '#ffd84a'; g.fillText('calories per bite', w * 0.3, 230); g.strokeStyle = '#ffd84a'; g.lineWidth = 6; g.beginPath(); g.moveTo(80, 262); g.lineTo(540, 262); g.stroke();
  g.strokeStyle = '#f4f1ea'; g.lineWidth = 8; g.beginPath(); g.arc(860, 220, 90, 0, Math.PI); g.stroke(); g.beginPath(); g.moveTo(760, 220); g.lineTo(960, 220); g.stroke(); g.fillStyle = '#7cc36a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(800 + i * 30, 205, 16, 0, 7); g.fill(); }
  g.strokeStyle = '#e8483f'; g.lineWidth = 14; g.beginPath(); g.moveTo(760, 110); g.lineTo(960, 330); g.moveTo(960, 110); g.lineTo(760, 330); g.stroke(); })), -2.5, 1.05, -4.14, 5.0, 1.7, 0.04, 0, { cast: false });
box(G, mat('#a8743f'), -2.6, 0.92, -4.16, 5.2, 0.05, 0.14, 0, { cast: false });
// clock + pennant
add(G, new THREE.CylinderGeometry(0.22, 0.22, 0.04, 28), flat('#ffffff', P.clockFace(10, 10)), 3.6, 2.6, -4.17, { rx: Math.PI / 2, cast: false });
// lectern (right of the board)
export const LECT = { x: 1.55, z: -2.7 };
box(G, mat('#ffffff', P.wood('#a8743f', '#5a3b22', 'lect')), LECT.x - 0.35, 0, LECT.z - 0.05, 0.7, 1.05, 0.45);
box(G, mat('#8a5a3a'), LECT.x - 0.4, 1.05, LECT.z - 0.1, 0.8, 0.06, 0.55, 0, { cast: false });
// tiered rows: desks face the board (-z); students sit behind them (+z). Row i: platform y, desk front z.
export const ROWS = [{ y: 0, z: 0.0 }, { y: 0.3, z: 1.3 }, { y: 0.6, z: 2.6 }];
const deskM = mat('#ffffff', P.wood('#d9b28a', '#7a5532', 'ldesk'));
ROWS.forEach((r, i) => { if (r.y > 0) box(G, mat('#ffffff', P.carpet('#4f629a')), -6.5, 0, r.z - 0.3, 13, r.y, 9, 1.5, { cast: false });
  box(G, deskM, -3.4, r.y + 0.72, r.z, 6.8, 0.05, 0.42);
  box(G, mat('#8a5a3a'), -3.4, r.y, r.z + 0.02, 6.8, 0.72, 0.05); // modesty panel at the desk front
  for (const x of [-3.3, 3.25]) box(G, mat('#8a5a3a'), x, r.y, r.z, 0.05, 0.72, 0.42);
  for (let k = 0; k < 6; k++) { const x = -2.0 + k * 0.8; box(G, mat('#c0392b'), x - 0.21, r.y + 0.45, r.z + 0.62, 0.42, 0.06, 0.42); box(G, mat('#c0392b'), x - 0.21, r.y + 0.45, r.z + 1.0, 0.42, 0.55, 0.05); } });
export const SEATX = (k) => -2.0 + k * 0.8;
// Rafael's salad (front row, seat k = 2 → x -0.58) and notebook
export const SALAD = [SEATX(2), 0.77, 0.2];
const SALADBITS = []; // one leaf hides per bite (st.saladEaten)
{ const g = new THREE.Group(); G.add(g); g.position.set(...SALAD);
  add(g, new THREE.SphereGeometry(0.13, 22, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#ffffff'), 0, 0.13, 0);
  for (let i = 0; i < 12; i++) SALADBITS[i] = sph(g, 0.045, ['#56a85e', '#7cc36a', '#3f8f4f', '#e8483f'][i % 4], 0.07 * Math.cos(i * 1.4) * ((i % 3) / 2 + 0.4), 0.12 + 0.015 * (i % 2), 0.07 * Math.sin(i * 1.4) * ((i % 3) / 2 + 0.4)); }
export const DFORK = new THREE.Group(); G.add(DFORK); DFORK.position.set(SALAD[0] + 0.2, 0.775, SALAD[2] + 0.02); DFORK.rotation.y = 0.5;
add(DFORK, new THREE.BoxGeometry(0.018, 0.008, 0.13), mat('#c9d0d6'), 0, 0.004, 0); for (const dx of [-0.008, 0, 0.008]) add(DFORK, new THREE.BoxGeometry(0.004, 0.006, 0.04), mat('#c9d0d6'), dx, 0.004, -0.08);
for (const x of [SEATX(1), SEATX(3), SEATX(4)]) box(G, mat('#f4f1ea'), x - 0.12, 0.775, 0.08, 0.24, 0.012, 0.18, 0, { cast: false });
// exit door on the back wall (hinged at x 4.5), EXIT sign above
const door = new THREE.Group(); G.add(door); door.position.set(4.5, 0, 5.15);
box(door, mat('#8a5a3a'), 0, 0, -0.05, 1.0, 2.1, 0.06);
box(G, mat('#3b3f52'), 4.45, 0, 5.13, 1.1, 2.18, 0.05, 0, { cast: false });
box(G, flat('#ffffff', ctex('exitsign', 256, 96, (g, w, h) => { g.fillStyle = '#1d2230'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.font = 'bold 66px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIT', w / 2, h / 2 + 3); })), 4.75, 2.35, 5.1, 0.5, 0.19, 0.06, 0, { cast: false });
export const DOOR = door;
const LH = { dir: [-0.35, 0.85, 0.5], tgt: [0, 0, -1], lit: [1.44, 1.38, 1.28], shade: [0.64, 0.6, 0.82], lift: [0.03, 0.03, 0.05], bg: '#efe2c8', sat: 1.06, tint: '#ffffff' };

// ---------------- AISLE 13 (x 100) ----------------
const aisle = makeAisle(100); aisle.cart.visible = false;
box(aisle.group, flat('#ffffff', ctex('aisle13', 768, 192, (g, w, h) => { g.fillStyle = '#2a9d8f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = 'bold 62px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AISLE 13 · GRANOLA', w / 2, h / 2 + 4); g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); })), -0.95, 2.6, -5.9, 1.9, 0.5, 0.05, 0, { cast: false });
export const GBOX = new THREE.Group(); aisle.group.add(GBOX);
const gT = ctex('kgran', 256, 384, (g, w, h) => { g.fillStyle = '#7a4a2f'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4ecd8'; g.fillRect(0, 90, w, 150); g.fillStyle = '#7a4a2f'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PROTEIN', w / 2, 140); g.fillText('GRANOLA', w / 2, 200);
  g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(w / 2, 310, 46, 0, 7); g.fill(); g.fillStyle = '#7a4a2f'; g.font = 'bold 40px sans-serif'; g.fillText('17g', w / 2, 312); g.strokeStyle = '#2a1630'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); });
add(GBOX, new THREE.BoxGeometry(0.22, 0.32, 0.07), [mat('#7a4a2f'), mat('#7a4a2f'), mat('#7a4a2f'), mat('#7a4a2f'), flat('#ffffff', gT), mat('#7a4a2f')], 0, 0, 0);
export const SETS = { hall: { group: G, light: LH }, aisle };
export function setWorld(st) {
  DFORK.visible = !!st.deskFork;
  const EAT = [1, 7, 4, 10]; SALADBITS.forEach((m, i) => { if (m) m.visible = !(EAT.indexOf(i) >= 0 && EAT.indexOf(i) < (st.saladEaten || 0) * 2); });
  DOOR.rotation.y = -(st.door || 0) * 1.3;
  if (st.gbox) { GBOX.visible = true; GBOX.position.set(st.gbox[0] - 100, st.gbox[1], st.gbox[2]); GBOX.rotation.set(0, st.gbox[3] || 0, st.gbox[4] || 0); } else GBOX.visible = false;
}
