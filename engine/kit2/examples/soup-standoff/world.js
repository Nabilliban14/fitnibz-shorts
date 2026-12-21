// High Noon, Soup Aisle (Dec 22, heart, standoff) — makeAisle restocked as a canned-soup aisle (AISLE 12) with a western
// sunset grade: the far end wall carries a painted desert-sunset mural (5 cm proud of the wall face), the aisle sign reads
// SOUP · 12, the shelves from z -7 to +1 hold rows of cylinder cans, a tumbleweed, and two hero cans on Walt's right shelf
// (x +1.1 side): the regular chunky can (maroon) on shelf 2 (top 0.71) and the Healthy Request can (teal) one shelf up
// (shelf 3, top 1.23). Walt's cart is a movable group (handle on its +z side) with a wobbling rear-left caster.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeAisle } from './sets.js';
import { ctex } from './paint.js';

const aisle = makeAisle(0);
aisle.cart.visible = false;
const G = aisle.group;
// remove the snack boxes inside the soup zone (z -7..+1) and the SNACKS sign
const ZONE = [-7.2, 1.2];
for (const m of [...G.children]) {
  const p = m.geometry?.parameters;
  if (p && p.width === 0.28 && p.depth === 0.3 && m.position.z > ZONE[0] && m.position.z < ZONE[1]) G.remove(m);
  if (m.geometry?.type === 'PlaneGeometry' && Math.abs(m.position.z + 6) < 0.01 && m.position.y > 2.7) G.remove(m);
}
// new aisle sign (same hanging spot)
const signT = ctex('soupSign', 512, 160, (g, w, h) => { g.fillStyle = '#8e3b1f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f4e1b8'; g.lineWidth = 8; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#f4e1b8'; g.font = 'bold 66px serif'; g.textAlign = 'center'; g.fillText('SOUP  ·  12', w / 2, 104); });
export const signM = add(G, new THREE.PlaneGeometry(1.4, 0.44), flat('#ffffff', signT), 0, 2.85, -6, { cast: false, recv: false });
const rods = G.children.filter((m) => m.geometry?.type === 'CylinderGeometry' && Math.abs(m.position.z + 6) < 0.01 && m.position.y > 3);
// can label textures: base colour + cream band + a small emblem, wrapped around the cylinder
const label = (key, base, band, emblem) => ctex('can' + key, 256, 128, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  g.fillStyle = band; g.fillRect(0, h * 0.34, w, h * 0.32);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
  for (let i = 0; i < 4; i++) { const x = w * (i + 0.5) / 4, y = h / 2;
    if (emblem === 'heart') { g.fillStyle = '#d64545'; g.beginPath(); g.moveTo(x, y + 14); g.bezierCurveTo(x - 26, y - 4, x - 12, y - 22, x, y - 8); g.bezierCurveTo(x + 12, y - 22, x + 26, y - 4, x, y + 14); g.fill(); }
    else { g.fillStyle = emblem; g.beginPath(); g.ellipse(x, y, 16, 11, 0, 0, 7); g.fill(); } }
});
const PAL = [['#c9822f', '#f4e1b8', '#7a3b1f'], ['#3d6fa8', '#f4ecd8', '#e8a33a'], ['#5f8f4f', '#f4ecd8', '#c0392b'], ['#e0b44a', '#7a3b1f', '#f4ecd8'], ['#7a4a2f', '#f4e1b8', '#e8a33a'], ['#d9d2c0', '#8e3b1f', '#3d6fa8']];
const LIDM = mat('#c9ccd2');
const canGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.12, 14, 1, true), lidGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.008, 14);
function shelfCan(parent, x, y, z, pal) {
  const m = mat('#ffffff', label('p' + pal, ...PAL[pal]));
  add(parent, canGeo, m, x, y + 0.06, z, { ry: Math.PI / 2 });
  add(parent, lidGeo, LIDM, x, y + 0.124, z);
}
for (const sd of [-1, 1]) for (let r = 0; r < 4; r++) {
  const y = 0.15 + r * 0.52 + 0.04;
  for (let i = 0; i < 52; i++) {
    const z = ZONE[0] + 0.1 + i * 0.155;
    if (sd > 0 && (r === 2 || r === 3) && Math.abs(z + 2.85) < 0.12) continue; // hero spots
    const pal = (i * 5 + r * 3 + (sd > 0 ? 2 : 0)) % PAL.length;
    shelfCan(G, sd * 1.2, y, z, pal); shelfCan(G, sd * 1.36, y, z + 0.07, (pal + 2) % PAL.length);
    if ((i + r) % 3 === 0) shelfCan(G, sd * 1.2, y + 0.128, z, pal); // a few stacked two high
  }
}
// hero cans (bigger, front row) — origin at the base centre
export const HERO = { x: 1.17, z: -2.85, yA: 1.23, yB: 1.75 };
function heroCan(key, base, band, emblem) {
  const g = new THREE.Group(); G.add(g);
  add(g, new THREE.CylinderGeometry(0.055, 0.055, 0.15, 18, 1, true), mat('#ffffff', label(key, base, band, emblem)), 0, 0.075, 0, { ry: Math.PI / 2 });
  add(g, new THREE.CylinderGeometry(0.056, 0.056, 0.01, 18), LIDM, 0, 0.152, 0);
  add(g, new THREE.CylinderGeometry(0.056, 0.056, 0.01, 18), LIDM, 0, 0.002, 0);
  return g;
}
export const canA = heroCan('A', '#9b2335', '#f4ecd8', '#f2c14e');
export const canB = heroCan('B', '#2a9d8f', '#f4ecd8', 'heart');
// shelf price tags under the hero cans (3 cm proud of the shelf front strip at x -1.1)
const tag = (t, c) => ctex('tag' + t, 192, 96, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = c; g.fillRect(0, 0, w, 26); g.fillStyle = '#2a1630'; g.font = 'bold 48px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, 62); });
// sunset mural on the far end wall (wall face z -12.0; mural plane 5 cm proud)
const sunsetT = ctex('sunsetMural', 1024, 560, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f6a04d'); gr.addColorStop(0.55, '#f7c66a'); gr.addColorStop(0.75, '#f9dc8c'); gr.addColorStop(1, '#e98b4a');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(w / 2, h * 0.66, 120, 0, 7); g.fill();
  g.fillStyle = '#fff4cf'; g.beginPath(); g.arc(w / 2, h * 0.66, 92, 0, 7); g.fill();
  g.fillStyle = '#b5532e'; g.beginPath(); g.moveTo(0, h); g.lineTo(0, h * 0.7); g.lineTo(120, h * 0.7); g.lineTo(150, h * 0.62); g.lineTo(300, h * 0.62); g.lineTo(330, h * 0.74);
  g.lineTo(700, h * 0.76); g.lineTo(730, h * 0.6); g.lineTo(900, h * 0.6); g.lineTo(930, h * 0.7); g.lineTo(w, h * 0.7); g.lineTo(w, h); g.closePath(); g.fill();
  g.fillStyle = '#8e3b1f'; g.fillRect(0, h * 0.86, w, h * 0.14);
  // saguaro silhouettes
  g.fillStyle = '#5a2a1a'; for (const [x, s] of [[170, 1], [860, 0.8]]) { g.fillRect(x - 10 * s, h * 0.6, 20 * s, h * 0.3); g.fillRect(x - 40 * s, h * 0.68, 14 * s, 50 * s); g.fillRect(x - 40 * s, h * 0.76, 40 * s, 12 * s); g.fillRect(x + 26 * s, h * 0.64, 14 * s, 60 * s); g.fillRect(x, h * 0.74, 40 * s, 12 * s); }
  g.strokeStyle = 'rgba(122,59,31,0.5)'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
});
add(G, new THREE.PlaneGeometry(4.6, 2.5), flat('#ffffff', sunsetT), 0, 1.55, -11.95, { cast: false, recv: false });
// tumbleweed: a tangle of rings
export const weed = new THREE.Group(); scene.add(weed);
for (let i = 0; i < 9; i++) add(weed, new THREE.TorusGeometry(0.15 + 0.02 * (i % 3), 0.008, 5, 24), mat(i % 2 ? '#a07a4a' : '#8a6238'), 0, 0, 0, { rx: i * 0.7, ry: i * 1.3, rz: i * 0.4 });
// Walt's cart: wire basket, handle on the +z side, casters; the rear-left caster wobbles (the squeaky wheel)
export const cart = new THREE.Group(); G.add(cart);
const wire = mat('#c9ccd2');
// see-through wire basket: solid floor tray, top rails, corner posts and thin vertical bars (the can inside stays visible)
box(cart, wire, -0.27, 0.45, -0.42, 0.54, 0.03, 0.82);
for (const [x0, z0, sx, sz] of [[-0.27, -0.42, 0.54, 0.02], [-0.27, 0.38, 0.54, 0.02], [-0.27, -0.42, 0.02, 0.82], [0.25, -0.42, 0.02, 0.82]]) { box(cart, wire, x0, 0.83, z0, sx, 0.02, sz); box(cart, wire, x0, 0.64, z0, sx, 0.012, sz); }
for (const [x, z] of [[-0.265, -0.415], [0.255, -0.415], [-0.265, 0.385], [0.255, 0.385]]) box(cart, wire, x, 0.45, z, 0.015, 0.4, 0.015);
for (let i = 1; i < 7; i++) { const z = -0.42 + i * 0.115; box(cart, wire, -0.268, 0.45, z, 0.008, 0.39, 0.008); box(cart, wire, 0.258, 0.45, z, 0.008, 0.39, 0.008); }
for (let i = 1; i < 5; i++) { const x = -0.27 + i * 0.108; box(cart, wire, x, 0.45, -0.418, 0.008, 0.39, 0.008); box(cart, wire, x, 0.45, 0.382, 0.008, 0.39, 0.008); }
box(cart, mat('#d64545'), -0.29, 0.95, 0.47, 0.58, 0.045, 0.045);
for (const x of [-0.25, 0.25]) { add(cart, new THREE.BoxGeometry(0.03, 0.03, 0.14), wire, x, 0.9, 0.43, { rx: -0.6 }); add(cart, new THREE.BoxGeometry(0.03, 0.1, 0.03), wire, x, 0.92, 0.48); }
export const wheels = [];
for (const [x, z] of [[-0.23, -0.34], [0.23, -0.34], [-0.23, 0.34], [0.23, 0.34]]) {
  box(cart, mat('#4a4f5c'), x - 0.015, 0.09, z - 0.015, 0.03, 0.36, 0.03);
  const c = new THREE.Group(); cart.add(c); c.position.set(x, 0, z);
  add(c, new THREE.CylinderGeometry(0.052, 0.052, 0.032, 14), mat('#22252b'), 0, 0.052, 0, { rz: Math.PI / 2 });
  add(c, new THREE.BoxGeometry(0.05, 0.04, 0.03), mat('#4a4f5c'), 0, 0.105, 0);
  wheels.push(c);
}
// the Healthy Request can's slot in the basket (cart local coords)
export const BASKET = [0.05, 0.48, -0.1];
// western sunset grade
aisle.light = { dir: [0.55, 0.55, -0.6], tgt: [0, 0, -3], lit: [1.55, 1.3, 1.02], shade: [0.8, 0.6, 0.52], lift: [0.07, 0.045, 0.03], bg: '#f2b36a', sat: 1.12, tint: '#fff1dd' };
export const SETS = { aisle };
export function setWorld(st, f) {
  signM.visible = !st.hideSign; for (const r of rods) r.visible = !st.hideSign;
  weed.visible = !!st.weed; if (st.weed) { weed.position.set(...st.weed); weed.rotation.set(0, 0, -st.weed[0] / 0.17); }
  const c = st.cart || [0, -3.1, 0]; cart.position.set(c[0], 0, c[1]); cart.rotation.y = c[2] || 0;
  for (const w of wheels) w.rotation.y = 0;
  if (st.squeak) wheels[3].rotation.y = st.squeak;
  // hero cans: on the shelf unless the story places them (world coords)
  canA.position.set(HERO.x, HERO.yA, HERO.z); canA.rotation.set(0, 0, 0);
  if (st.canB) { canB.visible = true; canB.position.set(...st.canB); canB.rotation.set(0, 0, st.canBrz || 0); } else { canB.position.set(HERO.x, HERO.yB, HERO.z); canB.rotation.set(0, 0, 0); }
}
