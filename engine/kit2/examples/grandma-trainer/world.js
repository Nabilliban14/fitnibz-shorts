// Grandma Is My Personal Trainer (Dec 28, bulking) — gym floor (sets.js makeGym, x 0) dressed for a curl session.
// Added: a plyo box (x 0.02, z -0.95, top 0.6) between Jalen and Grandma with Jalen's phone + a water bottle on it, a small
// two-tier dumbbell stand on Jalen's left (x -1.15, z -0.85, top 0.62). Hero props (3D, placed every frame at a card hand):
// the dumbbell (bar + two plates), the phone lying on the box until Grandma picks it up.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeGym } from './sets.js';
export const TEXTPROPS = [];
const gym = makeGym(0); const G = gym.group;
// the LIFT. EAT. GROW. poster is a text prop: register it so the checker keeps it fully in or fully out of frame
G.children.forEach((m) => { if (m.geometry?.type === 'PlaneGeometry' && Math.abs(m.position.x - 2.6) < 0.01) TEXTPROPS.push({ name: 'poster', set: 'gym', obj: m }); });
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
// plyo box
export const BOX = { x: 0.18, z: -1.2, top: 0.6 };
box(G, mat('#3a3f4c'), BOX.x - 0.25, 0, BOX.z - 0.22, 0.5, BOX.top, 0.44);
box(G, mat('#e8833a'), BOX.x - 0.27, 0.42, BOX.z - 0.24, 0.54, 0.05, 0.48, 0, { cast: false }); // stripe band (wraps the box, 2 cm proud on every side)
cyl(G, 0.04, 0.04, 0.22, '#4f8fd6', BOX.x + 0.13, BOX.top, BOX.z - 0.08); cyl(G, 0.042, 0.042, 0.04, '#f4f1ea', BOX.x + 0.13, BOX.top + 0.22, BOX.z - 0.08);
// dumbbell stand (two tiers) on Jalen's left
export const RACK = { x: -0.97, z: -0.85, top: 0.62 };
const steel = mat('#4a4f5c'), blk = mat('#2e323c');
for (const dx of [-0.25, 0.25]) for (const dz of [-0.12, 0.12]) box(G, steel, RACK.x + dx - 0.02, 0, RACK.z + dz - 0.02, 0.04, RACK.top, 0.04);
box(G, steel, RACK.x - 0.28, RACK.top - 0.03, RACK.z - 0.15, 0.56, 0.03, 0.3);
box(G, steel, RACK.x - 0.28, 0.3, RACK.z - 0.15, 0.56, 0.03, 0.3);
// a spare pair on the lower tier
const mkDB = (s = 1) => { const g = new THREE.Group(); add(g, new THREE.CylinderGeometry(0.014 * s, 0.014 * s, 0.26 * s, 10), mat('#c9ccd2'), 0, 0, 0, { rz: Math.PI / 2 });
  for (const x of [-0.1, 0.1]) add(g, new THREE.CylinderGeometry(0.06 * s, 0.06 * s, 0.045 * s, 6), blk, x * s, 0, 0, { rz: Math.PI / 2 }); return g; };
for (const dx of [-0.13, 0.13]) { const d = mkDB(); d.position.set(RACK.x + dx, 0.39, RACK.z); d.rotation.y = Math.PI / 2; G.add(d); }
// hero dumbbell
export const DB = mkDB(1.35); scene.add(DB);
// phone lying on the box
export const phone = add(G, new THREE.BoxGeometry(0.075, 0.012, 0.15), mat('#2c2f38'), BOX.x - 0.08, BOX.top + 0.006, BOX.z + 0.05, { ry: 0.3 });
export const SETS = { gym: { group: G, light: gym.light } };
/** st.db = {p:[x,y,z], ry} | null ; st.phoneOnBox: bool */
export function setWorld(st) {
  DB.visible = !!st.db; if (st.db) { DB.position.set(...st.db.p); DB.rotation.set(0, st.db.ry || 0, st.db.rz || 0); }
  phone.visible = !!(st.phoneOnBox || st.phoneAt); phone.rotation.order = 'YXZ';
  if (st.phoneAt) { phone.position.set(...st.phoneAt.p); phone.rotation.set(st.phoneAt.rx, st.phoneAt.ry, 0); phone.scale.setScalar(st.phoneAt.sc || 1); } else { phone.position.set(BOX.x - 0.08, BOX.top + 0.006, BOX.z + 0.05); phone.rotation.set(0, 0.3, 0); phone.scale.setScalar(1); }
}
