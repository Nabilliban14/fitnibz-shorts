// His Snack Bars Are on a Diet — gym at x 0 (bench, rack, mirror), snack aisle at x 100; 3D bar boxes and loose bars.
import * as THREE from 'three';
import { scene, mat, flat, add } from './engine.js';
import { makeGym, makeAisle } from './sets.js';
import { panel } from './props.js';
const gym = makeGym(0), aisle = makeAisle(100);
const signParts = aisle.group.children.filter((m) => Math.abs(m.position.z + 6) < 0.01 && m.position.y > 2.8 && m.position.y < 3.3);
// snack-bar box (centred, front faces +z): green "70 CAL" box and dark Clif-style box
const barBox = (key, base, band, badge, word) => { const g = new THREE.Group(); scene.add(g); const fr = flat('#ffffff', panel(key, base, band, badge, word, '#ffffff', 384, 256));
  add(g, new THREE.BoxGeometry(0.22, 0.14, 0.05), [mat(base), mat(base), mat(band), mat(base), fr, fr], 0, 0, 0); return g; };
export const box70 = barBox('box70', '#7cc36a', '#ffffff', '#f2c14e', '70 CAL'), box280 = barBox('box280', '#3b3f52', '#e8833a', '#f2c14e', '20g');
// single wrapped bars (same size): 70-cal (green) and 280-cal (dark)
const bar = (base, band) => { const g = new THREE.Group(); scene.add(g); add(g, new THREE.BoxGeometry(0.045, 0.14, 0.018), mat(base), 0, 0, 0); add(g, new THREE.BoxGeometry(0.047, 0.035, 0.02), mat(band), 0, 0.01, 0); return g; };
export const barA = bar('#7cc36a', '#ffffff'), barB = bar('#3b3f52', '#e8833a');
export const SETS = { gym, aisle };
const pose = (o, p, rz = 0) => { o.visible = !!p; if (p) { o.position.set(...p); o.rotation.set(0, 0, rz); } };
export function setWorld(st) {
  pose(box70, st.box70); pose(box280, st.box280); pose(barA, st.barA, st.barArz || 0); pose(barB, st.barB, st.barBrz || 0);
  for (const m of signParts) m.visible = !st.hideSign;
}
