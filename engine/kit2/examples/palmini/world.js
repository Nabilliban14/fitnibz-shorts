// Palmini (Dec 31, bulking, Type B) — NEW sets: a bike repair shop + a Sunday meal-prep counter.
// SHOP (camera looks −z, screen right = +x). Back wall face z −3.2. Zones (left → right):
//   counter zone x −2.6..−1.45 (counter top 1.0, register, shop window behind it on the back wall; Rhonda stands behind it),
//   truing zone: workbench x −0.9..0.1 (top 0.88, front edge z −1.5) with a truing stand holding a rear wheel (hub −0.28, 1.27, −1.62,
//   wheel plane faces the camera, spins about z), a caliper post at x 0.12 whose knob Ezra rests his hand on; pegboard of painted tools
//   behind it (on a 2.5 cm board); wall clock above (x 0.75, y 2.3; face 3 cm proud of the wall) showing st.clock;
//   repair stand on the right with a bike CLAMPED by its seat post (wheels off the floor), bikes hanging from ceiling hooks.
// PREP (Sunday insert, group offset x +30): kitchen wall, island counter (top 0.92, back edge z −1.06) with five clear containers near
//   its back edge, a lid stack, a short-labelled food pack (PALMINI pouch / PROTEIN+ ROTINI box) and a plain sauce jar.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const INK = '#2a1630';
// ---------------- shared: a bicycle (side view, frame plane faces +z) ----------------
function wheel(parent, r, col = '#2b2e36', rimCol = '#c9ccd2', nSp = 16) {
  const g = new THREE.Group(); parent.add(g);
  add(g, new THREE.TorusGeometry(r, 0.022, 8, 48), mat(col), 0, 0, 0, { cast: false });
  add(g, new THREE.TorusGeometry(r - 0.028, 0.011, 6, 48), mat(rimCol), 0, 0, 0, { cast: false });
  add(g, new THREE.CylinderGeometry(0.028, 0.028, 0.1, 14), mat('#8d949c'), 0, 0, 0, { rx: Math.PI / 2, cast: false });
  const spM = mat('#b7bcc4');
  for (let i = 0; i < nSp; i++) { const a = i / nSp * Math.PI * 2, L = r - 0.04;
    add(g, new THREE.BoxGeometry(0.006, L, 0.006), spM, Math.cos(a) * L / 2, Math.sin(a) * L / 2, (i % 2 ? 0.012 : -0.012), { rz: a - Math.PI / 2, cast: false }); }
  return g;
}
function bike(parent, x, y, z, frameCol, s = 1) { // y = hub height; wheelbase 0.9*s
  const g = new THREE.Group(); parent.add(g); g.position.set(x, y, z); g.scale.set(s, s, s);
  const R = 0.32, w1 = wheel(g, R), w2 = wheel(g, R); w1.position.set(-0.45, 0, 0); w2.position.set(0.45, 0, 0);
  const fm = mat(frameCol);
  const tube = (a, b, r = 0.018, m = fm) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
    const t = add(g, new THREE.CylinderGeometry(r, r, L, 8), m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, { cast: false });
    t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return t; };
  const BB = [-0.02, -0.06, 0], ST = [-0.1, 0.42, 0], HT = [0.34, 0.4, 0], HB = [0.37, 0.24, 0];
  tube(BB, ST); tube(ST, HT); tube(HT, HB, 0.022); tube(BB, HB, 0.022);
  tube([-0.45, 0, 0.04], BB, 0.012); tube([-0.45, 0, -0.04], BB, 0.012); tube([-0.45, 0, 0.04], [-0.1, 0.38, 0.01], 0.01); tube([-0.45, 0, -0.04], [-0.1, 0.38, -0.01], 0.01);
  tube(HB, [0.45, 0, 0.04], 0.012); tube(HB, [0.45, 0, -0.04], 0.012);
  tube(ST, [-0.13, 0.56, 0], 0.013, mat('#2b2e36')); // seat post
  add(g, new THREE.BoxGeometry(0.2, 0.04, 0.08), mat('#1b1a22'), -0.12, 0.58, 0, { cast: false }); // saddle
  tube(HT, [0.32, 0.55, 0], 0.014, mat('#2b2e36')); tube([0.32, 0.55, -0.2], [0.32, 0.55, 0.2], 0.013, mat('#2b2e36')); // stem + bars
  add(g, new THREE.CylinderGeometry(0.07, 0.07, 0.012, 20), mat('#8d949c'), BB[0], BB[1], 0.05, { rx: Math.PI / 2, cast: false }); // chainring
  return { g, wheels: [w1, w2], seatPost: [-0.12 * s, 0.5 * s] };
}
// ======================= SHOP =======================
const S = new THREE.Group(); scene.add(S);
{
  box(S, mat('#ffffff', P.plaster('#8f8c86', 'shopfloor')), -4, -0.1, -3.3, 8, 0.1, 8, 2, { cast: false });
  box(S, mat('#ffffff', P.plaster('#e3cf9f', 'shopwall')), -4, 0, -3.4, 8, 3.05, 0.2, 2.5, { cast: false });         // back wall face z −3.2
  box(S, mat('#ffffff', P.plaster('#d8c18c', 'shopwall2')), -3.0, 0, -3.4, 0.2, 3.05, 6, 2.5, { cast: false });       // side walls
  box(S, mat('#ffffff', P.plaster('#d8c18c', 'shopwall2')), 2.9, 0, -3.4, 0.2, 3.05, 6, 2.5, { cast: false });
  box(S, mat('#f2ead8'), -4, 3.0, -3.4, 8, 0.1, 8, 0, { cast: false });                                                 // ceiling
  box(S, mat('#5b4a3a'), -3, 0, -3.2, 5.9, 0.1, 0.03, 0, { cast: false });                                              // skirting 3 cm proud
  for (const x of [-1.6, 0.4, 2.0]) { box(S, mat('#3b3f52'), x - 0.5, 2.86, -2.0, 1.0, 0.05, 0.16, 0, { cast: false }); box(S, flat('#fff6dc'), x - 0.48, 2.83, -1.98, 0.96, 0.02, 0.12, 0, { cast: false, recv: false }); } // strip lights
}
// shop window behind the counter (frame 4 cm, street view plane 7 cm proud of the wall, bars in front of it)
{
  box(S, mat('#f4f1ea'), -2.75, 1.0, -3.2, 1.2, 1.15, 0.04, 0, { cast: false });
  add(S, new THREE.PlaneGeometry(1.08, 1.03), flat('#ffffff', P.cityDay()), -2.15, 1.575, -3.13, { cast: false, recv: false });
  const fr = mat('#4f7f6a');
  box(S, fr, -2.75, 1.0, -3.12, 1.2, 0.06, 0.05, 0, { cast: false }); box(S, fr, -2.75, 2.09, -3.12, 1.2, 0.06, 0.05, 0, { cast: false });
  box(S, fr, -2.75, 1.0, -3.12, 0.06, 1.15, 0.05, 0, { cast: false }); box(S, fr, -1.61, 1.0, -3.12, 0.06, 1.15, 0.05, 0, { cast: false });
  box(S, fr, -2.18, 1.0, -3.11, 0.05, 1.15, 0.04, 0, { cast: false });
  box(S, mat('#f4f1ea'), -2.8, 0.96, -3.2, 1.3, 0.04, 0.16, 0, { cast: false }); // sill
  add(S, new THREE.CylinderGeometry(0.06, 0.05, 0.1, 14), mat('#c0683a'), -1.85, 1.05, -3.1);
  add(S, new THREE.SphereGeometry(0.09, 12, 10), mat('#56a85e'), -1.85, 1.17, -3.1);
}
// counter + register (Rhonda behind it at x −2.05, z −1.65)
export const COUNTER = { x0: -2.6, x1: -1.45, z0: -1.45, z1: -0.95, top: 1.0 };
{
  const C = COUNTER;
  box(S, mat('#ffffff', P.wood('#7a5236', '#4a2f1e', 'cntr')), C.x0, 0, C.z0 + 0.04, C.x1 - C.x0, C.top - 0.04, C.z1 - C.z0 - 0.06, 0.8);
  box(S, mat('#ffffff', P.wood('#3b3f52', '#22242e', 'cntrtop')), C.x0 - 0.03, C.top - 0.04, C.z0, C.x1 - C.x0 + 0.06, 0.04, C.z1 - C.z0 + 0.03, 0.8);
  box(S, mat('#4f7f6a'), C.x0 + 0.05, 0.1, C.z1 - 0.02, C.x1 - C.x0 - 0.1, 0.08, 0.04, 0, { cast: false }); // kick strip, front face 2 cm proud of the counter front
  box(S, mat('#2b2e36'), -2.5, C.top, -1.4, 0.34, 0.1, 0.3);
  box(S, mat('#3b3f52'), -2.47, C.top + 0.1, -1.36, 0.28, 0.06, 0.2);
  add(S, new THREE.BoxGeometry(0.2, 0.13, 0.025), mat('#1b1a22'), -2.33, C.top + 0.27, -1.36, { rx: -0.3 });
  add(S, new THREE.PlaneGeometry(0.17, 0.1), flat('#7fd1b9'), -2.33, C.top + 0.274, -1.343, { rx: -0.3, cast: false, recv: false });
  add(S, new THREE.CylinderGeometry(0.015, 0.015, 0.14, 8), mat('#2b2e36'), -2.33, C.top + 0.16, -1.39);
  add(S, new THREE.SphereGeometry(0.11, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e8483f'), -2.02, C.top, -1.3); // helmet
}
// workbench + truing stand + wheel
export const BENCH = { x0: -0.9, x1: 0.1, z0: -1.95, z1: -1.5, top: 0.88 };
export const HUB = [-0.28, 1.27, -1.62], WR = 0.33, KNOB = [0.12, 1.3, -1.62];
export const truWheel = new THREE.Group();
{
  const B = BENCH;
  box(S, mat('#ffffff', P.wood('#b07d4f', '#7a5236', 'bench')), B.x0, B.top - 0.05, B.z0, B.x1 - B.x0, 0.05, B.z1 - B.z0, 0.8);
  for (const [x, z] of [[B.x0 + 0.03, B.z0 + 0.03], [B.x1 - 0.07, B.z0 + 0.03], [B.x0 + 0.03, B.z1 - 0.07], [B.x1 - 0.07, B.z1 - 0.07]]) box(S, mat('#3b3f52'), x, 0, z, 0.04, B.top - 0.05, 0.04);
  box(S, mat('#ffffff', P.wood('#9a6c44', '#6a4630', 'bench2')), B.x0 + 0.07, 0.18, B.z0 + 0.07, B.x1 - B.x0 - 0.14, 0.03, B.z1 - B.z0 - 0.14, 0.8); // lower shelf
  add(S, new THREE.TorusGeometry(0.15, 0.04, 8, 28), mat('#2b2e36'), -0.55, 0.25, -1.72, { rx: Math.PI / 2 }); // spare tyre on the shelf
  // truing stand: base plate, two uprights at the hub (front and back of the wheel), axle, arm + caliper post with a knob on the right
  box(S, mat('#c0392b'), -0.42, B.top, -1.8, 0.28, 0.03, 0.36);
  for (const z of [-1.76, -1.48]) box(S, mat('#c0392b'), -0.3, B.top + 0.03, z - 0.02, 0.04, HUB[1] - B.top - 0.01, 0.03);
  add(S, new THREE.CylinderGeometry(0.008, 0.008, 0.32, 8), mat('#8d949c'), HUB[0], HUB[1], HUB[2], { rx: Math.PI / 2 });
  box(S, mat('#c0392b'), -0.14, B.top, -1.66, 0.3, 0.03, 0.08);
  box(S, mat('#c0392b'), 0.1, B.top + 0.03, -1.64, 0.035, KNOB[1] - B.top - 0.05, 0.035);
  add(S, new THREE.SphereGeometry(0.03, 12, 10), mat('#2b2e36'), KNOB[0], KNOB[1], KNOB[2]);
  box(S, mat('#8d949c'), 0.05, 1.255, -1.63, 0.06, 0.015, 0.015, 0, { cast: false }); // caliper finger toward the rim
  S.add(truWheel); truWheel.position.set(...HUB);
  wheel(truWheel, WR, '#2b2e36', '#d9dde0', 24);
  add(truWheel, new THREE.CylinderGeometry(0.05, 0.05, 0.03, 18), mat('#5b6270'), 0, 0, -0.05, { rx: Math.PI / 2, cast: false }); // cassette
  box(truWheel, mat('#f2a02c'), -0.012, WR - 0.1, 0.018, 0.024, 0.05, 0.008, 0, { cast: false }); // orange spoke reflector (shows the spin)
  add(S, new THREE.CylinderGeometry(0.025, 0.025, 0.4, 10), mat('#2f6fb3'), -0.78, B.top + 0.2, -1.85); // floor pump on the bench
  box(S, mat('#2f6fb3'), -0.86, B.top, -1.9, 0.16, 0.02, 0.1);
  box(S, mat('#5b6270'), -0.75, B.top, -1.66, 0.2, 0.035, 0.12); // parts tray
}
// pegboard of tools (2.5 cm board; tools painted on its face)
{
  const peg = ctex('pegb', 512, 360, (g, w, h) => {
    g.fillStyle = '#c99c66'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#8a6440'; for (let y = 12; y < h; y += 22) for (let x = 12; x < w; x += 22) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
    g.lineJoin = 'round'; g.lineCap = 'round';
    const wrench = (x, y, L) => { g.save(); g.translate(x, y); g.fillStyle = '#9aa1ab'; g.strokeStyle = INK; g.lineWidth = 4;
      g.beginPath(); g.rect(-6, 0, 12, L); g.fill(); g.stroke(); g.beginPath(); g.arc(0, 0, 15, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#c99c66'; g.fillRect(-5, -16, 10, 16);
      g.fillStyle = '#9aa1ab'; g.beginPath(); g.arc(0, L, 11, 0, 7); g.fill(); g.stroke(); g.restore(); };
    for (let i = 0; i < 5; i++) wrench(40 + i * 34, 50, 80 + i * 18);
    const driver = (x, y, c) => { g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(x - 9, y, 18, 52); g.fill(); g.stroke(); g.fillStyle = '#9aa1ab'; g.beginPath(); g.rect(x - 3, y + 52, 6, 60); g.fill(); g.stroke(); };
    driver(250, 40, '#e8483f'); driver(282, 40, '#ffd84a'); driver(314, 40, '#2f6fb3'); driver(346, 40, '#56a85e');
    g.save(); g.translate(430, 50); for (const s of [-1, 1]) { g.fillStyle = '#e8483f'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 30); g.lineTo(s * 22, 130); g.lineTo(s * 10, 134); g.lineTo(-s * 2, 36); g.closePath(); g.fill(); g.stroke(); }
    g.fillStyle = '#9aa1ab'; g.beginPath(); g.moveTo(-8, 36); g.lineTo(0, -10); g.lineTo(8, 36); g.closePath(); g.fill(); g.stroke(); g.restore();
    for (let i = 0; i < 3; i++) { g.fillStyle = ['#ffd84a', '#2f6fb3', '#e8833a'][i]; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.rect(50 + i * 30, 230, 16, 90); g.fill(); g.stroke(); }
    for (let i = 0; i < 6; i++) { g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.moveTo(200 + i * 22, 230); g.lineTo(200 + i * 22, 260 + i * 10); g.lineTo(214 + i * 22, 268 + i * 10); g.stroke(); g.strokeStyle = '#9aa1ab'; g.lineWidth = 4; g.stroke(); }
    g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(420, 270, 40, 0, 7); g.stroke(); g.strokeStyle = '#9aa1ab'; g.lineWidth = 4; g.stroke(); g.beginPath(); g.arc(420, 270, 30, 0, 7); g.stroke();
    g.strokeStyle = '#6b4a2e'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  });
  const pb = add(S, new THREE.BoxGeometry(1.35, 0.95, 0.025), [mat('#c99c66'), mat('#c99c66'), mat('#c99c66'), mat('#c99c66'), mat('#ffffff', peg), mat('#c99c66')], -0.575, 1.595, -3.1875, { cast: false });
  box(S, mat('#6b4a2e'), -1.2, 0.98, -3.2, 1.25, 0.03, 0.18); // shelf under it with paint cans (plain)
  for (let i = 0; i < 4; i++) add(S, new THREE.CylinderGeometry(0.05, 0.05, 0.1, 14), mat(['#e8483f', '#2f6fb3', '#ffd84a', '#56a85e'][i]), -1.05 + i * 0.16, 1.06, -3.1);
}
// wall clock (rim on the wall, face 3 cm proud of the wall); st.clock = [h, m]
let clockFaceMesh;
{
  add(S, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 32), mat('#2b2e36'), 0.75, 2.3, -3.175, { rx: Math.PI / 2, cast: false });
  clockFaceMesh = add(S, new THREE.CircleGeometry(0.175, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', map: P.clockFace(10, 0) }), 0.75, 2.3, -3.14, { cast: false, recv: false });
  reg('wall clock', 'shop', clockFaceMesh);
}
// repair stand with a bike clamped by its seat post (wheels off the floor)
{
  const b = bike(S, 1.0, 0.86, -2.6, '#2a9d8f');
  const sp = [1.0 + b.seatPost[0], 0.86 + b.seatPost[1]];
  const PX = 0.62, PZ = -2.3;
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.4; add(S, new THREE.BoxGeometry(0.04, 0.03, 0.42), mat('#3b3f52'), PX + Math.sin(a) * 0.19, 0.015, PZ + Math.cos(a) * 0.19, { ry: a }); }
  add(S, new THREE.CylinderGeometry(0.025, 0.025, sp[1], 10), mat('#c0392b'), PX, sp[1] / 2, PZ);
  const A = new THREE.Vector3(PX, sp[1], PZ), Bv = new THREE.Vector3(sp[0], sp[1], -2.6), L = A.distanceTo(Bv);
  const arm = add(S, new THREE.CylinderGeometry(0.018, 0.018, L, 8), mat('#c0392b'), (A.x + Bv.x) / 2, sp[1], (A.z + Bv.z) / 2);
  arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Bv.clone().sub(A).normalize());
  box(S, mat('#1b1a22'), sp[0] - 0.05, sp[1] - 0.05, -2.65, 0.1, 0.1, 0.1); // clamp jaws around the seat post
}
// bikes hanging from ceiling hooks (two hooks each, rods from the ceiling down to hooks under the wheel tops)
{
  const hang = (x, z, col) => { bike(S, x, 2.42, z, col, 0.95); const top = 2.42 + 0.32 * 0.95;
    for (const dx of [-0.43, 0.43]) { add(S, new THREE.CylinderGeometry(0.006, 0.006, 3.0 - top, 6), mat('#3b3f52'), x + dx, (3.0 + top) / 2, z, { cast: false });
      add(S, new THREE.TorusGeometry(0.03, 0.006, 6, 12, Math.PI), mat('#3b3f52'), x + dx, top - 0.005, z, { rz: Math.PI, cast: false }); } };
  hang(-0.55, -2.85, '#e8833a'); hang(1.75, -2.85, '#7a45c9'); hang(-2.0, -2.5, '#7a45c9'); // same two frame colours everywhere in the shop
}
// ======================= PREP (Sunday insert) =======================
const PX0 = 30;
const PR = new THREE.Group(); scene.add(PR); PR.position.set(PX0, 0, 0);
export const PREP = { x: PX0, top: 0.92, zc: -1.0, zBack: -1.08 };
{
  box(PR, mat('#ffffff', P.wood('#d9b98a', '#a8865a', 'prepfloor')), -4, -0.1, -3.3, 8, 0.1, 6, 1.2, { cast: false });
  box(PR, mat('#ffffff', P.plaster('#cfe6d6', 'prepwall')), -4, 0, -3.4, 8, 3.0, 0.2, 2.5, { cast: false });          // wall face z −3.2
  box(PR, mat('#ffffff', P.tiles('#ffffff', '#cfd8dc', 6)), -2.0, 0.92, -3.2, 4.0, 0.6, 0.03, 1.2, { cast: false });   // backsplash 3 cm proud
  box(PR, mat('#ffffff', P.cabinet('#5fa3a0')), -2.0, 0, -3.2, 4.0, 0.88, 0.6, 0.6);
  box(PR, mat('#f4f1ea'), -2.02, 0.88, -3.2, 4.04, 0.04, 0.63);
  box(PR, mat('#ffffff', P.cabinet('#5fa3a0')), -2.0, 1.75, -3.2, 1.3, 0.7, 0.35, 0.6);
  box(PR, mat('#ffffff', P.cabinet('#5fa3a0')), 0.7, 1.75, -3.2, 1.3, 0.7, 0.35, 0.6);
  box(PR, mat('#f4f1ea'), -0.6, 1.55, -3.2, 1.2, 0.95, 0.04, 0, { cast: false });
  add(PR, new THREE.PlaneGeometry(1.08, 0.83), flat('#ffffff', P.cityDay()), 0, 2.025, -3.13, { cast: false, recv: false });
  box(PR, mat('#f4f1ea'), -0.03, 1.55, -3.11, 0.06, 0.95, 0.04, 0, { cast: false });
  box(PR, mat('#2b2e36'), 0.9, 0.92, -3.05, 0.6, 0.02, 0.45, 0, { cast: false });
  add(PR, new THREE.CylinderGeometry(0.09, 0.1, 0.16, 16), mat('#e8483f'), 1.05, 1.02, -2.85);
  add(PR, new THREE.CylinderGeometry(0.16, 0.16, 0.12, 20), mat('#9aa1ab'), 1.35, 1.0, -2.85); // pasta pot
  box(PR, mat('#e9eef3'), 2.05, 0, -3.15, 0.8, 1.9, 0.7);
  box(PR, mat('#9aa1ab'), 2.12, 0.9, -2.44, 0.04, 0.5, 0.04, 0, { cast: false });
  box(PR, mat('#ffffff', P.cabinet('#3f6f8f')), -1.0, 0, -1.04, 2.0, 0.88, 0.5);
  box(PR, mat('#ffffff', P.wood('#e9d6b0', '#c9a97a', 'preptop')), -1.03, 0.88, -1.08, 2.06, 0.04, 0.56, 0.8);
  for (const x of [-0.75, -0.25, 0.25, 0.75]) { box(PR, mat('#36607c'), x - 0.23, 0.08, -0.54, 0.46, 0.72, 0.025, 0, { cast: false }); box(PR, mat('#d9dde0'), x - 0.08, 0.7, -0.505, 0.16, 0.025, 0.03, 0); } // door panels 2.5 cm proud + handles
  box(PR, mat('#e8833a'), 0.45, 0.4, -0.512, 0.2, 0.3, 0.03, 0); // tea towel hanging on a door (front face 3.3 cm proud of the panel)
}
// ---------------- containers ----------------
const strandsT = ctex('palm', 256, 256, (g, w, h) => { g.fillStyle = '#efe6c4'; g.fillRect(0, 0, w, h);
  g.lineCap = 'round'; for (let i = 0; i < 70; i++) { g.strokeStyle = i % 3 ? '#fbf6e4' : '#cfc08a'; g.lineWidth = 3; g.beginPath(); const y = (i * 37) % h, x0 = (i * 53) % w;
    g.moveTo(x0 - 60, y); g.bezierCurveTo(x0 - 20, y - 18, x0 + 20, y + 18, x0 + 60, y - 4); g.stroke(); } });
const rotiniT = ctex('roti', 256, 256, (g, w, h) => { g.fillStyle = '#d99a3a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 34; i++) { const x = (i * 71) % w, y = (i * 113) % h, a = (i % 5) * 0.6; g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = '#f2c46a'; g.strokeStyle = '#8a5a17'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 30, 11, 0, 0, 7); g.fill(); g.stroke();
    for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 11 - 5, -10); g.lineTo(k * 11 + 5, 10); g.stroke(); } g.restore(); } });
