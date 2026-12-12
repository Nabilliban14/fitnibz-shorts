// He Heard Kosher and Bought Pickles — Eli's apartment at night (home set, x 0): six kosher-dill jars on the dining
// table, cookie boxes on the kitchen counter, then dinner with Noa's parents (plates, a cookie plate, one open jar).
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { panel } from './props.js';
import { ctex } from './paint.js';

const home = makeHome(0, true), G = home.group, T = 0.77;
const INK = '#2a1630';
// jar texture: pale brine with pickle spears, white label band with KOSHER / DILL facing the camera (mesh ry = PI)
const jarTex = ctex('jarKD', 512, 256, (g, w, h) => {
  g.fillStyle = '#cfe3a8'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) { const x = 8 + i * 32; g.fillStyle = i % 2 ? '#6f9a3a' : '#5d8a2f'; g.beginPath(); g.ellipse(x + 10, h * 0.55, 12, h * 0.42, 0, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; g.fillRect(w * 0.3, h * 0.22, w * 0.4, h * 0.56); g.lineWidth = 6; g.strokeStyle = INK; g.strokeRect(w * 0.3, h * 0.22, w * 0.4, h * 0.56);
  g.fillStyle = '#2f6a2a'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('KOSHER', w / 2, h * 0.4); g.fillStyle = '#c0392b'; g.fillText('DILL', w / 2, h * 0.62);
});
function jar(open = false) {
  const j = new THREE.Group();
  add(j, new THREE.CylinderGeometry(0.068, 0.068, 0.2, 28), mat('#ffffff', jarTex), 0, 0.1, 0, { ry: Math.PI });
  if (!open) add(j, new THREE.CylinderGeometry(0.071, 0.071, 0.035, 28), mat('#e0b43a'), 0, 0.215, 0);
  else for (let i = 0; i < 4; i++) add(j, new THREE.CapsuleGeometry(0.012, 0.09, 4, 8), mat('#6f9a3a'), -0.025 + i * 0.017, 0.22, (i % 2) * 0.012, { rz: (i - 1.5) * 0.12 });
  return j;
}
// six jars in a row on the table (front edge), x -0.5..0.5
export const JARX = [-0.5, -0.3, -0.1, 0.1, 0.3, 0.5], JARZ = 0.22;
const row = new THREE.Group(); G.add(row);
for (const x of JARX) { const j = jar(); j.position.set(x, T, JARZ); row.add(j); }
// dinner: plates at the three seats, cookie plate in the middle, five closed jars at the left end, one open jar by Dad (x 0.55)
const dinner = new THREE.Group(); G.add(dinner); dinner.visible = false;
const plate = (x, z, r = 0.15) => add(dinner, new THREE.CylinderGeometry(r, r * 0.85, 0.02, 28), mat('#ffffff'), x, T + 0.01, z);
for (const x of [-0.55, 0.0, 0.55]) { plate(x, -0.22); add(dinner, new THREE.SphereGeometry(0.06, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f6f1e4'), x - 0.04, T + 0.02, -0.24); for (let i = 0; i < 4; i++) add(dinner, new THREE.CapsuleGeometry(0.01, 0.05, 4, 8), mat('#3f8f4f'), x + 0.04 + 0.022 * (i % 2), T + 0.03, -0.2 + 0.02 * i, { rz: Math.PI / 2, ry: 0.4 }); }
plate(0.0, 0.18, 0.19);
for (const [dx, dz] of [[-0.08, 0.14], [0.06, 0.12], [0.0, 0.24], [-0.07, 0.25], [0.08, 0.24]]) { add(dinner, new THREE.CylinderGeometry(0.042, 0.042, 0.018, 18), mat('#5a3420'), dx, T + 0.03, dz); for (let i = 0; i < 3; i++) add(dinner, new THREE.SphereGeometry(0.008, 6, 4), mat('#f4ecd8'), dx - 0.015 + i * 0.015, T + 0.04, dz + (i % 2 ? 0.01 : -0.01)); }
for (const [x, z] of [[-0.78, -0.05], [-0.64, 0.12], [-0.78, 0.22], [-0.5, 0.28], [-0.66, -0.2]]) { const j = jar(); j.position.set(x, T, z); dinner.add(j); }
export const OPENJAR = [0.8, -0.18];
{ const j = jar(true); j.position.set(OPENJAR[0], T, OPENJAR[1]); dinner.add(j); add(dinner, new THREE.CylinderGeometry(0.071, 0.071, 0.02, 28), mat('#e0b43a'), OPENJAR[0] - 0.02, T + 0.01, OPENJAR[1] + 0.17); }
// cookie boxes on the kitchen counter ("his pantry")
const cfront = flat('#ffffff', panel('cookbox', '#f2a02c', '#7a3b1f', '#f4ecd8', 'COOKIES', '#ffffff', 256, 384));
const cside = mat('#f2a02c');
for (const [x, z, ry] of [[-2.25, -3.0, 0.1], [-2.02, -3.05, -0.08]]) add(G, new THREE.BoxGeometry(0.17, 0.25, 0.07), [cside, cside, mat('#7a3b1f'), cside, cfront, cfront], x, 0.93 + 0.125, z, { ry });
export const SETS = { home };
export function setWorld(st) {
  row.visible = st.jars === 'row';
  dinner.visible = st.jars === 'dinner';
}
