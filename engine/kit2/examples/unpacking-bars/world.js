// Thirty Boxes (Jan 2, 2027, cutting, Type B) — Maren's new apartment at NIGHT, adapted from first-grocery-run's first-apartment set:
// wood floor, plaster walls, night-city window, floor lamp (warm glow), kitchenette counter + fridge with a freezer door that swings
// open (freezer stocked with black-and-gold bar boxes), ~30 taped moving boxes in stacks (blank labels, no text), a hero box with
// flaps that open, a sturdy box she sits on, a mug that comes out of the hero box, two forks, a rug.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
export const TEXTPROPS = [];
const G = new THREE.Group(); scene.add(G);
// room shell
box(G, mat('#ffffff', P.wood('#c9a27a', '#a57e58', 'mfloor')), -6, -0.1, -5, 12, 0.1, 10, 1.6, { cast: false });
box(G, mat('#ffffff', P.plaster('#d9d2e6', 'mwall')), -6, 0, -3.2, 12, 3.2, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#d9d2e6', 'mwall2')), -3.4, 0, -3.2, 0.2, 3.2, 6, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#d9d2e6', 'mwall3')), 3.2, 0, -3.2, 0.2, 3.2, 6, 2.5, { cast: false });
box(G, mat('#f4f1ea'), -3.2, 0, -3.0, 6.4, 0.1, 0.04, 0, { cast: false });           // baseboard, 4 cm proud
// rug under the working area
box(G, mat('#ffffff', P.carpet('#5f8f8a')), -1.6, 0, -2.2, 2.2, 0.012, 2.0, 0, { cast: false });
// window (left of the kitchenette) onto the night city; the view plane sits 4 cm behind the frame front
box(G, mat('#ffffff'), -2.5, 1.0, -3.0, 1.2, 1.3, 0.04, 0, { cast: false });
add(G, new THREE.PlaneGeometry(1.08, 1.18), flat('#ffffff', P.cityNight()), -1.9, 1.65, -2.95, { cast: false, recv: false });
box(G, mat('#ffffff'), -2.5, 1.62, -2.92, 1.2, 0.05, 0.05, 0, { cast: false }); box(G, mat('#ffffff'), -1.925, 1.0, -2.92, 0.05, 1.3, 0.05, 0, { cast: false });
// floor lamp (left corner) — glowing shade
add(G, new THREE.CylinderGeometry(0.16, 0.18, 0.03, 20), mat('#2b2e36'), -2.85, 0.015, -2.55);
add(G, new THREE.CylinderGeometry(0.015, 0.015, 1.5, 8), mat('#2b2e36'), -2.85, 0.77, -2.55);
add(G, new THREE.CylinderGeometry(0.17, 0.25, 0.3, 24, 1, true), flat('#ffd99a'), -2.85, 1.6, -2.55, { cast: false, recv: false });
// kitchenette (centre back): base cabinets + counter (top 0.92)
box(G, mat('#ffffff', P.cabinet('#f2f2ee')), -0.9, 0, -2.95, 1.6, 0.88, 0.62, 0.8);
box(G, mat('#cfd4d8'), -0.92, 0.88, -2.98, 1.64, 0.04, 0.66);
box(G, mat('#2b2e36'), -0.15, 0.92, -2.9, 0.6, 0.02, 0.5);
for (const x of [0.0, 0.3]) add(G, new THREE.TorusGeometry(0.07, 0.012, 6, 20), mat('#55595f'), x, 0.945, -2.65, { rx: Math.PI / 2 });
add(G, new THREE.CylinderGeometry(0.1, 0.1, 0.05, 20), mat('#f4f1ea'), -0.6, 0.945, -2.7);   // plates, half unpacked
add(G, new THREE.CylinderGeometry(0.1, 0.1, 0.05, 20), mat('#f4f1ea'), -0.6, 0.995, -2.7);
// fridge (right of the counter): body front at z -2.37; lower door; upper freezer is an open cavity behind a hinged door
export const FRZ = { x0: 0.75, x1: 1.45, y0: 0.92, y1: 1.5, zf: -2.37 };   // compact apartment fridge, 1.5 m
box(G, mat('#f4f4f2'), 0.75, 0, -3.0, 0.7, 0.9, 0.63);                           // lower body
box(G, mat('#d6d8da'), 1.33, 0.4, -2.37, 0.04, 0.4, 0.05);                      // lower handle
box(G, mat('#f4f4f2'), 0.75, 0.9, -3.0, 0.7, 0.03, 0.63);                         // freezer floor
box(G, mat('#f4f4f2'), 0.75, 1.47, -3.0, 0.7, 0.03, 0.63);                        // freezer roof
box(G, mat('#f4f4f2'), 0.75, 0.9, -3.0, 0.04, 0.6, 0.63); box(G, mat('#f4f4f2'), 1.41, 0.9, -3.0, 0.04, 0.6, 0.63);
box(G, mat('#cfe3ee'), 0.79, 0.93, -2.98, 0.62, 0.54, 0.02, 0, { cast: false });  // cold back wall
box(G, mat('#e6f1f6'), 0.79, 1.2, -2.96, 0.62, 0.015, 0.55, 0, { cast: false });  // wire shelf
for (const [y, z] of [[0.931, -2.72], [0.991, -2.72]]) { box(G, mat('#2a1a14'), 0.85, y, z, 0.3, 0.058, 0.2); box(G, mat('#d4af37'), 0.85, y + 0.02, z + 0.2, 0.3, 0.02, 0.004, 0, { cast: false }); }
box(G, mat('#f4f1ea'), 1.18, 0.931, -2.7, 0.17, 0.2, 0.17);                        // ice tray stack
// freezer door: pivot on the right edge (hinge), door extends to -x; rotation.y > 0 swings it toward the room
export const FDOOR = new THREE.Group(); G.add(FDOOR); FDOOR.position.set(1.45, 0.91, -2.37);
box(FDOOR, mat('#f4f4f2'), -0.7, 0, 0, 0.7, 0.6, 0.05);
box(FDOOR, mat('#d6d8da'), -0.66, 0.06, 0.05, 0.04, 0.3, 0.05);
// cardboard boxes: blank labels, tape strip. mbox(x, z, sx, sy, sz, y) from the min corner
const cardboard = mat('#c9a06a'), cardboard2 = mat('#bd935f'), tape = mat('#a87e4c'), label = mat('#f4f1ea');
let nBoxes = 0;
function mbox(x, z, sx, sy, sz, y = 0, alt = false) { nBoxes++;
  box(G, alt ? cardboard2 : cardboard, x, y, z, sx, sy, sz); box(G, tape, x + sx / 2 - 0.04, y + sy, z - 0.005, 0.08, 0.012, sz + 0.01, 0, { cast: false });
  box(G, label, x + 0.05, y + sy * 0.45, z + sz, Math.min(0.22, sx * 0.4), 0.11, 0.03, 0, { cast: false }); }
// left cluster (by the window and lamp)
mbox(-2.9, -2.75, 0.6, 0.45, 0.5); mbox(-2.85, -2.7, 0.5, 0.4, 0.42, 0.45, true); mbox(-2.8, -2.66, 0.42, 0.34, 0.36, 0.85);
mbox(-2.25, -2.6, 0.55, 0.4, 0.45, 0, true); mbox(-2.2, -2.55, 0.45, 0.36, 0.4, 0.4);
mbox(-2.95, -1.9, 0.5, 0.5, 0.45, 0, true); mbox(-2.9, -1.85, 0.42, 0.38, 0.38, 0.5);
mbox(-2.95, -1.25, 0.55, 0.42, 0.45); mbox(-2.9, -1.2, 0.46, 0.36, 0.38, 0.42, true); mbox(-2.86, -1.16, 0.38, 0.3, 0.3, 0.78);
mbox(-2.3, -0.9, 0.5, 0.4, 0.45, 0, true);
mbox(-2.9, -0.5, 0.6, 0.45, 0.5); mbox(-2.85, -0.45, 0.5, 0.4, 0.42, 0.45, true);
// right cluster (past the fridge)
mbox(1.62, -2.8, 0.6, 0.5, 0.5, 0, true); mbox(1.66, -2.76, 0.52, 0.42, 0.44, 0.5); mbox(1.7, -2.72, 0.44, 0.36, 0.38, 0.92, true);
mbox(2.3, -2.8, 0.6, 0.45, 0.5); mbox(2.34, -2.76, 0.5, 0.4, 0.42, 0.45, true);
mbox(1.7, -2.0, 0.55, 0.42, 0.45, 0, true); mbox(1.74, -1.96, 0.46, 0.36, 0.38, 0.42);
mbox(2.4, -2.05, 0.55, 0.5, 0.5); mbox(2.44, -2.0, 0.46, 0.4, 0.4, 0.5, true);
mbox(2.35, -1.3, 0.55, 0.42, 0.45, 0, true); mbox(2.4, -1.26, 0.46, 0.36, 0.38, 0.42);
mbox(1.75, -1.2, 0.5, 0.4, 0.42);
mbox(2.4, -0.55, 0.55, 0.45, 0.45, 0, true); mbox(2.44, -0.5, 0.46, 0.36, 0.38, 0.45);
mbox(0.9, -0.6, 0.5, 0.38, 0.42, 0, true);
// front clusters (seen in the high wide)
mbox(-2.3, 0.1, 0.55, 0.45, 0.45); mbox(-2.25, 0.14, 0.46, 0.38, 0.38, 0.45, true); mbox(-1.6, 0.35, 0.5, 0.4, 0.42, 0, true);
mbox(-2.4, 0.75, 0.6, 0.5, 0.45, 0, true); mbox(1.3, 0.2, 0.55, 0.42, 0.45); mbox(1.34, 0.24, 0.46, 0.36, 0.38, 0.42, true);
mbox(1.95, 0.45, 0.55, 0.5, 0.45, 0, true); mbox(1.99, 0.5, 0.46, 0.4, 0.38, 0.5);
// the seat box (she sits on it): sturdy, front face at z SEATB.zf, top at SEATB.h
export const SEATB = { x: -0.95, zf: -1.35, h: 0.45 };
mbox(SEATB.x - 0.3, SEATB.zf - 0.46, 0.6, SEATB.h, 0.46, 0, true);
export const N_BOXES = nBoxes;
// the hero box she empties: open-top box with 4 flaps; flaps rotate open
export const HB = { x: 0.05, z: -1.6, sx: 0.56, sy: 0.4, sz: 0.44 };
export const HERO = new THREE.Group(); G.add(HERO); HERO.position.set(HB.x, 0, HB.z);
{ const t = 0.015, w = HB.sx, d = HB.sz, h = HB.sy;
  box(HERO, cardboard, -w / 2, 0, -d / 2, w, t, d);
  box(HERO, cardboard, -w / 2, 0, -d / 2, t, h, d); box(HERO, cardboard, w / 2 - t, 0, -d / 2, t, h, d);
  box(HERO, cardboard, -w / 2, 0, -d / 2, w, h, t); box(HERO, cardboard, -w / 2, 0, d / 2 - t, w, h, t);
  box(HERO, mat('#8f6b42'), -w / 2 + t, t, -d / 2 + t, w - 2 * t, 0.002, d - 2 * t, 0, { cast: false });
  box(HERO, label, -0.2, h * 0.45, d / 2, 0.2, 0.11, 0.03, 0, { cast: false }); }
const flap = (px, pz, sx, sz, axis, sign) => { const g = new THREE.Group(); HERO.add(g); g.position.set(px, HB.sy, pz);
  box(g, cardboard2, axis === 'x' ? -sx / 2 : (sign > 0 ? 0 : -sx), 0, axis === 'x' ? (sign > 0 ? 0 : -sz) : -sz / 2, sx, 0.006, sz, 0, { cast: false }); g.userData = { axis, sign }; return g; };
// front flap hinges on the front edge and folds out toward the camera, etc. Closed = lying flat over the opening.
const FL = [flap(0, HB.sz / 2, HB.sx, HB.sz / 2, 'x', -1), flap(0, -HB.sz / 2, HB.sx, HB.sz / 2, 'x', 1), flap(-HB.sx / 2, 0, HB.sx / 2, HB.sz, 'z', 1), flap(HB.sx / 2, 0, HB.sx / 2, HB.sz, 'z', -1)];
function mug() { const m = new THREE.Group(); G.add(m);
  add(m, new THREE.CylinderGeometry(0.045, 0.04, 0.1, 20), mat('#e8833a'), 0, 0.05, 0); add(m, new THREE.TorusGeometry(0.03, 0.009, 6, 16), mat('#e8833a'), 0.05, 0.05, 0); return m; }
export const MUG = mug();
export const FORKS = new THREE.Group(); G.add(FORKS);
for (const dx of [-0.04, 0.04]) { box(FORKS, mat('#c9ccd2'), dx - 0.008, 0, -0.09, 0.016, 0.006, 0.14, 0, { cast: false }); box(FORKS, mat('#c9ccd2'), dx - 0.016, 0, 0.05, 0.032, 0.006, 0.05, 0, { cast: false }); }
export const SETS = { apt: { group: G, light: { dir: [-0.55, 0.75, 0.55], tgt: [0, 0, -1.8], lit: [1.32, 1.12, 0.92], shade: [0.42, 0.38, 0.58], lift: [0.035, 0.03, 0.06], bg: '#1c2233', sat: 1.04, tint: '#fff1de' } } };
const pose = (o, p) => { o.visible = !!p; if (!p) return; o.position.set(p.p[0], p.p[1], p.p[2]); o.rotation.set(p.rx || 0, p.ry || 0, p.rz || 0); };
/** st.flaps 0..1 (open), st.door 0..1 (freezer open), st.mug {p}, st.forks {p} | null */
export function setWorld(st) {
  const k = st.flaps ?? 1;
  for (const g of FL) { const a = k * 2.2 * g.userData.sign; if (g.userData.axis === 'x') g.rotation.set(-a, 0, 0); else g.rotation.set(0, 0, a); }
  FDOOR.rotation.y = (st.door ?? 0) * 1.75;
  pose(MUG, st.mug); pose(FORKS, st.forks);
}
