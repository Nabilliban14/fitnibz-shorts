// Bought in Bulk (Dec 27, bulking) — new set: warehouse-club aisle (group G at x 0). Sealed concrete floor (top 0), tall pallet racks
// both sides (orange uprights, blue beams; front faces x ±1.9) stocked with big plain cases and shrink-wrapped pallets, hanging
// high-bay lights, a far end wall. Hero props: Rafi's flatbed cart (platform top 0.32, handle bar across its back end at y 1.0),
// the rice-cake case ("RICE CAKES · 48 CT") and the protein-bar case ("PROTEIN BARS · 48 CT") that sit on it.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 16) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.plaster('#b9bcc2', 'wfloor')), -12, -0.1, -40, 24, 0.1, 50, 3, { cast: false });
box(G, mat('#e2c23a'), -1.75, 0, -40, 0.08, 0.02, 50, 0, { cast: false }); box(G, mat('#e2c23a'), 1.67, 0, -40, 0.08, 0.02, 50, 0, { cast: false }); // safety lines (2 cm)
box(G, mat('#ffffff', P.plaster('#c9ccd2', 'wwall')), -12, 0, -30.2, 24, 9, 0.2, 3, { cast: false });
box(G, mat('#8a9099'), -12, 8.5, -40, 24, 0.1, 50, 0, { cast: false });
const CASE = ['#c98a4a', '#e8483f', '#2f6fb3', '#56a85e', '#f2c14e', '#f4f1ea', '#8f6ee0'];
for (const s of [-1, 1]) {
  const fx = s * 1.9, bx = s * 3.0;             // front / back of the rack
  for (let z = 4; z > -30; z -= 2.8) { for (const x of [fx, bx]) box(G, mat('#e8833a'), x - 0.05, 0, z - 0.05, 0.1, 6.2, 0.1); }
  for (const y of [0.15, 2.0, 3.9, 5.8]) for (const x of [fx, bx]) box(G, mat('#2f6fb3'), x - 0.05, y, -30, 0.1, 0.14, 34.1);
  for (const y of [0.29, 2.14, 4.04]) box(G, mat('#9aa0aa'), Math.min(fx, bx), y - 0.02, -30, 1.1, 0.03, 34.1, 0, { cast: false });   // decks
  let k = 0;
  for (let z = 3.6; z > -29.5; z -= 1.15) for (const y of [0.3, 2.15, 4.05]) { k++;
    const c = CASE[(k * 3 + (s > 0 ? 2 : 0)) % CASE.length], h = 0.6 + ((k * 7) % 5) * 0.12, w = 0.9 + ((k * 5) % 3) * 0.06;
    box(G, mat(c), (s > 0 ? fx + 0.08 : fx - 0.08 - 0.95), y, z - w, 0.95, h, w);
    if (k % 3 === 0) box(G, mat('#f4f1ea'), s > 0 ? 1.93 : -1.95, y + h * 0.35, z - w * 0.7, 0.02, h * 0.3, w * 0.4, 0, { cast: false });   // plain label patch, 3 cm in front of the case face
  }
}
// high-bay lights
for (let z = 2; z > -28; z -= 4) { cyl(G, 0.01, 0.01, 1.4, '#3b3f48', 0, 7.1, z); add(G, new THREE.CylinderGeometry(0.25, 0.45, 0.3, 18, 1, true), mat('#9aa0aa', null, { side: THREE.DoubleSide }), 0, 6.95, z); add(G, new THREE.CircleGeometry(0.42, 18), flat('#fff6d6'), 0, 6.81, z, { rx: Math.PI / 2, cast: false }); }
// ---- flatbed cart (origin = centre of the platform at floor level; handle across the back end, -z side) ----
export const CART = { len: 1.1, wid: 0.66, top: 0.32 };
export const cart = new THREE.Group(); G.add(cart);
box(cart, mat('#3b3f48'), -CART.wid / 2, 0.22, -CART.len / 2, CART.wid, 0.1, CART.len);
for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(cart, new THREE.CylinderGeometry(0.08, 0.08, 0.05, 14), mat('#1d2230'), sx * 0.26, 0.08, sz * 0.44, { rz: Math.PI / 2 });
for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(cart, mat('#5a5f6a'), sx * 0.26 - 0.02, 0.08, sz * 0.44 - 0.02, 0.04, 0.14, 0.04);
for (const sx of [-1, 1]) cyl(cart, 0.017, 0.017, 0.68, '#e8833a', sx * 0.28, 0.32, -CART.len / 2 + 0.03);
add(cart, new THREE.CylinderGeometry(0.02, 0.02, 0.6, 12), mat('#e8833a'), 0, 1.0, -CART.len / 2 + 0.03, { rz: Math.PI / 2 });
// cases (one model each; front label faces +z)
const lab = (key, top, bot, bg, fg) => ctex(key, 320, 240, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(16, 46, w - 32, 150); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 38px "Arial Black", Arial'; g.fillText(top, w / 2, 100); g.font = 'bold 36px "Arial Black", Arial'; g.fillText(bot, w / 2, 160); });
const caseMesh = (name, tex, side) => reg(name, 'aisle', add(cart, new THREE.BoxGeometry(0.58, 0.42, 0.5), [mat(side), mat(side), mat(side), mat(side), flat('#ffffff', tex), mat(side)], 0, CART.top + 0.21, 0.12));
export const riceCase = caseMesh('rice case', lab('rcase', 'RICE CAKES', '48 CT', '#e9c46a', '#7a4a2f'), '#e9c46a');
export const barCase = caseMesh('bar case', lab('bcase', 'PROTEIN BARS', '48 CT', '#2a1630', '#2a1630'), '#2a1630');
const LL = { dir: [-0.3, 0.9, 0.4], tgt: [0, 0, -2], lit: [1.42, 1.38, 1.3], shade: [0.6, 0.62, 0.78], lift: [0.04, 0.04, 0.06], bg: '#c9ccd2', sat: 1.04, tint: '#ffffff' };
export const SETS = { aisle: { group: G, light: LL } };
/** st.cart = [x, z]; st.caseKind = 'rice' | 'bar' */
export function setWorld(st) {
  cart.visible = !!st.cart; if (st.cart) cart.position.set(st.cart[0], 0, st.cart[1]);
  riceCase.visible = st.caseKind === 'rice'; barCase.visible = st.caseKind === 'bar';
}