const sauceM = mat('#c8402c'), sauceDot = mat('#e8735a');
const clearM = new THREE.MeshLambertMaterial({ color: '#e6f4fb', transparent: true, opacity: 0.3, depthWrite: false });
const clearEdge = mat('#a9d3e6');
const lidM = new THREE.MeshLambertMaterial({ color: '#9fd6ee', transparent: true, opacity: 0.6, depthWrite: false });
export const CW = 0.16, CH = 0.06, CD = 0.115;
function container(parent, kind) {
  const g = new THREE.Group(); parent.add(g);
  const hidden = new THREE.MeshBasicMaterial({ visible: false });
  add(g, new THREE.BoxGeometry(CW, CH, CD), [clearM, clearM, hidden, clearM, clearM, clearM], 0, CH / 2, 0, { cast: false, recv: false });
  for (const [x, z, w, d] of [[0, CD / 2, CW, 0.006], [0, -CD / 2, CW, 0.006], [CW / 2, 0, 0.006, CD], [-CW / 2, 0, 0.006, CD]]) add(g, new THREE.BoxGeometry(w, 0.007, d), clearEdge, x, CH - 0.0035, z, { cast: false });
  const food = new THREE.Group(); g.add(food);
  const fm = mat('#ffffff', kind === 'rotini' ? rotiniT : strandsT);
  const mound = add(food, new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), fm, 0, 0.004, 0, { cast: false });
  mound.scale.set(CW * 0.46, 0.039, CD * 0.44);
  const sauce = add(food, new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), sauceM, 0.008, 0.033, 0.0, { cast: false });
  sauce.scale.set(0.045, 0.02, 0.032);
  for (const [x, z] of [[-0.016, 0.01], [0.026, -0.01], [0.006, 0.018]]) add(food, new THREE.SphereGeometry(0.005, 6, 5), sauceDot, x, 0.047, z, { cast: false });
  const lid = new THREE.Group(); parent.add(lid);
  add(lid, new THREE.BoxGeometry(CW + 0.012, 0.012, CD + 0.012), lidM, 0, 0.006, 0, { cast: false, recv: false });
  for (const s of [-1, 1]) add(lid, new THREE.BoxGeometry(CW + 0.014, 0.007, 0.007), mat('#4fb3d9'), 0, 0.009, s * (CD + 0.012) / 2, { cast: false });
  return { g, food, mound, sauce, lid, kind };
}
export const SLOTX = [-0.36, -0.18, 0, 0.18, 0.36];
const palm5 = SLOTX.map(() => container(PR, 'palmini')), roti5 = SLOTX.map(() => container(PR, 'rotini'));
// two lid stacks: left (lids for slots 0-2, left hand) and right (slots 3-4, right hand)
export const STACKS = [[-0.56, PREP.top, -1.0, 3], [0.56, PREP.top, -1.0, 2]];
const stackLids = STACKS.map(([x, y, z, n]) => { const grp = new THREE.Group(); PR.add(grp); grp.position.set(x, y, z); const arr = [];
  for (let i = 0; i < n; i++) { const l = new THREE.Group(); grp.add(l); add(l, new THREE.BoxGeometry(CW + 0.012, 0.012, CD + 0.012), lidM, 0, 0.006, 0, { cast: false, recv: false });
    add(l, new THREE.BoxGeometry(CW + 0.016, 0.005, CD + 0.016), mat('#4fb3d9'), 0, 0.0025, 0, { cast: false }); l.position.set(0, i * 0.014, 0); arr.push(l); } return arr; });
