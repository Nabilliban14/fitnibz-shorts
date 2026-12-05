import * as THREE from 'three';
import { mat, add, box } from './engine.js';
import { makeHome } from './sets.js';
const home = makeHome(100, true);
// pasta sauce jar + juice carton on the counter (local coords)
const G = home.group;
export const JAR = [-2.35, 0.93, -3.0];
add(G, new THREE.CylinderGeometry(0.075, 0.075, 0.2, 20), mat('#d64545'), JAR[0], JAR[1] + 0.1, JAR[2]);
add(G, new THREE.CylinderGeometry(0.068, 0.068, 0.05, 20), mat('#e9c46a'), JAR[0], JAR[1] + 0.225, JAR[2]);
add(G, new THREE.CylinderGeometry(0.077, 0.077, 0.07, 20), mat('#f4f1ea'), JAR[0], JAR[1] + 0.1, JAR[2]);
box(G, mat('#f7a23a'), -2.7, 0.93, -3.12, 0.12, 0.26, 0.1);
box(G, mat('#c0392b'), -2.06, 0.93, -3.1, 0.16, 0.05, 0.09);
export const SETS = { home };
export function setWorld(st) { home.update(st); }
