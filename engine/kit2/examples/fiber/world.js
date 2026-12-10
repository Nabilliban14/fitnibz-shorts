// Rina's Cereal Has One Gram — day kitchen: dining table with a cereal bowl, cereal boxes, a flour sack on the counter.
import * as THREE from 'three';
import { scene, mat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { cerealBox, cerealBowl, pose } from './props.js';
const home = makeHome(0, false);
export const T = 0.77;
const mallow = cerealBox('mallow'), bran = cerealBox('bran'), kashi = cerealBox('kashi'), flour = cerealBox('flour');
flour.scale.set(1.15, 1.0, 1.6);
const bowlM = cerealBowl('#f8bbd0'), bowlB = cerealBowl('#c9a36a'), bowlK = cerealBowl('#6b3e22');
scene.add(mallow, bran, kashi, flour, bowlM, bowlB, bowlK);
export const SETS = { home };
export function setWorld(st) {
  home.update(st);
  pose(mallow, st.mallow?.p, st.mallow); pose(bran, st.bran?.p, st.bran); pose(kashi, st.kashi?.p, st.kashi); pose(flour, st.flour?.p, st.flour);
  for (const [b, k] of [[bowlM, 'M'], [bowlB, 'B'], [bowlK, 'K']]) { const on = st.bowl && st.bowlKind === k; b.visible = !!on; if (on) { b.position.set(st.bowl[0], T, st.bowl[1]); b.mound(st.mound ?? 0.3); } }
}
