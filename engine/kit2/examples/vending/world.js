// Sets: the office (break island, kitchenette wall, desks) and Dana's apartment at night (offset to x = 100).
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import * as P from './paint.js';

export const office = new THREE.Group(), night = new THREE.Group();
export const vend = new THREE.Group();
office.add(vend); vend.position.set(5.6, 0, -2.8);
scene.add(office, night);
night.position.set(100, 0, 0);

export const ISLAND = { x: 0, z: 0, top: 0.92 };
export const BOX = { x: -0.05, z: -0.02 }; // donut box on the island
export const DESK = { x: -0.55, z: 2.95 }; // Dana's desk (she sits at z + 0.45 facing -z)
const lidPivot = new THREE.Group();
let clockMesh = null;

// ---------------- office ----------------
{
  const G = office;
  const wallMint = mat('#ffffff', P.plaster('#cfe6d6', 'mint'));
  const wallCream = mat('#ffffff', P.plaster('#f1e4cc', 'cream'));
  const floor = mat('#ffffff', P.tiles('#d8cfc0', '#9c8f7e', 4));
  // floor 14 x 10, tiles 0.6 m
  box(G, floor, -7, -0.1, -3.2, 14, 0.1, 9.2, 2.4, { cast: false });
  box(G, wallMint, -7, 0, -3.4, 14, 3.1, 0.2, 2.5, { cast: false });              // kitchenette wall (back)
  box(G, wallCream, -7.2, 0, -3.4, 0.2, 3.1, 9.4, 2.5, { cast: false });          // left wall
  box(G, wallCream, 6.8, 0, -3.4, 0.2, 3.1, 9.4, 2.5, { cast: false });           // right wall
  box(G, wallCream, -7, 0, 5.8, 14, 3.1, 0.2, 2.5, { cast: false });              // front wall (behind desks)
  box(G, mat('#f6f3ec'), -7, 3.0, -3.4, 14, 0.12, 9.4, 0, { cast: false });       // ceiling
  // ceiling light panels
  for (const x of [-3, 0.5, 4]) for (const z of [-1, 2.5]) box(G, flat('#fffbea'), x - 0.6, 2.97, z - 0.3, 1.2, 0.03, 0.6, 0, { cast: false });
  // skirting
  const skirt = mat('#8c7d6c');
  box(G, skirt, -7, 0, -3.21, 14, 0.1, 0.03, 0, { cast: false });

  // kitchenette: lower cabinets + counter + upper cabinets + fridge + coffee machine + sink
  const cab = mat('#ffffff', P.cabinet('#f3efe6'));
  const top = mat('#ffffff', P.wood('#c99868', '#6a4326', 'top'));
  for (let i = 0; i < 6; i++) box(G, cab, -3.8 + i * 0.6, 0.08, -3.2, 0.6, 0.8, 0.6);
  box(G, mat('#3b3540'), -3.8, 0, -3.15, 3.6, 0.08, 0.55);
  box(G, top, -3.85, 0.88, -3.22, 3.7, 0.05, 0.66, 0.6);
  for (let i = 0; i < 4; i++) box(G, cab, -3.8 + i * 0.6, 1.62, -3.2, 0.6, 0.72, 0.36);
  box(G, mat('#d8e3e8'), -3.8, 0.93, -3.2, 3.6, 0.69, 0.01, 0, { cast: false }); // backsplash
  // sink
  box(G, mat('#b9c2c9'), -1.55, 0.89, -3.05, 0.6, 0.05, 0.42);
  add(G, new THREE.CylinderGeometry(0.02, 0.02, 0.32, 10), mat('#aeb6bd'), -1.25, 1.07, -3.12);
  add(G, new THREE.CylinderGeometry(0.02, 0.02, 0.18, 10), mat('#aeb6bd'), -1.25, 1.22, -3.04, { rx: Math.PI / 2 });
  // coffee machine (dark body, red accents)
  box(G, mat('#2f2b33'), -3.35, 0.93, -3.12, 0.42, 0.52, 0.38);
  box(G, mat('#d64545'), -3.33, 1.33, -2.75, 0.38, 0.08, 0.02, 0, { cast: false });
  box(G, mat('#1d1a20'), -3.24, 0.93, -2.86, 0.2, 0.04, 0.12);
  add(G, new THREE.CylinderGeometry(0.11, 0.1, 0.18, 18), mat('#e9eef2'), -3.14, 1.54, -2.95);
  add(G, new THREE.CylinderGeometry(0.06, 0.055, 0.1, 16), mat('#f4f1ea'), -3.03, 0.99, -2.62);
  // fruit bowl + kettle
  add(G, new THREE.SphereGeometry(0.16, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#4f8fd6'), -2.35, 1.09, -2.95, { rx: Math.PI });
  for (const [dx, c] of [[-0.06, '#e8483f'], [0.06, '#f2c14e'], [0, '#7cc36a']]) add(G, new THREE.SphereGeometry(0.06, 14, 10), mat(c), -2.35 + dx, 1.0 + (dx ? 0 : 0.06), -2.95);
  // fridge
  box(G, mat('#dfe4e8'), 0.2, 0, -3.2, 0.85, 1.95, 0.72);
  box(G, mat('#a9b2b9'), 0.95, 0.95, -2.47, 0.04, 0.6, 0.04);
  box(G, mat('#a9b2b9'), 0.95, 1.4, -2.47, 0.04, 0.4, 0.04);
  for (const [x, y, c] of [[0.4, 1.6, '#f2c14e'], [0.62, 1.48, '#4f8fd6'], [0.48, 1.25, '#e8483f']]) box(G, mat(c), x, y, -2.48, 0.12, 0.09, 0.01, 0, { cast: false });
  // water cooler
  box(G, mat('#e8ecef'), -5.1, 0, -3.05, 0.42, 1.0, 0.42);
  add(G, new THREE.CylinderGeometry(0.17, 0.17, 0.42, 20), mat('#8fd0f2', null, { transparent: true, opacity: 0.85 }), -4.89, 1.24, -2.84);
  // plant
  add(G, new THREE.CylinderGeometry(0.22, 0.18, 0.4, 16), mat('#c4673f'), -6.4, 0.2, -2.6);
  for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.2, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -6.4 + 0.18 * Math.cos(i * 0.9), 0.6 + 0.12 * (i % 3), -2.6 + 0.18 * Math.sin(i * 0.9));
  // window on the back wall (right part), clock, posters
  box(G, mat('#f4f1ea'), 2.0, 0.9, -3.24, 2.6, 1.6, 0.06, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(2.4, 1.4), flat('#ffffff', P.cityDay()), 3.3, 1.7, -3.2, { cast: false, recv: false });
  box(G, mat('#f4f1ea'), 3.27, 0.9, -3.22, 0.06, 1.6, 0.05, 0, { cast: false });
  box(G, mat('#f4f1ea'), 2.0, 1.67, -3.22, 2.6, 0.05, 0.05, 0, { cast: false });
  clockMesh = add(G, new THREE.CircleGeometry(0.21, 40), flat('#ffffff', P.clockFace(9)), 1.45, 2.3, -3.19, { cast: false, recv: false });
  add(G, new THREE.TorusGeometry(0.21, 0.025, 8, 40), mat('#2a2230'), 1.45, 2.3, -3.19);
  add(G, new THREE.PlaneGeometry(0.55, 0.73), mat('#ffffff', P.poster('#4f8fd6', '#2a9d8f', '#f2c14e')), -5.6, 1.75, -3.18, { cast: false });
  add(G, new THREE.PlaneGeometry(0.55, 0.73), mat('#ffffff', P.poster('#f2c14e', '#e8483f', '#ffffff')), -7.0 + 0.11, 1.7, -0.8, { cast: false, ry: Math.PI / 2 });

  // ISLAND (break counter) with stools
  const isl = mat('#ffffff', P.cabinet('#4f8fd6'));
  box(G, isl, ISLAND.x - 0.85, 0.05, ISLAND.z - 0.38, 1.7, 0.83, 0.76);
  box(G, mat('#2f3448'), ISLAND.x - 0.8, 0, ISLAND.z - 0.33, 1.6, 0.06, 0.66);
  box(G, mat('#ffffff', P.wood('#e7c79a', '#7a5532', 'island')), ISLAND.x - 0.95, 0.87, ISLAND.z - 0.46, 1.9, 0.05, 0.92, 0.8);
  // napkins + paper cups on the island
  box(G, mat('#ffffff'), 0.55, 0.92, -0.2, 0.18, 0.05, 0.18);
  for (const dx of [0, 0.09]) add(G, new THREE.CylinderGeometry(0.04, 0.032, 0.1, 14), mat('#f4f1ea'), 0.62 + dx, 0.97, 0.18);

  // DONUT BOX (base + lid on a hinge at the back edge)
  const bw = 0.46, bd = 0.46, bh = 0.09, print = mat('#ffffff', P.boxPrint());
  const inner = mat('#fff7f0');
  box(G, inner, BOX.x - bw / 2, 0.92, BOX.z - bd / 2, bw, 0.006, bd, 0, { cast: false });
  box(G, print, BOX.x - bw / 2, 0.92, BOX.z - bd / 2, bw, bh, 0.008);
  box(G, print, BOX.x - bw / 2, 0.92, BOX.z + bd / 2 - 0.008, bw, bh, 0.008);
  box(G, print, BOX.x - bw / 2, 0.92, BOX.z - bd / 2, 0.008, bh, bd);
  box(G, print, BOX.x + bw / 2 - 0.008, 0.92, BOX.z - bd / 2, 0.008, bh, bd);
  lidPivot.position.set(BOX.x, 0.92 + bh, BOX.z - bd / 2); G.add(lidPivot);
  box(lidPivot, print, -bw / 2, 0, 0, bw, 0.008, bd);
  box(lidPivot, inner, -bw / 2 + 0.01, -0.004, 0.01, bw - 0.02, 0.004, bd - 0.02, 0, { cast: false });
  // 3 x 3 donuts (dough torus + icing torus + sprinkles)
  const dough = mat('#e0a35c'), icings = ['#f48fb1', '#7a4a2f', '#fff1d6', '#f48fb1', '#f7d36a', '#7a4a2f', '#c39be0', '#fff1d6', '#f48fb1'];
  const sprk = ['#ffe14d', '#4fc3f7', '#81c784', '#ffffff', '#7e57c2', '#e8483f'];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const x = BOX.x + (i - 1) * 0.145, z = BOX.z + (j - 1) * 0.145, y = 0.95;
    const d = add(G, new THREE.TorusGeometry(0.052, 0.026, 12, 28), dough, x, y, z, { rx: -Math.PI / 2 });
    const ic = add(G, new THREE.TorusGeometry(0.052, 0.022, 10, 28, Math.PI * 2), mat(icings[i * 3 + j]), x, y + 0.012, z, { rx: -Math.PI / 2 });
    ic.scale.set(1.02, 1.02, 0.85);
    if (icings[i * 3 + j] !== '#fff1d6') for (let k = 0; k < 7; k++) {
      const a = k * 0.9 + i, r = 0.052 + 0.012 * Math.sin(k * 2.1);
      box(G, mat(sprk[(k + j) % 6]), x + r * Math.cos(a), y + 0.034, z + r * Math.sin(a), 0.014, 0.006, 0.005, 0, { cast: false });
    }
  }

  // DESKS (Dana's desk + a neighbour), facing -z (towards the island)
  const deskTop = mat('#ffffff', P.wood('#f0dcc0', '#8a6a45', 'desk'));
  const leg = mat('#4a4f5c');
  for (const [dx, dz] of [[DESK.x, DESK.z], [DESK.x - 2.3, DESK.z + 0.1]]) {
    box(G, deskTop, dx - 0.75, 0.72, dz - 0.38, 1.5, 0.04, 0.76);
    for (const sx of [-0.7, 0.66]) box(G, leg, dx + sx, 0, dz - 0.33, 0.04, 0.72, 0.66);
    box(G, mat('#e9e4d8'), dx - 0.72, 0.3, dz - 0.36, 1.44, 0.42, 0.02); // modesty panel (front)
    // monitor faces +z (toward the sitter), back toward the island
    const mx = dx + 0.5;
    box(G, mat('#2b2e36'), mx - 0.27, 0.92, dz + 0.02, 0.54, 0.34, 0.03);
    box(G, mat('#2b2e36'), mx - 0.03, 0.76, dz + 0.0, 0.06, 0.18, 0.06);
    add(G, new THREE.PlaneGeometry(0.5, 0.3), flat('#ffffff', P.monitorScreen()), mx, 1.09, dz + 0.052, { cast: false, recv: false });
    box(G, mat('#3d4250'), dx - 0.2, 0.76, dz + 0.16, 0.4, 0.015, 0.13); // keyboard
    // chair behind the desk
    box(G, mat('#2f3448'), dx - 0.25, 0.45, dz + 0.42, 0.5, 0.08, 0.48);
    box(G, mat('#2f3448'), dx - 0.25, 0.53, dz + 0.86, 0.5, 0.55, 0.06);
    add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.42, 8), leg, dx, 0.22, dz + 0.66);
  }
  // desk props for Dana: mug, lunch bag, plant
  add(G, new THREE.CylinderGeometry(0.045, 0.04, 0.1, 14), mat('#2a9d8f'), DESK.x - 0.3, 0.81, DESK.z + 0.05);
  box(G, mat('#e8483f'), DESK.x - 0.68, 0.76, DESK.z - 0.1, 0.22, 0.2, 0.14); // lunch bag
  add(G, new THREE.CylinderGeometry(0.06, 0.05, 0.1, 12), mat('#c4673f'), DESK.x - 0.55, 0.81, DESK.z + 0.25);
  add(G, new THREE.SphereGeometry(0.08, 10, 8), mat('#56a85e'), DESK.x - 0.55, 0.92, DESK.z + 0.25);
  // posters on the front wall behind the desks + a big window
  add(G, new THREE.PlaneGeometry(0.6, 0.8), mat('#ffffff', P.poster('#2a9d8f', '#f2c14e', '#ffffff')), DESK.x + 1.4, 1.75, 5.79, { cast: false, ry: Math.PI });
  box(G, mat('#f4f1ea'), -4.2, 0.9, 5.74, 2.6, 1.6, 0.06, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(2.4, 1.4), flat('#ffffff', P.cityDay()), -2.9, 1.7, 5.72, { cast: false, recv: false, ry: Math.PI });
  // carpet zone under the desks
  box(G, mat('#ffffff', P.carpet('#9fb4c7')), -4, 0, 1.9, 8, 0.006, 3.6, 2, { cast: false });
}


