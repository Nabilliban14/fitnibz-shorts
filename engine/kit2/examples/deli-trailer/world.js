// Coming Soon: The Sandwich — deli counter (new set, x 0). Back wall z -2.6 (tiles, DELI menu board, digital NOW SERVING sign,
// number flips 41 → 42), back counter with a meat slicer (blade spins, slices stack) at x 1.1, refrigerated display case along x
// -2..2 (front face z -0.4, glass top) with trays: beef salami, smoked turkey breast, roast beef, cheddar; price tags 3 cm proud.
// A red ticket dispenser on a post at x -2.5. Customers stand on the shop floor in front of the case (z ≥ 0.25).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), mat(c), x, y + h / 2, z, o);
const txt = (key, w, h, draw) => ctex(key, w, h, draw);
// floor, walls, ceiling
box(G, mat('#ffffff', P.tiles('#efe6d6', '#d3c7b2', 6)), -6, -0.1, -2.8, 12, 0.1, 12, 1.2, { cast: false });
box(G, mat('#ffffff', P.tiles('#f7f3ea', '#d9d1c2', 8)), -6, 0, -2.8, 12, 3.4, 0.2, 1.0, { cast: false });
box(G, mat('#ffffff', P.plaster('#e6dccb', 'delis')), -6.2, 0, -2.8, 0.2, 3.4, 12, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#e6dccb', 'delis2')), 6, 0, -2.8, 0.2, 3.4, 12, 2.5, { cast: false });
box(G, mat('#f6f3ec'), -6, 3.4, -2.8, 12, 0.1, 12, 0, { cast: false });
box(G, mat('#2a9d8f'), -6, 2.55, -2.62, 12, 0.18, 0.04, 0, { cast: false }); // teal stripe 2 cm proud of the tiles (box depth keeps it 4 cm)
for (const x of [-3, 0, 3]) box(G, flat('#fffbe8'), x - 0.7, 3.32, -0.8, 1.4, 0.06, 0.35, 0, { cast: false });
// menu board (hung 6 cm in front of the wall)
const menu = txt('delimenu', 768, 320, (g, w, h) => { g.fillStyle = '#1f2a2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a'; g.font = 'bold 86px sans-serif'; g.textAlign = 'center'; g.fillText('DELI', w / 2, 92);
  g.font = 'bold 40px sans-serif'; g.fillStyle = '#ffffff'; g.textAlign = 'left'; ['TURKEY', 'ROAST BEEF', 'SALAMI', 'CHEDDAR'].forEach((t, i) => { g.fillText(t, 60 + (i % 2) * 370, 175 + Math.floor(i / 2) * 80); });
  g.strokeStyle = '#ffd84a'; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12); });
box(G, flat('#ffffff', menu), -2.2, 1.75, -2.56, 2.4, 1.0, 0.06, 0, { cast: false });
// NOW SERVING sign: two number textures, swapped in setWorld
const serveT = (n) => txt('serve' + n, 512, 256, (g, w, h) => { g.fillStyle = '#1d2230'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.fillText('NOW SERVING', w / 2, 60);
  g.fillStyle = '#ff4a3a'; g.font = 'bold 150px monospace'; g.fillText(String(n), w / 2, 210); g.strokeStyle = '#8a8f98'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12); });
