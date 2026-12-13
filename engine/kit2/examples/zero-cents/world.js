// Three Stores, Zero Cents — road + car (x 0, carset.js makeRoad) and a street of three shop fronts (x 100, makeStreet).
// Hero prop: one canned-tuna model (same can in every store shot).
import * as THREE from 'three';
import { mat, flat, add } from './engine.js';
import { ctex } from './paint.js';
import { makeRoad, makeStreet } from './carset.js';
const road = makeRoad(0), street = makeStreet(100);
road.dashBox.visible = false;
const label = ctex('tunaLabel', 512, 128, (g, w, h) => {
  g.fillStyle = '#3d7cc9'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 18, w, 10); g.fillRect(0, h - 28, w, 10);
  g.fillStyle = '#ffd84a'; g.font = 'bold 58px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const x of [w * 0.25, w * 0.75]) g.fillText('TUNA', x, h / 2 + 3);
});
const scene = road.group.parent;
function tunaCan(parent) {
  const G = new THREE.Group(); parent.add(G);
  const side = mat('#ffffff', label), lid = mat('#c9ced6');
  add(G, new THREE.CylinderGeometry(0.12, 0.12, 0.1, 28), [side, lid, lid], 0, 0, 0, { ry: -Math.PI / 2 });
  return G;
}
const can = tunaCan(scene);
export const SETS = { road, street };
export function setWorld(st) {
  road.update(st.dist || 0, st.steer || 0, st.bump || 0);
  street.closedSigns.forEach((m) => { m.visible = false; });
  const c = st.can; can.visible = !!c; if (c) { can.position.set(c[0], c[1], c[2]); can.rotation.set(0, c[3] || 0, c[4] || 0); }
}
