// Cookies and Cream, Demoted — freezer aisle at x 0: cookies-and-cream pint (hero, with eyes in the overlay), Breyers-style tub, a cart.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeFreezer, HERO, DOORX, SHELVES } from './freezerset.js';
import { ctex } from './paint.js';
import { pose } from './props.js';
const aisle = makeFreezer(0, 'pints');
const INK = '#2a1630';
/** cookies-and-cream pint (origin at base centre) */
function ccPint() {
  const g = new THREE.Group();
  const tex = ctex('ccpint', 512, 128, (q, w, h) => { q.fillStyle = '#f7f3ea'; q.fillRect(0, 0, w, h); q.fillStyle = '#2a1630'; q.fillRect(0, h * 0.3, w, h * 0.4);
    q.fillStyle = '#ffffff'; q.font = 'bold 40px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (const x of [0.125, 0.375, 0.625, 0.875]) q.fillText('C&C', w * x, h * 0.5 + 2);
    q.fillStyle = '#3a2a2a'; for (let i = 0; i < 40; i++) { const x = (i * 97) % w, y = i % 2 ? h * 0.15 : h * 0.85; q.fillRect(x, y - 4, 9, 7); } q.strokeStyle = INK; q.lineWidth = 6; q.strokeRect(0, 0, w, h); });
  add(g, new THREE.CylinderGeometry(0.052, 0.045, 0.11, 24), [flat('#ffffff', tex), mat('#f7f3ea'), mat('#f7f3ea')], 0, 0.055, 0);
  add(g, new THREE.CylinderGeometry(0.055, 0.055, 0.018, 24), mat('#2a1630'), 0, 0.118, 0);
  g.scale.setScalar(1.35); return g;
}
/** light chocolate tub, 1.5 qt (origin at base centre) */
function tub() {
  const g = new THREE.Group();
  const tex = ctex('brtub', 512, 160, (q, w, h) => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, w, h); q.fillStyle = '#6b3e22'; q.fillRect(0, h * 0.28, w, h * 0.44);
    q.fillStyle = '#ffffff'; q.font = 'bold 50px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; for (const x of [0.125, 0.375, 0.625, 0.875]) q.fillText('3g', w * x, h * 0.5 + 2);
    q.strokeStyle = INK; q.lineWidth = 6; q.strokeRect(0, 0, w, h); });
  add(g, new THREE.CylinderGeometry(0.085, 0.072, 0.13, 28), [flat('#ffffff', tex), mat('#ffffff'), mat('#ffffff')], 0, 0.065, 0);
  add(g, new THREE.CylinderGeometry(0.089, 0.089, 0.02, 28), mat('#6b3e22'), 0, 0.14, 0);
  return g;
}
export const cc = ccPint(), br = tub();
scene.add(cc, br);
// shopping cart (handle toward -z after rotation, like the aisle set's)
export const cart = new THREE.Group(); aisle.group.add(cart); cart.rotation.y = Math.PI;
{ const wire = mat('#c9ccd2');
  box(cart, wire, -0.28, 0.45, -0.4, 0.56, 0.04, 0.8); box(cart, wire, -0.28, 0.45, -0.4, 0.04, 0.4, 0.8); box(cart, wire, 0.24, 0.45, -0.4, 0.04, 0.4, 0.8); box(cart, wire, -0.28, 0.45, -0.42, 0.56, 0.4, 0.04); box(cart, wire, -0.28, 0.45, 0.38, 0.56, 0.4, 0.04);
  box(cart, mat('#2a9d8f'), -0.3, 0.95, 0.45, 0.6, 0.05, 0.05);
  for (const [x, z] of [[-0.24, -0.35], [0.24, -0.35], [-0.24, 0.35], [0.24, 0.35]]) { box(cart, mat('#4a4f5c'), x - 0.015, 0.08, z - 0.015, 0.03, 0.37, 0.03); add(cart, new THREE.CylinderGeometry(0.05, 0.05, 0.03, 12), mat('#22252b'), x, 0.05, z, { rz: Math.PI / 2 }); }
  // a few groceries already in the basket
  box(cart, mat('#56a85e'), -0.18, 0.49, -0.25, 0.16, 0.12, 0.12); box(cart, mat('#f2c14e'), 0.02, 0.49, -0.3, 0.14, 0.18, 0.08); add(cart, new THREE.SphereGeometry(0.06, 12, 8), mat('#e8483f'), 0.15, 0.55, -0.2); }
export const CC_HOME = [HERO[0], HERO[1], HERO[2] + 0.05];
export const SETS = { aisle };
export { HERO, DOORX, SHELVES };
export function setWorld(st) {
  aisle.update(st);
  pose(cc, st.cc, { ry: 0 }); pose(br, st.br, { rz: st.brRot || 0 });
  const c = st.cartPos; cart.visible = !!c; if (c) cart.position.set(c[0], 0, c[1]);
}