const SERVE = { 41: serveT(41), 42: serveT(42) };
box(G, mat('#3b3f52'), 0.85, 2.05, -2.6, 1.3, 0.66, 0.1, 0, { cast: false });
const serveFace = add(G, new THREE.PlaneGeometry(1.2, 0.6), flat('#ffffff', SERVE[41]), 1.5, 2.38, -2.46, { cast: false });
// back counter + slicer
box(G, mat('#ffffff', P.cabinet('#c9ced6')), -2.4, 0, -2.6, 4.8, 0.92, 0.65);
box(G, mat('#e9edf1'), -2.45, 0.92, -2.62, 4.9, 0.05, 0.7, 0, { cast: false });
export const SLICER = { x: 1.1, y: 0.97, z: -2.25 };
box(G, mat('#d9dde3'), SLICER.x - 0.3, SLICER.y, SLICER.z - 0.22, 0.6, 0.12, 0.45);
box(G, mat('#c9ced6'), SLICER.x - 0.28, SLICER.y + 0.12, SLICER.z - 0.2, 0.08, 0.38, 0.3);
const blade = add(G, new THREE.CylinderGeometry(0.17, 0.17, 0.03, 28), mat('#e9edf1'), SLICER.x - 0.16, SLICER.y + 0.3, SLICER.z - 0.05, { rz: Math.PI / 2 });
add(G, new THREE.CylinderGeometry(0.05, 0.05, 0.035, 12), mat('#8a8f98'), SLICER.x - 0.142, SLICER.y + 0.3, SLICER.z - 0.05, { rz: Math.PI / 2, cast: false });
const turkeyLog = add(G, new THREE.CylinderGeometry(0.09, 0.09, 0.3, 18), mat('#e9c99a'), SLICER.x + 0.03, SLICER.y + 0.27, SLICER.z - 0.05, { rz: Math.PI / 2 });
const slices = []; for (let i = 0; i < 6; i++) { const m = add(G, new THREE.CylinderGeometry(0.085, 0.085, 0.008, 18), mat('#f0d6ab'), SLICER.x - 0.42, SLICER.y + 0.004 + i * 0.01, SLICER.z + 0.02, { cast: false }); slices.push(m); }
box(G, mat('#f4f1ea'), SLICER.x - 0.55, SLICER.y - 0.002, SLICER.z - 0.12, 0.26, 0.004, 0.28, 0, { cast: false });
// display case: base, glass front + top, trays of meat and cheese
box(G, mat('#ffffff', P.wood('#b97a4a', '#6a4528', 'delicase')), -2.0, 0, -1.25, 4.0, 0.62, 0.85);
box(G, mat('#e8483f'), -2.02, 0.5, -0.42, 4.04, 0.08, 0.04, 0, { cast: false });
box(G, mat('#dfe6ea'), -2.0, 0.62, -1.25, 4.0, 0.04, 0.85, 0, { cast: false });
const glassM = new THREE.MeshLambertMaterial({ color: '#cfeaf2', transparent: true, opacity: 0.18, depthWrite: false });
add(G, new THREE.PlaneGeometry(4.0, 0.6), glassM, 0, 0.94, -0.46, { rx: -0.28, cast: false, recv: false });
box(G, mat('#c9ced6'), -2.02, 0.62, -0.5, 0.04, 0.6, 0.1); box(G, mat('#c9ced6'), 1.98, 0.62, -0.5, 0.04, 0.6, 0.1);
box(G, mat('#e9edf1'), -2.0, 1.2, -1.25, 4.0, 0.05, 0.45, 0, { cast: false }); // top serving shelf behind the glass
export const TRAYS = { salami: [-1.35, -0.85], turkey: [-0.45, -0.85], roast: [0.45, -0.85], cheddar: [1.35, -0.85] };
const salamiT = txt('salamiT', 128, 128, (g, w, h) => { g.fillStyle = '#a63a3a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = '#f4dede'; g.beginPath(); g.arc((i * 37) % w, (i * 59) % h, 4, 0, 7); g.fill(); } });
for (const [k, [x, z]] of Object.entries(TRAYS)) {
  box(G, mat('#f4f6f8'), x - 0.38, 0.66, z - 0.25, 0.76, 0.04, 0.5, 0, { cast: false });
  if (k === 'salami') { add(G, new THREE.CylinderGeometry(0.08, 0.08, 0.5, 18), mat('#ffffff', salamiT), x - 0.08, 0.78, z, { rz: Math.PI / 2 }); for (let i = 0; i < 4; i++) add(G, new THREE.CylinderGeometry(0.075, 0.075, 0.012, 18), mat('#ffffff', salamiT), x + 0.24, 0.71 + i * 0.012, z + 0.1 - i * 0.02, { cast: false }); }
  if (k === 'turkey') { box(G, mat('#e9c99a'), x - 0.25, 0.7, z - 0.12, 0.5, 0.18, 0.24); box(G, mat('#c98a5a'), x - 0.25, 0.88, z - 0.12, 0.5, 0.02, 0.24, 0, { cast: false }); }
  if (k === 'roast') { box(G, mat('#8a4a3a'), x - 0.25, 0.7, z - 0.12, 0.5, 0.16, 0.24); box(G, mat('#c97a7a'), x - 0.26, 0.72, z + 0.121, 0.4, 0.12, 0.004, 0, { cast: false }); }
  if (k === 'cheddar') { box(G, mat('#f2a02c'), x - 0.25, 0.7, z - 0.12, 0.5, 0.15, 0.24); }
  const tag = txt('dtag' + k, 256, 96, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1630'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText(k === 'roast' ? 'ROAST BEEF' : k.toUpperCase(), w / 2, 62); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
  add(G, new THREE.PlaneGeometry(0.34, 0.13), flat('#ffffff', tag), x, 0.75, z + 0.33, { cast: false });
}
// ticket dispenser on a post
cyl(G, 0.04, 0.05, 1.15, '#8a8f98', -2.6, 0, 0.25); cyl(G, 0.22, 0.22, 0.04, '#8a8f98', -2.6, 0, 0.25);
box(G, mat('#e8483f'), -2.72, 1.15, 0.13, 0.24, 0.3, 0.24); box(G, mat('#ffffff'), -2.63, 1.2, 0.38, 0.06, 0.12, 0.02, 0, { cast: false });
// side shelves with bread loaves + chips (depth)
for (const [x, ry] of [[-5.6, Math.PI / 2], [5.6, -Math.PI / 2]]) { box(G, mat('#ffffff', P.wood('#c98a5a', '#6a4528', 'dshelf')), x - 0.3, 0, -1.6, 0.6, 1.8, 3.2);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) box(G, mat(['#e9c46a', '#d9a05a', '#e8483f', '#4f8fd6'][(i + r) % 4]), x - 0.25 + (x < 0 ? 0.32 : -0.06), 0.45 + r * 0.5, -1.45 + i * 0.5, 0.25, 0.3, 0.38); }
const L = { dir: [-0.3, 0.9, 0.6], tgt: [0, 0, -1], lit: [1.42, 1.4, 1.34], shade: [0.66, 0.68, 0.84], lift: [0.04, 0.04, 0.06], bg: '#e6dccb', sat: 1.06, tint: '#ffffff' };
export const SETS = { deli: { group: G, light: L } };
export function setWorld(st, f) {
  const n = st.serving || 41; serveFace.material.map = SERVE[n]; serveFace.material.needsUpdate = true;
  const sl = st.slice || 0; blade.rotation.x = f * 0.9 * (sl > 0 ? 1 : 0);
  turkeyLog.position.x = SLICER.x + 0.03 - 0.06 * Math.abs(Math.sin(f * 0.2)) * (sl > 0 ? 1 : 0);
  const n2 = Math.floor(sl * 6); slices.forEach((m, i) => { m.visible = i < n2; });
}
