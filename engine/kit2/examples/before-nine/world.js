// Before Nine A.M. — day kitchen (x 0) and an open-fridge set (x 100): shelves, Premier-style bottles, a broccoli crown that hides them.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { makeHome } from './sets.js';
const home = makeHome(0, false);
// ---------------- open fridge set ----------------
const G = new THREE.Group(); G.position.set(100, 0, 0); scene.add(G);
box(G, mat('#ffffff', P.wood('#b9875a', '#5a3b22', 'ffloor')), -4, -0.1, -3.4, 8, 0.1, 8, 1.2, { cast: false });
box(G, mat('#ffffff', P.plaster('#f4dfb4', 'fwall')), -4, 0, -3.6, 8, 3, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.tiles('#ffffff', '#c9d3d8', 6)), -4, 0.95, -3.38, 3.0, 0.7, 0.04, 0.6, { cast: false });
// counter on the left of the fridge
box(G, mat('#ffffff', P.cabinet('#7fb7a4')), -2.0, 0.08, -3.4, 1.4, 0.8, 0.6); box(G, mat('#ffffff', P.wood('#e9dcc6', '#9c8a70', 'ftop')), -2.05, 0.88, -3.42, 1.5, 0.05, 0.66, 0.6);
// fridge carcass (open front faces +z): x -0.5..0.5, y 0..2.0, z -3.2..-2.5
const shell = mat('#eef2f4'), inside = mat('#f7fbff');
box(G, shell, -0.55, 0, -3.25, 0.05, 2.0, 0.75); box(G, shell, 0.5, 0, -3.25, 0.05, 2.0, 0.75);
box(G, shell, -0.55, 1.95, -3.25, 1.1, 0.05, 0.75); box(G, shell, -0.55, 0, -3.25, 1.1, 0.12, 0.75);
box(G, inside, -0.5, 0.12, -3.25, 1.0, 1.83, 0.05, 0, { cast: false });
export const SHELF = [0.62, 1.05, 1.48];
for (const y of SHELF) box(G, mat('#dbe9f2'), -0.5, y - 0.02, -3.2, 1.0, 0.02, 0.66, 0, { cast: false });
// open door on the right, swung out toward the camera
const door = new THREE.Group(); G.add(door); door.position.set(0.52, 0, -2.5); door.rotation.y = -1.25;
box(door, shell, 0, 0, -0.03, 1.0, 2.0, 0.06); for (const y of [0.55, 1.05, 1.55]) box(door, mat('#dbe9f2'), 0.06, y, 0.03, 0.88, 0.12, 0.1);
// shelf contents: milk jug, eggs, jars, lettuce
add(G, new THREE.CylinderGeometry(0.08, 0.08, 0.26, 18), mat('#ffffff'), -0.32, SHELF[0] + 0.13, -2.95); add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.05, 12), mat('#4f8fd6'), -0.32, SHELF[0] + 0.285, -2.95);
box(G, mat('#f3e3c3'), 0.1, SHELF[0], -3.0, 0.3, 0.08, 0.16); for (let i = 0; i < 4; i++) add(G, new THREE.SphereGeometry(0.03, 10, 8), mat('#fff6e6'), 0.15 + i * 0.07, SHELF[0] + 0.1, -2.95);
add(G, new THREE.CylinderGeometry(0.06, 0.06, 0.14, 16), mat('#e8483f'), 0.3, SHELF[2] + 0.07, -3.0); add(G, new THREE.CylinderGeometry(0.06, 0.06, 0.12, 16), mat('#f2c14e'), 0.15, SHELF[2] + 0.06, -3.05);
for (let i = 0; i < 6; i++) add(G, new THREE.SphereGeometry(0.06, 10, 8), mat(i % 2 ? '#7cc36a' : '#56a85e'), -0.3 + 0.05 * Math.cos(i), SHELF[2] + 0.07 + 0.02 * (i % 3), -2.98 + 0.05 * Math.sin(i * 2));
// broccoli crown on the middle shelf, front
export const broc = new THREE.Group(); G.add(broc); broc.position.set(-0.05, SHELF[1], -2.72);
add(broc, new THREE.CylinderGeometry(0.035, 0.05, 0.12, 10), mat('#7cc36a'), 0, 0.06, 0);
for (let i = 0; i < 9; i++) { const a = i * 0.7, r = i ? 0.09 : 0; add(broc, new THREE.SphereGeometry(0.075, 12, 8), mat(i % 3 ? '#3f8f4f' : '#2f7a3f'), r * Math.cos(a), 0.17 + 0.03 * (i % 2), r * Math.sin(a) * 0.6); }
// protein-coffee bottles (cream, brown band) behind the broccoli
const bottle = (x, z) => { const g = new THREE.Group(); G.add(g); g.position.set(x, SHELF[1], z);
  add(g, new THREE.CylinderGeometry(0.045, 0.045, 0.19, 16), mat('#f4ecd8'), 0, 0.095, 0); add(g, new THREE.CylinderGeometry(0.046, 0.046, 0.05, 16), mat('#7a4a2f'), 0, 0.1, 0); add(g, new THREE.CylinderGeometry(0.025, 0.03, 0.05, 12), mat('#7a4a2f'), 0, 0.215, 0); return g; };
export const hidden = [bottle(-0.12, -3.0), bottle(0.0, -3.02), bottle(0.12, -3.0)];
export const fridge = { group: G, light: { dir: [-0.5, 0.8, 0.5], tgt: [0, 0, -2.0], lit: [1.46, 1.36, 1.22], shade: [0.66, 0.6, 0.8], lift: [0.03, 0.03, 0.05], bg: '#f3dcb5', sat: 1.06, tint: '#ffffff' } };
export const SETS = { home, fridge };
export function setWorld(st) { home.update(st); hidden.forEach((b, i) => { b.visible = i < (st.hidden ?? 0); }); }
