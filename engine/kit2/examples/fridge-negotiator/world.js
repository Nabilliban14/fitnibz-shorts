// Step Away From the Cheesecake (Dec 25, cutting) — night kitchen (kit2 makeHome night) with: the dining table removed,
// a kitchen island (x -1.95..-0.65, z -1.75..-1.15, top 0.93) Omar stands behind, a hollow fridge with a real lit interior
// (x 0.9..1.8, front z -2.65, door hinged at x 1.8), a stove on the back counter, a snowy animated window view,
// a small Christmas tree (plain ornaments + lights, NO star) with presents right of the fridge.
// Movable 3D props: MEGA (red/white megaphone, origin = handle grip), FORK (origin = grip), CAKE (plate + strawberry
// cheesecake minus one slice, origin = plate bottom centre).
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { makeHome } from './sets.js';

const home = makeHome(0, true), G = home.group;
export const TEXTPROPS = [];
// ---- remove the dining table, chairs and pendant lamp; remove the built-in solid fridge (replaced by a hollow one) ----
const drop = [];
G.children.forEach((m) => { if (!m.isMesh) return; const p = m.position;
  if (p.y > 0.01 && p.x > -1.0 && p.x < 1.0 && p.z > -1.3 && p.z < 0.6) drop.push(m);
  else if (p.x > 0.85 && p.x < 1.85 && p.z > -3.45 && p.z < -2.6 && p.y < 2.1) drop.push(m); });
drop.forEach((m) => G.remove(m));
// ---- snowy window view (animated falling snow, redrawn per frame) ----
const snowCv = document.createElement('canvas'); snowCv.width = 512; snowCv.height = 372; const sg = snowCv.getContext('2d');
const snowTex = new THREE.CanvasTexture(snowCv); snowTex.colorSpace = THREE.SRGBColorSpace;
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function drawSnow(f) { const w = 512, h = 372;
  const sky = sg.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#16204a'); sky.addColorStop(1, '#3a4a85'); sg.fillStyle = sky; sg.fillRect(0, 0, w, h);
  // houses across the street with warm windows and snowy roofs
  for (let i = 0; i < 5; i++) { const x = i * 110 - 20, bw = 90, bh = 90 + 30 * rnd(i), y = h - 70 - bh;
    sg.fillStyle = '#26305e'; sg.fillRect(x, y, bw, bh); sg.beginPath(); sg.moveTo(x - 8, y); sg.lineTo(x + bw / 2, y - 40); sg.lineTo(x + bw + 8, y); sg.closePath(); sg.fill();
    sg.fillStyle = '#f4f7ff'; sg.beginPath(); sg.moveTo(x - 10, y + 2); sg.lineTo(x + bw / 2, y - 42); sg.lineTo(x + bw + 10, y + 2); sg.lineTo(x + bw + 4, y + 8); sg.lineTo(x + bw / 2, y - 30); sg.lineTo(x - 4, y + 8); sg.closePath(); sg.fill();
    sg.fillStyle = '#ffd77a'; sg.fillRect(x + 16, y + 26, 20, 24); sg.fillRect(x + 54, y + 26, 20, 24); }
  sg.fillStyle = '#eef3ff'; sg.beginPath(); sg.moveTo(0, h - 74); for (let x = 0; x <= w; x += 32) sg.lineTo(x, h - 74 - 8 * Math.sin(x * 0.03)); sg.lineTo(w, h); sg.lineTo(0, h); sg.closePath(); sg.fill();
  sg.fillStyle = '#ffffff'; for (let i = 0; i < 70; i++) { const sp = 0.6 + rnd(i * 3) * 0.8, x = (rnd(i) * w + 14 * Math.sin(f * 0.05 + i)) % w, y = (rnd(i * 7) * h + f * sp * 1.4) % h, r = 2 + 2.5 * rnd(i * 5);
    sg.beginPath(); sg.arc(x, y, r, 0, 7); sg.fill(); }
  snowTex.needsUpdate = true; }
G.children.forEach((m) => { if (m.isMesh && m.geometry.type === 'PlaneGeometry' && Math.abs(m.geometry.parameters.width - 1.45) < 0.01) m.material = flat('#ffffff', snowTex); });
// snow piled on the outside sill = a white strip on the window's bottom frame (inside the view plane, in front of it by 4 cm)
box(G, mat('#ffffff'), -1.55, 1.2, -3.36, 1.5, 0.05, 0.06, 0, { cast: false });

