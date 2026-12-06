// 414 Times — day kitchen; hero seitan wrap (one model: plate on the table, in hands, at Brad's mouth).
import * as THREE from 'three';
import { mat, add, box } from './engine.js';
import { makeHome } from './sets.js';
const home = makeHome(0, false), G = home.group, T = 0.77;
export const PLATE = [0.98, T, -0.18];
add(G, new THREE.CylinderGeometry(0.15, 0.12, 0.018, 28), mat('#ffffff'), PLATE[0], T + 0.009, PLATE[2]).visible = true;
export const wrap = new THREE.Group(); G.add(wrap);
const roll = new THREE.Group(); wrap.add(roll);
add(roll, new THREE.CylinderGeometry(0.042, 0.042, 0.2, 20), mat('#ecd39c'), 0, 0, 0, { rz: Math.PI / 2 });
for (const sd of [-1, 1]) {
  add(roll, new THREE.CylinderGeometry(0.036, 0.036, 0.012, 20), mat('#56a85e'), sd * 0.1, 0, 0, { rz: Math.PI / 2 });
  add(roll, new THREE.CylinderGeometry(0.02, 0.02, 0.014, 14), mat('#9a6a3f'), sd * 0.101, 0.005, 0, { rz: Math.PI / 2 });
  add(roll, new THREE.SphereGeometry(0.009, 8, 6), mat('#e8483f'), sd * 0.104, -0.015, 0.012);
}
for (const x of [-0.05, 0.03]) add(roll, new THREE.TorusGeometry(0.043, 0.004, 6, 20), mat('#d9b878'), x, 0, 0, { ry: Math.PI / 2 });
export const SETS = { home };
export function setWorld(st) {
  home.update(st);
  const w = st.wrap; wrap.visible = !!w; if (w) { wrap.position.set(w[0], w[1], w[2]); wrap.rotation.set(0, w[3] || 0, w[4] || 0); roll.scale.x = w[5] ?? 1; roll.position.x = -0.1 * (1 - (w[5] ?? 1)); }
}
