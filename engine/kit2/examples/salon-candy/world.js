// Six Clients, Six Fun-Sizes (Dec 30, cutting, Type B, original) — a small hair salon.
// Back wall: a big framed mirror (frame 4 cm off the wall, glass 3 cm in front of the frame back), a shelf of product bottles,
// a pendant lamp, plants. Tara's station: styling chair (hydraulic base, seat 0.55), and to her right (screen right, +x) a rolling
// cart with brushes, a blow-dryer and the glass candy bowl of fun-size bars. Bowl count = st.bowl (candies left).
// Camera looks -z (screen right = +x).
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import * as P from './paint.js';

export const salon = new THREE.Group();
scene.add(salon);
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };

export const CHAIR = { x: 0.1, z: -1.35, seat: 0.55 };       // client sits on the floor at the chair front edge: z + 0.32
export const CLIENT = { x: CHAIR.x, z: CHAIR.z + 0.34 };
export const TARA = { x: 0.85, z: -0.68 };
export const CART = { x: 1.3, z: -0.98, top: 0.86 };
export const BOWL = { x: CART.x - 0.06, y: CART.top, z: CART.z + 0.02, r: 0.13 };
export const bowlCandies = [];
let signObj = null;

{
  const G = salon;
  const wall = mat('#ffffff', P.plaster('#f6d9d0', 'blush'));
  const wall2 = mat('#ffffff', P.plaster('#f3ece2', 'salon2'));
  const floor = mat('#ffffff', P.tiles('#2f2b33', '#f4efe6', 6));
  box(G, floor, -5, -0.1, -3.2, 10, 0.1, 8, 3, { cast: false });
  box(G, wall, -5, 0, -3.2, 10, 3.1, 0.2, 2.5, { cast: false });          // back wall, front face z -3.0
  box(G, wall2, -5.2, 0, -3.2, 0.2, 3.1, 8, 2.5, { cast: false });
  box(G, wall2, 5, 0, -3.2, 0.2, 3.1, 8, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -5, 3.0, -3.2, 10, 0.12, 8, 0, { cast: false });
  box(G, mat('#d8a39a'), -5, 0, -3.0, 10, 0.12, 0.04, 0, { cast: false });  // skirting, 4 cm proud
  // big mirror: wood frame 4 cm off the wall, glass 3 cm in front of the frame's back, a soft reflection gradient
  const frameM = mat('#ffffff', P.wood('#e6c79c', '#8a6a45', 'mirror'));
  const mx = 0.0, my = 0.95, mw = 1.5, mh = 1.55, fz = -2.96;
  box(G, frameM, mx - mw / 2 - 0.07, my - 0.07, fz, mw + 0.14, 0.07, 0.06);
  box(G, frameM, mx - mw / 2 - 0.07, my + mh, fz, mw + 0.14, 0.07, 0.06);
  box(G, frameM, mx - mw / 2 - 0.07, my, fz, 0.07, mh, 0.06);
  box(G, frameM, mx + mw / 2, my, fz, 0.07, mh, 0.06);
  const glassT = P.ctex('salonglass', 256, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#dff1f5'); gr.addColorStop(0.5, '#bfdde6'); gr.addColorStop(1, '#e9f6f8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 14; for (const o of [40, 95]) { g.beginPath(); g.moveTo(o, h); g.lineTo(o + 120, 0); g.stroke(); } });
  add(G, new THREE.PlaneGeometry(mw, mh), flat('#ffffff', glassT), mx, my + mh / 2, fz + 0.03, { cast: false, recv: false });
  // counter under the mirror (station top) with a few products
  const cab = mat('#ffffff', P.cabinet('#fbf7f1'));
  box(G, cab, -1.0, 0, -2.95, 2.0, 0.78, 0.42);
  box(G, mat('#ffffff', P.wood('#3a3540', '#1f1b24', 'salontop')), -1.05, 0.78, -2.97, 2.1, 0.05, 0.47);
  for (const [x, h, c] of [[-0.8, 0.2, '#e8483f'], [-0.68, 0.16, '#4f8fd6'], [-0.57, 0.22, '#f2c14e'], [0.62, 0.18, '#56a85e'], [0.74, 0.24, '#c39be0']]) {
    add(G, new THREE.CylinderGeometry(0.035, 0.04, h, 14), mat(c), x, 0.83 + h / 2, -2.7);
    add(G, new THREE.CylinderGeometry(0.012, 0.012, 0.05, 8), mat('#2a2230'), x, 0.83 + h + 0.025, -2.7); }
  // side shelf of product bottles (left), plants, pendant lamps
  box(G, mat('#ffffff', P.wood('#e6c79c', '#8a6a45', 'shelf2')), -2.6, 1.45, -2.98, 1.1, 0.04, 0.26);
  box(G, mat('#ffffff', P.wood('#e6c79c', '#8a6a45', 'shelf2')), -2.6, 1.9, -2.98, 1.1, 0.04, 0.26);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) add(G, new THREE.CylinderGeometry(0.04, 0.04, 0.2 + 0.05 * ((i + r) % 2), 12), mat(['#f06ea9', '#2a9d8f', '#f2c14e', '#ffffff', '#4f8fd6', '#e8833a'][(i + r * 2) % 6]), -2.5 + i * 0.17, 1.59 + r * 0.45 + 0.025 * ((i + r) % 2), -2.86);
  for (const [x, z] of [[-1.9, -2.55], [2.3, -2.55]]) {
    add(G, new THREE.CylinderGeometry(0.2, 0.16, 0.42, 16), mat('#2f2b33'), x, 0.21, z);
    for (let i = 0; i < 8; i++) add(G, new THREE.SphereGeometry(0.17, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), x + 0.16 * Math.cos(i * 0.8), 0.62 + 0.14 * (i % 3), z + 0.14 * Math.sin(i * 0.8)); }
  for (const x of [-0.9, 0.9]) { add(G, new THREE.CylinderGeometry(0.004, 0.004, 0.55, 6), mat('#2a2230'), x, 2.72, -2.2);
    add(G, new THREE.ConeGeometry(0.17, 0.2, 20, 1, true), mat('#f2c14e', null, { side: THREE.DoubleSide }), x, 2.36, -2.2); }
  // second station (empty) on the left for depth
  box(G, frameM, -3.4, 0.88, -2.96, 0.07, 1.45, 0.06); box(G, frameM, -2.0, 0.88, -2.96, 0.07, 1.45, 0.06);
  box(G, frameM, -3.4, 0.88, -2.96, 1.47, 0.07, 0.06); box(G, frameM, -3.4, 2.26, -2.96, 1.47, 0.07, 0.06);
  add(G, new THREE.PlaneGeometry(1.33, 1.31), flat('#ffffff', glassT), -2.7, 1.6, -2.93, { cast: false, recv: false });
  // checkered rug under the chair (6 mm, flat on the floor; nothing else coplanar)
  box(G, mat('#ffffff', P.carpet('#e9b9ae')), -0.75, 0, -2.2, 1.8, 0.006, 1.7, 1.2, { cast: false });
  // styling chair: chrome base, column, padded seat + back + armrests (black)
  const blk = mat('#262329'), chrome = mat('#c9ced6');
  const C = CHAIR;
  add(G, new THREE.CylinderGeometry(0.28, 0.3, 0.05, 28), chrome, C.x, 0.025, C.z);
  add(G, new THREE.CylinderGeometry(0.05, 0.05, 0.36, 14), chrome, C.x, 0.23, C.z);
  box(G, blk, C.x - 0.27, 0.42, C.z - 0.25, 0.54, 0.13, 0.52);
  box(G, blk, C.x - 0.26, 0.55, C.z - 0.3, 0.52, 0.62, 0.1);
  for (const sx of [-0.32, 0.26]) box(G, blk, C.x + sx, 0.62, C.z - 0.22, 0.06, 0.05, 0.42);
  box(G, chrome, C.x - 0.15, 0.2, C.z + 0.2, 0.3, 0.03, 0.12);                 // footrest
}

