// Pizza Night: Live — family kitchen + dining (new layout, x 0). Back wall face z -3.4. Back counter x -3.6..0.6 (fronts z -2.8,
// top 0.93) with a built-in oven at x -0.57..-0.03 (door 4 cm proud of the cabinets; drops open about its bottom edge; window glows
// when on). Front door on the back wall at x 1.55..2.45 (swings into the room; dark porch plane behind it). Dining table x -0.85..0.85,
// z -0.5..0.5, top 0.77. Renee's pizza (tray + crust + sauce + cheese) and the delivery box are movable.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 24), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 12, 9), mat(c), x, y, z);
function plant(x, z, s = 1) { cyl(G, 0.2 * s, 0.16 * s, 0.38 * s, '#c4673f', x, 0, z); for (let i = 0; i < 7; i++) sph(G, 0.19 * s, i % 2 ? '#3f8f4f' : '#56a85e', x + 0.17 * s * Math.cos(i * 0.9), (0.55 + 0.12 * (i % 3)) * s, z + 0.17 * s * Math.sin(i * 0.9)); }
export const T = 0.77;
const wall = mat('#ffffff', P.plaster('#f1cf9a', 'pzwall')), side = mat('#ffffff', P.plaster('#e6bd84', 'pzwall2'));
box(G, mat('#ffffff', P.wood('#b9875a', '#5a3b22', 'pzfloor')), -7, -0.1, -3.4, 14, 0.1, 9, 1.2, { cast: false });
box(G, wall, -7, 0, -3.6, 14, 3, 0.2, 2.5, { cast: false });
box(G, mat('#f6f3ec'), -7, 3.0, -3.6, 14, 0.1, 9, 0, { cast: false });
// counter + cabinets (cabinet i=5 is the oven bay)
const cab = mat('#ffffff', P.cabinet('#7fb7a4')), top = mat('#ffffff', P.wood('#e9dcc6', '#9c8a70', 'pztop'));
for (let i = 0; i < 7; i++) if (i !== 5) box(G, cab, -3.6 + i * 0.6, 0.08, -3.4, 0.6, 0.8, 0.6);
box(G, mat('#3b3f52'), -0.6, 0.08, -3.4, 0.6, 0.8, 0.58); // oven body (2 cm behind the cabinet fronts)
box(G, top, -3.65, 0.88, -3.42, 4.3, 0.05, 0.66, 0.6);
for (let i = 0; i < 3; i++) box(G, cab, -3.6 + i * 0.6, 1.62, -3.4, 0.6, 0.72, 0.36);
box(G, mat('#ffffff', P.tiles('#ffffff', '#c9d3d8', 6)), -3.6, 0.93, -3.4, 4.2, 0.2, 0.04, 0.6, { cast: false });
// oven control strip + door (hinged at its bottom edge)
box(G, mat('#2a2c33'), -0.57, 0.76, -2.79, 0.54, 0.1, 0.03);
for (const x of [-0.48, -0.4, -0.2, -0.12]) add(G, new THREE.CylinderGeometry(0.018, 0.018, 0.02, 12), mat('#c9ccd2'), x, 0.81, -2.75, { rx: Math.PI / 2 });
export const door = new THREE.Group(); G.add(door); door.position.set(-0.3, 0.12, -2.78);
add(door, new THREE.BoxGeometry(0.54, 0.6, 0.03), mat('#2a2c33'), 0, 0.3, 0.015);
const win = add(door, new THREE.PlaneGeometry(0.36, 0.26), flat('#1a1b22'), 0, 0.33, 0.032, { cast: false });
add(door, new THREE.BoxGeometry(0.44, 0.03, 0.04), mat('#c9ccd2'), 0, 0.56, 0.06);
// fridge (left end)
box(G, mat('#eef2f4'), -4.6, 0, -3.4, 0.9, 2.0, 0.75);
box(G, mat('#a9b2b9'), -3.82, 0.95, -2.64, 0.04, 0.55, 0.04);
// window over the sink
box(G, mat('#ffffff'), -2.6, 1.15, -3.4, 1.4, 1.1, 0.03, 0, { cast: false });
add(G, new THREE.PlaneGeometry(1.25, 0.95), flat('#ffffff', P.cityNight()), -1.9, 1.7, -3.34, { cast: false, recv: false });
cyl(G, 0.12, 0.1, 0.22, '#e8483f', -3.2, 0.93, -3.15); cyl(G, 0.07, 0.07, 0.25, '#f2c14e', -2.85, 0.93, -3.2);
// front door (hinge at x 1.55; porch light outside)
box(G, mat('#f4f1ea'), 1.47, 0, -3.4, 0.08, 2.18, 0.06); box(G, mat('#f4f1ea'), 2.45, 0, -3.4, 0.08, 2.18, 0.06); box(G, mat('#f4f1ea'), 1.47, 2.1, -3.4, 1.06, 0.08, 0.06);
add(G, new THREE.PlaneGeometry(0.9, 2.1), flat('#2a3360'), 2.0, 1.05, -3.36, { cast: false });
add(G, new THREE.PlaneGeometry(0.5, 0.5), flat('#ffd98a'), 2.0, 1.9, -3.355, { cast: false });
export const fdoor = new THREE.Group(); G.add(fdoor); fdoor.position.set(1.55, 0, -3.32);
add(fdoor, new THREE.BoxGeometry(0.9, 2.08, 0.05), mat('#c0562a'), 0.45, 1.04, 0);
for (const [y, h] of [[0.25, 0.7], [1.1, 0.8]]) add(fdoor, new THREE.BoxGeometry(0.66, h, 0.02), mat('#a8471f'), 0.45, y + h / 2, 0.035);
add(fdoor, new THREE.SphereGeometry(0.035, 10, 8), mat('#ffd24a'), 0.8, 1.0, 0.06);
// shelf + plant + poster away from the door
box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'pzshelf')), 3.0, 1.5, -3.4, 1.4, 0.05, 0.28);
for (let i = 0; i < 5; i++) box(G, mat(['#e8483f', '#4f8fd6', '#f2c14e', '#2a9d8f', '#c39be0'][i]), 3.1 + i * 0.12, 1.55, -3.36, 0.09, 0.3 + (i % 2) * 0.05, 0.2);
plant(3.7, -2.9, 0.8); plant(-5.6, -2.8, 1);
add(G, new THREE.PlaneGeometry(0.55, 0.72), mat('#ffffff', P.poster('#e8833a', '#4f8fd6', '#fff7e0')), 0.95, 1.75, -3.36, { cast: false });
// rug + dining table + side chairs (chairs at the table ends so the back edge is free for Renee)
box(G, mat('#ffffff', P.carpet('#d98a6a')), -1.7, 0, -1.4, 3.4, 0.008, 2.6, 1.5, { cast: false });
const tw = mat('#ffffff', P.wood('#d9b28a', '#7a5532', 'pztable'));
box(G, tw, -0.85, 0.72, -0.5, 1.7, 0.05, 1.0, 0.8);
for (const [x, z] of [[-0.78, -0.43], [0.72, -0.43], [-0.78, 0.37], [0.72, 0.37]]) box(G, mat('#7a5532'), x, 0, z, 0.06, 0.72, 0.06);
for (const sx of [-1, 1]) { const x = sx * 1.25; box(G, mat('#e08a4f'), x - 0.22, 0.45, -0.22, 0.44, 0.06, 0.44); box(G, mat('#e08a4f'), x + sx * 0.2 - 0.025, 0.45, -0.22, 0.05, 0.55, 0.44);
  for (const [a, b] of [[-0.2, -0.2], [0.16, -0.2], [-0.2, 0.16], [0.16, 0.16]]) box(G, mat('#8a5a3a'), x + a, 0, b, 0.04, 0.45, 0.04); }
