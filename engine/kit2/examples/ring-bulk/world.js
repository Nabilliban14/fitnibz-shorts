// In This Corner: Breakfast (Dec 22, bulking) — NEW set: boxing ring in a dark arena (x 0).
// Ring platform x -2.3..2.3, z -4.6..0, canvas top STAGE (0.62). Corner posts at (±2.2, -4.5) and (±2.2, -0.1), three ropes per side
// (front ropes too: mediums keep the camera inside the ring). Dante's corner = back-left (red pad, stool); the rice cake's corner =
// back-right (blue pad, stool with the rice cake standing on it). Arena: dark floor, stepped bleachers with a crowd, lamp truss overhead,
// a MAIN EVENT banner 5 cm proud of the back wall, and a timekeeper's table with a ring bell outside the front-right corner.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const STAGE = 0.62;
export const RING = { x0: -2.3, x1: 2.3, z0: -4.6, z1: 0 };
export const POSTS = [[-2.2, -4.5], [2.2, -4.5], [2.2, -0.1], [-2.2, -0.1]];
// arena floor
box(G, mat('#2d2f3d', P.tiles('#2d2f3d', '#24262f', 2)), -14, -0.1, -14, 28, 0.1, 22, 3, { cast: false });
// ring platform: canvas top painted with a centre circle; apron sides with MAIN EVENT on the front
const canvasT = ctex('rgCanvas', 512, 512, (g, w, h) => { g.fillStyle = '#e9e6dc'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(120,110,95,0.18)'; g.lineWidth = 2; for (let i = 0; i < w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); }
  g.strokeStyle = '#d64545'; g.lineWidth = 14; g.beginPath(); g.arc(w / 2, h / 2, 120, 0, 7); g.stroke();
  g.strokeStyle = '#2f4f7a'; g.lineWidth = 8; g.beginPath(); g.arc(w / 2, h / 2, 96, 0, 7); g.stroke(); });
const apronT = ctex('rgApron', 1024, 160, (g, w, h) => { g.fillStyle = '#1f2a44'; g.fillRect(0, 0, w, h); g.fillStyle = '#d64545'; g.fillRect(0, h - 26, w, 26); g.fillRect(0, 0, w, 14);
  g.fillStyle = '#ffffff'; g.font = 'bold 92px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MAIN EVENT', w / 2, 76); });
const apronS = mat('#1f2a44'), apronF = mat('#ffffff', apronT), top = mat('#ffffff', canvasT);
{ const g = new THREE.BoxGeometry(RING.x1 - RING.x0, STAGE, RING.z1 - RING.z0);
  add(G, g, [apronS, apronS, top, apronS, apronF, apronS], (RING.x0 + RING.x1) / 2, STAGE / 2, (RING.z0 + RING.z1) / 2); }
// steps at the front-left
box(G, mat('#3b3f52'), -2.0, 0, 0.0, 0.7, 0.2, 0.3); box(G, mat('#3b3f52'), -2.0, 0, 0.0, 0.7, 0.4, 0.15);
// corner posts + pads
const postM = mat('#b9bec8');
POSTS.forEach(([x, z], i) => {
  add(G, new THREE.CylinderGeometry(0.05, 0.05, 1.3, 14), postM, x, STAGE + 0.65, z);
  const pad = i === 0 ? '#d64545' : i === 1 ? '#2f6fb3' : '#f4f1ea';
  box(G, mat(pad), x - 0.09 + (x < 0 ? 0.06 : -0.06), STAGE + 0.3, z - 0.09 + (z < -2 ? 0.06 : -0.06), 0.18, 0.95, 0.18);
});
// ropes (thin boxes between posts): red / white / blue from top
const ROPE_H = [0.42, 0.77, 1.12], ROPE_C = ['#2f6fb3', '#f4f1ea', '#d64545'];
for (let r = 0; r < 3; r++) {
  const y = STAGE + ROPE_H[r], m = mat(ROPE_C[r]);
  box(G, m, -2.2, y, -4.52, 4.4, 0.04, 0.04);           // back
  box(G, m, -2.2, y, -0.12, 4.4, 0.04, 0.04);           // front
  box(G, m, -2.22, y, -4.5, 0.04, 0.04, 4.4);           // left
  box(G, m, 2.18, y, -4.5, 0.04, 0.04, 4.4);            // right
}
// stools (seat top STAGE + 0.5)
export const SEAT_TOP = STAGE + 0.5;
export const STOOL_L = [-1.72, -3.98], STOOL_R = [1.72, -3.98];
function stool(x, z, col) { add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 20), mat(col), x, SEAT_TOP - 0.025, z);
  for (const a of [0.4, 2.5, 4.6]) { const l = add(G, new THREE.CylinderGeometry(0.018, 0.018, 0.5, 8), mat('#3b3f52'), x + 0.14 * Math.cos(a), STAGE + 0.25, z + 0.14 * Math.sin(a)); l.rotation.z = 0.12 * Math.cos(a); l.rotation.x = -0.12 * Math.sin(a); } }
