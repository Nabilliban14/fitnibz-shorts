// Eleven Mondays (Dec 30, cutting, Type B) — office set adapted from examples/vending (Dana vs. the Vending Machine):
// back kitchenette wall, island, Dana's STANDING desk (top 0.98 m: meal-prep container, mustard tote bag, monitor),
// a neighbour desk, and a rebuilt vending machine with an open shelf cavity (3D snacks), a keypad column and a pickup
// bin at hand height, so the king-size candy bar visibly drops and Dana takes it out of the bin.
// Camera conventions: desk shots look +z from the island side (screen right = world -x); machine shots look -z.
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import * as P from './paint.js';

export const office = new THREE.Group();
scene.add(office);
export const TEXTPROPS = [];

export const DESK = { x: -0.55, z: 2.95, top: 0.98 };   // Dana's standing desk; she stands at z + 0.5 facing the camera
export const DANA_DESK = { x: DESK.x, z: DESK.z + 0.5 };
export const MEAL = { x: DESK.x + 0.12, z: DESK.z - 0.12 };          // meal-prep container (camera side of the desk)
export const BAG = { x: DESK.x - 0.5, z: DESK.z - 0.02, h: 0.3 };    // tote bag (screen right of Dana in desk shots)
export const VEND = { x: 5.6, z: -2.8, front: -2.0 };                 // machine group origin; front face world z -2.0
// machine-local points (x right, y up, z out of the front)
export const KEYPAD = [-0.355, 1.21, 0.83];
export const BIN = [-0.12, 0.89, 0.62];        // candy resting in the pickup bin
export const SLOT = [0.22, 1.485, 0.6];        // hero candy upright on the middle shelf
let clockMesh = null;
export const candy = new THREE.Group();
export const davidBag = new THREE.Group();

