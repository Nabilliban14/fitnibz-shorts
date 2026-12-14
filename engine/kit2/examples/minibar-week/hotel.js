// Hotel room at night (Dec 15, "Five Nights, One Minibar"): bed (left, head at the back wall), nightstand + lamp, window with
// the night city, armchair by the window (a real seat, seat top 0.45), MINIBAR console (right) with an opening fridge door,
// lit interior, candy bars + mini water/soda bottles, TV on top, a "MINIBAR" card. Decals ≥3 cm off the wall face (z -3.2).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 22), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
export const BED = { top: 0.55, foot: -0.95, head: -3.2, x0: -2.75, x1: -1.05 };
export const CHAIR = { x: 0.15, front: -2.05, seat: 0.45 };
// minibar compartment (inside the console): opening x 1.62..2.18, y 0.62..1.12, front face z -2.62; door hinged at x 2.18
export const MB = { x0: 1.62, x1: 2.18, y0: 0.62, y1: 1.12, z: -2.62, hinge: 2.18, cx: 1.9 };
const labelTex = (key, txt, bg, fg, w = 512, h = 160, size = 92) => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 4);
  g.strokeStyle = fg; g.lineWidth = 10; g.strokeRect(6, 6, w - 12, h - 12); });
/** one candy bar model (milk-chocolate wrapper: brown with a red band) — the same look as the held toon prop bar1 */
export function candyBar(G, x, y, z, s = 1) { const g = new THREE.Group(); g.position.set(x, y, z); G.add(g);
  add(g, new THREE.BoxGeometry(0.16 * s, 0.035 * s, 0.05 * s), mat('#6b3e22'), 0, 0, 0); add(g, new THREE.BoxGeometry(0.05 * s, 0.037 * s, 0.052 * s), mat('#e8483f'), 0, 0, 0); return g; }
/** Barebells four-pack box (cream with a red band) — same colours as the held toon prop bbar */
export function barePack(G) { const g = new THREE.Group(); G.add(g);
  const face = mat('#ffffff', ctex('bbPack', 256, 160, (c, w, h) => { c.fillStyle = '#f4ecd8'; c.fillRect(0, 0, w, h); c.fillStyle = '#c0392b'; c.fillRect(0, h * 0.36, w, h * 0.3);
    c.fillStyle = '#ffffff'; c.font = 'bold 40px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PROTEIN BAR', w / 2, h * 0.52); c.fillStyle = '#7a4a2f'; c.font = 'bold 30px sans-serif'; c.fillText('4 PACK', w / 2, h * 0.18); c.strokeStyle = '#2a1630'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); }));
  const cr = mat('#f4ecd8'); add(g, new THREE.BoxGeometry(0.24, 0.15, 0.07), [cr, cr, cr, cr, face, cr], 0, 0.075, 0); return g; }
export function suitcase(G) { const g = new THREE.Group(); G.add(g);
  box(g, mat('#2f6fb3'), -0.2, 0.06, -0.12, 0.4, 0.58, 0.24); box(g, mat('#245a94'), -0.2, 0.3, 0.121, 0.4, 0.03, 0.02);
  for (const x of [-0.07, 0.07]) box(g, mat('#3b3f52'), x - 0.012, 0.64, -0.03, 0.024, 0.3, 0.024);
  box(g, mat('#2a2230'), -0.1, 0.93, -0.04, 0.2, 0.035, 0.04);
  for (const x of [-0.15, 0.15]) add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.03, 12), mat('#2a2230'), x, 0.03, 0.08, { rz: Math.PI / 2 }); return g; }
