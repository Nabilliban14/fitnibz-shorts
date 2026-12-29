// She Bakes When She's Nervous (Dec 30) — night kitchen (makeHome) + an oven under the counter, a tray of chocolate chip cookies
// (counter or held in oven mitts), a mixing bowl with a 3D spoon (held while stirring). No 3D text props: all text is overlay.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
const night = makeHome(0, true);
const G = night.group;
export const TEXTPROPS = [];
// ---- oven under the counter (x -1.08..-0.42), every layer >=3 cm in front of the one behind it
box(G, mat('#2b2e36'), -1.08, 0.1, -2.8, 0.66, 0.76, 0.05);
const glow = new THREE.MeshBasicMaterial({ color: '#ffb347' });
add(G, new THREE.BoxGeometry(0.46, 0.28, 0.03), glow, -0.75, 0.46, -2.735);
box(G, mat('#cfd6dc'), -0.98, 0.7, -2.70, 0.46, 0.035, 0.03);
for (const x of [-0.98, -0.55]) box(G, mat('#cfd6dc'), x, 0.7, -2.75, 0.03, 0.035, 0.05);
// burners on the counter top
for (const [x, z] of [[-0.92, -3.2], [-0.6, -3.2]]) add(G, new THREE.CylinderGeometry(0.08, 0.08, 0.02, 20), mat('#2b2e36'), x, 0.94, z);
// ---- cookie tray: 3 x 4 cookies on a metal sheet; cookies hidden by count (st.eaten)
const tray = new THREE.Group(); scene.add(tray);
add(tray, new THREE.BoxGeometry(0.46, 0.02, 0.32), mat('#b9c2c9'), 0, 0.01, 0);
const cookies = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
  const ck = new THREE.Group(); tray.add(ck); ck.position.set(-0.165 + c * 0.11, 0.028, 0.1 - r * 0.1);
  add(ck, new THREE.CylinderGeometry(0.043, 0.046, 0.018, 20), mat('#d9a05a'), 0, 0, 0);
  for (const [a, b] of [[-0.018, -0.01], [0.015, 0.012], [0.004, -0.02], [-0.006, 0.02], [0.022, -0.006]]) add(ck, new THREE.SphereGeometry(0.008, 8, 6), mat('#4a2a18'), a, 0.009, b);
  cookies.push(ck);
}
export const TRAY = [-1.45, 0.93, -3.05];
// oven mitts (red), placed over the hands while the tray is carried
const mitts = [0, 1].map(() => { const m = new THREE.Group(); scene.add(m); add(m, new THREE.BoxGeometry(0.1, 0.13, 0.06), mat('#e8483f'), 0, 0, 0); add(m, new THREE.BoxGeometry(0.104, 0.03, 0.064), mat('#ffffff'), 0, -0.07, 0); return m; });
// ---- mixing bowl + wooden spoon (from the stress-bakes kitchen)
const bowl = new THREE.Group(); scene.add(bowl);
add(bowl, new THREE.CylinderGeometry(0.13, 0.08, 0.11, 24), mat('#4f8fd6'), 0, 0.055, 0);
add(bowl, new THREE.CylinderGeometry(0.12, 0.12, 0.01, 24), mat('#d9b07a'), 0, 0.105, 0);
const spoonPivot = new THREE.Group(); bowl.add(spoonPivot);
add(spoonPivot, new THREE.CylinderGeometry(0.008, 0.008, 0.2, 8), mat('#c98a4a'), 0.04, 0.17, 0, { rz: -0.3 });
add(spoonPivot, new THREE.SphereGeometry(0.014, 10, 8), mat('#c98a4a'), 0.0696, 0.2655, 0);
// open Quest-style wrapper (cute drawn: navy pouch, gold band, torn top), held in Andre's left hand in the 'has one' shot
const wrap = new THREE.Group(); scene.add(wrap); wrap.rotation.z = -0.25;
add(wrap, new THREE.BoxGeometry(0.11, 0.15, 0.02), mat('#3b3f52'), 0, 0, 0);
add(wrap, new THREE.BoxGeometry(0.114, 0.035, 0.024), mat('#d9a05a'), 0, 0.01, 0);
add(wrap, new THREE.BoxGeometry(0.1, 0.02, 0.022), mat('#9aa0b5'), 0, 0.085, 0);
add(wrap, new THREE.CylinderGeometry(0.04, 0.04, 0.012, 16), mat('#7a4a2f'), 0, 0.1, 0, { rx: Math.PI / 2 });
export const SETS = { night };
export function setWorld(st) {
  night.update(st);
  tray.position.set(...(st.trayAt || TRAY)); tray.visible = st.tray !== false;
  cookies.forEach((m, i) => { m.visible = i >= (st.eaten || 0); });
  glow.color.set(st.ovenOn ? '#ffb347' : '#3a3f4a');
  mitts.forEach((m, i) => { const p = st.mitts?.[i]; m.visible = !!p; if (p) m.position.set(...p); });
  wrap.visible = !!st.wrapper; if (st.wrapper) wrap.position.set(...st.wrapper);
  bowl.visible = !!st.bowl; if (st.bowl) bowl.position.set(...st.bowl); spoonPivot.rotation.y = st.stirA || 0;
}