// ---------------- vending machine ----------------
{
  const G = vend, body = mat('#c0392b'), dark = mat('#2b2e36');
  box(G, body, -0.5, 0, 0, 1.0, 1.95, 0.8);
  box(G, mat('#a8322a'), -0.52, 1.85, -0.02, 1.04, 0.12, 0.84);
  box(G, dark, -0.42, 0.72, 0.79, 0.7, 1.08, 0.03, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(0.66, 1.04), flat('#ffffff', P.vendWindow()), -0.07, 1.26, 0.826, { cast: false, recv: false });
  box(G, mat('#e9eef2'), 0.31, 1.15, 0.79, 0.14, 0.5, 0.03, 0, { cast: false });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) box(G, mat('#3b3f4a'), 0.325 + c * 0.04, 1.52 - r * 0.07, 0.815, 0.03, 0.05, 0.01, 0, { cast: false });
  box(G, mat('#1d1a20'), 0.33, 1.2, 0.815, 0.1, 0.03, 0.01, 0, { cast: false });
  box(G, mat('#1d1a20'), -0.42, 0.22, 0.79, 0.7, 0.3, 0.03, 0, { cast: false });
  box(G, mat('#ffd24a'), -0.42, 1.82, 0.81, 0.86, 0.02, 0.01, 0, { cast: false });
  box(G, dark, -0.48, 0, 0.1, 0.06, 0.06, 0.6);
}