// ---- kitchen island (Omar's cover) ----
export const ISL = { x0: -1.95, x1: -0.65, z0: -1.75, z1: -1.15, top: 0.93 };
box(G, mat('#ffffff', P.cabinet('#5d7aa6')), ISL.x0 + 0.03, 0.0, ISL.z0 + 0.03, ISL.x1 - ISL.x0 - 0.06, 0.88, ISL.z1 - ISL.z0 - 0.06);
box(G, mat('#ffffff', P.wood('#e9dcc6', '#9c8a70', 'itop')), ISL.x0, 0.88, ISL.z0, ISL.x1 - ISL.x0, 0.05, ISL.z1 - ISL.z0, 0.6);
// fruit bowl + a mug on the island (left end, clear of the megaphone spot)
add(G, new THREE.SphereGeometry(0.13, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#e8833a'), -1.72, 1.06, -1.47);
for (const [dx, c] of [[-0.05, '#e8483f'], [0.06, '#f2c14e'], [0, '#7cc36a']]) add(G, new THREE.SphereGeometry(0.05, 12, 8), mat(c), -1.72 + dx, 0.98 + (dx ? 0 : 0.05), -1.47);
// ---- stove on the back counter (left part) ----
box(G, mat('#2b2e36'), -3.0, 0.93, -3.3, 0.6, 0.02, 0.5);
for (const [x, z] of [[-2.85, -3.15], [-2.55, -3.15], [-2.85, -2.92], [-2.55, -2.92]]) add(G, new THREE.TorusGeometry(0.07, 0.012, 6, 20), mat('#6b7280'), x, 0.955, z, { rx: -Math.PI / 2, cast: false });
box(G, mat('#3b3f4a'), -3.0, 0.12, -2.84, 0.6, 0.72, 0.1);
box(G, flat('#1b1d24'), -2.9, 0.3, -2.73, 0.4, 0.28, 0.01, 0, { cast: false, recv: false });
box(G, mat('#c9ced6'), -2.92, 0.7, -2.72, 0.44, 0.03, 0.04);
add(G, new THREE.CylinderGeometry(0.11, 0.1, 0.12, 20), mat('#c0392b'), -2.85, 1.02, -3.15);   // pot on a burner

// ---- hollow fridge with a lit interior ----
export const FR = { x0: 0.9, x1: 1.8, zf: -2.65, zb: -3.3, hinge: [1.8, -2.65], shelves: [0.5, 0.9, 1.3] };
const shell = mat('#eef2f4'), lit = flat('#fff2cc'), lit2 = flat('#ffe7a8');
box(G, shell, 0.9, 0, -3.35, 0.05, 2.0, 0.7); box(G, shell, 1.75, 0, -3.35, 0.05, 2.0, 0.7);
box(G, shell, 0.9, 1.95, -3.35, 0.9, 0.05, 0.7); box(G, shell, 0.9, 0, -3.35, 0.9, 0.1, 0.7); box(G, shell, 0.9, 0, -3.4, 0.9, 2.0, 0.05);
box(G, lit, 0.95, 0.1, -3.36, 0.8, 1.85, 0.06, 0, { cast: false, recv: false });            // lit back wall (front face z -3.30)
box(G, lit2, 0.95, 0.1, -3.3, 0.012, 1.85, 0.64, 0, { cast: false, recv: false });         // lit inner side walls
box(G, lit2, 1.738, 0.1, -3.3, 0.012, 1.85, 0.64, 0, { cast: false, recv: false });
box(G, flat('#fffbe8'), 1.2, 1.9, -3.2, 0.3, 0.04, 0.12, 0, { cast: false, recv: false });   // the fridge lamp
for (const y of FR.shelves) box(G, flat('#dcebf3'), 0.962, y - 0.02, -3.29, 0.776, 0.02, 0.62, 0, { cast: false });
// shelf contents (middle shelf right half stays free for the cheesecake at x 1.2)
const cylA = (r, h, c, x, y, z) => add(G, new THREE.CylinderGeometry(r, r, h, 18), mat(c), x, y + h / 2, z);
cylA(0.075, 0.26, '#ffffff', 1.08, FR.shelves[0], -3.05); cylA(0.03, 0.04, '#4f8fd6', 1.08, FR.shelves[0] + 0.26, -3.05);
cylA(0.07, 0.24, '#f2a02c', 1.55, FR.shelves[0], -3.08);
box(G, mat('#f3e3c3'), 1.3, FR.shelves[0], -3.0, 0.16, 0.07, 0.3);
for (const [x, c] of [[1.45, '#e8483f'], [1.6, '#7cc36a']]) cylA(0.055, 0.13, c, x, FR.shelves[0], -3.18);
for (let i = 0; i < 5; i++) add(G, new THREE.SphereGeometry(0.06, 10, 8), mat(i % 2 ? '#7cc36a' : '#56a85e'), 1.15 + 0.06 * i, FR.shelves[2] + 0.06, -3.05 + 0.04 * (i % 2));
cylA(0.06, 0.12, '#f4f1ea', 1.6, FR.shelves[2], -3.05);
// door: hinge group at x 1.8; door panel spans local x -0.9..0 (closed); a = rotation (0 closed, + swings toward the camera)
const hz = new THREE.Group(); G.add(hz); hz.position.set(1.8, 0.0, -2.65);
box(hz, mat('#eef2f4'), -0.9, 0.02, 0, 0.9, 1.96, 0.07);
box(hz, mat('#a9b2b9'), -0.84, 0.85, 0.07, 0.04, 0.55, 0.04);
for (const y of [0.45, 0.95, 1.45]) box(hz, mat('#dfe6ea'), -0.84, y, -0.1, 0.78, 0.1, 0.1);
for (const [x, y, c] of [[-0.6, 1.62, '#f2c14e'], [-0.35, 1.5, '#4f8fd6'], [-0.5, 1.25, '#e8483f']]) box(hz, mat(c), x, y, 0.07, 0.12, 0.1, 0.045, 0, { cast: false });
export const doorEdge = (a, r = 0.86) => [1.8 - r * Math.cos(a), -2.65 + r * Math.sin(a)];

// ---- Christmas tree (plain ornaments + string lights, no topper) + presents, right of the fridge ----
const T = [2.3, -2.8], TSC = 0.78;
add(G, new THREE.CylinderGeometry(0.05, 0.06, 0.25, 8), mat('#7a5532'), T[0], 0.32, T[1]);
box(G, mat('#c0392b'), T[0] - 0.18, 0, T[1] - 0.18, 0.36, 0.22, 0.36);
for (const [y, r, h] of [[0.45, 0.48, 0.55], [0.82, 0.38, 0.5], [1.16, 0.27, 0.45], [1.46, 0.16, 0.35]]) add(G, new THREE.ConeGeometry(r * TSC, h, 18), mat('#2f7a3f'), T[0], y + h / 2, T[1]);
for (let i = 0; i < 16; i++) { const y = 0.55 + 0.07 * i, r = (0.42 * (1 - (y - 0.45) / 1.4) + 0.02) * TSC, a = i * 2.1;
  add(G, new THREE.SphereGeometry(0.04, 10, 8), mat(['#e8483f', '#f2c14e', '#4f8fd6', '#ffffff'][i % 4]), T[0] + r * Math.sin(a), y, T[1] + r * Math.cos(a)); }
for (let i = 0; i < 22; i++) { const y = 0.5 + 0.055 * i, r = (0.44 * (1 - (y - 0.45) / 1.4) + 0.015) * TSC, a = i * 1.3 + 0.6;
  add(G, new THREE.SphereGeometry(0.018, 8, 6), flat(i % 2 ? '#ffe08a' : '#ffb3c7'), T[0] + r * Math.sin(a), y, T[1] + r * Math.cos(a), { cast: false }); }
for (const [x, z, s, c, rb] of [[2.05, -2.3, 0.24, '#4f8fd6', '#f2c14e'], [2.6, -2.3, 0.22, '#e8483f', '#ffffff'], [2.32, -2.15, 0.18, '#56a85e', '#e8483f']]) {
  box(G, mat(c), x - s / 2, 0, z - s / 2, s, s * 0.8, s); box(G, mat(rb), x - 0.02, 0, z - s / 2 - 0.006, 0.04, s * 0.8 + 0.006, s + 0.012); }

// ---- movable props ----
// megaphone: origin = handle grip; body axis along local +x (mouthpiece at -x, bell at +x), handle hangs below the body
export const MEGA = new THREE.Group(); G.add(MEGA);
const red = mat('#e23b3b'), wht = mat('#f7f7f2');
add(MEGA, new THREE.BoxGeometry(0.035, 0.1, 0.04), red, 0, 0.0, 0);                                                   // pistol grip
add(MEGA, new THREE.CylinderGeometry(0.038, 0.038, 0.13, 16), red, -0.005, 0.075, 0, { rz: -Math.PI / 2 });         // body
add(MEGA, new THREE.CylinderGeometry(0.028, 0.032, 0.03, 14), mat('#2b2e36'), -0.085, 0.075, 0, { rz: -Math.PI / 2 }); // mouthpiece
add(MEGA, new THREE.CylinderGeometry(0.12, 0.04, 0.2, 24, 1, true), wht, 0.16, 0.075, 0, { rz: -Math.PI / 2 });       // white bell (open)
add(MEGA, new THREE.CylinderGeometry(0.112, 0.036, 0.19, 24), mat('#3b3f4a'), 0.165, 0.075, 0, { rz: -Math.PI / 2 }); // dark inside of the bell
add(MEGA, new THREE.CylinderGeometry(0.125, 0.125, 0.025, 24), red, 0.255, 0.075, 0, { rz: -Math.PI / 2 });          // red rim
MEGA.rotation.order = 'YZX';
// fork (chunky cartoon fork, silver): origin = grip, tines up (+y)
export const FORK = new THREE.Group(); G.add(FORK);
const silver = mat('#c9ced6');
add(FORK, new THREE.BoxGeometry(0.022, 0.13, 0.01), silver, 0, 0.02, 0);
add(FORK, new THREE.BoxGeometry(0.05, 0.02, 0.01), silver, 0, 0.095, 0);
for (let i = 0; i < 4; i++) add(FORK, new THREE.BoxGeometry(0.009, 0.06, 0.009), silver, -0.019 + i * 0.0127, 0.13, 0);
FORK.rotation.order = 'YXZ'; FORK.scale.setScalar(1.8);
// plate + strawberry cheesecake (one slice missing, the gap faces +z): origin = plate bottom centre
export const CAKE = new THREE.Group(); G.add(CAKE);
add(CAKE, new THREE.CylinderGeometry(0.15, 0.125, 0.018, 32), mat('#ffffff'), 0, 0.009, 0);
const TS = 0.42, TL = Math.PI * 2 - 0.84, R = 0.11;
add(CAKE, new THREE.CylinderGeometry(R, R, 0.016, 32, 1, false, TS, TL), mat('#c98a4a'), 0, 0.026, 0);
add(CAKE, new THREE.CylinderGeometry(R, R, 0.05, 32, 1, false, TS, TL), mat('#fff1cf'), 0, 0.059, 0);
add(CAKE, new THREE.CylinderGeometry(R + 0.002, R + 0.002, 0.014, 32, 1, false, TS, TL), mat('#d6334a'), 0, 0.091, 0);
for (const th of [TS, TS + TL]) { const d = [Math.sin(th), Math.cos(th)];
  const cut = new THREE.Group(); CAKE.add(cut); cut.position.set(d[0] * R / 2, 0, d[1] * R / 2); cut.rotation.y = th - Math.PI / 2;
  add(cut, new THREE.PlaneGeometry(R, 0.016), mat('#c98a4a', null, { side: THREE.DoubleSide }), 0, 0.026, 0, { cast: false });
  add(cut, new THREE.PlaneGeometry(R, 0.05), mat('#fff1cf', null, { side: THREE.DoubleSide }), 0, 0.059, 0, { cast: false });
  add(cut, new THREE.PlaneGeometry(R, 0.014), mat('#d6334a', null, { side: THREE.DoubleSide }), 0, 0.091, 0, { cast: false }); }
for (let i = 0; i < 6; i++) { const a = TS + 0.4 + i * (TL - 0.8) / 5; add(CAKE, new THREE.SphereGeometry(0.018, 10, 8), mat('#c0263c'), 0.07 * Math.sin(a), 0.1, 0.07 * Math.cos(a)); }
CAKE.rotation.order = 'YXZ'; CAKE.scale.setScalar(1.7);

export const SETS = { home: { group: G, light: { ...home.light, lit: [1.02, 0.84, 0.7], shade: [0.24, 0.27, 0.5] } } };
const pose = (o, p) => { o.visible = !!p; if (p) { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[4] || 0, p[3] || 0, p[5] || 0); } };
export function setWorld(st, f) {
  home.update(st); drawSnow(f);
  hz.rotation.y = st.door || 0;
  pose(MEGA, st.mega); pose(FORK, st.fork); pose(CAKE, st.cake);
}
