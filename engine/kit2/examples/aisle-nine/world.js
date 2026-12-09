// Walt Found Aisle 9 — clinic at x 100, grocery aisle at x 0 (per-shot aisle sign), cart, peanut jar, clerk's notepad.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeAisle, makeClinic } from './sets.js';
import { ctex } from './paint.js';
const aisle = makeAisle(0), clinic = makeClinic(100), cart = aisle.cart;
const signTex = (t) => ctex('sg' + t, 512, 160, (g, w, h) => { g.fillStyle = '#2a9d8f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillText(t, w / 2, 102); });
const signM = flat('#ffffff', signTex('NUTS  ·  9'));
const sign = add(aisle.group, new THREE.PlaneGeometry(1.4, 0.44), signM, 0, 2.85, -5.95, { cast: false, recv: false });
// peanut jar (held / on the shelf / in the cart)
export const jar = new THREE.Group(); scene.add(jar);
{ const lab = ctex('pjar', 256, 96, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a9d8f'; g.fillRect(0, h * 0.25, w, h * 0.5); g.fillStyle = '#fff'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const x of [0.25, 0.75]) g.fillText('0mg', w * x, h / 2 + 2); });
  add(jar, new THREE.CylinderGeometry(0.055, 0.055, 0.13, 20), [flat('#ffffff', lab), mat('#d9a05a'), mat('#d9a05a')], 0, 0, 0);
  add(jar, new THREE.CylinderGeometry(0.05, 0.05, 0.03, 20), mat('#e8483f'), 0, 0.08, 0); }
// clerk's notepad
export const pad = new THREE.Group(); scene.add(pad);
box(pad, mat('#fffdf3'), -0.05, -0.07, -0.01, 0.1, 0.14, 0.015); box(pad, mat('#e8483f'), -0.05, 0.06, -0.012, 0.1, 0.02, 0.02);
export const SETS = { aisle, clinic };
export function setWorld(st) {
  const c = st.cartPos || [0.6, 3.5]; cart.position.set(c[0], 0, c[1]);
  if (st.sign) { signM.map = signTex(st.sign); signM.needsUpdate = true; }
  jar.visible = !!st.jar; if (st.jar) jar.position.set(...st.jar);
  pad.visible = !!st.pad; if (st.pad) pad.position.set(...st.pad);
}
