// His Peanut Butter Is a Powder (Dec 30, bulking, Type B, original) — two new sets:
//  street (x 0): sidewalk + curb + road, a parked delivery van broadside with its sliding door open (shelves of parcels inside),
//                a stack of parcels on the sidewalk, shop fronts across the road.
//  cab (x 40):   the van's driver seat seen from the passenger side: seat, steering wheel on its column, dashboard, windshield
//                onto the street, the driver-side door + window behind him, a parcel on the passenger seat.
// The parcel he carries is a 3D box posed per frame from st.parcel (both hands on its sides).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 20), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const cardboard = mat('#ffffff', P.boxPrint());
const tape = mat('#e9d3a5');
function parcel(G, x, y, z, sx, sy, sz, ry = 0) { // cardboard parcel; tape + label stand ≥ 4 mm proud
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; G.add(g);
  box(g, cardboard, -sx / 2, 0, -sz / 2, sx, sy, sz);
  box(g, tape, -0.035, sy, -sz / 2 - 0.006, 0.07, 0.008, sz + 0.012, 0, { cast: false });
  box(g, mat('#ffffff'), sx * 0.05, sy * 0.45, sz / 2, sx * 0.32, sy * 0.28, 0.01, 0, { cast: false });
  return g;
}
// ---------------- STREET ----------------
const street = new THREE.Group(); scene.add(street);
const asphalt = ctex('asph', 256, 256, (g, w, h) => { g.fillStyle = '#4a4d57'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.1)'; g.fillRect((i * 97) % w, (i * 57) % h, 3, 3); } });
const slab = ctex('slab', 256, 256, (g, w, h) => { g.fillStyle = '#d9d4c9'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b9b2a4'; g.lineWidth = 5; g.strokeRect(0, 0, w, h); });
box(street, mat('#ffffff', slab), -8, -0.1, -1.25, 16, 0.12, 5, 1.0, { cast: false });       // sidewalk (top y 0.02)
box(street, mat('#bdb6a8'), -8, -0.12, -1.33, 16, 0.14, 0.08, 0, { cast: false });          // curb
box(street, mat('#ffffff', asphalt), -8, -0.14, -9.5, 16, 0.02, 8.2, 1.5, { cast: false });   // road (top -0.12)
for (let i = 0; i < 6; i++) box(street, mat('#f2c14e'), -7 + i * 2.8, -0.12, -6.2, 1.4, 0.012, 0.12, 0, { cast: false });
const shopCols = ['#e8b4a0', '#a9c8b8', '#f2d48a', '#b8b0d8', '#e9a88a'];
for (let i = 0; i < 5; i++) { const x0 = -8 + i * 3.3;
  box(street, mat('#ffffff', P.plaster(shopCols[i], 'sf' + i)), x0, -0.12, -10.6, 3.2, 4.2, 0.6, 2, { cast: false });
  box(street, mat('#ffffff'), x0 + 0.3, 0.25, -10.0, 2.6, 1.7, 0.04, 0, { cast: false });
  box(street, mat('#cfe3ef'), x0 + 0.35, 0.3, -9.94, 2.5, 1.6, 0.04, 0, { cast: false });
  box(street, mat(['#d64545', '#2a9d8f', '#e8833a', '#4f8fd6', '#56a85e'][i]), x0 + 0.2, 2.1, -9.95, 2.8, 0.35, 0.08, 0, { cast: false }); }
for (const x of [-6.5, 6.2]) { cyl(street, 0.05, 0.05, 3.2, '#3b3f4a', x, 0, 0.8); add(street, new THREE.SphereGeometry(0.16, 12, 8), mat('#fff3c4'), x, 3.25, 0.8); }
// the van (broadside, nose to screen right). Cargo box x -2.7..1.5, cab x 1.5..2.6, z -3.4..-1.55.
export const VAN = { x0: -2.7, x1: 1.5, zf: -1.55, zb: -3.4, floor: 0.42, doorX0: -0.75, doorX1: 0.55 };
const vanG = new THREE.Group(); street.add(vanG);
const vWhite = mat('#f4f1ea'), vBrown = mat('#8a5a36'), vDark = mat('#2a2530'), glass = mat('#9fc3d9');
const VZf = VAN.zf, VZb = VAN.zb, VF = VAN.floor;
box(vanG, vWhite, VAN.x0, VF, VZb, VAN.x1 - VAN.x0, 1.95, 0.06);
box(vanG, vWhite, VAN.x0, VF + 1.95, VZb, VAN.x1 - VAN.x0, 0.06, VZf - VZb + 0.02);
box(vanG, vWhite, VAN.x0, VF, VZb, 0.06, 1.95, VZf - VZb);
box(vanG, vWhite, VAN.x0, VF, VZf - 0.06, VAN.doorX0 - VAN.x0, 1.95, 0.06);
box(vanG, vWhite, VAN.doorX1, VF, VZf - 0.06, VAN.x1 - VAN.doorX1, 1.95, 0.06);
box(vanG, vWhite, VAN.doorX0, VF + 1.75, VZf - 0.06, VAN.doorX1 - VAN.doorX0, 0.2, 0.06);
box(vanG, mat('#5a4a40'), VAN.x0, 0.2, VZb + 0.1, VAN.x1 - VAN.x0 + 1.1, VF - 0.28, VZf - VZb - 0.3, 0, { cast: false }); // under-body, well behind the side
box(vanG, mat('#6b6470'), VAN.x0 + 0.06, VF - 0.04, VZb + 0.06, VAN.x1 - VAN.x0 - 0.12, 0.04, VZf - VZb - 0.16);
box(vanG, mat('#3b3640'), VAN.doorX0, VF - 0.12, VZf - 0.1, VAN.doorX1 - VAN.doorX0, 0.12, 0.13); // door sill / step
box(vanG, mat('#e6e0d4'), VAN.x0 + 0.06, VF, VZb + 0.06, VAN.x1 - VAN.x0 - 0.12, 1.9, 0.02, 0, { cast: false });
for (const y of [0.55, 1.1]) box(vanG, mat('#8a8f9a'), VAN.doorX0 - 0.2, VF + y, VZb + 0.08, VAN.doorX1 - VAN.doorX0 + 0.4, 0.04, 0.55);
[[-0.55, 0.59, 0.4, 0.3], [-0.05, 0.59, 0.45, 0.36], [0.35, 0.59, 0.3, 0.24], [-0.6, 1.14, 0.35, 0.3], [-0.15, 1.14, 0.4, 0.26], [0.3, 1.14, 0.32, 0.34]]
  .forEach(([x, y, sx, sy]) => parcel(vanG, x, VF + y, VZb + 0.35, sx, sy, 0.4));
// the open sliding door, slid back over the rear half (in front of the side panel, 4 cm proud) + its brown stripe/window
box(vanG, vWhite, VAN.x0 + 0.15, VF + 0.02, VZf + 0.0, VAN.doorX1 - VAN.doorX0, 1.72, 0.05);
box(vanG, vBrown, VAN.x0 + 0.15, VF + 0.2, VZf + 0.05, VAN.doorX1 - VAN.doorX0, 0.16, 0.04, 0, { cast: false });
box(vanG, glass, VAN.x0 + 0.4, VF + 1.0, VZf + 0.05, 0.8, 0.5, 0.04, 0, { cast: false });
box(vanG, vBrown, VAN.doorX1, VF + 0.18, VZf, VAN.x1 - VAN.doorX1 + 1.1, 0.16, 0.04, 0, { cast: false });
// cab
box(vanG, vWhite, VAN.x1, VF, VZb, 1.1, 1.45, VZf - VZb);
box(vanG, vWhite, VAN.x1, VF + 1.45, VZb + 0.1, 0.55, 0.45, VZf - VZb - 0.2);
box(vanG, glass, VAN.x1 + 0.12, VF + 1.0, VZf, 0.6, 0.42, 0.04, 0, { cast: false });
box(vanG, vDark, VAN.x1 + 1.05, VF + 0.1, VZb + 0.15, 0.1, 0.35, VZf - VZb - 0.3);
box(vanG, mat('#fff3c4'), VAN.x1 + 1.1, VF + 0.6, VZf - 0.35, 0.05, 0.16, 0.22, 0, { cast: false });
box(vanG, vDark, VAN.x1 + 0.75, VF + 1.0, VZf, 0.1, 0.05, 0.1); box(vanG, vDark, VAN.x1 + 0.78, VF + 0.92, VZf + 0.1, 0.08, 0.2, 0.1);
for (const x of [-1.9, 1.95]) { add(vanG, new THREE.CylinderGeometry(0.36, 0.36, 0.26, 24), mat('#22252b'), x, 0.24, VZf + 0.02, { rx: Math.PI / 2 });
  add(vanG, new THREE.CylinderGeometry(0.18, 0.18, 0.06, 18), mat('#c9ccd2'), x, 0.24, VZf + 0.17, { rx: Math.PI / 2 }); }
vanG.position.y = -0.12; // wheels on the road
export const STACK = [1.25, 0.02, -0.75];
parcel(street, STACK[0], 0.02, STACK[2], 0.5, 0.38, 0.4, 0.1); parcel(street, STACK[0] + 0.03, 0.4, STACK[2], 0.42, 0.3, 0.34, -0.12); parcel(street, STACK[0] - 0.02, 0.7, STACK[2], 0.3, 0.24, 0.26, 0.2);
// ---------------- CAB INTERIOR (x 40) ----------------
const cab = new THREE.Group(); cab.position.set(40, 0, 0); scene.add(cab);
export const CABX = 40, SEATTOP = 0.5;
box(cab, mat('#5a5560'), -2, -0.05, -2, 5, 0.05, 4, 0, { cast: false });
box(cab, mat('#ffffff', P.plaster('#d9d4cc', 'cabw')), -1.1, 0, -1.6, 0.08, 2.2, 3.4, 1.5, { cast: false });   // driver door behind him
box(cab, mat('#ffffff'), -1.04, 1.0, -0.95, 0.04, 0.8, 1.4, 0, { cast: false });                              // window frame
add(cab, new THREE.PlaneGeometry(1.3, 0.7), flat('#ffffff', P.cityDay()), -0.985, 1.4, -0.25, { ry: Math.PI / 2, cast: false, recv: false });
box(cab, mat('#ffffff', P.plaster('#d9d4cc', 'cabw')), -1.1, 2.15, -1.6, 4, 0.08, 3.4, 1.5, { cast: false });  // roof
add(cab, new THREE.PlaneGeometry(3.6, 1.0), flat('#ffffff', P.cityDay()), 0.7, 1.55, -1.62, { cast: false, recv: false }); // windshield view
box(cab, mat('#ffffff'), -1.1, 1.0, -1.58, 4, 0.06, 0.04, 0, { cast: false });
box(cab, mat('#ffffff'), -1.1, 2.03, -1.58, 4, 0.12, 0.04, 0, { cast: false });
box(cab, mat('#3b3640'), -1.05, 0.0, -1.55, 3.9, 0.98, 0.7);                                                   // dashboard
box(cab, mat('#2a2530'), -1.05, 0.98, -1.5, 3.9, 0.05, 0.55, 0, { cast: false });
box(cab, mat('#9fc3d9'), -0.25, 0.8, -0.82, 0.32, 0.12, 0.03, 0, { cast: false });
export const WHEEL = [0.05, 1.0, -0.72];
add(cab, new THREE.CylinderGeometry(0.035, 0.035, 0.45, 10), mat('#2a2530'), WHEEL[0], 0.86, -0.95, { rx: -1.1 });
add(cab, new THREE.TorusGeometry(0.21, 0.032, 10, 32), mat('#2a2530'), WHEEL[0], WHEEL[1], WHEEL[2], { rx: -0.45, ry: 0.55 });
// driver seat (cushion top SEATTOP), turned toward the camera for lunch: Isaac's card sits at its +x front edge; backrest behind him (-x)
box(cab, mat('#4a5a7a'), -0.3, 0.0, -0.45, 0.6, SEATTOP - 0.08, 0.6);
box(cab, mat('#5b6c8f'), -0.32, SEATTOP - 0.08, -0.47, 0.64, 0.08, 0.64);
box(cab, mat('#5b6c8f'), -0.42, SEATTOP, -0.45, 0.1, 0.85, 0.6);
box(cab, mat('#4a5a7a'), -0.41, SEATTOP + 0.85, -0.3, 0.08, 0.2, 0.3);
// seat belt hanging from the pillar beside the window
box(cab, mat('#2a2530'), -1.02, 0.6, 0.32, 0.03, 1.4, 0.06, 0, { cast: false });
// parcel riding on the dashboard corner (screen right)
parcel(cab, 0.35, 0.98, -1.15, 0.4, 0.28, 0.32, 0.3);
// ---------------- held parcel ----------------
const PARCEL = parcel(scene, 0, 0, 0, 0.44, 0.3, 0.34); PARCEL.visible = false; PARCEL.traverse((o) => { o.castShadow = false; }); // held: no detached ground shadow
export const PARCEL_W = 0.44, PARCEL_H = 0.3;
export const SETS = {
  street: { group: street, light: { dir: [-0.45, 0.85, 0.55], tgt: [0, 0, -1.0], lit: [1.46, 1.38, 1.24], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.03, 0.05], bg: '#bfe0f2', sat: 1.06, tint: '#ffffff' } },
  cab: { group: cab, light: { dir: [-0.3, 0.75, 0.6], tgt: [0, 0, -0.4], lit: [1.38, 1.3, 1.18], shade: [0.6, 0.6, 0.8], lift: [0.03, 0.03, 0.05], bg: '#bfe0f2', sat: 1.04, tint: '#ffffff' } },
};
/** st.parcel = {p:[x,y,z] (bottom centre), ry} | null */
export function setWorld(st) {
  PARCEL.visible = !!st.parcel; if (st.parcel) { PARCEL.position.set(...st.parcel.p); PARCEL.rotation.set(0, st.parcel.ry || 0, 0); const k = st.parcel.s ?? 1; PARCEL.scale.set(k, k, k); }
}
