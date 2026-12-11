// Showdown in Aisle Seven — snack aisle (x 0) with a floor display of party-size nacho chips in the middle, a tumbleweed, a Quest bag.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeAisle } from './sets.js';
import { chipBag, panel } from './props.js';
const aisle = makeAisle(0);
aisle.cart.visible = false;
// floor display (cardboard stand) of party-size nacho bags, front faces +z
export const DZ = -4.2;
const disp = new THREE.Group(); aisle.group.add(disp); disp.position.set(0, 0, DZ);
const card = flat('#ffffff', panel('ndisp', '#e8483f', '#f2a02c', '#ffd24a', 'NACHO', '#ffffff', 512, 384));
add(disp, new THREE.BoxGeometry(0.9, 0.55, 0.5), [mat('#d9a05a'), mat('#d9a05a'), mat('#c98a4a'), mat('#d9a05a'), card, mat('#d9a05a')], 0, 0.275, 0);
export const BAGS = [];
for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) { const b = chipBag('nacho' + (r * 3 + i), 1.05); disp.add(b); b.position.set(-0.28 + i * 0.28 + (r ? 0.14 : 0) * 0, 0.55 + r * 0.32, -0.08 - r * 0.0 + (r ? -0.1 : 0.05)); b.rotation.y = (i - 1) * 0.08; BAGS.push(b); }
// tumbleweed: a tangle of rings
export const weed = new THREE.Group(); scene.add(weed);
for (let i = 0; i < 9; i++) add(weed, new THREE.TorusGeometry(0.15 + 0.02 * (i % 3), 0.008, 5, 24), mat(i % 2 ? '#a07a4a' : '#8a6238'), 0, 0, 0, { rx: i * 0.7, ry: i * 1.3, rz: i * 0.4 });
// Quest-style bag (purple) for the cart / hand
export const qbag = chipBag('quest', 0.9); scene.add(qbag);
export const SETS = { aisle };
const signParts = aisle.group.children.filter((m) => Math.abs(m.position.z + 6) < 0.01 && m.position.y > 2.8 && m.position.y < 3.3);
export function setWorld(st) {
  weed.visible = !!st.weed; if (st.weed) { weed.position.set(...st.weed); weed.rotation.set(0, 0, -st.weed[0] / 0.17); }
  qbag.visible = !!st.qbag; if (st.qbag) qbag.position.set(...st.qbag);
  for (const m of signParts) m.visible = !st.hideSign;
}
