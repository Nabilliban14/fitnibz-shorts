// The Auntie Eyebrow Test — family dinner (home, day) with a dessert spread on the table.
import * as THREE from 'three';
import { mat, add, box } from './engine.js';
import { makeHome } from './sets.js';

const home = makeHome(0, false), G = home.group, T = 0.77;
const grp = (name) => { const g = new THREE.Group(); G.add(g); home.food[name] = g; g.visible = false; return g; };
// dinner (before dessert): rice + stew plates for the family
{ const g = grp('dinner');
  for (const [x, z] of [[-0.55, -0.2], [0.0, 0.1], [0.5, -0.15]]) { add(g, new THREE.CylinderGeometry(0.15, 0.13, 0.02, 26), mat('#ffffff'), x, T + 0.01, z); add(g, new THREE.SphereGeometry(0.07, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f6f1e4'), x - 0.04, T + 0.02, z); add(g, new THREE.SphereGeometry(0.055, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#b8642e'), x + 0.06, T + 0.02, z + 0.02); }
  add(g, new THREE.CylinderGeometry(0.05, 0.05, 0.18, 16), mat('#e8833a'), 0.3, T + 0.09, -0.3); }
// dessert spread: baklava tray, dates bowl, halal gummies bag
{ const g = grp('dessert');
  box(g, mat('#c9ccd2'), -0.5, T, -0.3, 0.34, 0.02, 0.24);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) add(g, new THREE.BoxGeometry(0.07, 0.03, 0.07), mat(i + j === 2 ? '#e9b96a' : '#d9a05a'), -0.42 + i * 0.09, T + 0.035, -0.24 + j * 0.1, { ry: Math.PI / 4 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) add(g, new THREE.SphereGeometry(0.012, 6, 4), mat('#7cc36a'), -0.42 + i * 0.09, T + 0.055, -0.24 + j * 0.1);
  add(g, new THREE.SphereGeometry(0.11, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#e9dcc6'), 0.05, T + 0.1, -0.1);
  for (let i = 0; i < 7; i++) add(g, new THREE.CapsuleGeometry(0.018, 0.04, 4, 8), mat('#6b3a1f'), 0.05 + 0.05 * Math.cos(i * 0.9) * (i % 2 ? 1 : 0.4), T + 0.1, -0.1 + 0.05 * Math.sin(i * 0.9) * (i % 2 ? 1 : 0.4), { rz: Math.PI / 2, ry: i });
  box(g, mat('#f06ea9'), 0.32, T, -0.05, 0.16, 0.2, 0.05); box(g, mat('#ffd24a'), 0.3, T + 0.08, -0.06, 0.2, 0.05, 0.09); }
export const SETS = { home };
export function setWorld(st) { home.update(st); }
