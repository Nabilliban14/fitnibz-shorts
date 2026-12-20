// Hardgainers Anonymous (Dec 21, bulking) — NEW set: community-center meeting room (x 0). Tile floor, painted cinder-block
// back wall (face z -3.2) with a cloth banner HARDGAINERS ANONYMOUS (4 cm proud), a whiteboard WEEK 3: EAT (4 cm proud), a window
// with blinds, a refreshment table on the right (x 1.2..2.6, z -2.6..-2.0, top 0.76) with a coffee urn, paper cups and a plate
// of rice cakes, and a circle of folding chairs (seat 0.45; each chair's front edge faces the camera, +z).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.tiles('#e6e1d3', '#c4bca8', 4)), -6, -0.1, -4, 12, 0.1, 9, 2.4, { cast: false });
const block = ctex('ccBlock', 256, 256, (g, w, h) => { g.fillStyle = '#d9e4dc'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(90,110,100,0.35)'; g.lineWidth = 4; for (let r = 0; r < 4; r++) { const y = r * 64; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (r % 2) * 64; x < w; x += 128) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } } });
box(G, mat('#ffffff', block), -6, 0, -3.4, 12, 3.2, 0.2, 1.6, { cast: false });
box(G, mat('#ffffff', block), -6.2, 0, -3.4, 0.2, 3.2, 9, 1.6, { cast: false });
box(G, mat('#ffffff', block), 6, 0, -3.4, 0.2, 3.2, 9, 1.6, { cast: false });
box(G, mat('#7fa392'), -6, 0, -3.2, 12, 0.12, 0.03, 0, { cast: false });   // baseboard
// banner (cloth, 4 cm proud)
const ban = ctex('ccBan', 640, 300, (g, w, h) => { g.fillStyle = '#2f4f7a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2c14e'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#ffffff'; g.font = 'bold 82px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HARDGAINERS', w / 2, 104); g.fillStyle = '#f2c14e'; g.fillText('ANONYMOUS', w / 2, 204); });
const banner = add(G, new THREE.PlaneGeometry(1.5, 0.7), flat('#ffffff', ban), 0.0, 2.38, -3.16, { cast: false, recv: false });
// whiteboard (frame 4 cm proud, board 3 cm in front of the frame back)
box(G, mat('#9aa3ad'), -2.95, 1.05, -3.2, 1.5, 1.0, 0.04); // whiteboard frame (far left)
const wb = ctex('ccWB', 384, 256, (g, w, h) => { g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, w, h); g.fillStyle = '#c0392b'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.fillText('WEEK 3:', w / 2, 92); g.fillStyle = '#2f4f7a'; g.font = 'bold 86px sans-serif'; g.fillText('EAT.', w / 2, 190); });
add(G, new THREE.PlaneGeometry(1.4, 0.9), flat('#ffffff', wb), -2.2, 1.55, -3.14, { cast: false, recv: false });
// window with blinds (right of the banner)
box(G, mat('#ffffff'), 1.6, 1.3, -3.2, 1.3, 1.3, 0.04);
const blinds = ctex('ccBlinds', 256, 256, (g, w, h) => { g.fillStyle = '#f7f1df'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(150,130,100,0.45)'; g.lineWidth = 3; for (let y = 6; y < h; y += 14) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
add(G, new THREE.PlaneGeometry(1.2, 1.2), flat('#ffffff', blinds), 2.25, 1.95, -3.14, { cast: false, recv: false });
// refreshment table + urn + cups + rice cakes plate
export const TABLE = { x0: 1.2, x1: 2.6, z0: -2.6, z1: -2.0, top: 0.76 };
box(G, mat('#f4f1ea'), TABLE.x0, 0.72, TABLE.z0, 1.4, 0.04, 0.6);
for (const [x, z] of [[1.25, -2.55], [2.5, -2.55], [1.25, -2.1], [2.5, -2.1]]) box(G, mat('#6b6b75'), x, 0, z, 0.04, 0.72, 0.04);
box(G, mat('#e8483f'), TABLE.x0, 0.55, TABLE.z1 - 0.005, 1.4, 0.2, 0.01, 0, { cast: false }); // skirt
add(G, new THREE.CylinderGeometry(0.13, 0.13, 0.42, 20), mat('#c9ccd2'), 2.3, 0.76 + 0.21, -2.35);
add(G, new THREE.CylinderGeometry(0.06, 0.06, 0.05, 14), mat('#2b2e36'), 2.3, 1.205, -2.35);
for (let i = 0; i < 4; i++) add(G, new THREE.CylinderGeometry(0.035, 0.028, 0.09, 12), mat('#ffffff'), 1.95 + (i % 2) * 0.08, 0.805, -2.45 + Math.floor(i / 2) * 0.09);
export const PLATE = [1.55, 0.76, -2.3];
add(G, new THREE.CylinderGeometry(0.2, 0.17, 0.02, 28), mat('#ffffff'), PLATE[0], 0.77, PLATE[2]);
export const CAKES = [[-0.08, 0.035, 0.0], [0.08, 0.035, 0.02], [0.0, 0.06, -0.02]];
for (const [dx, dy, dz] of CAKES) add(G, new THREE.CylinderGeometry(0.07, 0.07, 0.025, 22), mat('#f3e3c3'), PLATE[0] + dx, 0.77 + dy, PLATE[2] + dz);
// the Kind box Tyrell brings (shot 8): on the table left of the plate
const kindT = ctex('ccKind', 192, 128, (g, w, h) => { g.fillStyle = '#2a1630'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2a02c'; g.fillRect(0, 40, w, 40); g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('20g PROTEIN', w / 2, 61); g.strokeStyle = '#f2a02c'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
const kindBox = new THREE.Group(); G.add(kindBox);
{ const s = mat('#2a1630'), fc = mat('#ffffff', kindT); add(kindBox, new THREE.BoxGeometry(0.3, 0.2, 0.12), [s, s, s, s, fc, fc], 0, 0.1, 0); }
kindBox.position.set(1.85, 0.76, -2.25);
// folding chairs: front edge z = cz, seat top 0.45, backrest behind (-z side)
export const SEATH = 0.45;
export const CHAIRS = [[-0.95, -1.7], [-0.35, -2.25], [0.4, -2.25], [1.0, -1.7]];
function chair(x, z) { const m = mat('#4a4f5c'); box(G, mat('#6b7a8f'), x - 0.21, 0.41, z - 0.42, 0.42, 0.04, 0.42); box(G, mat('#6b7a8f'), x - 0.21, 0.5, z - 0.46, 0.42, 0.4, 0.04);
  for (const dx of [-0.2, 0.18]) { box(G, m, x + dx, 0, z - 0.44, 0.025, 0.9, 0.025); box(G, m, x + dx, 0, z - 0.04, 0.025, 0.41, 0.025); } }
for (const [x, z] of CHAIRS) chair(x, z);
// a potted plant in the corner
add(G, new THREE.CylinderGeometry(0.18, 0.14, 0.35, 16), mat('#c4673f'), -4.2, 0.175, -2.9);
for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.17, 12, 10), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -4.2 + 0.15 * Math.cos(i), 0.5 + 0.1 * (i % 3), -2.9 + 0.15 * Math.sin(i));
const room = { group: G, light: { dir: [-0.35, 0.85, 0.5], tgt: [0, 0, -1.5], lit: [1.42, 1.38, 1.3], shade: [0.62, 0.62, 0.8], lift: [0.03, 0.035, 0.05], bg: '#d9e4dc', sat: 1.06, tint: '#ffffff' } };
export const SETS = { room };
export function setWorld(st) { kindBox.visible = !!st.kindBox; banner.visible = !st.hideBanner; }
