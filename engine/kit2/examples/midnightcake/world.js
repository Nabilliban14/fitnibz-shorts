// Dana vs. the Midnight Cake — night kitchen with an opening fridge (main door), lit interior, cake, pudding cup.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';

const home = makeHome(0, true), G = home.group;
// fridge box x 0.9..1.8, y 0..2.0, front face z -2.65. Main door y 0.02..1.40, hinge at x 1.8.
export const HINGE = [1.8, -2.65];
const hz = new THREE.Group(); G.add(hz); hz.position.set(1.8, 0.02, -2.65);
const door = new THREE.Group(); hz.add(door);
box(door, mat('#eef2f4'), -0.9, 0, 0, 0.9, 1.38, 0.07);
box(door, mat('#a9b2b9'), -0.84, 0.62, 0.07, 0.04, 0.5, 0.04);
// inside of the door (visible when open): shelf bins
box(door, mat('#dfe6ea'), -0.82, 0.3, -0.04, 0.74, 0.04, 0.04); box(door, mat('#dfe6ea'), -0.82, 0.8, -0.04, 0.74, 0.04, 0.04);
// interior (only while open): lit back panel 3 cm proud of the fridge face, shelves, food
const cav = new THREE.Group(); G.add(cav); cav.visible = false;
box(cav, flat('#fff3cf'), 0.95, 0.06, -2.62, 0.8, 1.3, 0.01, 0, { cast: false, recv: false });
for (const y of [0.45, 0.85]) box(cav, mat('#e9f2f6'), 0.95, y, -2.61, 0.8, 0.025, 0.2, 0, { cast: false });
// cake (missing one slice) on the middle shelf
export const CAKE = [1.32, 0.875, -2.5];
const cake = new THREE.Group(); cav.add(cake); cake.position.set(...CAKE);
add(cake, new THREE.CylinderGeometry(0.13, 0.13, 0.03, 28), mat('#ffffff'), 0, 0.015, 0);
add(cake, new THREE.CylinderGeometry(0.11, 0.11, 0.12, 28, 1, false, 0.9, 5.4), mat('#f48fb1'), 0, 0.09, 0);
add(cake, new THREE.CylinderGeometry(0.112, 0.112, 0.025, 28, 1, false, 0.9, 5.4), mat('#fff6f0'), 0, 0.16, 0);
add(cake, new THREE.CylinderGeometry(0.006, 0.006, 0.06, 8), mat('#4f8fd6'), -0.03, 0.2, 0.0);
add(cake, new THREE.SphereGeometry(0.012, 8, 6), flat('#ffd24a'), -0.03, 0.24, 0.0);
// other fridge stuff
for (const [x, c] of [[1.05, '#ffffff'], [1.6, '#4f8fd6']]) add(cav, new THREE.CylinderGeometry(0.045, 0.045, 0.22, 16), mat(c), x, 0.58, -2.52);
for (let i = 0; i < 3; i++) add(cav, new THREE.CylinderGeometry(0.035, 0.03, 0.06, 14), mat('#ffffff'), 1.22 + i * 0.09, 0.508, -2.5);
// pudding cup on the dining table in front of the middle chair
const pud = new THREE.Group(); G.add(pud); pud.visible = false;
add(pud, new THREE.CylinderGeometry(0.04, 0.032, 0.07, 16), mat('#ffffff'), 0.14, 0.77 + 0.035, -0.32);
add(pud, new THREE.CylinderGeometry(0.038, 0.038, 0.01, 16), mat('#7a4a2f'), 0.14, 0.77 + 0.068, -0.32);
export const SETS = { home };
export function setWorld(st) {
  home.update(st);
  const a = st.door || 0; door.rotation.y = a; cav.visible = a > 0.3 || !!st.cav; pud.visible = !!st.pudding;
}
