// Grandpa Joe's Salt Shaker — world: grandparents' home (day) + clinic. Extra food groups, salt shaker, freezer door.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeHome, makeClinic } from './sets.js';

const home = makeHome(0, false), clinic = makeClinic(100);
const G = home.group, T = 0.77;
const grp = (name) => { const g = new THREE.Group(); G.add(g); home.food[name] = g; g.visible = false; return g; };
const plate = (g, x = 0, z = -0.1, r = 0.17) => add(g, new THREE.CylinderGeometry(r, r * 0.85, 0.02, 28), mat('#ffffff'), x, T + 0.01, z);
// fried eggs
{ const g = grp('eggs'); plate(g); for (const dx of [-0.065, 0.065]) { add(g, new THREE.CylinderGeometry(0.06, 0.06, 0.012, 20), mat('#fbfaf4'), dx, T + 0.027, -0.1); add(g, new THREE.SphereGeometry(0.026, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f6b915'), dx, T + 0.033, -0.1); } }
// soup bowl
{ const g = grp('soup'); plate(g, 0, -0.1, 0.15); add(g, new THREE.SphereGeometry(0.11, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#e9eef2'), 0, T + 0.13, -0.1); add(g, new THREE.CylinderGeometry(0.1, 0.1, 0.01, 24), mat('#e0a24a'), 0, T + 0.1, -0.1); for (let i = 0; i < 5; i++) add(g, new THREE.SphereGeometry(0.014, 8, 6), mat(i % 2 ? '#e8833a' : '#7cc36a'), 0.05 * Math.cos(i * 1.3), T + 0.11, -0.1 + 0.05 * Math.sin(i * 1.3)); }
// watermelon wedge standing on the plate
{ const g = grp('melon'); plate(g); add(g, new THREE.CylinderGeometry(0.12, 0.12, 0.05, 24, 1, false, -Math.PI / 2, Math.PI), mat('#3f8f4f'), 0, T + 0.02, -0.1, { rx: -Math.PI / 2 });
  add(g, new THREE.CylinderGeometry(0.1, 0.1, 0.09, 24, 1, false, -Math.PI / 2, Math.PI), mat('#f0566a'), 0, T + 0.02, -0.1, { rx: -Math.PI / 2 });
  for (const [x, y] of [[-0.04, 0.04], [0.0, 0.06], [0.04, 0.04], [-0.02, 0.025], [0.025, 0.025]]) add(g, new THREE.SphereGeometry(0.008, 6, 4), mat('#241726'), x, T + 0.02 + y, -0.1 + 0.048); }
// salt shaker (moves with Joe's / Grandma's hand)
const shaker = new THREE.Group(); scene.add(shaker); shaker.visible = false;
add(shaker, new THREE.CylinderGeometry(0.026, 0.03, 0.075, 18), mat('#f7f7f2'), 0, 0.0375, 0);
add(shaker, new THREE.CylinderGeometry(0.027, 0.027, 0.03, 18), mat('#aeb6bd'), 0, 0.09, 0);
add(shaker, new THREE.SphereGeometry(0.027, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#aeb6bd'), 0, 0.105, 0);
// freezer: door on the fridge's top section (fridge box x 0.9..1.8, front face z -2.65), hinge on the right
const fz = new THREE.Group(); G.add(fz); fz.position.set(1.8, 1.42, -2.65);
const door = new THREE.Group(); fz.add(door);
box(door, mat('#f4f7f9'), -0.9, 0, 0, 0.9, 0.58, 0.07);
box(door, mat('#a9b2b9'), -0.82, 0.08, 0.07, 0.04, 0.4, 0.04);
// cavity panel (only while open), 3 cm in front of the fridge face
const cav = new THREE.Group(); G.add(cav); cav.visible = false;
box(cav, mat('#2f4a6b'), 0.96, 1.46, -2.62, 0.78, 0.5, 0.01, 0, { cast: false });
for (const y of [1.6, 1.78]) box(cav, mat('#dcefff'), 0.96, y, -2.61, 0.78, 0.025, 0.06, 0, { cast: false });
box(cav, mat('#e9f6ff'), 1.05, 1.63, -2.6, 0.18, 0.12, 0.1); box(cav, mat('#c9e3f6'), 1.5, 1.63, -2.6, 0.16, 0.1, 0.1);
export const SETS = { home, clinic };
export function setWorld(st) {
  home.update(st);
  shaker.visible = !!st.shaker; if (st.shaker) { shaker.position.set(...st.shaker); shaker.rotation.z = st.shakerRot || 0; }
  const a = st.freezer || 0; door.rotation.y = a * 1.75; cav.visible = a > 0.02;
}
