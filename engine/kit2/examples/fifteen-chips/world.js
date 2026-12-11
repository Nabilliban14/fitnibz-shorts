// Fifteen Chips Is Not a Snack — living room at night: couch facing +z, coffee table, lamp; chip bag + popcorn bowl in the lap.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
import { panel } from './props.js';
const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.plaster('#3d4a7a', 'mnwall')), -5, 0, -3.4, 10, 3, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#34406b', 'mnwall2')), -5.2, 0, -3.4, 0.2, 3, 8, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#34406b', 'mnwall2')), 4.8, 0, -3.4, 0.2, 3, 8, 2.5, { cast: false });
box(G, mat('#2b3158'), -5, 3.0, -3.4, 10, 0.1, 9, 0, { cast: false });
box(G, mat('#ffffff', P.wood('#7d5a45', '#3b2a20', 'mnfloor')), -5, -0.1, -3.2, 10, 0.1, 8, 1.2, { cast: false });
box(G, mat('#ffffff', P.carpet('#5a7ac2')), -2.0, 0, -2.0, 4.0, 0.008, 2.4, 1.5, { cast: false });
// window with night city (right of the couch)
box(G, mat('#2a2f52'), 1.6, 0.9, -3.2, 2.0, 1.5, 0.04, 0, { cast: false });
add(G, new THREE.PlaneGeometry(1.8, 1.3), flat('#ffffff', P.cityNight()), 2.6, 1.65, -3.12, { cast: false, recv: false });
// couch facing +z: seat top 0.47, front edge z -2.0
const couch = mat('#c0567a');
box(G, couch, -1.6, 0.12, -2.9, 3.2, 0.35, 0.9);
box(G, couch, -1.6, 0.12, -3.1, 3.2, 0.95, 0.25);
box(G, couch, -1.8, 0.12, -2.9, 0.22, 0.65, 0.9); box(G, couch, 1.58, 0.12, -2.9, 0.22, 0.65, 0.9);
for (const x of [-1.15, 0, 1.15]) box(G, mat('#d9739a'), x - 0.5, 0.47, -2.88, 1.0, 0.04, 0.82);
box(G, mat('#f2c14e'), -1.5, 0.5, -2.86, 0.4, 0.32, 0.12);
for (const x of [-1.7, 1.6]) box(G, mat('#3b2a20'), x, 0, -2.2, 0.08, 0.12, 0.08);
// floor lamp + side table
add(G, new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8), mat('#2b2e36'), -2.4, 0.75, -2.8);
add(G, new THREE.CylinderGeometry(0.18, 0.26, 0.32, 20, 1, true), flat('#ffd98a'), -2.4, 1.6, -2.8);
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), mat('#2b2e36'), -2.4, 0.01, -2.8);
// framed movie poster
add(G, new THREE.PlaneGeometry(0.8, 0.55), mat('#ffffff', P.poster('#e8483f', '#1b2148', '#f2c14e')), -0.2, 1.85, -3.16, { cast: false });
// coffee table (low, in front of the couch) with a TV remote
box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'mnct')), -1.0, 0.36, -1.55, 2.0, 0.05, 0.55, 0.8);
for (const [x, z] of [[-0.95, -1.5], [0.9, -1.5], [-0.95, -1.06], [0.9, -1.06]]) box(G, mat('#4a3020'), x, 0, z, 0.05, 0.36, 0.05);
box(G, mat('#2b2e36'), 0.35, 0.41, -1.35, 0.18, 0.025, 0.06);
// lap props: party-size chip bag (orange) and a giant popcorn bowl
import { chipBag } from './props.js';
export const bag = chipBag('xl', 0.85); scene.add(bag);
export const pbowl = new THREE.Group(); scene.add(pbowl);
add(pbowl, new THREE.SphereGeometry(0.2, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#4fb3d9'), 0, 0.2, 0);
add(pbowl, new THREE.CylinderGeometry(0.205, 0.205, 0.025, 28), mat('#ffffff'), 0, 0.2, 0);
for (let i = 0; i < 34; i++) { const a = i * 2.39, r = 0.17 * Math.sqrt((i + 0.5) / 34); add(pbowl, new THREE.SphereGeometry(0.034, 8, 6), mat(i % 7 ? '#fff6dc' : '#f7e3a1'), r * Math.cos(a), 0.22 + 0.06 * (1 - r / 0.17) + 0.015 * (i % 3), r * Math.sin(a)); }
export const SETS = { room: { group: G, light: { dir: [-0.6, 0.55, 0.45], tgt: [0, 0, -1.8], lit: [1.12, 0.9, 0.7], shade: [0.26, 0.29, 0.52], lift: [0.02, 0.02, 0.07], bg: '#1b2148', sat: 1.0, tint: '#d6cbe6' } } };
export function setWorld(st) {
  bag.visible = !!st.bag; if (st.bag) { bag.position.set(...st.bag); bag.rotation.set(0, 0, st.bagRot || 0); }
  pbowl.visible = !!st.bowl; if (st.bowl) pbowl.position.set(...st.bowl);
}
