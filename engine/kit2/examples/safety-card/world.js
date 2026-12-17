// Please Review the Safety Card — park picnic (new set, x 0): lawn, wooden picnic table (top 0.76 m, x -1..1, z -1.6..-0.8)
// with a red-check tablecloth and two benches (front bench z -0.55..-0.25), potato-salad bowl, deviled-egg platter,
// a jar of real mayo (movable: it is picked up, scanned and read), big shade tree, far trees + a neighbour's blanket,
// a SAFETY CARD (movable, held by Aunt Rita). Characters stand on the lawn in front of the front bench (z ≥ 0.1).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 22), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
box(G, mat('#ffffff', P.plaster('#86c96a', 'parkgrass')), -40, -0.12, -60, 80, 0.1, 90, 4, { cast: false });
box(G, mat('#ffffff', P.tiles('#d9c9a3', '#c4b38c', 2)), -40, -0.08, -7.5, 80, 0.05, 1.6, 1.5, { cast: false }); // park path
// shade tree (left) + far trees + hills
cyl(G, 0.22, 0.3, 2.4, '#7a4a2f', -2.6, 0, -2.6); for (let k = 0; k < 9; k++) sph(G, 0.9, k % 2 ? '#3f8f4f' : '#56a85e', -2.6 + 0.8 * Math.cos(k * 0.8), 2.7 + 0.35 * (k % 3), -2.6 + 0.6 * Math.sin(k * 0.8));
for (let i = 0; i < 12; i++) { const x = -18 + i * 3.3; cyl(G, 0.12, 0.16, 1.6, '#7a4a2f', x, 0, -11 - (i % 2)); for (let k = 0; k < 5; k++) sph(G, 0.65, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.45 * Math.cos(k * 1.2), 1.9 + 0.25 * (k % 2), -11 - (i % 2) + 0.4 * Math.sin(k * 1.2)); }
for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(12 + (i % 3) * 4, 20, 12), mat(i % 2 ? '#7cc36a' : '#68b25a'), -45 + i * 15, -7, -48, { cast: false });
box(G, mat('#4f8fd6'), 3.0, -0.04, -6.0, 2.0, 0.03, 1.5, 0, { cast: false }); // neighbour's blanket
// picnic table + benches
const wood = mat('#ffffff', P.wood('#b97a4a', '#6a4528', 'ptable'));
box(G, wood, -1.0, 0.72, -1.6, 2.0, 0.04, 0.8);
const cloth = ctex('gingham', 256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(214,69,69,0.55)'; for (let i = 0; i < 8; i++) { g.fillRect(i * 32, 0, 16, h); g.fillRect(0, i * 32, w, 16); } });
box(G, mat('#ffffff', cloth), -1.08, 0.76, -1.68, 2.16, 0.015, 0.96, 0.5, { cast: false });
for (const z of [-1.7, -0.7]) for (const x of [-0.85, 0.85]) box(G, mat('#8a5a3a'), x - 0.04, 0, z - 0.04, 0.08, 0.72, 0.08);
for (const z0 of [-2.15, -0.55]) { box(G, wood, -1.0, 0.41, z0, 2.0, 0.04, 0.3); for (const x of [-0.8, 0.8]) box(G, mat('#8a5a3a'), x - 0.04, 0, z0 + 0.11, 0.08, 0.41, 0.08); }
export const TOP = 0.775;
// potato salad bowl
export const BOWL = [-0.42, -1.12];
cyl(G, 0.16, 0.11, 0.1, '#ffffff', BOWL[0], TOP, BOWL[1]);
for (let i = 0; i < 14; i++) add(G, new THREE.BoxGeometry(0.045, 0.04, 0.045), mat(i % 3 ? '#f2dc8a' : '#e9c46a'), BOWL[0] + 0.09 * Math.cos(i * 1.9) * ((i % 3) / 2 + 0.3), TOP + 0.105, BOWL[1] + 0.09 * Math.sin(i * 1.9) * ((i % 3) / 2 + 0.3), { ry: i, cast: false });
for (let i = 0; i < 5; i++) sph(G, 0.012, '#56a85e', BOWL[0] + 0.06 * Math.cos(i * 2.4), TOP + 0.13, BOWL[1] + 0.06 * Math.sin(i * 2.4));
// deviled egg platter
export const EGGS = [0.22, -1.15];
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.015, 26), mat('#f4f6f8'), EGGS[0], TOP + 0.008, EGGS[1], { cast: false });
for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = EGGS[0] + 0.12 * Math.cos(a), z = EGGS[1] + 0.12 * Math.sin(a);
  const e = add(G, new THREE.SphereGeometry(0.04, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#fbfaf3'), x, TOP + 0.016, z, { ry: a }); e.scale.set(1.4, 0.8, 1);
  sph(G, 0.022, '#f2c14e', x, TOP + 0.04, z); }
// mayo jar (movable) + safety card (movable)
const jarT = ctex('mayojar', 256, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f6fb3'; g.fillRect(0, 22, w, 84); g.fillStyle = '#ffffff'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.fillText('MAYO', w / 2, 80); });
export const JAR0 = [0.62, TOP, -1.0];
const jar = new THREE.Group(); G.add(jar);
add(jar, new THREE.CylinderGeometry(0.06, 0.06, 0.13, 22), mat('#ffffff', jarT), 0, 0.065, 0);
add(jar, new THREE.CylinderGeometry(0.062, 0.062, 0.03, 22), mat('#2f6fb3'), 0, 0.145, 0);
const jar2T = ctex('pbmayo', 256, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#56a85e'; g.fillRect(0, 22, w, 84); g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('PLANT BASED', w / 2, 76); });
const jar2 = new THREE.Group(); G.add(jar2); jar2.position.set(-0.08, TOP, -1.0);
add(jar2, new THREE.CylinderGeometry(0.06, 0.06, 0.13, 22), mat('#ffffff', jar2T), 0, 0.065, 0);
add(jar2, new THREE.CylinderGeometry(0.062, 0.062, 0.03, 22), mat('#56a85e'), 0, 0.145, 0);
const cardT = ctex('safetycard', 384, 512, (g, w, h) => { g.fillStyle = '#fff7dd'; g.fillRect(0, 0, w, h); g.fillStyle = '#d64545'; g.fillRect(0, 0, w, 96); g.fillStyle = '#ffffff'; g.font = 'bold 46px sans-serif'; g.textAlign = 'center'; g.fillText('SAFETY CARD', w / 2, 64);
  const egg = (x, y) => { g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(x, y, 40, 52, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#2a1630'; g.stroke(); g.strokeStyle = '#d64545'; g.lineWidth = 12; g.beginPath(); g.arc(x, y, 66, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - 46, y - 46); g.lineTo(x + 46, y + 46); g.stroke(); };
  egg(w / 2, 210); g.fillStyle = '#2a1630'; g.font = 'bold 40px sans-serif'; g.fillText('AVA: NO EGGS', w / 2, 340); g.font = 'bold 30px sans-serif'; g.fillText('check every label', w / 2, 400); g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); });
const card = add(G, new THREE.PlaneGeometry(0.3, 0.4), flat('#ffffff', cardT), 0, 0, 0, { cast: false });
const L = { dir: [-0.45, 0.85, 0.55], tgt: [0, 0, -1], lit: [1.44, 1.42, 1.36], shade: [0.58, 0.62, 0.84], lift: [0.03, 0.035, 0.06], bg: '#9ed4f2', sat: 1.08, tint: '#ffffff' };
export const SETS = { park: { group: G, light: L } };
export function setWorld(st) {
  const j = st.jar || JAR0; jar.position.set(j[0], j[1], j[2]); jar.rotation.set(0, 0, j[3] || 0);
  jar.visible = !st.newJar; jar2.visible = !!st.newJar;
  card.visible = !!st.card; if (st.card) card.position.set(...st.card);
}