stool(...STOOL_L, '#d64545'); stool(...STOOL_R, '#2f6fb3');
// water bottle + towel on Dante's corner apron (outside the ropes, on the platform edge)
add(G, new THREE.CylinderGeometry(0.04, 0.04, 0.2, 12), mat('#9fd4ff'), -2.0, STAGE + 0.1, -4.25);
// the rice cake: an upright disc on the blue stool; pivot at its bottom edge so it can topple back onto the seat
export const CAKE_R = 0.1, CAKE_T = 0.035;
export const cakePivot = new THREE.Group(); G.add(cakePivot); cakePivot.position.set(STOOL_R[0], SEAT_TOP, STOOL_R[1] + 0.09);   // pivot = bottom BACK edge (it topples backwards onto the seat)
const cakeT = ctex('rgCake', 256, 256, (g, w, h) => { g.fillStyle = '#f3e3c3'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(190,160,110,0.5)';
  for (let i = 0; i < 160; i++) { const a = (i * 2.39996) % 6.283, r = 118 * Math.sqrt((i + 0.5) / 160); g.beginPath(); g.ellipse(128 + r * Math.cos(a), 128 + r * Math.sin(a), 7, 4.5, a, 0, 7); g.fill(); } });
const cakeSide = mat('#e6cf9e'), cakeFace = mat('#ffffff', cakeT);
const cake = add(cakePivot, new THREE.CylinderGeometry(CAKE_R, CAKE_R, CAKE_T, 32), [cakeSide, cakeFace, cakeFace], 0, CAKE_R, CAKE_T / 2, { rx: Math.PI / 2 });
/** world position of the rice cake's front-face centre for a topple k (0 upright, 1 flat on its back) */
export function cakeFront(k) { const a = -k * Math.PI / 2, cy = CAKE_R, cz = CAKE_T;   // centre of the front face in pivot space
  return [STOOL_R[0], SEAT_TOP + cy * Math.cos(a) - cz * Math.sin(a), STOOL_R[1] + 0.09 + cy * Math.sin(a) + cz * Math.cos(a)]; }
// timekeeper table + ring bell outside the front-right corner
export const BELL = [2.85, 0.98, 0.55];
box(G, mat('#3b3f52'), 2.45, 0.74, 0.3, 0.8, 0.04, 0.5);
for (const [x, z] of [[2.5, 0.35], [3.2, 0.35], [2.5, 0.75], [3.2, 0.75]]) box(G, mat('#2b2e36'), x, 0, z, 0.04, 0.74, 0.04);
box(G, mat('#6b3e22'), 2.7, 0.78, 0.42, 0.3, 0.05, 0.26);
add(G, new THREE.SphereGeometry(0.11, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e8b43a'), BELL[0], 0.83, BELL[2]);
// arena: back wall, bleachers with a crowd, banner, lamp truss
box(G, mat('#1a1c28'), -14, 0, -13.2, 28, 9.5, 0.2, 0, { cast: false });
// stadium tiers rising away from the ring: row r at z -6.6 - 0.8r, riser top y 0.45r; a crowd member (body box + head) on every riser
const crowdCols = ['#e8833a', '#56a85e', '#c39be0', '#4f8fd6', '#f2c14e', '#d64545', '#f4f1ea'];
const crowdSkin = ['#c98a5a', '#f1c9a5', '#8a5a3a', '#e0b48c', '#6b4026'];
for (let r = 0; r < 8; r++) {
  const z0 = -6.6 - 0.8 * r, y = 0.45 * (r + 1);
  box(G, mat(r % 2 ? '#2a2c3a' : '#30323f'), -9.5, 0, z0 - 0.8, 19, y, 0.8, 0, { cast: false });
  for (let i = 0; i < 22; i++) {
    const x = -8.6 + i * 0.8 + (r % 2) * 0.4, z = z0 - 0.4;
    box(G, mat(crowdCols[(i * 3 + r) % 7]), x - 0.2, y, z - 0.15, 0.4, 0.45, 0.3, 0, { cast: false });
    add(G, new THREE.SphereGeometry(0.14, 10, 8), mat(crowdSkin[(i + r * 2) % 5]), x, y + 0.62, z, { cast: false });
  }
}
const banT = ctex('rgBan', 1024, 220, (g, w, h) => { g.fillStyle = '#d64545'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2c14e'; g.lineWidth = 12; g.strokeRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#ffffff'; g.font = 'bold 110px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BREAKFAST BOUT', w / 2, h / 2 + 4); });
const banner = add(G, new THREE.PlaneGeometry(4.6, 1.0), flat('#ffffff', banT), 0, 6.3, -12.95, { cast: false, recv: false });
// lamp truss above the ring (lamps unlit-bright)
box(G, mat('#3b3f52'), -2.6, 5.2, -4.9, 5.2, 0.12, 0.12, 0, { cast: false }); box(G, mat('#3b3f52'), -2.6, 5.2, 0.3, 5.2, 0.12, 0.12, 0, { cast: false });
for (const x of [-2.0, -0.7, 0.7, 2.0]) for (const z of [-4.84, 0.36]) add(G, new THREE.CylinderGeometry(0.16, 0.2, 0.24, 14), flat('#fff3c4'), x, 5.0, z, { cast: false, recv: false });
const ring = { group: G, light: { dir: [-0.25, 0.92, 0.3], tgt: [0, STAGE, -2.3], lit: [1.5, 1.42, 1.28], shade: [0.55, 0.55, 0.78], lift: [0.03, 0.03, 0.06], bg: '#161826', sat: 1.08, tint: '#ffffff' } };
export const SETS = { ring };
export function setWorld(st) { cakePivot.rotation.x = -(st.cakeK || 0) * Math.PI / 2; cakePivot.visible = st.cake !== false; banner.visible = false; }