// packs: PALMINI pouch / PROTEIN+ ROTINI box (short labels, drawn in our style)
// pack labels are drawn again once the Archivo font is loaded (first setWorld call); text is fitted to the label width
const REDRAW = [];
const packT = (key, bg, band, l1, l2, draw) => { const paint = (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, 30, w, 104);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff';
  const fit = (t, px, y) => { g.font = `${px}px Archivo, Arial`; const tw = g.measureText(t).width; if (tw > w - 36) g.font = `${Math.floor(px * (w - 36) / tw)}px Archivo, Arial`; g.fillText(t, w / 2, y); };
  fit(l1, 50, 66); if (l2) fit(l2, 30, 110);
  draw(g, w, h); g.lineWidth = 10; g.strokeStyle = INK; g.strokeRect(0, 0, w, h); };
  const t = ctex(key, 256, 320, paint); REDRAW.push(() => { paint(t.image.getContext('2d'), 256, 320); t.needsUpdate = true; }); return t; };
let redrawn = false;
const pouchT = packT('ppalm', '#f4f1e2', '#3f8f4f', 'PALMINI', 'HEARTS OF PALM', (g) => { g.lineCap = 'round';
  for (let i = 0; i < 14; i++) { g.strokeStyle = i % 2 ? '#e9dfb6' : '#bfb07a'; g.lineWidth = 5; g.beginPath(); const y = 170 + i * 9; g.moveTo(40, y); g.bezierCurveTo(100, y - 14, 150, y + 14, 216, y - 4); g.stroke(); } });
