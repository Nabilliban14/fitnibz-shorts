// Marcus Is Eating Air — home (day): Marcus at the table; airy cereal box + bowl, extra empty bowls, protein granola pouch.
import * as THREE from 'three';
import { scene, mat, flat, add } from './engine.js';
import { makeHome } from './sets.js';
import { cerealBox, cerealBowl, panel, pose } from './props.js';
import { backOut, clamp01 } from './kit.js';
const home = makeHome(0, false);
export const T = 0.77;
const box = cerealBox('frosted'), bowl = cerealBowl(), gbowl = cerealBowl('#b9773e');
const empties = [cerealBowl(), cerealBowl()];
const pouch = new THREE.Group();
{ const front = flat('#ffffff', panel('pgran', '#2a1630', '#e9c46a', '#f4ecd8', '17g', '#2a1630'));
  add(pouch, new THREE.BoxGeometry(0.2, 0.28, 0.07), [mat('#2a1630'), mat('#2a1630'), mat('#e9c46a'), mat('#2a1630'), front, front], 0, 0.14, 0);
  add(pouch, new THREE.BoxGeometry(0.2, 0.02, 0.03), mat('#e9c46a'), 0, 0.29, 0); }
const rest = new THREE.Group(); rest.position.set(-0.3, T, -0.1);
add(rest, new THREE.BoxGeometry(0.2, 0.006, 0.14), mat('#ffffff'), 0, 0.003, 0);
add(rest, new THREE.CylinderGeometry(0.008, 0.008, 0.15, 10), mat('#c9ccd2'), 0.02, 0.014, 0, { rz: Math.PI / 2 });
{ const h = add(rest, new THREE.SphereGeometry(0.028, 14, 8), mat('#c9ccd2'), -0.075, 0.014, 0); h.scale.set(1.2, 0.35, 0.9); }
scene.add(box, bowl, gbowl, pouch, rest, ...empties);
export const SETS = { home };
export function setWorld(st, f) {
  home.update(st);
  pose(box, st.box?.p, st.box); rest.visible = !!st.restSpoon; pose(pouch, st.pouch?.p, st.pouch);
  for (const [b, s] of [[bowl, st.bowl], [gbowl, st.gbowl]]) { b.visible = !!s; if (s) { b.position.set(s[0], T, s[1]); b.mound(s[2] ?? 0.3); } }
  empties.forEach((b, i) => { const t0 = st.empties?.[i]; b.visible = t0 !== undefined && f >= t0; if (!b.visible) return; const k = Math.max(0.01, backOut(clamp01((f - t0) / 7), 2)); b.position.set(-0.3, T + 0.06 * i, -0.15); b.scale.set(k, k, k); b.mound(0.02); });
}
