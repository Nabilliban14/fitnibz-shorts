// Day One in the Wild — backyard "wilderness" (new set, x 0): grass yard inside a wooden fence (back z -5.6, sides x ±5.6),
// pine trees + bushes hiding the back fence for the survival-show shots, orange dome tent, campfire (animated flames),
// a tree stump with two rice cakes; the house's back wall along x -6 (siding, back door open onto a kitchen with a fridge,
// kitchen window) for the reveal. Shots 1–7 look toward −z from near the tent so the house and fence stay out of frame.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 18), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z, o);
const cone = (g, r, h, c, x, y, z) => add(g, new THREE.ConeGeometry(r, h, 14), mat(c), x, y + h / 2, z);
// ground: lawn, outer grass far away
box(G, mat('#ffffff', P.plaster('#7cc36a', 'yardgrass')), -40, -0.12, -60, 80, 0.1, 90, 4, { cast: false });
box(G, mat('#ffffff', P.plaster('#6fb85d', 'lawn')), -5.6, -0.06, -5.6, 11.2, 0.05, 14, 2, { cast: false });
// fence: planks on rails, 1.8 m (back + both sides + front)
const plank = mat('#ffffff', P.wood('#c9925e', '#7a5232', 'fence'));
box(G, plank, -5.62, 0, -5.68, 11.24, 1.8, 0.08, 1.2);
box(G, plank, 5.6, 0, -5.68, 0.08, 1.8, 14, 1.2);
box(G, plank, -5.68, 0, -5.68, 0.08, 1.8, 3.0, 1.2);
for (let i = 0; i <= 11; i++) box(G, mat('#a8743f'), -5.6 + i * 1.0, 0, -5.6, 0.08, 1.88, 0.06, 0, { cast: false });
// neighbours' roofs beyond the fence (only seen in the reveal)
box(G, mat('#ffffff', P.plaster('#e9dcc8', 'nbr')), -3, 0, -13, 6, 3.2, 4);
add(G, new THREE.CylinderGeometry(0.01, 4.3, 1.6, 4), mat('#8a4a3a'), 0, 4.0, -11, { ry: Math.PI / 4 });
// pine trees + bushes in front of the back fence (the "wild")
const pine = (x, z, s = 1) => { cyl(G, 0.11 * s, 0.15 * s, 0.9 * s, '#6b4228', x, 0, z); for (let k = 0; k < 3; k++) cone(G, (0.95 - k * 0.22) * s, 1.3 * s, k % 2 ? '#2f7a45' : '#3a8c4f', x, (0.7 + k * 0.75) * s, z); };
[[-4.6, -4.6, 1.25], [-3.1, -4.9, 1.5], [-1.6, -4.5, 1.2], [0.0, -4.95, 1.55], [1.5, -4.55, 1.3], [3.0, -4.9, 1.45], [4.6, -4.6, 1.3], [-4.9, -2.8, 1.1], [4.9, -2.7, 1.15], [5.0, -0.6, 1.05]].forEach(([x, z, s]) => pine(x, z, s));
for (let i = 0; i < 14; i++) { const x = -5.2 + i * 0.8; sph(G, 0.55 + 0.12 * (i % 3), i % 2 ? '#3f8f4f' : '#4f9e58', x, 0.45, -4.0 - 0.25 * (i % 2)); }
for (let i = 0; i < 7; i++) sph(G, 0.5, i % 2 ? '#3f8f4f' : '#4f9e58', 5.0 - 0.1 * (i % 2), 0.45, -3.6 + i * 0.75);
// big hills beyond
for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(14 + (i % 3) * 4, 20, 12), mat(i % 2 ? '#6aa85a' : '#5b9a4f'), -45 + i * 15, -8, -45, { cast: false });
// tent: orange A-frame (triangular prism) with a darker door flap
export const TENT = { x: -1.1, z: -2.3 };
{ const T = new THREE.Group(); G.add(T); T.position.set(TENT.x, 0, TENT.z);
  const sh = new THREE.Shape(); sh.moveTo(-0.95, 0); sh.lineTo(0.95, 0); sh.lineTo(0, 1.3); sh.closePath();
  add(T, new THREE.ExtrudeGeometry(sh, { depth: 2.2, bevelEnabled: false }), mat('#e8833a'), 0, 0, -1.1);
  const fl = new THREE.Shape(); fl.moveTo(-0.42, 0.02); fl.lineTo(0.42, 0.02); fl.lineTo(0, 0.78); fl.closePath();
  add(T, new THREE.ShapeGeometry(fl), mat('#5a2c14'), 0, 0, 1.135, { cast: false });
  for (const x of [-1.05, 1.05]) box(T, mat('#c9ced6'), x - 0.02, 0, 1.25, 0.04, 0.22, 0.04); }
