// Marcus Got Lost in H-E-B — one long grocery aisle at x 0; the hanging aisle sign changes per shot (candles, pet food, produce, cereal).
import * as THREE from 'three';
import { flat, add } from './engine.js';
import { makeAisle } from './sets.js';
import { ctex } from './paint.js';
const aisle = makeAisle(0), cart = aisle.cart;
const signTex = (t, c) => ctex('sg' + t + c, 512, 160, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillText(t, w / 2, 102); });
const signParts = aisle.group.children.filter((m) => Math.abs(m.position.z + 6) < 0.01 && m.position.y > 2.8 && m.position.y < 3.3);
let signMesh; const signM = flat('#ffffff', signTex('SNACKS  ·  7', '#2a9d8f'));
signMesh = add(aisle.group, new THREE.PlaneGeometry(1.4, 0.44), signM, 0, 2.85, -5.95, { cast: false, recv: false });
let cur = '';
export const SETS = { aisle };
export function setWorld(st) {
  const c = st.cartPos || [0.6, 3.5]; cart.position.set(c[0], 0, c[1]); cart.rotation.y = st.cartRy ?? Math.PI;
  signMesh.visible = !st.hideSign; for (const m of signParts) m.visible = !st.hideSign;
  const s = st.sign || 'SNACKS  ·  7', col = st.signCol || '#2a9d8f';
  if (s + col !== cur) { cur = s + col; signM.map = signTex(s, col); signM.needsUpdate = true; }
}