// pendant lamp
add(G, new THREE.CylinderGeometry(0.01, 0.01, 0.9, 6), mat('#2b2e36'), 0, 2.55, -0.1);
add(G, new THREE.CylinderGeometry(0.12, 0.32, 0.25, 20, 1, true), flat('#ffd98a'), 0, 2.0, -0.1);
// Renee's pizza on a tray (movable): crust, sauce (grows), cheese (grows), baked tint
export const pizza = new THREE.Group(); G.add(pizza);
add(pizza, new THREE.CylinderGeometry(0.19, 0.19, 0.012, 30), mat('#aeb6bd'), 0, 0.006, 0);
add(pizza, new THREE.CylinderGeometry(0.16, 0.16, 0.016, 30), mat('#e2c08a'), 0, 0.02, 0);
const sauce = add(pizza, new THREE.CylinderGeometry(0.14, 0.14, 0.006, 30), mat('#d64545'), 0, 0.031, 0);
const cheese = new THREE.Group(); pizza.add(cheese);
add(cheese, new THREE.CylinderGeometry(0.13, 0.13, 0.006, 30), mat('#f7e08a'), 0, 0.037, 0);
for (let i = 0; i < 10; i++) { const a = i * 2.3, r = 0.03 + 0.08 * ((i * 7) % 10) / 10; add(cheese, new THREE.SphereGeometry(0.018, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(i % 2 ? '#f2c14e' : '#fbe9a8'), r * Math.cos(a), 0.04, r * Math.sin(a)); }
const baked = new THREE.Group(); pizza.add(baked);
for (let i = 0; i < 7; i++) { const a = i * 2.7, r = 0.04 + 0.07 * ((i * 3) % 7) / 7; add(baked, new THREE.CylinderGeometry(0.016, 0.016, 0.01, 10), mat('#b5651d'), r * Math.cos(a), 0.044, r * Math.sin(a)); }
// cheese shreds falling from the hand
const shreds = []; for (let i = 0; i < 8; i++) { const s = add(G, new THREE.BoxGeometry(0.01, 0.03, 0.01), mat('#f7e08a'), 0, 0, 0); s.visible = false; shreds.push(s); }
// delivery box (movable)
const boxT = ctex('pzbox', 256, 256, (g, w, h) => { g.fillStyle = '#d9b48a'; g.fillRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.beginPath(); g.arc(w / 2, h / 2, 76, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HOT', w / 2, h / 2 - 14); g.fillText('PIZZA', w / 2, h / 2 + 34); });
export const dbox = new THREE.Group(); G.add(dbox);
add(dbox, new THREE.BoxGeometry(0.42, 0.05, 0.42), [mat('#c9a06e'), mat('#c9a06e'), mat('#ffffff', boxT), mat('#c9a06e'), mat('#c9a06e'), mat('#c9a06e')], 0, 0.025, 0);
// a slice in Renee's hand for the ending
export const slice = new THREE.Group(); G.add(slice);
{ const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-0.06, 0.16); sh.quadraticCurveTo(0, 0.18, 0.06, 0.16); sh.lineTo(0, 0);
  add(slice, new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false }), mat('#f7e08a'), 0, 0, 0);
  add(slice, new THREE.BoxGeometry(0.13, 0.02, 0.016), mat('#e2c08a'), 0, 0.165, 0.006);
  for (const [x, y] of [[0, 0.06], [-0.02, 0.11], [0.025, 0.12]]) add(slice, new THREE.CylinderGeometry(0.012, 0.012, 0.004, 10), mat('#b5651d'), x, y, 0.014, { rx: Math.PI / 2 }); }
const L = { dir: [-0.5, 0.8, 0.5], tgt: [0, 0, -1.0], lit: [1.44, 1.3, 1.14], shade: [0.6, 0.55, 0.78], lift: [0.03, 0.03, 0.05], bg: '#f1cf9a', sat: 1.06, tint: '#ffffff' };
export const SETS = { home: { group: G, light: L } };
const place = (o, p, r = {}) => { o.visible = !!p; if (!p) return; o.position.set(p[0], p[1], p[2]); o.rotation.set(r.rx || 0, p[3] || 0, r.rz || 0); o.updateMatrixWorld(true); };
/** st.pizza [x,y,z,ry], st.sauce/cheese 0..1, st.baked, st.dbox [x,y,z,ry], st.slice [x,y,z, rz], st.ovenOpen 0..1, st.ovenOn, st.fdoor 0..1, st.shred [x,y,z] hand */
export function setWorld(st, f) {
  place(pizza, st.pizza); sauce.visible = (st.sauce ?? 0) > 0.01; sauce.scale.set(0.2 + 0.8 * (st.sauce ?? 0), 1, 0.2 + 0.8 * (st.sauce ?? 0));
  cheese.visible = (st.cheese ?? 0) > 0.01; cheese.scale.set(0.3 + 0.7 * (st.cheese ?? 0), 1, 0.3 + 0.7 * (st.cheese ?? 0)); baked.visible = !!st.baked;
  place(dbox, st.dbox);
  slice.visible = !!st.slice; if (st.slice) { slice.position.set(st.slice[0], st.slice[1], st.slice[2]); slice.rotation.set(0, 0, st.slice[3] || 0); }
  door.rotation.x = (st.ovenOpen ?? 0) * 1.45; win.material.color.set(st.ovenOn ? '#ff9a3c' : '#1a1b22');
  fdoor.rotation.y = -(st.fdoor ?? 0) * 1.5;
  for (const s of shreds) s.visible = false;
  if (st.shred) for (let i = 0; i < shreds.length; i++) { const t = (f * 0.09 + i / shreds.length) % 1; shreds[i].position.set(st.shred[0] + 0.05 * Math.sin(i * 2.4), st.shred[1] - 0.22 * t, st.shred[2] + 0.03 * Math.cos(i * 1.7)); shreds[i].rotation.z = i; shreds[i].visible = true; }
}
