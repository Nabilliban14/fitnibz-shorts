// The Pantry Layoff — day kitchen with a tall pantry (one door hinged at x 3.5), stuffed vs. roomy contents, small protein plate.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { ctex } from './paint.js';
const home = makeHome(0, false), G = home.group, T = 0.77;
// clear the wall shelf / books / poster / plant where the pantry stands
for (const m of G.children) { const p = m.position; if (p.x > 2.0 && p.x < 4.2 && p.z < -2.6) m.visible = false; }
const X0 = 2.1, X1 = 3.5, ZB = -3.4, ZF = -2.85, HT = 2.1;
const wood = mat('#f4f1ea'), inner = mat('#e9dcc6');
box(G, wood, X0, 0, ZB, 0.05, HT, ZF - ZB); box(G, wood, X1 - 0.05, 0, ZB, 0.05, HT, ZF - ZB); box(G, wood, X0, HT - 0.05, ZB, X1 - X0, 0.05, ZF - ZB);
box(G, inner, X0 + 0.05, 0, ZB, X1 - X0 - 0.1, HT, 0.03);
export const SHELVES = [0.05, 0.55, 1.05, 1.55];
for (const y of SHELVES) box(G, wood, X0 + 0.05, y - 0.03, ZB + 0.03, X1 - X0 - 0.1, 0.03, ZF - ZB - 0.05);
// door (hinge at x 3.5, front face)
export const HINGE = [X1, ZF];
const hz = new THREE.Group(); G.add(hz); hz.position.set(X1, 0.02, ZF);
const door = new THREE.Group(); hz.add(door);
box(door, mat('#7fb7a4'), -(X1 - X0), 0, 0, X1 - X0, HT - 0.04, 0.04);
box(door, mat('#a9b2b9'), -(X1 - X0) + 0.08, 0.85, 0.04, 0.035, 0.4, 0.035);
const lab = (key, bg, fg, t1, t2) => ctex(key, 128, 192, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(8, 60, w - 16, 64); g.fillStyle = fg; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText(t1, w / 2, 90); g.font = 'bold 18px sans-serif'; g.fillText(t2, w / 2, 114); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
const chipTex = lab('chipT', '#f2a02c', '#d64545', 'CHIPS', 'FAMILY SIZE'), cookTex = lab('cookT', '#7a3b1f', '#7a3b1f', 'COOKIES', 'FAMILY SIZE');
// one chip-bag model used everywhere (pantry + layoff box)
export function chipBag(parent, x, y, z, ry = 0) {
  const g = new THREE.Group(); parent.add(g); g.position.set(x, y, z); g.rotation.y = ry;
  const m = flat('#ffffff', chipTex), s = mat('#f2a02c');
  add(g, new THREE.BoxGeometry(0.26, 0.38, 0.09), [s, s, s, s, m, m], 0, 0.19, 0);
  for (const yy of [0.005, 0.375]) add(g, new THREE.BoxGeometry(0.27, 0.02, 0.05), mat('#d9861a'), 0, yy, 0);
  return g;
}
const stuffed = new THREE.Group(); G.add(stuffed);
for (let i = 0; i < 4; i++) chipBag(stuffed, X0 + 0.22 + i * 0.3, SHELVES[2], ZB + 0.25);
for (let i = 0; i < 4; i++) { const m = flat('#ffffff', cookTex), s = mat('#7a3b1f'); add(stuffed, new THREE.BoxGeometry(0.24, 0.4, 0.1), [s, s, s, s, m, m], X0 + 0.2 + i * 0.33, SHELVES[1] + 0.2, ZB + 0.25); }
for (let i = 0; i < 5; i++) add(stuffed, new THREE.BoxGeometry(0.22, 0.3, 0.2), mat(['#e8483f', '#f2c14e', '#4f8fd6', '#c39be0', '#56a85e'][i]), X0 + 0.18 + i * 0.25, SHELVES[3] + 0.15, ZB + 0.2);
// party tub (bottom shelf)
const tubTex = ctex('tubT', 1024, 256, (g, w, h) => { g.fillStyle = '#f2a02c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, 70, w, 120); g.fillStyle = '#d64545'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PARTY TUB', w / 2, 132); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 70); g.lineTo(w, 70); g.moveTo(0, 190); g.lineTo(w, 190); g.stroke(); });
export const TUB = [2.8, SHELVES[0], -3.08];
add(stuffed, new THREE.CylinderGeometry(0.26, 0.24, 0.42, 40), [flat('#ffffff', tubTex), mat('#f2a02c'), mat('#f2a02c')], TUB[0], TUB[1] + 0.21, TUB[2], { ry: Math.PI });
add(stuffed, new THREE.CylinderGeometry(0.27, 0.27, 0.04, 32), mat('#d64545'), TUB[0], TUB[1] + 0.44, TUB[2]);
for (const x of [2.3, 3.25]) add(stuffed, new THREE.BoxGeometry(0.26, 0.3, 0.26), mat(x < 3 ? '#e9c46a' : '#c98a4a'), x, SHELVES[0] + 0.15, ZB + 0.2);
// roomy: a few small protein foods
const roomy = new THREE.Group(); G.add(roomy);
const cup = (g, x, y, z, lid) => { add(g, new THREE.CylinderGeometry(0.045, 0.038, 0.08, 16), mat('#ffffff'), x, y + 0.04, z); add(g, new THREE.CylinderGeometry(0.047, 0.047, 0.012, 16), mat(lid), x, y + 0.086, z); };
for (let i = 0; i < 4; i++) cup(roomy, X0 + 0.35 + i * 0.12, SHELVES[2], ZB + 0.25, '#4f8fd6');
for (let i = 0; i < 4; i++) cup(roomy, X0 + 0.35 + i * 0.12, SHELVES[1], ZB + 0.25, '#c39be0');
box(roomy, mat('#e9dcc6'), X0 + 0.85, SHELVES[1], ZB + 0.15, 0.3, 0.07, 0.14); for (let i = 0; i < 6; i++) add(roomy, new THREE.SphereGeometry(0.022, 10, 6), mat('#f4ead8'), X0 + 0.89 + 0.044 * i, SHELVES[1] + 0.085, ZB + 0.22);
box(roomy, mat('#56a85e'), X0 + 0.9, SHELVES[2], ZB + 0.15, 0.18, 0.24, 0.1);
// small protein plate on the dining table
const plate = new THREE.Group(); G.add(plate); plate.visible = false;
add(plate, new THREE.CylinderGeometry(0.12, 0.1, 0.018, 28), mat('#ffffff'), 0, T + 0.009, -0.2);
cup(plate, -0.03, T + 0.018, -0.2, '#4f8fd6');
add(plate, new THREE.SphereGeometry(0.03, 14, 10), mat('#fbfaf4'), 0.06, T + 0.045, -0.18, {});
const tinyPlate = new THREE.Group(); G.add(tinyPlate); tinyPlate.visible = false;
add(tinyPlate, new THREE.CylinderGeometry(0.12, 0.1, 0.018, 28), mat('#ffffff'), 0, T + 0.009, -0.2);
for (let i = 0; i < 3; i++) add(tinyPlate, new THREE.SphereGeometry(0.02, 8, 6), mat('#e8833a'), -0.03 + 0.03 * i, T + 0.03, -0.2);
// layoff box on the counter with three chip bags
export const LBOX = [-2.6, 0.93, -2.96];
const lbox = new THREE.Group(); G.add(lbox); lbox.visible = false;
box(lbox, mat('#c98a4a'), LBOX[0] - 0.45, LBOX[1], LBOX[2] - 0.15, 0.9, 0.2, 0.36);
for (let i = 0; i < 3; i++) chipBag(lbox, LBOX[0] - 0.27 + i * 0.27, LBOX[1] + 0.02, LBOX[2], 0);
export const SETS = { home };
export function setWorld(st) {
  home.update(st);
  door.rotation.y = st.door || 0;
  stuffed.visible = !st.roomy; roomy.visible = !!st.roomy;
  plate.visible = st.plate === 'protein'; tinyPlate.visible = st.plate === 'tiny'; lbox.visible = !!st.layoff;
}