// campfire: ring of stones, logs, flames (animated in setWorld)
export const FIRE = { x: 1.05, z: -1.0 };
for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; sph(G, 0.12, i % 2 ? '#8a8f98' : '#a7adb5', FIRE.x + 0.42 * Math.cos(a), 0.06, FIRE.z + 0.42 * Math.sin(a)); }
for (const a of [0.4, 2.0, 3.6]) add(G, new THREE.CylinderGeometry(0.06, 0.06, 0.6, 10), mat('#6b4228'), FIRE.x, 0.1, FIRE.z, { rz: Math.PI / 2, ry: a });
const flames = [];
for (const [dx, dz, s, c] of [[0, 0, 1, '#f2a02c'], [0.1, 0.05, 0.7, '#ffd84a'], [-0.09, -0.04, 0.75, '#e8483f'], [0.02, 0.08, 0.45, '#fff3b0']]) {
  const m = add(G, new THREE.ConeGeometry(0.17 * s, 0.6 * s, 10), flat(c), FIRE.x + dx, 0.12 + 0.3 * s, FIRE.z + dz, { cast: false, recv: false }); m.userData.s = s; flames.push(m);
}
// tree stump with two rice cakes on it
export const STUMP = { x: 1.55, z: 0.35, top: 0.48 };
cyl(G, 0.26, 0.3, 0.48, '#8a5a3a', STUMP.x, 0, STUMP.z);
add(G, new THREE.CylinderGeometry(0.255, 0.255, 0.012, 22), mat('#e9c99a'), STUMP.x, 0.486, STUMP.z, { cast: false });
const rcT = ctex('ricecake', 128, 128, (g, w, h) => { g.fillStyle = '#f3e3c3'; g.fillRect(0, 0, w, h); for (let i = 0; i < 70; i++) { g.fillStyle = i % 2 ? '#e2c99a' : '#fff6e0'; g.beginPath(); g.ellipse((i * 37) % w, (i * 53) % h, 6, 4, i, 0, 7); g.fill(); } });
for (const [dx, dz, y] of [[-0.06, 0.0, 0.0], [0.04, 0.03, 0.035]]) add(G, new THREE.CylinderGeometry(0.1, 0.1, 0.03, 20), mat('#ffffff', rcT), STUMP.x + dx, STUMP.top + 0.023 + y, STUMP.z + dz, { cast: false });
// HOUSE: back wall along x -6 (facing +x), siding, open back door onto a kitchen with a fridge, a kitchen window
export const DOOR = { x: -6.0, z: 2.6 };
const siding = mat('#ffffff', ctex('siding', 256, 256, (g, w, h) => { g.fillStyle = '#cfe3e0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a9c7c2'; g.lineWidth = 6; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }));
box(G, siding, -6.6, 0, -2.6, 0.5, 3.6, DOOR.z - 0.55 + 2.6, 1.5);
box(G, siding, -6.6, 0, DOOR.z + 0.55, 0.5, 3.6, 6.0, 1.5);
box(G, siding, -6.6, 2.3, DOOR.z - 0.55, 0.5, 1.3, 1.1, 1.5);
box(G, mat('#ffffff'), -6.1, 0, DOOR.z - 0.62, 0.06, 2.36, 0.07); box(G, mat('#ffffff'), -6.1, 0, DOOR.z + 0.55, 0.06, 2.36, 0.07); box(G, mat('#ffffff'), -6.1, 2.3, DOOR.z - 0.62, 0.06, 0.07, 1.24);
box(G, mat('#7a4a3a'), -6.75, 3.6, -2.8, 0.9, 0.22, 12.2);
// open door panel swung inward-left, kitchen inside: floor, back wall, fridge
box(G, mat('#e8483f'), -7.5, 0, DOOR.z - 0.6, 0.9, 2.25, 0.06);
box(G, mat('#ffffff', P.tiles('#f1ece2', '#d6cfc1', 4)), -9.5, 0.0, DOOR.z - 2, 3.0, 0.02, 4);
box(G, mat('#ffffff', P.plaster('#fff1c9', 'kitch')), -9.6, 0, DOOR.z - 2, 0.1, 2.8, 4, 2);
box(G, mat('#f4f6f8'), -9.4, 0, DOOR.z - 0.45, 0.75, 1.9, 0.85); box(G, mat('#c9ced6'), -8.66, 0.95, DOOR.z - 0.42, 0.02, 0.04, 0.79, 0, { cast: false });
box(G, mat('#8a9099'), -8.64, 1.15, DOOR.z + 0.25, 0.03, 0.5, 0.04, 0, { cast: false }); box(G, mat('#8a9099'), -8.64, 0.35, DOOR.z + 0.25, 0.03, 0.4, 0.04, 0, { cast: false });
box(G, mat('#fff7dd'), -9.5, 2.7, DOOR.z - 2, 3.0, 0.1, 4, 0, { cast: false });
// kitchen window + back steps + patio
box(G, mat('#ffffff'), -6.12, 1.1, -0.6, 0.06, 1.1, 1.5);
add(G, new THREE.PlaneGeometry(1.3, 0.9), flat('#bfe3f7'), -6.03, 1.65, 0.15, { ry: Math.PI / 2, cast: false });
box(G, mat('#b8b2a8'), -6.1, 0, DOOR.z - 0.8, 0.9, 0.16, 1.6);
box(G, mat('#ffffff', P.tiles('#cfc8bb', '#b3ab9d', 3)), -6.1, -0.04, -1.5, 2.2, 0.06, 7, 1, { cast: false });
const L = { dir: [0.45, 0.85, 0.5], tgt: [0, 0, -1], lit: [1.44, 1.42, 1.36], shade: [0.58, 0.62, 0.84], lift: [0.03, 0.035, 0.06], bg: '#9ed4f2', sat: 1.08, tint: '#ffffff' };
export const SETS = { yard: { group: G, light: L } };
export function setWorld(st, f) {
  flames.forEach((m, i) => { const k = 1 + 0.16 * Math.sin(f * 0.55 + i * 1.7) + 0.08 * Math.sin(f * 1.3 + i); m.scale.set(1, k, 1); m.position.y = 0.12 + 0.3 * m.userData.s * k; });
}
