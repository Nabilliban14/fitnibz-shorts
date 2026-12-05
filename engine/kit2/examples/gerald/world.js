// Priya and Gerald — day kitchen (x 0) + night kitchen (x 100), each with Gerald the kombucha jar on the counter.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';

const day = makeHome(0, false), night = makeHome(100, true);
export const JAR = [-2.45, 0.93, -2.95];
function jar(G) {
  const g = new THREE.Group(); G.add(g); g.position.set(...JAR);
  add(g, new THREE.CylinderGeometry(0.14, 0.14, 0.3, 28), mat('#f0b860'), 0, 0.15, 0);       // tea
  add(g, new THREE.CylinderGeometry(0.15, 0.15, 0.02, 28), mat('#f6f3ec'), 0, 0.31, 0);       // cloth cover
  add(g, new THREE.TorusGeometry(0.145, 0.008, 6, 28), mat('#e8483f'), 0, 0.295, 0, { rx: Math.PI / 2 }); // band
  return g;
}
jar(day.group); jar(night.group);
// grocery haul on the counter (day, after the list is done)
const haul = new THREE.Group(); day.group.add(haul); haul.visible = false;
add(haul, new THREE.CylinderGeometry(0.05, 0.05, 0.2, 16), mat('#ffffff'), 0.05, 0.93 + 0.1, -2.95);
add(haul, new THREE.CylinderGeometry(0.06, 0.06, 0.12, 16), mat('#e8483f'), 0.2, 0.93 + 0.06, -2.9);
add(haul, new THREE.CylinderGeometry(0.045, 0.04, 0.08, 16), mat('#ffffff'), 0.33, 0.93 + 0.04, -2.88);
export const SETS = { day, night };
export function setWorld(st) { day.update(st); night.update(st); haul.visible = !!st.haul; }
