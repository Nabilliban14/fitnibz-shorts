// Namaste, DiGiorno (Jan 2, 2027, cutting, Type B) — two sets.
// 'studio' (adapted from examples/hot-yoga, now a calm daylight studio; no HOT YOGA sign): warm wood floor, back wall face z -3 with three
// windows, a SATURDAY CLASSES board (9 · 11 · 1 · 3) on the back wall right of the windows, plants, rolled-mat rack. Lucia's mat at the front
// (x 0, z -0.6), two students' mats behind (x ±1.15, z -1.55).
// 'back' (new): the studio's small back room, group at x +30. Counter along the back wall (front face z -0.9, top 0.92), microwave on the right
// of the counter (x 0.55), upper cabinets, a small window, a wall clock at 10:15, a kettle + mugs, a studio tote on a hook.
// Movable: st.mw {open 0..1, on} (microwave door + light), st.plate {p, ry, kind: 'dg'|'vp', cut: 0|1} (pizza on a plate; cut = one wedge gone),
// st.boxes {dg, vp} visibility of the two boxes on the counter.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const INK = '#2a1630';
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);

// ================= studio =================
const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.wood('#d9a066', '#b07a45', 'yfloor')), -3, -0.1, -3, 6, 0.1, 9, 1.0, { cast: false });
box(G, mat('#ffffff', P.plaster('#f3dcc6', 'ywallc')), -3, 0, -3.2, 6, 3.2, 0.2, 2.5, { cast: false });   // back wall face z -3
for (const x of [-3.2, 3]) box(G, mat('#ffffff', P.plaster('#ecd0b6', 'ywallc2')), x, 0, -3.2, 0.2, 3.2, 9, 2.5, { cast: false });
box(G, mat('#efe3d4'), -3, 3.1, -3.2, 6, 0.1, 9, 0, { cast: false });
for (const x of [-1.9, -0.55, 0.8]) { box(G, mat('#f4f1ea'), x - 0.5, 0.9, -3.0, 1.0, 1.75, 0.06, 0, { cast: false }); add(G, new THREE.PlaneGeometry(0.86, 1.6), flat('#ffffff', P.cityDay()), x, 1.775, -2.9, { cast: false, recv: false }); box(G, mat('#f4f1ea'), x - 0.02, 0.9, -2.89, 0.04, 1.75, 0.03, 0, { cast: false }); }
// SATURDAY CLASSES board (right of the windows, 5 cm proud of the wall)
const boardT = ctex('satClasses', 360, 440, (g, w, h) => { g.fillStyle = '#2f4a3f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c49a6c'; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 40px "Arial Black", Arial'; g.fillText('SATURDAY', w / 2, 64); g.fillText('CLASSES', w / 2, 110);
  g.font = 'bold 44px Arial'; g.fillStyle = '#ffe9a8'; ['9:00', '11:00', '1:00', '3:00'].forEach((t, i) => g.fillText(t, w / 2, 180 + i * 64));
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(60, 140); g.lineTo(w - 60, 140); g.stroke(); });
const BOARD = { x: 1.8, y: 1.75, z: -2.95, w: 0.62, h: 0.76 };
const board = reg('classes board', 'studio', add(G, new THREE.BoxGeometry(BOARD.w, BOARD.h, 0.03), [mat('#c49a6c'), mat('#c49a6c'), mat('#c49a6c'), mat('#c49a6c'), flat('#ffffff', boardT), mat('#c49a6c')], BOARD.x, BOARD.y, BOARD.z, { cast: false }));
for (const [x, z] of [[-2.6, -2.6], [2.6, -2.3]]) { cyl(G, 0.18, 0.14, 0.38, '#c4673f', x, 0, z); for (let k = 0; k < 7; k++) sph(G, 0.17, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.14 * Math.cos(k * 0.9), 0.55 + 0.12 * (k % 3), z + 0.14 * Math.sin(k * 0.9)); }
box(G, mat('#a77b52'), -2.95, 0, -1.6, 0.5, 0.9, 1.0); for (let i = 0; i < 4; i++) add(G, new THREE.CylinderGeometry(0.07, 0.07, 0.6, 14), mat(['#c39be0', '#2a9d8f', '#f06ea9', '#f2c14e'][i]), -2.7, 0.98, -1.45 + i * 0.22, { rz: Math.PI / 2 });
// pendant lamps + a small bell bowl on a stool at the front
for (const x of [-1.2, 1.2]) { add(G, new THREE.CylinderGeometry(0.008, 0.008, 0.7, 6), mat('#3a3030'), x, 2.75, -1.2, { cast: false }); add(G, new THREE.ConeGeometry(0.18, 0.2, 18, 1, true), mat('#f2c14e', null, { side: THREE.DoubleSide }), x, 2.32, -1.2, { cast: false }); }
export const MATS = [[0, -0.6, '#f06e5f'], [-1.15, -1.55, '#8f6ee0'], [1.15, -1.55, '#2a9d8f']];
for (const [x, z, c] of MATS) box(G, mat(c), x - 0.31, 0, z - 0.9, 0.62, 0.03, 1.8, 0, { cast: false });
for (const [x, z] of MATS.slice(1)) { cyl(G, 0.04, 0.04, 0.24, '#e9f2f7', x + 0.42, 0.0, z - 0.4); cyl(G, 0.042, 0.042, 0.05, '#56a85e', x + 0.42, 0.24, z - 0.4); }
const LS = { dir: [0.4, 0.85, 0.45], tgt: [0, 0, -1], lit: [1.46, 1.38, 1.26], shade: [0.66, 0.6, 0.74], lift: [0.04, 0.03, 0.05], bg: '#f3dcc6', sat: 1.06, tint: '#fff8f0' };