const boxT = packT('proti', '#2f6fb3', '#1b3f78', 'ROTINI', 'PROTEIN+', (g) => {
  for (let i = 0; i < 6; i++) { const x = 60 + (i % 3) * 68, y = 190 + Math.floor(i / 3) * 62; g.save(); g.translate(x, y); g.rotate(0.5); g.fillStyle = '#f2c46a'; g.strokeStyle = '#8a5a17'; g.lineWidth = 4;
    g.beginPath(); g.ellipse(0, 0, 30, 11, 0, 0, 7); g.fill(); g.stroke(); for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 11 - 5, -10); g.lineTo(k * 11 + 5, 10); g.stroke(); } g.restore(); } });
const pouch = new THREE.Group(); PR.add(pouch);
{ const side = mat('#f4f1e2'); add(pouch, new THREE.BoxGeometry(0.2, 0.25, 0.04), [side, side, side, side, flat('#ffffff', pouchT), side], 0, 0.125, 0); }
reg('palmini pouch', 'prep', pouch.children[0]);
pouch.position.set(-0.72, 0.92, -2.8); pouch.rotation.y = 0.12;
const pbox = new THREE.Group(); PR.add(pbox);
{ const side = mat('#2f6fb3'); add(pbox, new THREE.BoxGeometry(0.2, 0.25, 0.06), [side, side, side, side, flat('#ffffff', boxT), side], 0, 0.125, 0); }
reg('rotini box', 'prep', pbox.children[0]);
pbox.position.set(-0.72, 0.92, -2.8); pbox.rotation.y = 0.12;
{ const j = new THREE.Group(); PR.add(j); j.position.set(0.66, PREP.top, -2.8); // sauce jar (plain)
  add(j, new THREE.CylinderGeometry(0.045, 0.045, 0.12, 18), mat('#b8331f'), 0, 0.06, 0); add(j, new THREE.CylinderGeometry(0.048, 0.048, 0.03, 18), mat('#e9c46a'), 0, 0.135, 0);
  add(j, new THREE.CylinderGeometry(0.0475, 0.0475, 0.05, 18, 1, true), mat('#f4f1ea'), 0, 0.06, 0, { cast: false }); }