// ---------------- office ----------------
{
  const G = office;
  const wallMint = mat('#ffffff', P.plaster('#cfe6d6', 'mint'));
  const wallCream = mat('#ffffff', P.plaster('#f1e4cc', 'cream'));
  const floor = mat('#ffffff', P.tiles('#d8cfc0', '#9c8f7e', 4));
  box(G, floor, -7, -0.1, -3.2, 14, 0.1, 9.2, 2.4, { cast: false });
  box(G, wallMint, -7, 0, -3.4, 14, 3.1, 0.2, 2.5, { cast: false });
  box(G, wallCream, -7.2, 0, -3.4, 0.2, 3.1, 9.4, 2.5, { cast: false });
  box(G, wallCream, 6.8, 0, -3.4, 0.2, 3.1, 9.4, 2.5, { cast: false });
  box(G, wallCream, -7, 0, 5.8, 14, 3.1, 0.2, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -7, 3.0, -3.4, 14, 0.12, 9.4, 0, { cast: false });
  for (const x of [-3, 0.5, 4]) for (const z of [-1, 2.5]) box(G, flat('#fffbea'), x - 0.6, 2.97, z - 0.3, 1.2, 0.03, 0.6, 0, { cast: false });
  box(G, mat('#8c7d6c'), -7, 0, -3.2, 14, 0.1, 0.04, 0, { cast: false });
  // kitchenette
  const cab = mat('#ffffff', P.cabinet('#f3efe6'));
  const top = mat('#ffffff', P.wood('#c99868', '#6a4326', 'top'));
  for (let i = 0; i < 6; i++) box(G, cab, -3.8 + i * 0.6, 0.08, -3.2, 0.6, 0.8, 0.6);
  box(G, mat('#3b3540'), -3.8, 0, -3.15, 3.6, 0.08, 0.55);
  box(G, top, -3.85, 0.88, -3.22, 3.7, 0.05, 0.66, 0.6);
  for (let i = 0; i < 4; i++) box(G, cab, -3.8 + i * 0.6, 1.62, -3.2, 0.6, 0.72, 0.36);
  box(G, mat('#d8e3e8'), -3.8, 0.93, -3.2, 3.6, 0.69, 0.04, 0, { cast: false });
  box(G, mat('#b9c2c9'), -1.55, 0.89, -3.05, 0.6, 0.05, 0.42);
  add(G, new THREE.CylinderGeometry(0.02, 0.02, 0.32, 10), mat('#aeb6bd'), -1.25, 1.07, -3.1);
  box(G, mat('#2f2b33'), -3.35, 0.93, -3.12, 0.42, 0.52, 0.38);
  box(G, mat('#d64545'), -3.33, 1.33, -2.72, 0.38, 0.08, 0.03, 0, { cast: false });
  add(G, new THREE.SphereGeometry(0.16, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#4f8fd6'), -2.35, 1.09, -2.95, { rx: Math.PI });
  for (const [dx, c] of [[-0.06, '#e8483f'], [0.06, '#f2c14e'], [0, '#7cc36a']]) add(G, new THREE.SphereGeometry(0.06, 14, 10), mat(c), -2.35 + dx, 1.0 + (dx ? 0 : 0.06), -2.95);
  box(G, mat('#dfe4e8'), 0.2, 0, -3.2, 0.85, 1.95, 0.72);
  box(G, mat('#a9b2b9'), 0.95, 0.95, -2.44, 0.04, 0.6, 0.04);
  box(G, mat('#e8ecef'), -5.1, 0, -3.05, 0.42, 1.0, 0.42);
  add(G, new THREE.CylinderGeometry(0.17, 0.17, 0.42, 20), mat('#8fd0f2'), -4.89, 1.24, -2.84);
  add(G, new THREE.CylinderGeometry(0.22, 0.18, 0.4, 16), mat('#c4673f'), -6.4, 0.2, -2.6);
  for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.2, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -6.4 + 0.18 * Math.cos(i * 0.9), 0.6 + 0.12 * (i % 3), -2.6 + 0.18 * Math.sin(i * 0.9));
  // window + clock on the back wall
  box(G, mat('#f4f1ea'), 2.0, 0.9, -3.2, 2.6, 1.6, 0.06, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(2.4, 1.4), flat('#ffffff', P.cityDay()), 3.3, 1.7, -3.1, { cast: false, recv: false });
  clockMesh = add(G, new THREE.CircleGeometry(0.21, 40), flat('#ffffff', P.clockFace(3)), 1.45, 2.3, -3.15, { cast: false, recv: false });
  add(G, new THREE.TorusGeometry(0.21, 0.025, 8, 40), mat('#2a2230'), 1.45, 2.3, -3.15);
  add(G, new THREE.PlaneGeometry(0.55, 0.73), mat('#ffffff', P.poster('#4f8fd6', '#2a9d8f', '#f2c14e')), -5.6, 1.75, -3.15, { cast: false });
  // (island removed: desk shots film from that spot)
  // ---- Dana's standing desk ----
  const deskTop = mat('#ffffff', P.wood('#f0dcc0', '#8a6a45', 'desk')), leg = mat('#4a4f5c');
  { const dx = DESK.x, dz = DESK.z, T = DESK.top;
    box(G, deskTop, dx - 0.8, T - 0.04, dz - 0.38, 1.6, 0.04, 0.76);
    for (const sx of [-0.72, 0.68]) { box(G, leg, dx + sx, 0, dz - 0.05, 0.05, T - 0.04, 0.1); box(G, leg, dx + sx - 0.02, 0, dz - 0.33, 0.09, 0.03, 0.66); }
    box(G, mat('#e9e4d8'), dx - 0.72, 0.42, dz - 0.36, 1.44, 0.5, 0.02);
    const mx = dx + 0.5;
    box(G, mat('#2b2e36'), mx - 0.27, T + 0.2, dz + 0.02, 0.54, 0.34, 0.03);
    box(G, mat('#2b2e36'), mx - 0.03, T, dz + 0.0, 0.06, 0.22, 0.06);
    box(G, mat('#2b2e36'), mx - 0.12, T, dz - 0.06, 0.24, 0.015, 0.16);
    add(G, new THREE.PlaneGeometry(0.5, 0.3), flat('#ffffff', P.monitorScreen()), mx, T + 0.37, dz + 0.052, { cast: false, recv: false });
    box(G, mat('#3d4250'), dx - 0.2, T, dz + 0.16, 0.4, 0.015, 0.13);
    add(G, new THREE.CylinderGeometry(0.045, 0.04, 0.1, 14), mat('#2a9d8f'), dx + 0.22, T + 0.05, dz + 0.12);
    add(G, new THREE.CylinderGeometry(0.06, 0.05, 0.1, 12), mat('#c4673f'), dx + 0.62, T + 0.05, dz + 0.26);
    add(G, new THREE.SphereGeometry(0.08, 10, 8), mat('#56a85e'), dx + 0.62, T + 0.16, dz + 0.26);
  }
  // meal-prep container: black tray, white rice mound, sliced chicken, broccoli
  { const g = new THREE.Group(); G.add(g); g.position.set(MEAL.x, DESK.top, MEAL.z);
    box(g, mat('#26282f'), -0.13, 0, -0.09, 0.26, 0.05, 0.18);
    box(g, mat('#3a3d46'), -0.005, 0.0, -0.09, 0.01, 0.055, 0.18, 0, { cast: false });
    const rice = add(g, new THREE.SphereGeometry(0.06, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#fbf7ef'), -0.065, 0.035, 0);
    rice.scale.set(1.0, 0.55, 1.25);
    for (let i = 0; i < 4; i++) { const s = add(g, new THREE.BoxGeometry(0.075, 0.018, 0.03), mat(i % 2 ? '#c98a4a' : '#b8773a'), 0.06, 0.05 + i * 0.004, -0.05 + i * 0.033); s.rotation.z = 0.25; }
    for (const [x, z] of [[0.035, 0.06], [0.09, 0.055]]) { add(g, new THREE.SphereGeometry(0.022, 10, 8), mat('#3f8f4f'), x, 0.07, z); add(g, new THREE.CylinderGeometry(0.008, 0.008, 0.03, 6), mat('#7cc36a'), x, 0.05, z); }
  }
  // tote bag (mustard, dark opening, two handles)
  { const g = new THREE.Group(); G.add(g); g.position.set(BAG.x, DESK.top, BAG.z);
    box(g, mat('#e9b949'), -0.16, 0, -0.07, 0.32, BAG.h, 0.14);
    box(g, mat('#2a2230'), -0.145, BAG.h - 0.005, -0.055, 0.29, 0.01, 0.11, 0, { cast: false });
    box(g, mat('#d9a43a'), -0.165, BAG.h * 0.45, -0.075, 0.33, 0.05, 0.03, 0, { cast: false });
    for (const xx of [-0.13, 0.13]) add(g, new THREE.TorusGeometry(0.06, 0.012, 8, 20, Math.PI), mat('#b8862c'), xx, BAG.h, 0, { ry: Math.PI / 2 }); // handles at the short ends, the opening between them stays clear
    g.add(davidBag);
  }
  // neighbour desk (sitting desk) further left on screen (world +x)
  { const dx = DESK.x + 2.4, dz = DESK.z + 0.1;
    box(G, deskTop, dx - 0.75, 0.72, dz - 0.38, 1.5, 0.04, 0.76);
    for (const sx of [-0.7, 0.66]) box(G, leg, dx + sx, 0, dz - 0.33, 0.04, 0.72, 0.66);
    box(G, mat('#e9e4d8'), dx - 0.72, 0.3, dz - 0.36, 1.44, 0.42, 0.02);
    box(G, mat('#2b2e36'), dx + 0.23, 0.92, dz + 0.02, 0.54, 0.34, 0.03);
    box(G, mat('#2b2e36'), dx + 0.47, 0.76, dz, 0.06, 0.18, 0.06);
    box(G, mat('#2f3448'), dx - 0.25, 0.45, dz + 0.42, 0.5, 0.08, 0.48);
    box(G, mat('#2f3448'), dx - 0.25, 0.53, dz + 0.86, 0.5, 0.55, 0.06);
  }
  // front wall behind the desks: poster + window
  add(G, new THREE.PlaneGeometry(0.6, 0.8), mat('#ffffff', P.poster('#2a9d8f', '#f2c14e', '#ffffff')), DESK.x + 1.4, 1.75, 5.75, { cast: false, ry: Math.PI });
  box(G, mat('#f4f1ea'), -4.2, 0.9, 5.7, 2.6, 1.6, 0.06, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(2.4, 1.4), flat('#ffffff', P.cityDay()), -2.9, 1.7, 5.66, { cast: false, recv: false, ry: Math.PI });
  box(G, mat('#ffffff', P.carpet('#9fb4c7')), -4, 0, 1.9, 8, 0.006, 3.6, 2, { cast: false });
  // bookshelf near the machine for depth
  box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'shelf')), 3.3, 0, -3.15, 0.9, 1.6, 0.34);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) box(G, mat(['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e', '#c39be0', '#f08a2c'][(i + r) % 6]), 3.36 + i * 0.13, 0.12 + r * 0.5, -3.08, 0.1, 0.3 + 0.06 * ((i * 7 + r) % 3), 0.24);
}

