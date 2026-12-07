// Ray's Cereal — world: home (day) + hero props (frosted box, ZERO box, cereal bowl).
import * as THREE from 'three';
import { scene } from './engine.js';
import { makeHome } from './sets.js';
import { cerealBox, cerealBowl, pose } from './props.js';
const home = makeHome(0, false);
export const T = 0.77;
const boxA = cerealBox('frosted'), boxB = cerealBox('zero'), bowl = cerealBowl();
scene.add(boxA, boxB, bowl);
export const SETS = { home };
export function setWorld(st) {
  home.update(st);
  pose(boxA, st.boxA?.p, st.boxA); pose(boxB, st.boxB?.p, st.boxB);
  bowl.visible = !!st.bowl; if (st.bowl) { bowl.position.set(st.bowl[0], T, st.bowl[1]); bowl.mound(st.mound ?? 0.3); }
}