// ---------------- Dana's apartment, night ----------------
{
  const G = night;
  box(G, mat('#ffffff', P.plaster('#3d4a7a', 'nightwall')), -5, 0, -3.4, 10, 3, 0.2, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#34406b', 'nightwall2')), -5.2, 0, -3.4, 0.2, 3, 8, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#34406b', 'nightwall2')), 4.8, 0, -3.4, 0.2, 3, 8, 2.5, { cast: false });
  box(G, mat('#ffffff', P.wood('#7d5a45', '#3b2a20', 'nfloor')), -5, -0.1, -3.2, 10, 0.1, 8, 1.2, { cast: false });
  box(G, mat('#ffffff', P.carpet('#c25a7a')), -1.6, 0, -1.8, 3.2, 0.008, 2, 1.5, { cast: false });
  // window with night city
  box(G, mat('#2a2f52'), 0.9, 0.9, -3.24, 2.4, 1.6, 0.06, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(2.2, 1.4), flat('#ffffff', P.cityNight()), 2.1, 1.7, -3.2, { cast: false, recv: false });
  box(G, mat('#2a2f52'), 2.07, 0.9, -3.22, 0.06, 1.6, 0.05, 0, { cast: false });
  // couch facing +z
  const couch = mat('#e08a4f');
  box(G, couch, -1.5, 0.12, -2.9, 2.2, 0.35, 0.9);
  box(G, couch, -1.5, 0.12, -3.05, 2.2, 0.9, 0.25);
  box(G, couch, -1.62, 0.12, -2.9, 0.22, 0.65, 0.9);
  box(G, couch, 0.58, 0.12, -2.9, 0.22, 0.65, 0.9);
  box(G, mat('#f2c14e'), -1.3, 0.47, -2.82, 0.5, 0.35, 0.14, 0, {});
  for (const x of [-1.45, 0.6]) box(G, mat('#3b2a20'), x, 0, -2.8, 0.08, 0.12, 0.08);
  // floor lamp with glowing shade
  add(G, new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8), mat('#2b2e36'), -2.2, 0.75, -2.8);
  add(G, new THREE.CylinderGeometry(0.18, 0.26, 0.32, 20, 1, true), flat('#ffd98a'), -2.2, 1.6, -2.8);
  add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), mat('#2b2e36'), -2.2, 0.01, -2.8);
  // side table + mug + lunch bag on the kitchen counter in the back right
  box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'side')), 1.0, 0, -2.6, 0.5, 0.5, 0.5);
  add(G, new THREE.CylinderGeometry(0.045, 0.04, 0.1, 14), mat('#f4f1ea'), 1.2, 0.55, -2.4);
  box(G, mat('#ffffff', P.cabinet('#e9e4d8')), 3.0, 0, -3.2, 1.7, 0.9, 0.6);
  box(G, mat('#ffffff', P.wood('#c99868', '#6a4326', 'ntop')), 2.95, 0.9, -3.22, 1.8, 0.05, 0.64);
  box(G, mat('#e8483f'), 3.3, 0.95, -2.95, 0.22, 0.2, 0.14);
  // coffee table in front of the couch (hides the seated legs)
  box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'ctab')), -1.3, 0.38, -1.75, 1.6, 0.06, 0.6, 0.8);
  for (const [x, z] of [[-1.25, -1.7], [0.25, -1.7], [-1.25, -1.2], [0.25, -1.2]]) box(G, mat('#4a3020'), x, 0, z, 0.05, 0.38, 0.05);
  add(G, new THREE.CylinderGeometry(0.05, 0.045, 0.1, 14), mat('#2a9d8f'), -0.9, 0.49, -1.45);
  box(G, mat('#f2c14e'), -0.2, 0.44, -1.55, 0.3, 0.03, 0.22);
  // a picture on the wall
  add(G, new THREE.PlaneGeometry(0.7, 0.5), mat('#ffffff', P.poster('#f2c14e', '#2a9d8f', '#ffffff')), -0.4, 1.75, -3.19, { cast: false });
}

/** per-frame world state */
export const SETS = {
  office: { group: office, light: { dir: [-0.45, 0.85, 0.5], tgt: [2.5, 0, 0.0], lit: [1.42, 1.38, 1.3], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#cfe6d6', sat: 1.06, tint: '#ffffff' } },
  night: { group: night, light: { dir: [-0.6, 0.55, 0.45], tgt: [0, 0, -1.8], lit: [1.12, 0.84, 0.62], shade: [0.26, 0.29, 0.52], lift: [0.02, 0.02, 0.07], bg: '#1b2148', sat: 1.0, tint: '#cbbfe0' } },
};
export function setWorld({ lid = 0, clock = 3, shakeM = 0 } = {}) {
  vend.rotation.z = shakeM; vend.position.x = 5.6 + shakeM * 0.6;
  lidPivot.visible = lid < 5;
  lidPivot.rotation.x = -Math.min(lid, 1.55) * THREE.MathUtils.degToRad(105);
  clockMesh.material.map = P.clockFace(clock); clockMesh.material.needsUpdate = true;
}
