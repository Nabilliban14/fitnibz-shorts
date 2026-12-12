// Three Stores for One Pizza — road + car (x 0, carset.js makeRoad), street of three shop fronts (x 100, makeStreet), frozen aisle 26 of store one (x 200, makeAisle) with the hero gluten-free pizza box on the shelf.
import * as THREE from 'three';
import { flat, add } from './engine.js';
import { makeAisle } from './sets.js';
import { makeRoad, makeStreet, pizzaBox, crushedBox, signTex } from './carset.js';
const road = makeRoad(0), street = makeStreet(100), aisle = makeAisle(200);
// aisle sign → FROZEN · 26 (cover the old sign with a new plane 3 cm in front)
add(aisle.group, new THREE.PlaneGeometry(1.4, 0.44), flat('#ffffff', signTex('FROZEN  ·  26', '#4f8fd6', '#ffffff', 512, 160, 64)), 0, 2.85, -5.97, { cast: false, recv: false });
aisle.cart.visible = false;
// hero box standing on the left shelf, lid facing the aisle (+x)
export const SHELFBOX = [200 - 1.03, 1.19 + 0.2, -2.6];
const shelfBox = pizzaBox(aisle.group); shelfBox.position.set(SHELFBOX[0] - 200, SHELFBOX[1], SHELFBOX[2]); shelfBox.rotation.z = -Math.PI / 2;
// held props (world space)
const scene = road.group.parent;
const heldBox = pizzaBox(scene), crushed = crushedBox(scene);
export const SETS = { road, street, aisle };
export function setWorld(st) {
  road.update(st.dist || 0, st.steer || 0, st.bump || 0);
  road.dashBox.visible = !!st.dashBox;
  street.closedSigns.forEach((m, i) => { m.visible = i === 2; });
  shelfBox.visible = st.shelfBox !== false;
  const hb = st.heldBox; heldBox.visible = !!hb; if (hb) { heldBox.position.set(hb[0], hb[1], hb[2]); heldBox.rotation.set(hb[3] || 0, 0, 0); }
  const cb = st.crushed; crushed.visible = !!cb; if (cb) { crushed.position.set(cb[0], cb[1], cb[2]); crushed.rotation.set(cb[3] || 0, 0, cb[4] || 0); }
}
