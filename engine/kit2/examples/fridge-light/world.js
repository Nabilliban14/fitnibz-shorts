// The Freezer Light Tells All — night kitchen (home set) with a top-freezer that opens on a lit compartment
// (the freezer light lives on its floor), cookie-dough pints, a bowl at the dining table, a light high-protein pint.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { pint, pose } from './props.js';

const home = makeHome(0, true), G = home.group;
// fridge body x 0.9..1.8, z -3.4..-2.65, top y 2.0. Freezer door covers y 1.43..1.98, hinge on the right (x 1.8).
const hinge = new THREE.Group(); G.add(hinge); hinge.position.set(1.8, 0, -2.65);
const door = new THREE.Group(); hinge.add(door);
box(door, mat('#eef2f4'), -0.9, 1.43, 0, 0.9, 0.55, 0.07);
box(door, mat('#a9b2b9'), -0.84, 1.48, 0.07, 0.04, 0.4, 0.04);                    // handle (proud of the door face)
box(door, mat('#d6dde2'), -0.84, 1.5, -0.035, 0.78, 0.4, 0.035, 0, { cast: false }); // inner liner (visible when open)
// seam strip under the freezer door so the two compartments read
box(G, mat('#c4ccd2'), 0.9, 1.405, -2.65, 0.9, 0.02, 0.035, 0, { cast: false });

// compartment interior (only while open): lit back panel 3 cm proud of the fridge face, side walls, ceiling, floor, frost
const cav = new THREE.Group(); G.add(cav); cav.visible = false;
const glow = flat('#fff3cf');
box(cav, glow, 0.93, 1.45, -2.62, 0.84, 0.5, 0.01, 0, { cast: false, recv: false });
box(cav, mat('#e6f2f8'), 0.91, 1.43, -2.62, 0.03, 0.55, 0.2, 0, { cast: false });   // left wall
box(cav, mat('#e6f2f8'), 1.76, 1.43, -2.62, 0.03, 0.55, 0.2, 0, { cast: false });   // right wall
box(cav, mat('#f4fbff'), 0.91, 1.95, -2.62, 0.88, 0.03, 0.2, 0, { cast: false });   // ceiling
box(cav, mat('#dff0f7'), 0.91, 1.43, -2.62, 0.88, 0.03, 0.2, 0, { cast: false });   // floor (top y 1.46)
for (let i = 0; i < 9; i++) add(cav, new THREE.SphereGeometry(0.025 + (i % 3) * 0.008, 10, 8), flat('#ffffff'), 0.96 + i * 0.095, 1.94, -2.5 + (i % 2) * 0.04); // frost lumps on the ceiling edge
export const FLOOR = 1.46;
// pints in the compartment: cookie dough (left) and later a light pint (right)
const cd1 = pint('cdough'); cav.add(cd1); cd1.position.set(1.05, FLOOR, -2.53); cd1.scale.setScalar(1.25);
const cd2 = pint('cdough'); cav.add(cd2); cd2.position.set(1.2, FLOOR, -2.56); cd2.scale.setScalar(1.25);
const lite = pint('lite'); cav.add(lite); lite.position.set(1.52, FLOOR, -2.55); lite.scale.setScalar(1.25);

// dining table props (table top y 0.77): a bowl of scoops, pints beside it
const T = 0.77;
const bowl = new THREE.Group(); G.add(bowl);
add(bowl, new THREE.SphereGeometry(0.09, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#ffffff'), 0, 0.09, 0);
add(bowl, new THREE.CylinderGeometry(0.088, 0.088, 0.012, 24), mat('#f4ecd8'), 0, 0.088, 0);
for (const [dx, dz, c] of [[-0.03, 0.0, '#f4ecd8'], [0.035, 0.01, '#f4ecd8'], [0.0, -0.03, '#e9dcc0']]) add(bowl, new THREE.SphereGeometry(0.042, 14, 10), mat(c), dx, 0.105, dz);
for (const [dx, dz] of [[-0.02, 0.03], [0.04, -0.01], [0.01, 0.0]]) add(bowl, new THREE.SphereGeometry(0.011, 8, 6), mat('#6b3e22'), dx, 0.14, dz + 0.02);
const tp1 = pint('cdough'), tp2 = pint('cdough'), tp3 = pint('cdough');
for (const p of [tp1, tp2, tp3]) { G.add(p); p.scale.setScalar(1.2); }
// pint held in Dana's off hand (Wednesday) — placed per frame by the story
const held = pint('cdough'); G.add(held); held.scale.setScalar(1.15);
held.children[1].visible = false; // lid off

export const SETS = { home };
export function setWorld(st) {
  home.update(st);
  const a = st.door || 0;
  hinge.position.z = -2.65 + (st.doorZ || 0);
  door.rotation.y = a; cav.visible = a > 0.25 || !!st.cav;
  glow.color.set(st.dim ? '#8a86a0' : '#fff3cf');
  cd1.visible = cd2.visible = !st.noDough; lite.visible = !!st.lite;
  pose(bowl, st.bowl ? [0.12, T, -0.28] : null);
  pose(tp1, st.tPints >= 1 ? [0.38, T, -0.34] : null);
  pose(tp2, st.tPints >= 2 ? [0.52, T, -0.3] : null);
  pose(tp3, st.tPints >= 3 ? [0.45, T, -0.18] : null, { rz: Math.PI / 2 });
  pose(held, st.held || null);
}
