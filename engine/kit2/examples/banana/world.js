// Kev vs. the Banana — grocery aisle + produce stand, movable cart with contents, held items.
import * as THREE from 'three';
import { scene, mat, add, box } from './engine.js';
import { makeAisle } from './sets.js';
import * as P from './paint.js';

const aisle = makeAisle(0), G = aisle.group, cart = aisle.cart;
// produce stand in front of the right shelves: top at 0.8
const wood = mat('#ffffff', P.wood('#c98a4a', '#6a4426', 'stand'));
box(G, wood, 0.5, 0, -2.75, 0.5, 0.78, 0.7);
box(G, mat('#8a5a32'), 0.48, 0.78, -2.77, 0.54, 0.04, 0.74);
export const STAND = [0.75, 0.82, -2.4];
const bananaGeo = new THREE.TorusGeometry(0.085, 0.021, 8, 18, 2.1);
function banana(parent, x, y, z, rz = 0, ry = 0) {
  const b = new THREE.Group(); parent.add(b); b.position.set(x, y, z); b.rotation.set(0, ry, rz);
  add(b, bananaGeo, mat('#f6d33c'), 0, 0, 0, { rz: 0.5 });
  add(b, new THREE.SphereGeometry(0.012, 6, 4), mat('#5a3b22'), 0.085 * Math.cos(0.5), 0.085 * Math.sin(0.5), 0);
  b.scale.setScalar(1.3); return b;
}
// the bunch (the one Kev picks is separate and sits back on the stand later)
for (const [dx, dz, r] of [[-0.12, 0.05, 0.1], [-0.06, -0.08, -0.15], [0.1, -0.1, 0.2]]) banana(G, STAND[0] + dx, STAND[1] + 0.03, STAND[2] + dz, Math.PI + 0.6 + r, 0.3);
// a few avocados and limes for colour (no carbs drama)
for (let i = 0; i < 5; i++) add(G, new THREE.SphereGeometry(0.045, 12, 8), mat(i % 2 ? '#3f6b2a' : '#4f7f34'), STAND[0] + 0.12 + 0.05 * (i % 3), STAND[1] + 0.045, STAND[2] + 0.12 - 0.07 * Math.floor(i / 3));
// THE banana (hero): held or lying on the stand
export const hero = banana(scene, 0, 0, 0); hero.scale.setScalar(1.7);
// held grocery items
const loaf = new THREE.Group(); scene.add(loaf);
box(loaf, mat('#d9a05a'), -0.13, -0.06, -0.06, 0.26, 0.12, 0.12); box(loaf, mat('#f6e9c9'), -0.135, -0.06, 0.035, 0.27, 0.07, 0.03);
const pasta = new THREE.Group(); scene.add(pasta);
box(pasta, mat('#2f6fb3'), -0.07, -0.11, -0.03, 0.14, 0.22, 0.06); box(pasta, mat('#f2c14e'), -0.072, -0.03, 0.005, 0.144, 0.07, 0.035);
// cart contents (keto haul)
const haul = new THREE.Group(); cart.add(haul); haul.visible = false;
for (let i = 0; i < 4; i++) add(haul, new THREE.SphereGeometry(0.06, 14, 10), mat('#3f6b2a'), -0.15 + 0.1 * i, 0.55, -0.2 + 0.05 * (i % 2));
box(haul, mat('#f3e3c3'), -0.2, 0.49, 0.0, 0.3, 0.08, 0.14); for (let i = 0; i < 3; i++) add(haul, new THREE.SphereGeometry(0.03, 10, 8), mat('#fbfaf4'), -0.14 + 0.09 * i, 0.58, 0.07);
for (let i = 0; i < 3; i++) { add(haul, new THREE.CylinderGeometry(0.045, 0.045, 0.1, 16), mat('#9fb4c7'), 0.1 + 0.0 * i, 0.54 + 0.1 * i, 0.15 - 0.02 * i); }
box(haul, mat('#ffffff'), 0.02, 0.49, -0.35, 0.16, 0.2, 0.05); box(haul, mat('#f2c14e'), 0.02, 0.6, -0.33, 0.16, 0.05, 0.04);
export const SETS = { aisle };
export function setWorld(st) {
  const c = st.cartPos || [0.45, 1.2]; cart.position.set(c[0], 0, c[1]); haul.visible = !!st.haul;
  hero.visible = !!st.banana; if (st.banana) { hero.position.set(...st.banana); hero.rotation.z = st.bananaRot ?? 0; }
  loaf.visible = !!st.loaf; if (st.loaf) loaf.position.set(...st.loaf);
  pasta.visible = !!st.pasta; if (st.pasta) pasta.position.set(...st.pasta);
}