export function makeHotel(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  const wall = mat('#ffffff', P.plaster('#d9c7a8', 'hotw')), side = mat('#ffffff', P.plaster('#cdb995', 'hotw2'));
  box(G, mat('#ffffff', P.carpet('#2f6f6a')), -5, -0.1, -3.4, 10, 0.1, 9, 1.2, { cast: false });
  box(G, wall, -5, 0, -3.4, 10, 3, 0.2, 2.5, { cast: false });
  box(G, side, -5.2, 0, -3.4, 0.2, 3, 9, 2.5, { cast: false }); box(G, side, 5, 0, -3.4, 0.2, 3, 9, 2.5, { cast: false });
  box(G, mat('#efe6d6'), -5, 2.95, -3.4, 10, 0.1, 9, 0, { cast: false });
  box(G, mat('#8a6a4a'), -5, 0, -3.18, 10, 0.1, 0.03, 0, { cast: false });
  // window: frame box, night-city plane 4 cm in front of the wall face, mullion, curtains
  box(G, mat('#3b3540'), -0.65, 0.95, -3.24, 1.5, 1.45, 0.08, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(1.32, 1.27), flat('#ffffff', P.cityNight()), 0.1, 1.675, -3.12, { cast: false, recv: false });
  box(G, mat('#3b3540'), 0.07, 0.95, -3.1, 0.06, 1.45, 0.05, 0, { cast: false });
  for (const x of [-0.95, 0.88]) box(G, mat('#ffffff', P.plaster('#9a4a5a', 'curt')), x, 0.05, -3.12, 0.32, 2.6, 0.1);
  // headboard panel (wall-mounted, 8 cm proud), framed art above it (plane 4 cm off the panel)
  box(G, mat('#ffffff', P.wood('#6b4a32', '#3b2618', 'hotHB')), BED.x0 - 0.15, 0.3, -3.2, BED.x1 - BED.x0 + 0.3, 1.1, 0.08);
  box(G, mat('#2a2230'), -2.35, 1.65, -3.2, 0.9, 0.62, 0.04, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(0.82, 0.54), mat('#ffffff', P.poster('#2a9d8f', '#f2a02c', '#c39be0')), -1.9, 1.96, -3.12, { cast: false });
  // bed: base, mattress, white duvet with a red runner, pillows
  box(G, mat('#4a3322'), BED.x0, 0.06, BED.head + 0.08, BED.x1 - BED.x0, 0.24, 2.17);
  box(G, mat('#f4f1ea'), BED.x0 + 0.02, 0.3, BED.head + 0.1, BED.x1 - BED.x0 - 0.04, 0.17, 2.13);
  box(G, mat('#ffffff'), BED.x0, 0.46, BED.head + 0.75, BED.x1 - BED.x0, 0.09, 1.5);
  box(G, mat('#b83a3a'), BED.x0 - 0.005, 0.462, -1.45, BED.x1 - BED.x0 + 0.01, 0.092, 0.32);
  for (const x of [-2.3, -1.5]) box(G, mat('#ffffff'), x - 0.32, BED.top, BED.head + 0.18, 0.64, 0.14, 0.42);
  // nightstand + lamp
  box(G, mat('#ffffff', P.cabinet('#6b4a32')), -3.4, 0, -3.15, 0.5, 0.58, 0.45);
  cyl(G, 0.05, 0.07, 0.32, '#c9a36a', -3.15, 0.58, -2.95); add(G, new THREE.CylinderGeometry(0.11, 0.19, 0.22, 20, 1, true), flat('#ffe3a0'), -3.15, 1.0, -2.95);
  // armchair by the window (faces +z): seat top 0.45, front edge z -2.05
  const fab = mat('#ffffff', P.plaster('#e0a24a', 'chairF'));
  box(G, fab, CHAIR.x - 0.38, 0.1, -2.75, 0.76, 0.35, 0.7);
  box(G, mat('#f2b85e'), CHAIR.x - 0.3, 0.38, -2.7, 0.6, 0.07, 0.65);
  box(G, fab, CHAIR.x - 0.38, 0.1, -2.85, 0.76, 0.85, 0.16);
  for (const x of [-0.38, 0.26]) box(G, fab, CHAIR.x + x, 0.1, -2.8, 0.12, 0.52, 0.72);
  for (const x of [-0.33, 0.29]) for (const z of [-2.82, -2.12]) box(G, mat('#3b2618'), CHAIR.x + x, 0, z, 0.04, 0.1, 0.04);
  // MINIBAR console: cabinet body with a recessed fridge compartment, TV on top
  const cab = mat('#ffffff', P.cabinet('#5a3e2a'));
  box(G, cab, 1.45, 0, -3.18, 1.0, 0.6, 0.56); box(G, cab, 1.45, 1.14, -3.18, 1.0, 0.18, 0.56);
  box(G, cab, 1.45, 0.6, -3.18, 0.17, 0.54, 0.56); box(G, cab, 2.18, 0.6, -3.18, 0.27, 0.54, 0.56);
  box(G, flat('#fff6d8'), 1.62, 0.6, -3.18, 0.56, 0.54, 0.04, 0, { cast: false });
  box(G, flat('#f3ead0'), 1.62, 0.6, -3.14, 0.02, 0.54, 0.5, 0, { cast: false }); box(G, flat('#f3ead0'), 2.16, 0.6, -3.14, 0.02, 0.54, 0.5, 0, { cast: false });
  box(G, flat('#fffbe8'), 1.62, 1.12, -3.14, 0.56, 0.02, 0.5, 0, { cast: false });
  box(G, mat('#d8dde2'), 1.64, 0.85, -3.12, 0.52, 0.015, 0.46, 0, { cast: false });
  const shelf = new THREE.Group(); G.add(shelf);
  const CANDY = [];
  for (let i = 0; i < 3; i++) CANDY.push(candyBar(shelf, 1.74 + i * 0.16, 0.885, -2.78 - (i % 2) * 0.05, 0.8));
  for (let i = 0; i < 5; i++) { const x = 1.7 + i * 0.105, c = ['#4fb3d9', '#56a85e', '#4fb3d9', '#e8483f', '#4fb3d9'][i]; cyl(G, 0.028, 0.028, 0.15, c, x, 0.62, -2.86); cyl(G, 0.012, 0.012, 0.03, '#f4f1ea', x, 0.77, -2.86); }
  // door (pivot at the hinge, opens toward +z)
  const door = new THREE.Group(); door.position.set(MB.hinge, 0.6, -2.62); G.add(door);
  box(door, mat('#4a3322'), -0.56, 0, -0.02, 0.56, 0.54, 0.04); box(door, mat('#c9a36a'), -0.52, 0.2, 0.02, 0.03, 0.14, 0.03);
  // TV + "MINIBAR" card on top
  box(G, mat('#2a2230'), 1.6, 1.32, -3.08, 0.7, 0.42, 0.05); add(G, new THREE.PlaneGeometry(0.64, 0.36), flat('#ffffff', P.monitorScreen()), 1.95, 1.53, -3.0, { cast: false, recv: false });
  box(G, mat('#2a2230'), 1.92, 1.32, -3.08, 0.06, 0.04, 0.12);
  const card = add(G, new THREE.PlaneGeometry(0.3, 0.1), flat('#ffffff', labelTex('mbCard', 'MINIBAR', '#fff6dc', '#2a1630')), 2.27, 1.39, -2.72, { cast: false, recv: false });
  box(G, mat('#2a2230'), 2.13, 1.32, -2.75, 0.28, 0.02, 0.06);
  // rug, plant in the corner
  box(G, mat('#ffffff', P.carpet('#c9a36a')), -1.0, 0, -2.2, 2.4, 0.008, 1.8, 1.5, { cast: false });
  cyl(G, 0.16, 0.13, 0.3, '#c4673f', 3.2, 0, -2.9); for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.16, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), 3.2 + 0.13 * Math.cos(i * 0.9), 0.5 + 0.12 * (i % 3), -2.9 + 0.13 * Math.sin(i * 0.9));
  const L = { dir: [-0.4, 0.9, 0.5], tgt: [0, 0, -2.0], lit: [1.32, 1.24, 1.18], shade: [0.55, 0.52, 0.74], lift: [0.03, 0.03, 0.06], bg: '#2f3a63', sat: 1.05, tint: '#fff8ee' };
  return { group: G, light: L, door, CANDY,
    setDoor(k) { door.rotation.y = 1.6 * k; }, setCandy(n) { CANDY.forEach((c, i) => { c.visible = i < n; }); } };
}
