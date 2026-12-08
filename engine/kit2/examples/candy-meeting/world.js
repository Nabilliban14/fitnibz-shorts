// The 3 PM Candy Bar Meeting — home (day): Maya works at the dining table with a laptop; wall clock at 3:00.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import * as P from './paint.js';
const home = makeHome(0, false);
export const T = 0.77;
const G = home.group;
// laptop on the table, to Maya's right (screen faces her, so its back faces the camera)
const lap = new THREE.Group(); G.add(lap); lap.position.set(-0.36, T, -0.3);
add(lap, new THREE.BoxGeometry(0.34, 0.018, 0.24), mat('#9aa3ad'), 0, 0.009, 0);
{ const scr = new THREE.Group(); lap.add(scr); scr.position.set(0, 0.018, 0.12); scr.rotation.x = 0.25;
  add(scr, new THREE.BoxGeometry(0.34, 0.23, 0.014), mat('#b9c2c9'), 0, 0.115, 0);
  add(scr, new THREE.PlaneGeometry(0.31, 0.2), flat('#ffffff', P.monitorScreen()), 0, 0.115, -0.009, { ry: Math.PI, cast: false, recv: false });
  add(scr, new THREE.CircleGeometry(0.02, 16), mat('#f4f7f9'), 0, 0.12, 0.0085, { cast: false }); }
// mug next to the laptop
add(G, new THREE.CylinderGeometry(0.04, 0.036, 0.09, 16), mat('#2a9d8f'), -0.62, T + 0.045, -0.15);
// wall clock at 3:00 between the window and the fridge (face 4 cm in front of the wall)
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.04, 32), mat('#2a1630'), 0.45, 2.15, -3.37, { rx: Math.PI / 2 });
add(G, new THREE.CircleGeometry(0.18, 32), flat('#ffffff', P.clockFace(3, 0)), 0.45, 2.15, -3.32, { cast: false, recv: false });
export const CLOCK = [0.45, 2.15, -3.35];
export const SETS = { home };
export function setWorld(st) { home.update(st); }