// ---------------- rolling cart: two tiers, brushes, blow-dryer, candy bowl ----------------
export const cart = new THREE.Group(); salon.add(cart);
{
  const G = cart, chrome = mat('#c9ced6'), tray = mat('#2f2b33'), c = CART;
  for (const [sx, sz] of [[-0.22, -0.16], [0.22, -0.16], [-0.22, 0.16], [0.22, 0.16]]) {
    add(G, new THREE.CylinderGeometry(0.012, 0.012, c.top, 8), chrome, c.x + sx, c.top / 2, c.z + sz);
    add(G, new THREE.SphereGeometry(0.03, 10, 8), mat('#1f1b24'), c.x + sx, 0.03, c.z + sz); }
  box(G, tray, c.x - 0.25, c.top - 0.03, c.z - 0.19, 0.5, 0.03, 0.38);
  box(G, tray, c.x - 0.25, 0.32, c.z - 0.19, 0.5, 0.03, 0.38);
  // lower tier: towels
  for (let i = 0; i < 3; i++) box(G, mat(['#ffffff', '#f6d9d0', '#2a9d8f'][i]), c.x - 0.2, 0.35 + i * 0.05, c.z - 0.13, 0.4, 0.05, 0.26);
  // top tier (behind the bowl): a round brush and a blow-dryer lying flat at the back edge
  const brush = new THREE.Group(); G.add(brush); brush.position.set(c.x + 0.14, c.top + 0.02, c.z - 0.12); brush.rotation.y = 0.3;
  add(brush, new THREE.CylinderGeometry(0.012, 0.012, 0.16, 8), mat('#e8483f'), 0, 0, 0, { rz: Math.PI / 2 });
  add(brush, new THREE.CylinderGeometry(0.03, 0.03, 0.1, 12), mat('#2a2230'), 0.12, 0, 0, { rz: Math.PI / 2 });
  const dryer = new THREE.Group(); G.add(dryer); dryer.position.set(c.x - 0.12, c.top + 0.045, c.z - 0.11);
  add(dryer, new THREE.CylinderGeometry(0.045, 0.04, 0.2, 16), mat('#f06ea9'), 0, 0, 0, { rz: Math.PI / 2 });
  add(dryer, new THREE.CylinderGeometry(0.025, 0.025, 0.12, 10), mat('#f06ea9'), 0.04, -0.01, 0.06, { rx: Math.PI / 2 - 0.3 });
  // the glass bowl: open hemisphere (glass tint), candies inside in two layers
  const glass = mat('#d6eef4', null, { transparent: true, opacity: 0.55 });
  add(G, new THREE.SphereGeometry(BOWL.r, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass, BOWL.x, BOWL.y + BOWL.r, BOWL.z);
  add(G, new THREE.TorusGeometry(BOWL.r, 0.007, 8, 32), mat('#e9f6f8'), BOWL.x, BOWL.y + BOWL.r, BOWL.z, { rx: Math.PI / 2 });
  const wr = mat('#6b3e22'), band = mat('#e8483f');
  // 14 candies, removed from the top layer first (index 13 first)
  const spots = [[-0.06, 0.03, -0.03, 0.4], [0.04, 0.03, -0.05, -0.3], [0.0, 0.03, 0.05, 1.2], [-0.05, 0.035, 0.06, -0.8], [0.07, 0.035, 0.03, 0.9], [-0.08, 0.04, -0.06, 2.0],
    [0.02, 0.06, 0.0, 0.2], [-0.04, 0.065, 0.02, 1.5], [0.06, 0.07, -0.02, -1.1], [-0.02, 0.075, -0.05, 0.7], [0.03, 0.09, 0.04, -0.4], [-0.06, 0.095, 0.0, 1.0], [0.0, 0.11, -0.02, -0.9], [0.05, 0.115, 0.03, 0.5]];
  for (const [x, y, z, r] of spots) { const g = new THREE.Group(); G.add(g); g.position.set(BOWL.x + x, BOWL.y + y + 0.01, BOWL.z + z); g.rotation.set(0.25, r, 0.15);
    add(g, new THREE.BoxGeometry(0.075, 0.025, 0.04), wr, 0, 0, 0); add(g, new THREE.BoxGeometry(0.02, 0.027, 0.042), band, 0, 0, 0); bowlCandies.push(g); }
  // "FOR CLIENTS" tent card beside the bowl (final shot only), 8 cm proud of the bowl, facing the camera
  const sT = P.ctex('forclients', 256, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
    g.fillStyle = '#2a1630'; g.font = '44px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FOR', w / 2, 40); g.fillText('CLIENTS', w / 2, 88); });
  const sg = new THREE.Group(); G.add(sg); sg.position.set(BOWL.x + 0.22, c.top, BOWL.z + 0.14); sg.rotation.y = -0.1;
  // the card is one textured box (print on its front face only), standing on a small wooden foot behind it — no coplanar decal
  const wh = mat('#ffffff');
  signObj = add(sg, new THREE.BoxGeometry(0.34, 0.17, 0.01), [wh, wh, wh, wh, flat('#ffffff', sT), wh], 0, 0.092, 0.0);
  box(sg, mat('#8a6a45'), -0.13, 0, -0.045, 0.26, 0.012, 0.04);
  reg('for-clients', 'salon', signObj, { shots: [6] });
  sg.visible = false; signObj.userData.group = sg;
}

