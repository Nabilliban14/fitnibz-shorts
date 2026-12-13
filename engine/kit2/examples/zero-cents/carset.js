// Road-trip sets (Dec 13, "Three Stores for One Pizza"): makeRoad = cartoon car seen head-on through its open windshield
// on a road with scrolling scenery (trees, lamp posts, shop fronts); makeStreet = three plain shop facades on a sidewalk.
// Both reusable. Decals/signs are boxes that sit ≥3 cm in front of what is behind them (no coplanar surfaces).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 18), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (G, r, c, x, y, z) => add(G, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
export const signTex = (text, bg, fg = '#ffffff', w = 768, h = 192, size = 92) => ctex('cs' + text + bg + fg, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(20,12,24,0.85)'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = fg; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4);
});
const paperTex = (lines) => ctex('pp' + lines.join('|'), 256, 320, (g, w, h) => {
  g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = '#d63a3a'; g.font = 'bold 62px sans-serif'; g.textAlign = 'center'; g.fillText(lines[0], w / 2, 92);
  g.fillStyle = '#2a1630'; g.font = 'bold 40px sans-serif'; lines.slice(1).forEach((l, i) => g.fillText(l, w / 2, 160 + i * 52));
});
/** the hero gluten-free pizza box (one model everywhere: shelf, hands, dashboard). Lid print faces +y. */
export const pizzaLid = () => ctex('gfpizzaLid', 512, 512, (g, w, h) => {
  g.fillStyle = '#2a1630'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f2c14e'; g.beginPath(); g.arc(w / 2, h * 0.47, 165, 0, 7); g.fill();
  g.fillStyle = '#e8833a'; g.beginPath(); g.arc(w / 2, h * 0.47, 140, 0, 7); g.fill();
  g.fillStyle = '#fff3c4'; for (const [a, r] of [[0.3, 70], [1.4, 95], [2.5, 60], [3.6, 100], [4.6, 80], [5.6, 50]]) { g.beginPath(); g.arc(w / 2 + Math.cos(a) * r, h * 0.47 + Math.sin(a) * r, 26, 0, 7); g.fill(); }
  g.fillStyle = '#56a85e'; g.fillRect(0, h - 120, w, 120); g.fillStyle = '#ffffff'; g.font = 'bold 66px sans-serif'; g.textAlign = 'center'; g.fillText('GLUTEN-FREE', w / 2, h - 40);
  g.strokeStyle = '#120b14'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
});
export function pizzaBox(parent) {
  const G = new THREE.Group(); parent.add(G);
  const side = mat('#2a1630'), top = mat('#ffffff', pizzaLid());
  add(G, new THREE.BoxGeometry(0.38, 0.06, 0.38), [side, side, top, side, side, side], 0, 0, 0);
  return G;
}
/** crushed box: two halves folded into a V */
export function crushedBox(parent) {
  const G = new THREE.Group(); parent.add(G);
  const side = mat('#c0392b'), top = mat('#ffffff', ctex('crushLid', 256, 256, (g, w, h) => { g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd24a'; g.beginPath(); g.arc(w * 0.5, h * 0.5, 80, 0, 7); g.fill(); g.strokeStyle = '#120b14'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); g.beginPath(); g.moveTo(20, 60); g.lineTo(110, 130); g.lineTo(60, 220); g.moveTo(200, 30); g.lineTo(150, 140); g.lineTo(236, 210); g.stroke(); }));
  add(G, new THREE.BoxGeometry(0.2, 0.05, 0.36), [side, side, top, side, side, side], -0.09, 0.03, 0, { rz: 0.35 });
  add(G, new THREE.BoxGeometry(0.2, 0.05, 0.36), [side, side, top, side, side, side], 0.09, 0.03, 0, { rz: -0.35 });
  return G;
}

// ---------------- ROAD + CAR ----------------
export const DRIVER = [0.42, 0.3, 0.02]; // card origin (car floor), seat top 0.8 → op.seat 0.5
export const WHEEL = [0.42, 1.2, 0.2];
export function makeRoad(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  box(G, mat('#ffffff', P.plaster('#8fcf6a', 'grass')), -40, -0.12, -120, 80, 0.1, 140, 4, { cast: false });
  box(G, mat('#5b5f6b'), -3.4, -0.05, -120, 6.8, 0.06, 140, 0, { cast: false });
  for (const x of [-3.6, 3.4]) box(G, mat('#d9d4c7'), x, -0.05, -120, 0.2, 0.14, 140, 0, { cast: false });
  for (const x of [-6.6, 3.6]) box(G, mat('#e6dfcf'), x, -0.05, -120, 3.0, 0.1, 140, 0, { cast: false });
  // moving scenery: dashes, trees, lamps, shops; positions wrap every LOOP metres
  const mov = [];
  const LOOP = 60;
  for (let i = 0; i < 12; i++) mov.push({ m: box(G, mat('#f4f1ea'), -0.08, 0.01, 0, 0.16, 0.04, 2.0, 0, { cast: false }), z0: i * 5, x: 0 });
  const tree = (x, z0, s) => { const T = new THREE.Group(); G.add(T); cyl(T, 0.12 * s, 0.16 * s, 1.6 * s, '#7a4a2f', 0, 0, 0); for (let k = 0; k < 6; k++) sph(T, 0.6 * s, k % 2 ? '#3f8f4f' : '#56a85e', 0.45 * s * Math.cos(k * 1.1), (1.9 + 0.25 * (k % 3)) * s, 0.45 * s * Math.sin(k * 1.1)); mov.push({ m: T, z0, x }); };
  const lamp = (x, z0) => { const T = new THREE.Group(); G.add(T); cyl(T, 0.05, 0.06, 3.6, '#3b3f52', 0, 0, 0); add(T, new THREE.BoxGeometry(0.9, 0.08, 0.12), mat('#3b3f52'), x > 0 ? -0.4 : 0.4, 3.6, 0); add(T, new THREE.BoxGeometry(0.3, 0.1, 0.2), flat('#fff3c4'), x > 0 ? -0.8 : 0.8, 3.53, 0); mov.push({ m: T, z0, x }); };
  const shop = (x, z0, c, w) => { const T = new THREE.Group(); G.add(T); box(T, mat('#ffffff', P.plaster(c, 'shop' + c)), -w / 2, 0, -2, w, 3.2, 4, 2.5); box(T, mat('#2a3550'), (x > 0 ? -w / 2 - 0.04 : w / 2 - 0.02), 0.9, -1.2, 0.06, 1.4, 2.4, 0, { cast: false }); box(T, mat('#e8483f'), (x > 0 ? -w / 2 - 0.5 : w / 2), 2.4, -1.5, 0.5, 0.08, 3.0, 0, { cast: false }); mov.push({ m: T, z0, x }); };
  for (let i = 0; i < 6; i++) { tree(-5.2, i * 10, 1 + 0.15 * (i % 3)); tree(5.2, i * 10 + 5, 1.1 - 0.1 * (i % 2)); }
  for (let i = 0; i < 4; i++) { lamp(-4.0, i * 15 + 2); lamp(4.0, i * 15 + 9.5); }
  const shopCols = ['#f4c95d', '#9fd0e6', '#f2a5a0', '#c6e0a8'];
  for (let i = 0; i < 4; i++) { shop(-10, i * 15 + 7, shopCols[i], 5); shop(10, i * 15, shopCols[(i + 2) % 4], 5); }
  // far hills
  for (let i = 0; i < 9; i++) add(G, new THREE.SphereGeometry(14 + (i % 3) * 4, 20, 12), mat(i % 2 ? '#7cc36a' : '#68b25a'), -60 + i * 15, -8, -110 - (i % 2) * 10, { cast: false });
  // ---- the car (faces +z), body colour teal ----
  const car = new THREE.Group(); G.add(car);
  const body = mat('#2a9d8f'), dark = mat('#1d2230'), trim = mat('#d9dde3'), seatM = mat('#e8833a');
  box(car, body, -0.95, 0.32, -1.5, 1.9, 0.62, 3.0);            // lower body
  box(car, body, -0.95, 0.94, 0.55, 1.9, 0.1, 0.95);             // hood top
  box(car, body, -0.95, 0.94, -1.5, 0.12, 0.28, 1.95); box(car, body, 0.83, 0.94, -1.5, 0.12, 0.28, 1.95); // door tops
  box(car, body, -0.95, 0.94, -1.5, 1.9, 0.28, 0.12);            // rear
  box(car, trim, -0.95, 0.3, 1.5, 1.9, 0.16, 0.08);              // bumper
  box(car, dark, -0.6, 0.55, 1.49, 1.2, 0.26, 0.04, 0, { cast: false });  // grille (3 cm proud of the body face)
  for (const x of [-0.72, 0.72]) add(car, new THREE.CylinderGeometry(0.13, 0.13, 0.06, 20), flat('#fff6cc'), x, 0.7, 1.52, { rx: Math.PI / 2 });
  for (const [x, z] of [[-0.92, 1.0], [0.92, 1.0], [-0.92, -1.0], [0.92, -1.0]]) { add(car, new THREE.CylinderGeometry(0.34, 0.34, 0.24, 22), dark, x, 0.34, z, { rz: Math.PI / 2 }); add(car, new THREE.CylinderGeometry(0.16, 0.16, 0.26, 16), trim, x, 0.34, z, { rz: Math.PI / 2 }); }
  // pillars + roof (open windshield, no glass)
  for (const x of [-0.92, 0.85]) add(car, new THREE.BoxGeometry(0.07, 0.95, 0.07), body, x + 0.035, 1.42, 0.34, { rx: -0.42 });
  box(car, body, -0.95, 1.84, -1.2, 1.9, 0.08, 1.38);
  for (const x of [-0.92, 0.85]) box(car, body, x, 1.0, -1.25, 0.07, 0.84, 0.07);
  // interior: floor, dash, seats, wheel
  box(car, dark, -0.83, 0.3, -1.38, 1.66, 0.02, 1.9, 0, { cast: false });
  box(car, mat('#3b3f52'), -0.83, 0.86, 0.38, 1.66, 0.14, 0.2);  // dash top y 1.0
  for (const x of [-0.42, 0.42]) { box(car, seatM, x - 0.26, 0.55, -0.5, 0.52, 0.25, 0.52); box(car, seatM, x - 0.26, 0.8, -0.62, 0.52, 0.55, 0.12); box(car, mat('#d17a22'), x - 0.14, 1.36, -0.6, 0.28, 0.16, 0.08); }
  const wheel = new THREE.Group(); car.add(wheel); wheel.position.set(...WHEEL); wheel.rotation.x = -0.5;
  add(wheel, new THREE.TorusGeometry(0.17, 0.022, 10, 28), dark, 0, 0, 0);
  add(wheel, new THREE.BoxGeometry(0.3, 0.03, 0.03), dark, 0, 0, 0); add(wheel, new THREE.CylinderGeometry(0.03, 0.03, 0.12, 8), dark, 0, 0, -0.06, { rx: Math.PI / 2 });
  // GF pizza box on the dash (passenger side), shown at the end
  const dashBox = pizzaBox(car); dashBox.position.set(-0.42, 1.035, 0.48);
  const L = { dir: [-0.4, 0.85, 0.55], tgt: [0, 0, 0], lit: [1.44, 1.42, 1.36], shade: [0.58, 0.62, 0.84], lift: [0.03, 0.035, 0.06], bg: '#9ed4f2', sat: 1.08, tint: '#ffffff' };
  return {
    group: G, light: L, car, wheel, dashBox,
    /** dist = metres driven (scenery slides toward +z), bump = small body bob */
    update(dist, steer = 0, bump = 0) {
      for (const o of mov) { const z = ((o.z0 + dist) % LOOP + LOOP) % LOOP - 48; o.m.position.set(o.x, 0, z); }
      car.position.y = bump; wheel.rotation.z = steer;
    },
  };
}

// ---------------- STREET: three facades on a sidewalk, facing +z ----------------
export const STOREX = [-7, 0, 7];
export function makeStreet(ox = 100) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  box(G, mat('#ffffff', P.tiles('#e6dfcf', '#c9bfa9', 4)), -14, -0.1, -4, 28, 0.1, 6, 1.5, { cast: false });
  box(G, mat('#5b5f6b'), -14, -0.14, 2, 28, 0.06, 12, 0, { cast: false });
  box(G, mat('#d9d4c7'), -14, -0.14, 1.8, 28, 0.14, 0.2, 0, { cast: false });
  const stores = [
    { name: 'GROCERY', wall: '#f4e3c3', awn: '#2a9d8f' },
    { name: 'SUPERMARKET', wall: '#dfe9f2', awn: '#4f8fd6' },
    { name: 'FOOD MART', wall: '#f2d7d0', awn: '#c0567a' },
  ];
  const doors = [], closedSigns = [];
  stores.forEach((s, i) => {
    const x = STOREX[i];
    box(G, mat('#ffffff', P.plaster(s.wall, 'st' + i)), x - 3.4, 0, -4.4, 6.8, 4.2, 0.4, 2.5);
    // windows (dark glass boxes 4 cm proud) with simple shelves painted inside
    const win = mat('#ffffff', ctex('win' + i, 256, 256, (g, w, h) => { g.fillStyle = '#2f4a66'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.18)'; g.beginPath(); g.moveTo(30, 0); g.lineTo(90, 0); g.lineTo(20, h); g.lineTo(-40, h); g.fill(); for (let r = 0; r < 3; r++) { g.fillStyle = '#8a9bb0'; g.fillRect(0, 70 + r * 70, w, 8); for (let k = 0; k < 7; k++) { g.fillStyle = ['#e8483f', '#f2c14e', '#56a85e', '#4f8fd6'][(k + r + i) % 4]; g.fillRect(12 + k * 34, 36 + r * 70, 24, 34); } } }));
    for (const wx of [-2.4, 1.3]) { box(G, mat('#3b3f52'), x + wx - 0.06, 0.7, -4.0, 1.22, 1.72, 0.06, 0, { cast: false }); box(G, win, x + wx, 0.76, -3.95, 1.1, 1.6, 0.06, 0, { cast: false }); }
    // door frame + glass door (door glass box 4 cm proud of the frame)
    box(G, mat('#3b3f52'), x - 0.7, 0, -4.02, 1.4, 2.3, 0.06, 0, { cast: false });
    const dg = mat('#ffffff', ctex('door' + i, 128, 256, (g, w, h) => { g.fillStyle = '#5b7fa3'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.moveTo(20, 0); g.lineTo(60, 0); g.lineTo(10, h); g.lineTo(-30, h); g.fill(); }));
    doors.push(box(G, dg, x - 0.62, 0.04, -3.97, 1.24, 2.2, 0.05, 0, { cast: false }));
    box(G, trimM(), x + 0.4, 1.0, -3.9, 0.05, 0.36, 0.06, 0, { cast: false }); // handle (sticks 5 cm out of the glass)
    const cs = box(G, flat('#ffffff', paperTex(['CLOSED', 'FOR', 'INVENTORY'])), x - 0.38, 1.15, -3.89, 0.56, 0.7, 0.02, 0, { cast: false }); cs.visible = false; closedSigns.push(cs);
    // awning + sign board (sign box 6 cm thick, 12 cm in front of the wall)
    add(G, new THREE.BoxGeometry(6.4, 0.08, 1.1), mat(s.awn), x, 2.62, -3.55, { rx: 0.35 });
    box(G, flat('#ffffff', signTex(s.name, '#f7f3ea', '#2a1630')), x - 1.5, 3.0, -3.95, 3.0, 0.75, 0.06, 0, { cast: false });
    // planters by the door
    for (const px of (i === 2 ? [-1.1] : [-1.1, 1.1])) { box(G, mat('#c4673f'), x + px - 0.2, 0, -3.8, 0.4, 0.4, 0.4); for (let k = 0; k < 4; k++) sph(G, 0.2, k % 2 ? '#3f8f4f' : '#56a85e', x + px + 0.1 * Math.cos(k * 1.7), 0.55 + 0.06 * (k % 2), -3.6 + 0.1 * Math.sin(k * 1.7)); }
  });
  // street trees + parked car shapes far right/left for depth
  for (const x of [-10.5, -3.5, 3.5, 10.5]) { cyl(G, 0.1, 0.13, 1.5, '#7a4a2f', x, 0, -1.6); for (let k = 0; k < 5; k++) sph(G, 0.55, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.4 * Math.cos(k * 1.3), 1.8 + 0.2 * (k % 2), -1.6 + 0.4 * Math.sin(k * 1.3)); }
  const L = { dir: [-0.45, 0.85, 0.6], tgt: [0, 0, -2], lit: [1.44, 1.42, 1.36], shade: [0.6, 0.64, 0.84], lift: [0.03, 0.035, 0.06], bg: '#9ed4f2', sat: 1.08, tint: '#ffffff' };
  return { group: G, light: L, doors, closedSigns };
}
function trimM() { return mat('#d9dde3'); }
