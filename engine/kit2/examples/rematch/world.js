// Loser Cleans the Mini Fridge — college dorm room (dorm.js, x 0). Hero props: rice-cake bag (held), mini fridge door.
import * as THREE from 'three';
import { scene } from './engine.js';
import { makeDorm, makeFridge, ricePack, FRIDGE } from './dorm.js';
const dorm = makeDorm(0);
const fr = makeFridge(dorm);
const held = ricePack(); scene.add(held);
export { FRIDGE };
export const SETS = {
  dorm: { group: dorm, light: { dir: [-0.5, 0.8, 0.55], tgt: [0, 0, -1.5], lit: [1.38, 1.3, 1.22], shade: [0.6, 0.6, 0.82], lift: [0.03, 0.035, 0.06], bg: '#cfe0f2', sat: 1.06, tint: '#ffffff' } },
};
export function setWorld(st) {
  const a = st.fridge || 0; fr.door.rotation.y = a * 1.45; fr.inside.visible = a > 0.05;
  held.visible = !!st.pack; if (st.pack) { held.position.set(st.pack[0], st.pack[1], st.pack[2]); held.rotation.set(0, 0, st.packRz || 0); }
}