// ---------------- vending machine (open shelf cavity, keypad column, pickup bin) ----------------
export const vend = new THREE.Group(); office.add(vend); vend.position.set(VEND.x, 0, VEND.z);
{
  const G = vend, red = mat('#c0392b'), redD = mat('#a8322a'), dark = mat('#20232c');
  box(G, red, -0.5, 0, 0, 1.0, 1.95, 0.12);
  box(G, red, -0.5, 0, 0, 0.06, 1.95, 0.8);
  box(G, red, 0.44, 0, 0, 0.06, 1.95, 0.8);
  box(G, redD, -0.52, 1.82, -0.02, 1.04, 0.13, 0.84);
  box(G, red, -0.44, 0, 0.1, 0.88, 0.84, 0.7);
  box(G, red, -0.44, 1.0, 0.1, 0.88, 0.12, 0.7);
  box(G, red, -0.44, 1.12, 0.1, 0.22, 0.7, 0.7);
  box(G, dark, -0.22, 1.12, 0.12, 0.66, 0.7, 0.02, 0, { cast: false });
  box(G, mat('#ffd24a'), -0.5, 1.76, 0.8, 1.0, 0.04, 0.04, 0, { cast: false });
  // pickup bin: dark recess y 0.84..1.0 with a steel lip
  box(G, mat('#15171d'), -0.38, 0.84, 0.3, 0.76, 0.16, 0.02, 0, { cast: false });
  box(G, mat('#2b2e36'), -0.38, 0.84, 0.3, 0.76, 0.02, 0.5);
  box(G, mat('#9aa3ad'), -0.4, 0.81, 0.78, 0.8, 0.05, 0.06);
  const cols = ['#f2c14e', '#4f8fd6', '#56a85e', '#f06ea9', '#f08a2c', '#7a3b1f', '#c39be0', '#e8483f', '#2a9d8f'];
  for (let r = 0; r < 3; r++) {
    const y = 1.14 + r * 0.23;
    box(G, mat('#c9ced6'), -0.22, y, 0.14, 0.66, 0.015, 0.62);
    for (let i = 0; i < 4; i++) {
      if (r === 1 && i === 3) continue;
      const x = -0.15 + i * 0.125;
      add(G, new THREE.TorusGeometry(0.03, 0.005, 6, 14), mat('#aab2bc'), x, y + 0.05, 0.72, { rx: Math.PI / 2 });
      box(G, mat(cols[(i + r * 3) % 9]), x - 0.045, y + 0.015, 0.52, 0.09, 0.15, 0.04);
      box(G, mat('#ffffff'), x - 0.03, y + 0.11, 0.56, 0.06, 0.02, 0.03, 0, { cast: false });
    }
  }
  add(G, new THREE.TorusGeometry(0.03, 0.005, 6, 14), mat('#aab2bc'), SLOT[0], 1.42, 0.72, { rx: Math.PI / 2 });
  // keypad column: display, 12 keys, coin slot
  box(G, dark, -0.4, 1.34, 0.8, 0.14, 0.08, 0.03, 0, { cast: false });
  box(G, mat('#7cffc4'), -0.385, 1.36, 0.82, 0.11, 0.04, 0.02, 0, { cast: false });
  for (let i = 0; i < 12; i++) box(G, mat(i === 7 ? '#ffd24a' : '#e9edf1'), -0.4 + (i % 3) * 0.045, 1.26 - Math.floor(i / 3) * 0.05, 0.8, 0.035, 0.035, 0.035, 0, { cast: false });
  box(G, dark, -0.37, 1.6, 0.8, 0.08, 0.03, 0.03, 0, { cast: false });
  // hero candy (one look: brown wrapper, red band)
  const cT = P.ctex('kingcandy', 128, 64, (g, w, h) => { g.fillStyle = '#6b3e22'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.fillRect(44, 0, 40, h); g.fillStyle = '#f4d7a8'; g.fillRect(0, 6, w, 4); g.fillRect(0, h - 10, w, 4); });
  const br = mat('#6b3e22');
  add(candy, new THREE.BoxGeometry(0.2, 0.06, 0.03), [br, br, br, br, mat('#ffffff', cT), mat('#ffffff', cT)], 0, 0, 0);
  G.add(candy);
}
// David bar peeking out of the tote (white wrapper, dark band) — same colours as the card prop 'david'
{ const dT = P.ctex('davidpeek', 64, 128, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f2937'; g.fillRect(0, 44, w, 40); });
  const wh = mat('#f4f1ea');
  const m = add(davidBag, new THREE.BoxGeometry(0.05, 0.16, 0.02), [wh, wh, wh, wh, mat('#ffffff', dT), mat('#ffffff', dT)], -0.06, BAG.h + 0.02, 0.0);
  m.rotation.z = 0.25; }

export const SETS = {
  office: { group: office, light: { dir: [-0.45, 0.85, 0.5], tgt: [2.5, 0, 0.0], lit: [1.42, 1.38, 1.3], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#cfe6d6', sat: 1.06, tint: '#ffffff' } },
};
/** per-frame world state: st.candy = [x,y,z,'up'|'flat', tilt] machine-local or null; st.peek = David bar in the tote; st.clock */
export function setWorld(st) {
  const c = st.candy; candy.visible = !!c;
  if (c) { candy.position.set(c[0], c[1], c[2]); if (c[3] === 'flat') candy.rotation.set(-Math.PI / 2 + 0.3, 0, 0.12); else candy.rotation.set(0, 0, Math.PI / 2 + (c[4] || 0)); }
  davidBag.visible = !!st.peek;
  const h = st.clock ?? 3; if (clockMesh.userData.h !== h) { clockMesh.material.map = P.clockFace(h); clockMesh.material.needsUpdate = true; clockMesh.userData.h = h; }
}
