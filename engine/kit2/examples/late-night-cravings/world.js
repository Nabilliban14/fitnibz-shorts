// Late Night Cravings — two sets. RADIO STUDIO (new, x 60): foam-panel back wall (z -2.6), ON AIR light box, wall clock at 10,
// DJ desk (x -0.9..0.9, z -1.0..-0.4, top 0.86) with console + mic on a boom; the DJ stands behind it (z -1.3).
// SNACK AISLE (x 0): the kit2 aisle (shelves at x ±1.1, "SNACKS · 7" sign) with a gap on the left shelf where Tasha's
// family-size cookie box lives (it is picked up / put back), copied here so the gap can be cut.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex, clockFace } from './paint.js';
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
// ---------------- radio studio ----------------
export const SX = 60;
const S = new THREE.Group(); S.position.set(SX, 0, 0); scene.add(S);
box(S, mat('#ffffff', P.carpet('#3b3f5a')), -6, -0.1, -5, 12, 0.1, 10, 1.2, { cast: false });
box(S, mat('#ffffff', P.plaster('#5a4a7a', 'radwall')), -6, 0, -2.8, 12, 3.2, 0.2, 2.5, { cast: false });
for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { if (j > 1 && i > 2 && i < 6) continue; box(S, mat((i + j) % 2 ? '#3d3355' : '#4a3f66'), -2.7 + i * 0.6, 0.6 + j * 0.6, -2.6, 0.54, 0.54, 0.06); }
const airT = ctex('onair', 512, 160, (g, w, h) => { g.fillStyle = '#e8483f'; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 30); g.fill(); g.lineWidth = 12; g.strokeStyle = '#2a1630'; g.stroke(); g.fillStyle = '#ffffff'; g.font = 'bold 96px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ON AIR', w / 2, h / 2 + 6); });
box(S, mat('#2a2c33'), -0.62, 2.05, -2.6, 1.24, 0.42, 0.1);
const airPlane = add(S, new THREE.PlaneGeometry(1.14, 0.36), flat('#ffffff', airT), 0, 2.26, -2.46, { cast: false });
box(S, mat('#f4f1ea'), 1.55, 1.85, -2.52, 0.5, 0.5, 0.05);
add(S, new THREE.PlaneGeometry(0.44, 0.44), flat('#ffffff', clockFace(10, 2)), 1.8, 2.1, -2.43, { cast: false });
// desk + console
box(S, mat('#ffffff', P.wood('#4a3322', '#2a1a10', 'raddesk')), -0.9, 0, -1.0, 1.8, 0.82, 0.6);
box(S, mat('#2a2c33'), -0.95, 0.82, -1.05, 1.9, 0.04, 0.7);
const consT = ctex('console', 512, 192, (g, w, h) => { g.fillStyle = '#1d2230'; g.fillRect(0, 0, w, h); for (let i = 0; i < 12; i++) { g.fillStyle = '#3b3f52'; g.fillRect(16 + i * 41, 20, 10, 120); g.fillStyle = ['#ffd84a', '#56a85e', '#e8483f'][i % 3]; g.fillRect(9 + i * 41, 40 + (i * 37) % 80, 24, 16); } g.fillStyle = '#56a85e'; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc(21 + i * 41, 168, 7, 0, 7); g.fill(); } });
add(S, new THREE.BoxGeometry(0.9, 0.05, 0.36), [mat('#2a2c33'), mat('#2a2c33'), mat('#ffffff', consT), mat('#2a2c33'), mat('#2a2c33'), mat('#2a2c33')], 0.25, 0.885, -0.72, { rx: 0.12 });
export const BTN = [-0.32, 0.9, -0.95]; // the big talk button (back of the desk, by the DJ)
cyl(S, 0.06, 0.06, 0.04, '#e8483f', BTN[0], 0.86, BTN[2]);
// desk mic on a short stand (left of the DJ's face, never across it)
export const MIC = [-0.42, 1.38, -0.88];
cyl(S, 0.08, 0.08, 0.02, '#3b3f52', MIC[0], 0.86, MIC[2]); cyl(S, 0.012, 0.012, MIC[1] - 0.86 - 0.06, '#3b3f52', MIC[0], 0.88, MIC[2]);
add(S, new THREE.CapsuleGeometry(0.045, 0.1, 6, 12), mat('#2a2c33'), MIC[0], MIC[1], MIC[2], { rz: -0.25 });
box(S, mat('#c9ccd2'), 0.45, 0.86, -0.98, 0.4, 0.06, 0.3);
export const rec = add(S, new THREE.CylinderGeometry(0.14, 0.14, 0.012, 28), mat('#1a1b22'), 0.65, 0.93, -0.83);
add(S, new THREE.CylinderGeometry(0.05, 0.05, 0.014, 18), mat('#e8483f'), 0.65, 0.93, -0.83);
// lamp + plant
cyl(S, 0.2, 0.16, 0.36, '#c4673f', -2.2, 0, -2.2); for (let i = 0; i < 6; i++) add(S, new THREE.SphereGeometry(0.18, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -2.2 + 0.15 * Math.cos(i), 0.55 + 0.1 * (i % 3), -2.2 + 0.15 * Math.sin(i));
const LS = { dir: [-0.4, 0.85, 0.5], tgt: [0, 0, -1], lit: [1.3, 1.2, 1.3], shade: [0.48, 0.44, 0.72], lift: [0.03, 0.03, 0.07], bg: '#3d3355', sat: 1.06, tint: '#f2ecff' };
// ---------------- snack aisle ----------------
const A = new THREE.Group(); scene.add(A);
box(A, mat('#ffffff', P.tiles('#ece7dc', '#c9c0ae', 4)), -6, -0.1, -12, 12, 0.1, 20, 2.4, { cast: false });
box(A, mat('#f6f3ec'), -6, 3.4, -12, 12, 0.1, 20, 0, { cast: false });
box(A, mat('#ffffff', P.plaster('#dfe9e2', 'aw2')), -6, 0, -12.2, 12, 3.4, 0.2, 2.5, { cast: false });
for (const z of [-9, -5, -1, 3]) box(A, flat('#fffbea'), -0.5, 3.36, z, 1.0, 0.03, 1.6, 0, { cast: false });
const product = (c1, c2, v) => ctex('prd' + c1 + c2 + v, 128, 160, (g, w, h) => { g.fillStyle = c1; g.fillRect(0, 0, w, h); g.fillStyle = c2; g.fillRect(0, h * 0.32, w, h * 0.22); g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(w / 2, h * 0.72, w * 0.26, h * 0.12, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(20,12,24,0.8)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
const cols = [['#e8483f', '#ffd24a'], ['#4f8fd6', '#ffffff'], ['#f2a02c', '#7a3b1f'], ['#56a85e', '#ffffff'], ['#f06ea9', '#ffd24a'], ['#c39be0', '#2a1630'], ['#f2c14e', '#d17a22'], ['#2a9d8f', '#f2c14e'], ['#7a3b1f', '#f2c14e'], ['#ffffff', '#e8483f']];
export const GAP = { r: 2, i: 20 };
for (const sd of [-1, 1]) {
  box(A, mat('#dfe4e8'), sd < 0 ? -1.78 : 1.72, 0, -11, 0.06, 2.25, 16);
  box(A, mat('#c9d1d6'), sd < 0 ? -1.75 : 1.1, 0, -11, 0.65, 0.12, 16);
  for (let r = 0; r < 4; r++) {
    const y = 0.15 + r * 0.52;
    box(A, mat('#b9c2c9'), sd < 0 ? -1.75 : 1.1, y, -11, 0.65, 0.04, 16);
    for (let i = 0; i < 40; i++) {
      if (sd < 0 && r === GAP.r && i === GAP.i) continue;
      const z = -10.8 + i * 0.4, [c1, c2] = cols[(i * 3 + r * 7 + (sd > 0 ? 5 : 0)) % cols.length], hh = 0.26 + ((i + r) % 3) * 0.05;
      box(A, mat('#ffffff', product(c1, c2, (i + r) % 3)), sd < 0 ? -1.42 : 1.14, y + 0.04, z - 0.15, 0.28, hh, 0.3);
    }
  }
}
const sign = ctex('aisleSign7', 512, 160, (g, w, h) => { g.fillStyle = '#2a9d8f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillText('SNACKS  ·  7', w / 2, 102); });
const signG = new THREE.Group(); A.add(signG);
add(signG, new THREE.PlaneGeometry(1.4, 0.44), flat('#ffffff', sign), 0, 2.85, -6, { cast: false, recv: false });
add(signG, new THREE.CylinderGeometry(0.008, 0.008, 0.4, 6), mat('#4a4f5c'), -0.6, 3.17, -6.02); add(signG, new THREE.CylinderGeometry(0.008, 0.008, 0.4, 6), mat('#4a4f5c'), 0.6, 3.17, -6.02);
// FIT_OR_HIDE: the aisle sign shows only when it is wholly in frame (a half-cut sign reads as a mistake)
const tmpCam = new THREE.PerspectiveCamera(46, 1080 / 1920, 0.05, 200);
const signFits = (c) => { tmpCam.fov = c.fov; tmpCam.position.copy(c.pos); tmpCam.up.set(0, 1, 0); tmpCam.lookAt(c.look); tmpCam.updateProjectionMatrix(); tmpCam.updateMatrixWorld();
  return [[-0.72, 2.6], [0.72, 2.6], [-0.72, 3.1], [0.72, 3.1]].every(([x, y]) => { const v = new THREE.Vector3(x, y, -6).project(tmpCam); return Math.abs(v.x) < 0.97 && Math.abs(v.y) < 0.97 && v.z < 1; }); };
// the family-size cookie box (movable); its spot = the gap
export const BOX0 = [-1.28, 0.15 + GAP.r * 0.52 + 0.04, -10.8 + GAP.i * 0.4];
const ckT = ctex('famcookie', 256, 320, (g, w, h) => { g.fillStyle = '#2f6fb3'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('FAMILY', w / 2, 60); g.fillText('SIZE', w / 2, 104);
  g.fillStyle = '#d9a05a'; g.beginPath(); g.arc(w / 2, 200, 66, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#2a1630'; g.stroke(); g.fillStyle = '#6b3e22'; for (const [x, y] of [[-24, -18], [20, -24], [26, 16], [-14, 26], [0, 0]]) { g.beginPath(); g.arc(w / 2 + x, 200 + y, 9, 0, 7); g.fill(); }
  g.fillStyle = '#ffd84a'; g.font = 'bold 30px sans-serif'; g.fillText('COOKIES', w / 2, 300); g.lineWidth = 10; g.strokeStyle = '#2a1630'; g.strokeRect(5, 5, w - 10, h - 10); });
export const ckbox = new THREE.Group(); A.add(ckbox);
add(ckbox, new THREE.BoxGeometry(0.26, 0.34, 0.26), [mat('#ffffff', ckT), mat('#2f6fb3'), mat('#2f6fb3'), mat('#2f6fb3'), mat('#ffffff', ckT), mat('#2f6fb3')], 0, 0.17, 0);
const LA = { dir: [-0.35, 0.9, 0.4], tgt: [0, 0, -2], lit: [1.36, 1.36, 1.34], shade: [0.56, 0.58, 0.8], lift: [0.03, 0.035, 0.06], bg: '#dfe9e2', sat: 1.04, tint: '#ffffff' };
export const SETS = { studio: { group: S, light: LS }, aisle: { group: A, light: LA } };
export function setWorld(st, f) {
  const b = st.ckbox || BOX0; ckbox.position.set(b[0], b[1], b[2]); ckbox.rotation.set(0, b[3] || 0, b[4] || 0);
  airPlane.material.color.set(st.airOn === false ? '#776666' : '#ffffff');
  rec.rotation.y = st.spin ? f * 0.4 : 0;
  if (st.cam && st.set === 'aisle') signG.visible = signFits(st.cam);
}