// ---------------- loose containers ----------------
export const oldBox = container(S, 'palmini');   // the old lunch on the counter (S9), lid on
export const eatBox = container(S, 'rotini');    // the one Ezra eats from (held, lid off)
export const heldBox = container(PR, 'palmini'); // S4: Ezra holds one up (lid on)
export const SETS = {
  shop: { group: S, light: { dir: [-0.4, 0.85, 0.55], tgt: [-0.4, 0, -1.6], lit: [1.42, 1.36, 1.26], shade: [0.62, 0.6, 0.8], lift: [0.04, 0.035, 0.05], bg: '#e3cf9f', sat: 1.06, tint: '#ffffff' } },
  prep: { group: PR, light: { dir: [0.45, 0.85, 0.55], tgt: [0, 0, -1.2], lit: [1.46, 1.4, 1.3], shade: [0.64, 0.64, 0.82], lift: [0.04, 0.04, 0.05], bg: '#cfe6d6', sat: 1.06, tint: '#ffffff' } },
};
// ---------------- per-frame state ----------------
// st.prep = { kind, lids: [0|1|{p,ry}] per slot, stack: lids left on the stack, hide: slot index not on the counter }
// st.spin = wheel angle (rad); st.clock = [h, m]; st.held = {p, ry, rx} (world, prep set); st.old = bool; st.eat = {p, ry, rx, level}
let lastClock = '';
const pose = (o, p, ry = 0, rx = 0) => { o.position.set(p[0], p[1], p[2]); o.rotation.set(rx, ry, 0); };
export function setWorld(st) {
  if (!redrawn && document.fonts.check('50px Archivo')) { redrawn = true; REDRAW.forEach((r) => r()); }
  truWheel.rotation.z = -(st.spin || 0);
  const ck = String(st.clock || [10, 0]); if (ck !== lastClock) { lastClock = ck; const [h, m] = st.clock || [10, 0]; clockFaceMesh.material.map = P.clockFace(h, m); clockFaceMesh.material.needsUpdate = true; }
  const pr = st.prep || { kind: 'palmini', lids: [0, 0, 0, 0, 0], stack: 5 };
  for (const [arr, k] of [[palm5, 'palmini'], [roti5, 'rotini']]) arr.forEach((c, i) => {
    const on = pr.kind === k && pr.hide !== i; c.g.visible = on; c.lid.visible = on && !!pr.lids[i];
    if (!on) return; pose(c.g, [SLOTX[i], PREP.top, PREP.zc]);
    const L = pr.lids[i]; if (L && typeof L === 'object') pose(c.lid, [L.p[0] - PX0, L.p[1], L.p[2]], L.ry || 0); else pose(c.lid, [SLOTX[i], PREP.top + CH, PREP.zc]);
  });
  stackLids.forEach((arr, k) => arr.forEach((l, i) => { l.visible = i < (pr.stacks ? pr.stacks[k] : arr.length); }));
  pouch.visible = pr.kind === 'palmini'; pbox.visible = pr.kind === 'rotini';
  heldBox.g.visible = heldBox.lid.visible = !!st.held;
  if (st.held) { pose(heldBox.g, [st.held.p[0] - PX0, st.held.p[1], st.held.p[2]], st.held.ry || 0, st.held.rx || 0);
    const up = new THREE.Vector3(0, CH, 0).applyEuler(new THREE.Euler(st.held.rx || 0, st.held.ry || 0, 0));
    pose(heldBox.lid, [st.held.p[0] - PX0 + up.x, st.held.p[1] + up.y, st.held.p[2] + up.z], st.held.ry || 0, st.held.rx || 0); }
  oldBox.g.visible = oldBox.lid.visible = !!st.old;
  if (st.old) { pose(oldBox.g, [-1.68, COUNTER.top, -1.12], 0.1); pose(oldBox.lid, [-1.68, COUNTER.top + CH, -1.12], 0.1); }
  eatBox.g.visible = !!st.eat; eatBox.lid.visible = false;
  if (st.eat) { pose(eatBox.g, st.eat.p, st.eat.ry || 0, st.eat.rx || 0); const L = st.eat.level ?? 1; eatBox.food.scale.set(0.6 + 0.4 * L, Math.max(0.05, L), 0.6 + 0.4 * L); eatBox.food.visible = L > 0.03; }
}
