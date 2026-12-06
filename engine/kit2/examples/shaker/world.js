// The Shaker Bottle Quits — gym (high table + hero shaker + tiny suitcase) and home dinner table.
import * as THREE from 'three';
import { mat, add, box } from './engine.js';
import { makeGym, makeHome } from './sets.js';
const gym = makeGym(0), home = makeHome(100);
const G = gym.group;
// high-top table in open floor: top y 0.95, x -0.35..0.35, z -1.25..-0.85
box(G, mat('#ffffff'), -0.38, 0.9, -1.28, 0.76, 0.05, 0.46);
box(G, mat('#4a4f5c'), -0.04, 0, -1.09, 0.08, 0.9, 0.08);
add(G, new THREE.CylinderGeometry(0.22, 0.24, 0.03, 24), mat('#4a4f5c'), 0, 0.015, -1.05);
export const TOP = 0.95;
// hero shaker (one model everywhere): orange body, black cap + spout, white measure band
export const shaker = new THREE.Group(); G.add(shaker);
function makeShaker(g) {
  add(g, new THREE.CylinderGeometry(0.06, 0.052, 0.2, 24), mat('#f2a02c'), 0, 0.1, 0);
  add(g, new THREE.CylinderGeometry(0.0615, 0.0615, 0.035, 24), mat('#ffffff'), 0, 0.12, 0);
  add(g, new THREE.CylinderGeometry(0.064, 0.064, 0.05, 24), mat('#22252b'), 0, 0.225, 0);
  add(g, new THREE.CylinderGeometry(0.018, 0.024, 0.035, 12), mat('#22252b'), 0.025, 0.265, 0);
  add(g, new THREE.TorusGeometry(0.02, 0.006, 8, 16), mat('#22252b'), -0.05, 0.255, 0, { ry: Math.PI / 2 });
}
makeShaker(shaker);
// tiny suitcase
export const suit = new THREE.Group(); G.add(suit);
box(suit, mat('#7a4a2f'), -0.06, 0, -0.025, 0.12, 0.09, 0.05);
box(suit, mat('#e9c46a'), -0.061, 0.035, -0.026, 0.122, 0.012, 0.052);
add(suit, new THREE.TorusGeometry(0.018, 0.005, 6, 12, Math.PI), mat('#22252b'), 0, 0.09, 0);
// home: dinner plate (cheddar cubes, nuts, jerky) + a second shaker instance for "shake on the side"
const T = 0.77, H = home.group;
const meal = new THREE.Group(); H.add(meal); meal.visible = false;
add(meal, new THREE.CylinderGeometry(0.19, 0.16, 0.02, 28), mat('#ffffff'), 0, T + 0.01, -0.12);
for (let i = 0; i < 5; i++) add(meal, new THREE.BoxGeometry(0.035, 0.035, 0.035), mat('#f2b134'), -0.1 + 0.035 * (i % 3), T + 0.038 + (i > 2 ? 0.03 : 0), -0.16 + 0.04 * Math.floor(i / 3), { ry: i * 0.5 });
for (let i = 0; i < 9; i++) add(meal, new THREE.SphereGeometry(0.018, 8, 6), mat(i % 3 ? '#c98a4a' : '#e3b778'), 0.04 + 0.03 * Math.cos(i * 2.1), T + 0.035, -0.2 + 0.03 * Math.sin(i * 2.1));
for (let i = 0; i < 3; i++) add(meal, new THREE.BoxGeometry(0.11, 0.012, 0.03), mat('#7a3b1f'), 0.03, T + 0.03 + i * 0.012, -0.06 + i * 0.01, { ry: 0.3 - i * 0.25 });
export const shaker2 = new THREE.Group(); H.add(shaker2); makeShaker(shaker2); shaker2.position.set(0.32, T, -0.15); shaker2.visible = false;
export const SETS = { gym, home };
export function setWorld(st) {
  home.update(st);
  meal.visible = !!st.meal; shaker2.visible = !!st.shaker2;
  const s = st.shk || [0.14, TOP, -1.02, 0]; shaker.position.set(s[0], s[1], s[2]); shaker.rotation.z = s[3] || 0; shaker.visible = !st.noShk;
  suit.visible = !!st.suit; if (st.suit) suit.position.set(...st.suit);
}
