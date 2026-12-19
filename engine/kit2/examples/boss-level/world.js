// Twelve-Hour Shift: Boss Level — hospital floor (new): nurses' station (counter, monitor, chair, NURSES' STATION sign,
// wall clock at 4:00 = hour nine of a 7 AM shift), hallway handrail + patient-room door, a vending machine (enemy), and a
// row of staff lockers with one open locker (shelf inside). Props: candy bar that slides out of the dispenser flap,
// a 4-pack box of David Bars (hero, one look), a big pink donut box (boss).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
export const WALLZ = -2.4;            // back wall front face
export const CTR = { x0: -3.4, x1: -0.9, z0: -1.5, z1: -1.0, top: 1.05 }; // nurses' station counter
export const VEND = { x: 0.6, z: -2.0, front: -1.6 }; // vending machine centre x, body centre z, front face z
export const LOCK = { x0: 2.0, w: 0.46, z0: -2.4, d: 0.45, h: 1.9, open: 2, shelf: 1.28 }; // lockers; index 2 is open
export const LOCKX = LOCK.x0 + LOCK.open * LOCK.w + LOCK.w / 2; // centre x of the open locker
const G = new THREE.Group(); scene.add(G);
// floor, walls, ceiling
box(G, mat('#ffffff', P.tiles('#e8efe9', '#c9d6cf', 3)), -5.2, -0.1, -2.6, 10.4, 0.1, 9, 1.2, { cast: false });
box(G, mat('#ffffff', P.plaster('#d9eee6', 'hosp')), -5.2, 0, -2.6, 10.4, 3.0, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#cfe6dc', 'hosp2')), -5.4, 0, -2.6, 0.2, 3.0, 9, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#cfe6dc', 'hosp3')), 5.2, 0, -2.6, 0.2, 3.0, 9, 2.5, { cast: false });
box(G, mat('#f6f3ec'), -5.2, 3.0, -2.6, 10.4, 0.1, 9, 0, { cast: false });
for (const x of [-2.6, 0.4, 3.0]) box(G, flat('#fffbe8'), x - 0.6, 2.92, -1.2, 1.2, 0.06, 0.4, 0, { cast: false });
// wall base stripe (a real step: 4 cm proud of the wall) + handrail on brackets (between station and vending machine)
box(G, mat('#7fb8a6'), -5.2, 0, WALLZ, 10.4, 0.14, 0.04, 0, { cast: false });
// patient-room door (far left, recessed frame proud of the wall)
box(G, mat('#8fb9d6'), -4.9, 0, WALLZ, 1.0, 2.15, 0.05);
box(G, mat('#e9edf1'), -4.98, 0, WALLZ, 0.08, 2.23, 0.09); box(G, mat('#e9edf1'), -3.9, 0, WALLZ, 0.08, 2.23, 0.09); box(G, mat('#e9edf1'), -4.98, 2.15, WALLZ, 1.16, 0.08, 0.09);
box(G, flat('#cfe9f7'), -4.55, 1.35, WALLZ + 0.05, 0.3, 0.5, 0.03, 0, { cast: false });
box(G, mat('#d8dde3'), -4.1, 1.0, WALLZ + 0.05, 0.12, 0.04, 0.06);
// ---- nurses' station ----
const ctrTex = ctex('ctrfront', 512, 128, (g, w, h) => { g.fillStyle = '#e9e2d0'; g.fillRect(0, 0, w, h); g.fillStyle = '#7fb8a6'; g.fillRect(0, 0, w, 18); g.fillStyle = '#c9bfa6'; for (let x = 0; x < w; x += 128) g.fillRect(x, 18, 4, h); });
box(G, mat('#ffffff', ctrTex), CTR.x0, 0, CTR.z0, CTR.x1 - CTR.x0, CTR.top - 0.05, CTR.z1 - CTR.z0);
box(G, mat('#ffffff', P.wood('#d9b98a', '#8a6a4a', 'ctrtop')), CTR.x0 - 0.03, CTR.top - 0.05, CTR.z0 - 0.05, CTR.x1 - CTR.x0 + 0.06, 0.05, CTR.z1 - CTR.z0 + 0.1);
// monitor + keyboard + pen cup on the counter (left end, clear of the box drop zone)
box(G, mat('#2b2e36'), -3.25, CTR.top, -1.42, 0.5, 0.36, 0.04); box(G, flat('#ffffff', P.monitorScreen()), -3.22, CTR.top + 0.03, -1.37, 0.44, 0.3, 0.01, 0, { cast: false });
box(G, mat('#2b2e36'), -3.05, CTR.top, -1.47, 0.08, 0.04, 0.06);
cyl(G, 0.04, 0.04, 0.11, '#4f8fd6', -1.15, CTR.top, -1.3); for (const dx of [-0.015, 0.015]) cyl(G, 0.006, 0.006, 0.12, dx > 0 ? '#e8483f' : '#2a1630', -1.15 + dx, CTR.top + 0.05, -1.3);
// office chair behind the counter
cyl(G, 0.03, 0.03, 0.45, '#3b3f52', -2.0, 0, -1.95); box(G, mat('#3b3f52'), -2.22, 0.45, -2.17, 0.44, 0.07, 0.44); box(G, mat('#3b3f52'), -2.22, 0.52, -2.21, 0.44, 0.48, 0.06);
// sign + clock on the wall above the station (≥3 cm proud of the wall)
const signT = ctex('nsign', 512, 96, (g, w, h) => { g.fillStyle = '#2a9d8f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = 'bold 52px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("NURSES' STATION", w / 2, h / 2 + 2); });
box(G, flat('#ffffff', signT), -3.0, 2.42, WALLZ, 1.3, 0.25, 0.05, 0, { cast: false });
add(G, new THREE.CylinderGeometry(0.24, 0.24, 0.05, 28), mat('#ffffff', P.clockFace(0.25, 45)  /* face texture maps rotated +90° on the cylinder cap: this reads 4:00 */), -2.15, 1.95, WALLZ + 0.04, { rx: Math.PI / 2, cast: false });
// ---- vending machine ----
export const vend = new THREE.Group(); G.add(vend); vend.position.set(VEND.x, 0, VEND.z);
box(vend, mat('#4f6fd6'), -0.5, 0, -0.4, 1.0, 1.95, 0.8);
const snacks = ctex('vendglass2', 256, 384, (g, w, h) => { g.fillStyle = '#26324a'; g.fillRect(0, 0, w, h); for (let r = 0; r < 5; r++) { g.fillStyle = '#c9ced6'; g.fillRect(0, 60 + r * 70, w, 6); for (let i = 0; i < 5; i++) { g.fillStyle = ['#f2c14e', '#e8483f', '#7a3b1f', '#56a85e', '#f06ea9', '#d9a05a'][(i + r * 2) % 6]; g.fillRect(12 + i * 48, 16 + r * 70, 36, 44); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fillRect(16 + i * 48, 22 + r * 70, 10, 6); } } g.fillStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(90, 0); g.lineTo(10, h); g.lineTo(-50, h); g.fill(); });
add(vend, new THREE.PlaneGeometry(0.66, 1.3), flat('#ffffff', snacks), -0.12, 1.15, 0.43, { cast: false });
const headT = ctex('vendhead', 256, 64, (g, w, h) => { g.fillStyle = '#ffd84a'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1630'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SNACKS', w / 2, h / 2 + 2); });
const headM = flat('#ffffff', headT);
box(vend, headM, -0.42, 1.8, 0.4, 0.84, 0.11, 0.05, 0, { cast: false });
box(vend, mat('#3b3f52'), 0.24, 0.9, 0.4, 0.2, 0.7, 0.05);
for (let i = 0; i < 9; i++) box(vend, mat('#e9edf1'), 0.27 + (i % 3) * 0.05, 1.3 - Math.floor(i / 3) * 0.06, 0.45, 0.035, 0.035, 0.02, 0, { cast: false });
box(vend, mat('#1d2230'), -0.42, 0.18, 0.4, 0.6, 0.22, 0.05);       // dispenser flap opening
box(vend, mat('#9aa3ad'), -0.44, 0.12, 0.4, 0.64, 0.06, 0.16);      // tray ledge the candy bar lands on
// candy bar (one look everywhere): brown wrapper, red band
export const candy = new THREE.Group(); vend.add(candy);
const candyT = ctex('candybar', 256, 64, (g, w, h) => { g.fillStyle = '#7a3b1f'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.fillRect(70, 0, 116, h); g.fillStyle = '#ffffff'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CANDY', w / 2, h / 2 + 2); });
add(candy, new THREE.BoxGeometry(0.3, 0.045, 0.09), [mat('#7a3b1f'), mat('#7a3b1f'), mat('#ffffff', candyT), mat('#7a3b1f'), mat('#ffffff', candyT), mat('#7a3b1f')], 0, 0, 0);
// ---- lockers ----
const doorT = ctex('lockdoor', 128, 512, (g, w, h) => { g.fillStyle = '#5b7fa8'; g.fillRect(0, 0, w, h); g.fillStyle = '#3f5f86'; for (let i = 0; i < 5; i++) g.fillRect(24, 30 + i * 16, 80, 7); for (let i = 0; i < 5; i++) g.fillRect(24, h - 110 + i * 16, 80, 7); g.fillStyle = '#d8dde3'; g.fillRect(96, h * 0.5 - 30, 14, 60); });
for (let i = 0; i < 4; i++) {
  const x = LOCK.x0 + i * LOCK.w;
  if (i === LOCK.open) {
    const c = '#5b7fa8';
    box(G, mat(c), x, 0, LOCK.z0, 0.02, LOCK.h, LOCK.d); box(G, mat(c), x + LOCK.w - 0.02, 0, LOCK.z0, 0.02, LOCK.h, LOCK.d);
    box(G, mat('#3f5f86'), x, 0, LOCK.z0, LOCK.w, LOCK.h, 0.02); box(G, mat(c), x, LOCK.h - 0.02, LOCK.z0, LOCK.w, 0.02, LOCK.d); box(G, mat(c), x, 0, LOCK.z0, LOCK.w, 0.1, LOCK.d);
    box(G, mat('#d8dde3'), x + 0.02, LOCK.shelf - 0.02, LOCK.z0 + 0.02, LOCK.w - 0.04, 0.02, LOCK.d - 0.04);
    // a hanging jacket hook + a water bottle on the shelf (left side, clear of the box spot)
    box(G, mat('#9aa3ad'), x + LOCK.w / 2 - 0.02, 1.62, LOCK.z0 + 0.02, 0.04, 0.04, 0.06);
    cyl(G, 0.035, 0.035, 0.2, '#e8483f', x + 0.09, LOCK.shelf, LOCK.z0 + 0.18);
    // door open ~110°, hinged on the left edge, sits out in front of the locker to the left
    const door = new THREE.Group(); G.add(door); door.position.set(x, 0, LOCK.z0 + LOCK.d); door.rotation.y = -1.9;
    box(door, mat('#ffffff', doorT), 0, 0.03, -0.02, LOCK.w - 0.01, LOCK.h - 0.06, 0.02);
  } else {
    box(G, mat('#5b7fa8'), x + 0.005, 0, LOCK.z0, LOCK.w - 0.01, LOCK.h, LOCK.d);
    box(G, flat('#ffffff', doorT), x + 0.03, 0.06, LOCK.z0 + LOCK.d, LOCK.w - 0.06, LOCK.h - 0.12, 0.03, 0, { cast: false });
  }
}
box(G, mat('#3f5f86'), LOCK.x0, LOCK.h, LOCK.z0, LOCK.w * 4, 0.04, LOCK.d + 0.02);
// plant + poster on the right wall end
cyl(G, 0.2, 0.16, 0.38, '#c4673f', 4.6, 0, -2.05); for (let i = 0; i < 7; i++) sph(G, 0.2, i % 2 ? '#3f8f4f' : '#56a85e', 4.6 + 0.17 * Math.cos(i * 0.9), 0.6 + 0.12 * (i % 3), -2.05 + 0.17 * Math.sin(i * 0.9));
box(G, mat('#ffffff', P.poster('#7fb8a6', '#f2c14e', '#ffffff')), 1.35, 1.45, WALLZ, 0.5, 0.66, 0.04, 0, { cast: false });
// ---- hero box: David Bar 4-pack ----
const davT = ctex('davidpack', 512, 192, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#1d2230'; g.fillRect(0, 0, w, 44); g.fillRect(0, h - 30, w, 30); g.fillStyle = '#1d2230'; g.font = 'bold 76px sans-serif'; g.textAlign = 'center'; g.fillText('DAVID', w / 2, 122); g.fillStyle = '#e8483f'; g.font = 'bold 30px sans-serif'; g.fillText('28G PROTEIN · 4 BARS', w / 2, 160); });
export const david = new THREE.Group(); G.add(david);
add(david, new THREE.BoxGeometry(0.3, 0.12, 0.09), [mat('#f4f1ea'), mat('#f4f1ea'), mat('#1d2230'), mat('#1d2230'), flat('#ffffff', davT), flat('#ffffff', davT)], 0, 0, 0);
// ---- boss: big pink donut box (lid closed, window on top showing donuts) ----
const dTop = ctex('donuttop', 512, 384, (g, w, h) => { g.fillStyle = '#f6a9c0'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6ea'; g.fillRect(40, 40, w - 80, h - 80);
  const cols = ['#f06ea9', '#7a3b1f', '#ffd84a', '#c39be0'];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 100 + c * 104, y = 98 + r * 94; g.fillStyle = '#d9a05a'; g.beginPath(); g.arc(x, y, 42, 0, 7); g.fill(); g.fillStyle = cols[(r + c) % 4]; g.beginPath(); g.arc(x, y, 34, 0, 7); g.fill(); g.fillStyle = '#fff6ea'; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); }
  g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(40, 40, w - 80, h - 80); });
export const dbox = new THREE.Group(); G.add(dbox);
const dboxMesh = add(dbox, new THREE.BoxGeometry(0.56, 0.1, 0.42), [mat('#ffffff', P.boxPrint()), mat('#ffffff', P.boxPrint()), mat('#ffffff', dTop), mat('#f6a9c0'), mat('#ffffff', P.boxPrint()), mat('#ffffff', P.boxPrint())], 0, 0, 0);
const LH = { dir: [-0.25, 0.9, 0.55], tgt: [0, 0, -1.5], lit: [1.42, 1.4, 1.36], shade: [0.66, 0.72, 0.84], lift: [0.04, 0.05, 0.06], bg: '#d9eee6', sat: 1.06, tint: '#ffffff' };
export const SETS = { hosp: { group: G, light: LH } };
export function setWorld(st, f) {
  vend.position.set(VEND.x + (st.vshake || 0), 0, VEND.z);
  headM.color.set(st.vdim ? '#6b6f78' : '#ffffff');
  const c = st.candy; candy.visible = !!c; if (c) candy.position.set(c[0], c[1], c[2]);
  const d = st.david; david.visible = !!d; if (d) { david.position.set(d[0], d[1], d[2]); david.rotation.set(0, d[3] || 0, 0); }
  const b = st.dbox; dbox.visible = !!b; if (b) dbox.position.set(b[0], b[1], b[2]);
  // while dad lifts it onto the counter the box stays drawn in front of him (it crosses his card plane)
  dboxMesh.renderOrder = st.dboxFront ? 10 : 0; for (const m of dboxMesh.material) m.depthTest = !st.dboxFront;
}
