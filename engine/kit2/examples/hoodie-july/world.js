// Hoodie in July (Dec 30, bulking, Type B) — two sets: the gym floor (sets.js makeGym, x 0) dressed like grandma-trainer
// (plyo box, two-tier dumbbell stand, hero dumbbell placed at Marcus's hand every frame), and the day kitchen
// (sets.js makeHome, x 30) with ONE rice cake on a plate at Marcus's seat.
// Shot 8: the grey hoodie lies folded over the end of the gym bench (bench top y 0.48, x -1.2..0.1, z -1.6..-1.28).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeGym, makeHome } from './sets.js';
export const TEXTPROPS = [];
const gym = makeGym(0); const G = gym.group;
G.children.forEach((m) => { if (m.geometry?.type === 'PlaneGeometry' && Math.abs(m.position.x - 2.6) < 0.01) TEXTPROPS.push({ name: 'poster', set: 'gym', obj: m }); });
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
export const BOX = { x: 0.55, z: -1.35, top: 0.6 };
box(G, mat('#3a3f4c'), BOX.x - 0.25, 0, BOX.z - 0.22, 0.5, BOX.top, 0.44);
box(G, mat('#e8833a'), BOX.x - 0.27, 0.42, BOX.z - 0.24, 0.54, 0.05, 0.48, 0, { cast: false });
cyl(G, 0.04, 0.04, 0.22, '#4f8fd6', BOX.x + 0.13, BOX.top, BOX.z - 0.08); cyl(G, 0.042, 0.042, 0.04, '#f4f1ea', BOX.x + 0.13, BOX.top + 0.22, BOX.z - 0.08);
export const RACK = { x: -0.97, z: -0.85, top: 0.62 };
const steel = mat('#4a4f5c'), blk = mat('#2e323c');
for (const dx of [-0.25, 0.25]) for (const dz of [-0.12, 0.12]) box(G, steel, RACK.x + dx - 0.02, 0, RACK.z + dz - 0.02, 0.04, RACK.top, 0.04);
box(G, steel, RACK.x - 0.28, RACK.top - 0.03, RACK.z - 0.15, 0.56, 0.03, 0.3);
box(G, steel, RACK.x - 0.28, 0.3, RACK.z - 0.15, 0.56, 0.03, 0.3);
const mkDB = (s = 1) => { const g = new THREE.Group(); add(g, new THREE.CylinderGeometry(0.014 * s, 0.014 * s, 0.26 * s, 10), mat('#c9ccd2'), 0, 0, 0, { rz: Math.PI / 2 });
  for (const x of [-0.1, 0.1]) add(g, new THREE.CylinderGeometry(0.06 * s, 0.06 * s, 0.045 * s, 6), blk, x * s, 0, 0, { rz: Math.PI / 2 }); return g; };
for (const dx of [-0.13, 0.13]) { const d = mkDB(); d.position.set(RACK.x + dx, 0.39, RACK.z); d.rotation.y = Math.PI / 2; G.add(d); }
export const DB = mkDB(1.35); scene.add(DB);
export const DB2 = mkDB(1.2); scene.add(DB2); // Leo's dumbbell
// the folded hoodie on the plyo box (shot 8)
const hood = new THREE.Group(); G.add(hood); hood.position.set(BOX.x - 0.07, BOX.top, BOX.z + 0.05); hood.rotation.y = 0.1; hood.scale.set(0.9, 1, 0.9);
add(hood, new THREE.BoxGeometry(0.36, 0.07, 0.3), mat('#8a93a3'), 0, 0.035, 0);
add(hood, new THREE.BoxGeometry(0.2, 0.025, 0.12), mat('#7a8393'), 0.02, 0.08, 0.05); // pocket fold
add(hood, new THREE.BoxGeometry(0.09, 0.26, 0.04), mat('#8a93a3'), 0.1, -0.12, 0.225); // a sleeve hanging over the front
add(hood, new THREE.SphereGeometry(0.09, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#7a8393'), -0.1, 0.07, -0.06); // the hood, bunched
for (const dx of [-0.04, 0.04]) add(hood, new THREE.CylinderGeometry(0.006, 0.006, 0.12, 6), mat('#f4f1ea'), dx, 0.075, 0.12, { rx: Math.PI / 2 - 0.3 });
// kitchen (day) at x 30
export const HX = 30;
const home = makeHome(HX, false);
export const T = 0.77;
const rc = new THREE.Group(); home.group.add(rc); rc.position.set(0, 0, -0.18);
add(rc, new THREE.CylinderGeometry(0.17, 0.145, 0.02, 28), mat('#ffffff'), 0, T + 0.01, 0);
add(rc, new THREE.CylinderGeometry(0.075, 0.075, 0.03, 22), mat('#f3e3c3'), 0, T + 0.035, 0);
for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.02 + 0.045 * ((i * 37) % 10) / 10; add(rc, new THREE.SphereGeometry(0.009, 6, 4), mat('#d9b98a'), Math.cos(a) * r, T + 0.05, Math.sin(a) * r); }
// a glass of water beside it
cyl(home.group, 0.035, 0.03, 0.12, '#cfe6f2', 0.28, T, -0.3);
export const SETS = { gym: { group: G, light: gym.light }, home: { group: home.group, light: home.light } };
export function setWorld(st) {
  home.update(st);
  DB.visible = !!st.db; if (st.db) { DB.position.set(...st.db.p); DB.rotation.set(0, st.db.ry || 0, st.db.rz || 0); }
  DB2.visible = !!st.db2; if (st.db2) { DB2.position.set(...st.db2.p); DB2.rotation.set(0, st.db2.ry || 0, 0); }
  hood.visible = !!st.hoodOnBench; rc.visible = !!st.riceCake;
}