// ================= back room =================
export const BO = 30;                       // back-room group offset on x
const B = new THREE.Group(); B.position.x = BO; scene.add(B);
box(B, mat('#ffffff', P.tiles('#e9e4da', '#cfc6b6', 6)), -2.5, -0.1, -3, 5, 0.1, 6, 1.0, { cast: false });
box(B, mat('#ffffff', P.plaster('#cfe3da', 'bkwall')), -2.5, 0, -1.7, 5, 3, 0.2, 2.5, { cast: false });   // back wall face z -1.5
for (const x of [-2.7, 2.5]) box(B, mat('#ffffff', P.plaster('#c2d8ce', 'bkwall2')), x, 0, -1.7, 0.2, 3, 6, 2.5, { cast: false });
// counter: cabinets (front face z -0.9) + butcher-block top (0.92)
box(B, mat('#ffffff', P.cabinet('#f4efe6')), -1.6, 0, -1.5, 3.2, 0.88, 0.58, 0, { cast: false });
box(B, mat('#ffffff', P.wood('#d7a86e', '#b0834c', 'bktop')), -1.65, 0.88, -1.52, 3.3, 0.04, 0.64, 0.8, { cast: false });
for (const x of [-1.2, -0.4, 0.4, 1.2]) box(B, mat('#8d8a80'), x - 0.06, 0.74, -0.905, 0.12, 0.02, 0.02, 0, { cast: false });
// upper cabinets (front face z -1.18)
box(B, mat('#ffffff', P.cabinet('#f4efe6')), -1.6, 1.62, -1.5, 1.3, 0.62, 0.32, 0, { cast: false });
box(B, mat('#ffffff', P.cabinet('#f4efe6')), 0.9, 1.62, -1.5, 0.7, 0.62, 0.32, 0, { cast: false });
// small window between the uppers (frame 4 cm proud, view plane 3 cm in front of the wall)
box(B, mat('#f4f1ea'), -0.22, 1.45, -1.5, 0.96, 0.78, 0.05, 0, { cast: false });
add(B, new THREE.PlaneGeometry(0.84, 0.66), flat('#ffffff', P.cityDay()), 0.26, 1.84, -1.44, { cast: false, recv: false });
box(B, mat('#f4f1ea'), 0.24, 1.45, -1.43, 0.04, 0.78, 0.03, 0, { cast: false });
// wall clock 10:15 (left wall area above the counter end)
const clk = add(B, new THREE.CylinderGeometry(0.15, 0.15, 0.03, 30), [mat('#2a2a3a'), flat('#ffffff', P.clockFace(10, 15)), mat('#2a2a3a')], -2.0, 2.05, -1.47, { rx: Math.PI / 2, cast: false });
clk.rotation.y = 0;
// microwave (right side of the counter): body, dark window door hinged on its left edge, interior light
export const MW = { x: 0.78, y: 0.92, z: -1.24, w: 0.52, h: 0.31, d: 0.4 };
const mwBody = new THREE.Group(); mwBody.position.set(MW.x, MW.y, MW.z); B.add(mwBody);
box(mwBody, mat('#d9dbe0'), -MW.w / 2, 0, -MW.d / 2, MW.w, 0.02, MW.d);           // floor
box(mwBody, mat('#d9dbe0'), -MW.w / 2, MW.h - 0.02, -MW.d / 2, MW.w, 0.02, MW.d); // roof
box(mwBody, mat('#d9dbe0'), -MW.w / 2, 0, -MW.d / 2, 0.02, MW.h, MW.d);           // left
box(mwBody, mat('#3b3f52'), MW.w / 2 - 0.13, 0, -MW.d / 2, 0.13, MW.h, MW.d);     // right: control panel block
box(mwBody, mat('#d9dbe0'), -MW.w / 2, 0, -MW.d / 2, MW.w, MW.h, 0.02);           // back
const inner = box(mwBody, mat('#fff1c4'), -MW.w / 2 + 0.02, 0.02, -MW.d / 2 + 0.02, MW.w - 0.17, MW.h - 0.04, 0.005, 0, { cast: false });
const panelT = ctex('mwPanel', 64, 160, (g, w, h) => { g.fillStyle = '#3b3f52'; g.fillRect(0, 0, w, h); g.fillStyle = '#7ee08a'; g.fillRect(8, 10, w - 16, 26); g.fillStyle = '#c9ccd2'; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) g.fillRect(8 + c * 17, 50 + r * 22, 13, 15); g.fillStyle = '#e8483f'; g.fillRect(8, 140, w - 16, 14); });
add(mwBody, new THREE.BoxGeometry(0.12, 0.29, 0.03), [mat('#3b3f52'), mat('#3b3f52'), mat('#3b3f52'), mat('#3b3f52'), flat('#ffffff', panelT), mat('#3b3f52')], MW.w / 2 - 0.065, MW.h / 2, MW.d / 2 + 0.015, { cast: false, recv: false });   // panel face 3 cm proud (no coplanar flicker)
const door = new THREE.Group(); door.position.set(-MW.w / 2, 0, MW.d / 2); mwBody.add(door);      // hinge at the left front edge
box(door, mat('#d9dbe0'), 0, 0, 0, MW.w - 0.13, MW.h, 0.02);
const win = box(door, mat('#2a2a36'), 0.04, 0.05, 0.021, MW.w - 0.23, MW.h - 0.1, 0.004, 0, { cast: false });
box(door, mat('#8d8a80'), MW.w - 0.18, 0.06, 0.025, 0.025, MW.h - 0.12, 0.03);                // handle on the right edge of the door
door.traverse((m) => { m.castShadow = false; });
const glow = new THREE.PointLight('#ffd98a', 0, 1.2); glow.position.set(-0.05, MW.h / 2, 0); mwBody.add(glow);
// kettle + mugs (left), a plant (right end), tote on a hook
cyl(B, 0.09, 0.1, 0.2, '#e8483f', -1.2, 0.92, -1.3); cyl(B, 0.02, 0.02, 0.02, INK, -1.2, 1.12, -1.3);
for (const [x, c] of [[-0.9, '#ffffff'], [-0.78, '#f2c14e']]) cyl(B, 0.04, 0.036, 0.09, c, x, 0.92, -1.2);
cyl(B, 0.09, 0.07, 0.16, '#c4673f', 1.35, 0.92, -1.3); for (let k = 0; k < 5; k++) sph(B, 0.09, k % 2 ? '#3f8f4f' : '#56a85e', 1.35 + 0.07 * Math.cos(k * 1.3), 1.16 + 0.05 * (k % 2), -1.3 + 0.06 * Math.sin(k * 1.3));
box(B, mat('#c39be0'), -2.3, 0.9, -1.48, 0.34, 0.42, 0.06); box(B, mat('#c39be0'), -2.22, 1.32, -1.47, 0.18, 0.12, 0.02);
// ---- pizza boxes (generic: no brand marks) ----
const boxTex = (key, base, band, word) => ctex('pzb' + key, 256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, h * 0.6, w, h * 0.4);
  g.fillStyle = '#f5c84c'; g.beginPath(); g.arc(w * 0.5, h * 0.36, 62, 0, 7); g.fill(); g.fillStyle = '#d9a25a'; g.lineWidth = 12; g.strokeStyle = '#d9a25a'; g.stroke();
  for (const [a, b] of [[-20, -10], [18, -20], [0, 16], [24, 14], [-24, 20]]) { g.fillStyle = '#ffe8a0'; g.beginPath(); g.arc(w * 0.5 + a, h * 0.36 + b, 9, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 30px "Arial Black", Arial'; word.split('\n').forEach((t, i) => g.fillText(t, w / 2, h * 0.72 + i * 36)); });
const mkBox = (key, base, band, word) => { const o = new THREE.Group(); const T = boxTex(key, base, band, word);
  add(o, new THREE.BoxGeometry(0.22, 0.045, 0.22), [mat(base), mat(base), flat('#ffffff', T), mat(base), mat(base), mat(base)], 0, 0.0225, 0, { cast: true }); B.add(o); return o; };
const dgBox = mkBox('dg', '#b3202c', '#7a1520', 'PERSONAL\nPIZZA'), vpBox = mkBox('vp', '#2f8f5b', '#1f5f3d', 'PROTEIN\nPIZZA');
dgBox.position.set(-0.35, 0.92, -1.22); dgBox.rotation.y = 0.18; vpBox.position.set(-0.35, 0.92, -1.22); vpBox.rotation.y = 0.18;
// ---- the pizza on a plate (movable) ----
const mkPizza = (crust, cheese, cut) => { const o = new THREE.Group();
  const th = cut ? Math.PI * 2 * 5 / 6 : Math.PI * 2;
  add(o, new THREE.CylinderGeometry(0.112, 0.09, 0.018, 32), mat('#ffffff'), 0, 0.009, 0);
  add(o, new THREE.CylinderGeometry(0.092, 0.092, 0.018, 32, 1, false, 0, th), mat(crust), 0, 0.027, 0);
  add(o, new THREE.CylinderGeometry(0.078, 0.078, 0.006, 32, 1, false, 0, th), mat(cheese), 0, 0.039, 0, { cast: false });
  for (const [a, r] of [[0.4, 0.04], [1.5, 0.055], [2.5, 0.03], [3.4, 0.05], [4.4, 0.045], [5.9, 0.02]]) { if (cut && a > th) continue; add(o, new THREE.CylinderGeometry(0.011, 0.011, 0.004, 10), mat('#e8742f'), Math.sin(a) * r, 0.043, Math.cos(a) * r, { cast: false }); }
  o.traverse((m) => { m.castShadow = false; }); o.visible = false; B.add(o); return o; };   // no plate shadow (review: stray oval on the floor)
const PZ = { dg: [mkPizza('#d9a25a', '#f5c84c', false), mkPizza('#d9a25a', '#f5c84c', true)], vp: [mkPizza('#e3c38a', '#f5cf5a', false), mkPizza('#e3c38a', '#f5cf5a', true)] };
const LB = { dir: [-0.35, 0.85, 0.55], tgt: [0, 0, -0.9], lit: [1.44, 1.38, 1.26], shade: [0.62, 0.62, 0.76], lift: [0.04, 0.04, 0.05], bg: '#cfe3da', sat: 1.06, tint: '#fffaf2' };
export const SETS = { studio: { group: G, light: LS }, back: { group: B, light: LB } };
export const TOP = 0.92;
export function setWorld(st) {
  const mw = st.mw || { open: 0, on: false };
  door.rotation.y = -1.15 * (mw.open || 0);
  inner.material = mat(mw.on ? '#fff1c4' : '#e6e2d8'); win.material = mat(mw.on ? '#d8a64a' : '#2a2a36'); glow.intensity = mw.on ? 1.2 : 0;
  board.visible = st.shot === 1;
  dgBox.visible = !!st.boxes?.dg; vpBox.visible = !!st.boxes?.vp;
  for (const k of ['dg', 'vp']) for (const o of PZ[k]) o.visible = false;
  if (st.plate) { const o = PZ[st.plate.kind][st.plate.cut ? 1 : 0]; o.visible = true; o.position.set(st.plate.p[0] - BO, st.plate.p[1], st.plate.p[2]); o.rotation.set(st.plate.rx || 0, st.plate.ry || 0, 0); }
}
