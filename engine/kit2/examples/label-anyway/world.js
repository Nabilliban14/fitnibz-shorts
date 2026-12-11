// Dad Reads the Label Anyway — snack aisle (x 0); cart with a growing stack of nut-free granola-bar boxes.
import * as THREE from 'three';
import { mat, flat, add } from './engine.js';
import { makeAisle } from './sets.js';
import { panel } from './props.js';
const aisle = makeAisle(0), cart = aisle.cart;
const signParts = aisle.group.children.filter((m) => Math.abs(m.position.z + 6) < 0.01 && m.position.y > 2.8 && m.position.y < 3.3);
// granola-bar boxes stacked in the cart basket (cart-local coords; basket floor y 0.49)
const fr = flat('#ffffff', panel('mgbox', '#fff1d6', '#56a85e', '#f2c14e', 'NUT-FREE', '#ffffff', 384, 256));
const BOXES = [];
for (let i = 0; i < 12; i++) { const m = add(cart, new THREE.BoxGeometry(0.2, 0.1, 0.13), [mat('#fff1d6'), mat('#fff1d6'), mat('#56a85e'), mat('#fff1d6'), fr, fr], -0.12 + (i % 2) * 0.24, 0.54 + Math.floor(i / 4) * 0.105, -0.2 + (Math.floor(i / 2) % 2) * 0.3, { ry: Math.PI }); BOXES.push(m); }
export const SETS = { aisle };
export function setWorld(st) {
  const c = st.cartPos || [0.6, 3.5]; cart.position.set(c[0], 0, c[1]);
  BOXES.forEach((b, i) => { b.visible = i < (st.boxes || 0); });
  for (const m of signParts) m.visible = !st.hideSign;
}
