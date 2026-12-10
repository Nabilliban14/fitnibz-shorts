// The Wild Mediterranean — snack aisle at x 0 (sign hidden on shelf close shots), cart, hummus tub (held).
import * as THREE from 'three';
import { scene, mat, flat, add } from './engine.js';
import { makeAisle } from './sets.js';
import { ctex } from './paint.js';
const aisle = makeAisle(0);
const signParts = aisle.group.children.filter((m) => Math.abs(m.position.z + 6) < 0.01 && m.position.y > 2.8 && m.position.y < 3.3);
// hummus tub (origin at base): white tub, green band, open (lid off) with a swirl of hummus
export const tub = new THREE.Group(); scene.add(tub);
{ const lab = ctex('hum', 256, 64, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#56a85e'; g.fillRect(0, h * 0.3, w, h * 0.4); });
  add(tub, new THREE.CylinderGeometry(0.075, 0.065, 0.07, 24), [flat('#ffffff', lab), mat('#ffffff'), mat('#ffffff')], 0, 0.035, 0);
  add(tub, new THREE.CylinderGeometry(0.07, 0.07, 0.01, 24), mat('#e9c98f'), 0, 0.068, 0);
  add(tub, new THREE.TorusGeometry(0.035, 0.008, 6, 20), mat('#c9a36a'), 0, 0.075, 0, { rx: -Math.PI / 2 }); }
export const SETS = { aisle };
export function setWorld(st) {
  const c = st.cartPos || [0.6, 3.5]; aisle.cart.position.set(c[0], 0, c[1]);
  for (const m of signParts) m.visible = !st.hideSign;
  tub.visible = !!st.tub; if (st.tub) tub.position.set(...st.tub);
}
