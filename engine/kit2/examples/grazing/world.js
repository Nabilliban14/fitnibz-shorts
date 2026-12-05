import * as THREE from 'three';
import { mat, add, scene } from './engine.js';
import { makeGym, makeHome } from './sets.js';
const gym = makeGym(0), home = makeHome(100);
// barbell Marcus presses (built around its centre)
const held = new THREE.Group(); gym.group.add(held);
const plates = [];
add(held, new THREE.CylinderGeometry(0.016, 0.016, 1.5, 10), mat('#c9ccd2'), 0, 0, 0, { rz: Math.PI / 2 });
for (const sd of [-1, 1]) { plates.push(add(held, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 24), mat('#d64545'), sd * 0.6, 0, 0, { rz: Math.PI / 2 })); plates.push(add(held, new THREE.CylinderGeometry(0.14, 0.14, 0.04, 24), mat('#22252b'), sd * 0.66, 0, 0, { rz: Math.PI / 2 })); }
const big = [];
for (const sd of [-1, 1]) big.push(add(held, new THREE.CylinderGeometry(0.24, 0.24, 0.05, 24), mat('#22252b'), sd * 0.54, 0, 0, { rz: Math.PI / 2 }));
export const SETS = { gym, home };
export function setWorld(st) {
  home.update(st);
  held.visible = !!st.bar; gym.rackBar.visible = !st.bar;
  if (st.bar) { held.position.set(st.bar.x, st.bar.y, st.bar.z); for (const b of big) b.visible = !!st.bar.heavy; }
}