// scissors (held in Tara's left hand): pivot at the origin, blades along -x, finger rings on +x; st.scis = { p:[x,y,z], open, tilt }
export const scis = new THREE.Group(); salon.add(scis);
const bladeA = new THREE.Group(), bladeB = new THREE.Group(); scis.add(bladeA, bladeB);
{ const steel = mat('#d9dee5'), red = mat('#e8483f');
  for (const b of [bladeA, bladeB]) { add(b, new THREE.BoxGeometry(0.13, 0.012, 0.006), steel, -0.065, 0, 0); }
  add(bladeA, new THREE.TorusGeometry(0.02, 0.006, 6, 16), red, 0.035, 0.016, 0);
  add(bladeB, new THREE.TorusGeometry(0.02, 0.006, 6, 16), red, 0.035, -0.016, 0);
  add(scis, new THREE.SphereGeometry(0.008, 8, 6), mat('#2a2230'), 0, 0, 0.005); }
scis.visible = false;
export const SETS = {
  salon: { group: salon, light: { dir: [0.35, 0.9, 0.55], tgt: [0.5, 0, -1.5], lit: [1.42, 1.36, 1.3], shade: [0.68, 0.62, 0.78], lift: [0.04, 0.035, 0.05], bg: '#f6d9d0', sat: 1.06, tint: '#ffffff' } },
};
/** st.bowl = candies left in the bowl (0..14); st.sign = show the FOR CLIENTS card */
export function setWorld(st) {
  const n = st.bowl ?? 14; bowlCandies.forEach((c, i) => { c.visible = i < n; });
  signObj.userData.group.visible = !!st.sign;
  const s = st.scis; scis.visible = !!s;
  if (s) { scis.position.set(...s.p); scis.rotation.set(0, s.ry || 0, s.tilt || 0); bladeA.rotation.z = (s.open || 0) / 2; bladeB.rotation.z = -(s.open || 0) / 2; }
}
