// The Great Rodrigo (Dec 21, cutting) — NEW set: a small comedy-club stage (x 0).
// Stage platform x -2.6..2.6, z -3.1..-1.1, top 0.45, red curtain backdrop (pleats 4+ cm in front of the back wall at z -3.3),
// a magic table (x 0.95, z -2.25, top 1.25 above the floor) with a top hat, a mic stand (x -0.75, z -1.55), two stage lamps.
// Audience floor z -1.1..5 with small round tables and empty chairs facing the stage (-z); Mom at the front-left table.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const STAGE = 0.45;
box(G, mat('#ffffff', P.wood('#5a3b2a', '#3a2418', 'clubfl')), -6, -0.1, -4, 12, 0.1, 10, 1.4, { cast: false });
box(G, mat('#ffffff', P.plaster('#2e2236', 'clubw')), -6, 0, -3.5, 12, 4, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#33263d', 'clubw2')), -6.2, 0, -3.5, 0.2, 4, 10, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#33263d', 'clubw2')), 6, 0, -3.5, 0.2, 4, 10, 2.5, { cast: false });
const brick = ctex('clubBrick', 256, 256, (g, w, h) => { g.fillStyle = '#6b3a2e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#3a2018'; g.lineWidth = 4; for (let r = 0; r < 8; r++) { const y = r * 32; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (r % 2) * 32; x < w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } } });
box(G, mat('#ffffff', brick), -6, 0, 5.0, 12, 4, 0.2, 1.6, { cast: false });                 // back wall of the room (seen in the reverse)
// stage
box(G, mat('#ffffff', P.wood('#3a2418', '#24140c', 'clubst')), -2.6, 0, -3.3, 5.2, STAGE, 2.2, 1.2);
box(G, mat('#1b1b22'), -2.6, 0.05, -1.13, 5.2, 0.35, 0.04, 0, { cast: false });                 // stage front skirt (4 cm proud)
// curtain pleats (cylinders well in front of the wall)
for (let i = 0; i < 26; i++) add(G, new THREE.CylinderGeometry(0.12, 0.12, 3.5, 10), mat(i % 2 ? '#8e1f3a' : '#a8243f'), -3.0 + i * 0.24, STAGE + 1.75, -3.15);
box(G, mat('#c9a14a'), -3.1, STAGE + 3.25, -3.05, 6.2, 0.25, 0.06);                            // gold valance
// star backdrop sign (cut-out stars 6 cm in front of the curtain pleats)
for (const [x, y, s] of [[-1.6, 2.6, 0.18], [1.7, 2.8, 0.22], [-0.9, 3.1, 0.12], [1.1, 3.25, 0.12]]) add(G, new THREE.CircleGeometry(s, 5), flat('#f2c14e'), x, y, -2.96, { cast: false, recv: false, rz: Math.PI / 2 });
// magic table + top hat
export const HAT = [0.95, STAGE + 0.8, -2.25];
add(G, new THREE.CylinderGeometry(0.28, 0.28, 0.04, 24), mat('#1b1b22'), HAT[0], STAGE + 0.78, HAT[2]);
add(G, new THREE.CylinderGeometry(0.03, 0.05, 0.76, 10), mat('#c9a14a'), HAT[0], STAGE + 0.38, HAT[2]);
add(G, new THREE.CylinderGeometry(0.2, 0.22, 0.03, 20), mat('#c9a14a'), HAT[0], STAGE + 0.015, HAT[2]);
const drape = add(G, new THREE.CylinderGeometry(0.29, 0.3, 0.22, 24, 1, true), mat('#a8243f', null, { side: THREE.DoubleSide }), HAT[0], STAGE + 0.68, HAT[2]);
add(G, new THREE.CylinderGeometry(0.16, 0.16, 0.02, 24), mat('#111114'), HAT[0], HAT[1] + 0.02, HAT[2]);           // brim (upside down hat)
add(G, new THREE.CylinderGeometry(0.11, 0.11, 0.2, 24, 1, true), mat('#111114', null, { side: THREE.DoubleSide }), HAT[0], HAT[1] + 0.12, HAT[2]);
add(G, new THREE.CylinderGeometry(0.105, 0.105, 0.01, 24), mat('#3a1e3a'), HAT[0], HAT[1] + 0.2, HAT[2]);
// mic stand
add(G, new THREE.CylinderGeometry(0.012, 0.012, 1.45, 8), mat('#2b2e36'), -0.75, STAGE + 0.72, -1.55);
add(G, new THREE.CylinderGeometry(0.16, 0.18, 0.025, 18), mat('#2b2e36'), -0.75, STAGE + 0.012, -1.55);
add(G, new THREE.SphereGeometry(0.04, 12, 10), mat('#4a4f5c'), -0.75, STAGE + 1.48, -1.55);
// stage lamps on the floor at the stage front
for (const x of [-2.2, 2.2]) { add(G, new THREE.CylinderGeometry(0.1, 0.14, 0.2, 14), mat('#1b1b22'), x, 0.1, -0.8, { rx: 0.6 }); add(G, new THREE.CircleGeometry(0.09, 14), flat('#fff1b8'), x, 0.17, -0.71, { cast: false, recv: false, rx: -0.95 }); }
// audience tables + empty chairs (seat 0.45, front edge facing the stage at zF, backrest on +z side)
export const SEATH = 0.45;
const TW = mat('#2a1d22'), CH = mat('#7a2f3a');
function chair(x, zF) { box(G, CH, x - 0.2, 0.41, zF, 0.4, 0.04, 0.4); box(G, CH, x - 0.2, 0.45, zF + 0.38, 0.4, 0.45, 0.04); for (const [dx, dz] of [[-0.18, 0.02], [0.16, 0.02], [-0.18, 0.36], [0.16, 0.36]]) box(G, mat('#1b1b22'), x + dx, 0, zF + dz, 0.025, 0.41, 0.025); }
export const TABLES = [[-0.7, 0.2], [0.9, 0.4], [-2.0, 1.4], [0.1, 1.9], [2.1, 1.6], [-1.1, 3.0], [1.2, 3.2]];
for (const [x, z] of TABLES) {
  add(G, new THREE.CylinderGeometry(0.32, 0.32, 0.03, 22), TW, x, 0.72, z); add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.7, 8), TW, x, 0.36, z); add(G, new THREE.CylinderGeometry(0.18, 0.2, 0.02, 16), TW, x, 0.01, z);
  add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.06, 10), mat('#c9a14a'), x, 0.765, z); add(G, new THREE.ConeGeometry(0.015, 0.04, 8), flat('#ffcf4a'), x, 0.815, z, { cast: false });
  chair(x - 0.35, z + 0.12); chair(x + 0.35, z + 0.12);
}
export const MOM = [TABLES[0][0] - 0.35, TABLES[0][1] + 0.12 - 0.02];
const club = { group: G, light: { dir: [0.1, 0.8, 0.6], tgt: [0, 0.4, -1.8], lit: [1.38, 1.22, 1.1], shade: [0.4, 0.3, 0.5], lift: [0.03, 0.02, 0.05], bg: '#1d1424', sat: 1.06, tint: '#fff0e6' } };
export const SETS = { club };
export function setWorld() {}
