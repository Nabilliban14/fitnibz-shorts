// It's Hot Yoga (Dec 27, menopause) — new set: a small yoga studio (group G at x 0). Warm wood floor (top 0), back wall z -3 (peach),
// side walls x ±3, three tall windows on the back wall (city day view planes 4 cm proud), plants, a rack of rolled mats, wall clock-free.
// Mats on the floor (3 cm thick boxes): Denise's (purple) at x 0, Bev's (pink) at x -1.15, Theo's (teal) at x 1.15. Water bottles + towels.
// The reveal: a red "HOT YOGA · 105°F" sign + thermostat on the back wall, right of the windows (x 2.1), planted in the wide shot.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.wood('#d9a066', '#b07a45', 'yfloor')), -3, -0.1, -3, 6, 0.1, 9, 1.0, { cast: false });
box(G, mat('#ffffff', P.plaster('#f2b99a', 'ywall')), -3, 0, -3.2, 6, 3.2, 0.2, 2.5, { cast: false });   // back wall face z -3
for (const x of [-3.2, 3]) box(G, mat('#ffffff', P.plaster('#eaa98a', 'ywall2')), x, 0, -3.2, 0.2, 3.2, 9, 2.5, { cast: false });
box(G, mat('#e8d6c4'), -3, 3.1, -3.2, 6, 0.1, 9, 0, { cast: false });
// windows (frame 4 cm proud, city view plane 4 cm in front of the frame back)
for (const x of [-1.9, -0.55, 0.8]) { box(G, mat('#f4f1ea'), x - 0.5, 0.9, -3.0, 1.0, 1.75, 0.06, 0, { cast: false }); add(G, new THREE.PlaneGeometry(0.86, 1.6), flat('#ffffff', P.cityDay()), x, 1.775, -2.9, { cast: false, recv: false }); box(G, mat('#f4f1ea'), x - 0.02, 0.9, -2.89, 0.04, 1.75, 0.03, 0, { cast: false }); }
// heat-red sign + thermostat (right of the windows)
const signT = ctex('hotyoga', 360, 240, (g, w, h) => { g.fillStyle = '#c8102e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 10; g.strokeRect(12, 12, w - 24, h - 24);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 54px "Arial Black", Arial'; g.fillText('HOT YOGA', w / 2, 88); g.fillStyle = '#ffd84a'; g.font = 'bold 74px "Arial Black", Arial'; g.fillText('105°F', w / 2, 170); });
export const SIGN = { x: 2.95, y: 1.95, z: -0.5, w: 0.9, h: 0.6 };   // on the right side wall (face x 3), facing -x
reg('hot yoga sign', 'studio', add(G, new THREE.BoxGeometry(SIGN.w, SIGN.h, 0.03), [mat('#c8102e'), mat('#c8102e'), mat('#c8102e'), mat('#c8102e'), flat('#ffffff', signT), mat('#c8102e')], SIGN.x, SIGN.y, SIGN.z, { cast: false, ry: -Math.PI / 2 }));
box(G, mat('#f4f1ea'), 2.95, 1.2, SIGN.z + 0.5, 0.05, 0.24, 0.18, 0, { cast: false }); box(G, flat('#e8483f'), 2.935, 1.33, SIGN.z + 0.53, 0.01, 0.06, 0.12, 0, { cast: false });
// plants + rolled-mat rack + speaker
for (const [x, z] of [[-2.6, -2.6], [2.6, -2.3]]) { cyl(G, 0.18, 0.14, 0.38, '#c4673f', x, 0, z); for (let k = 0; k < 7; k++) sph(G, 0.17, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.14 * Math.cos(k * 0.9), 0.55 + 0.12 * (k % 3), z + 0.14 * Math.sin(k * 0.9)); }
box(G, mat('#a77b52'), -2.95, 0, -1.6, 0.5, 0.9, 1.0); for (let i = 0; i < 4; i++) add(G, new THREE.CylinderGeometry(0.07, 0.07, 0.6, 14), mat(['#c39be0', '#2a9d8f', '#f06ea9', '#f2c14e'][i]), -2.7, 0.98, -1.45 + i * 0.22, { rz: Math.PI / 2 });
// mats (3 cm thick), towels, water bottles
export const MATS = [[-1.4, '#f06ea9'], [0, '#8f6ee0'], [1.4, '#2a9d8f']];
for (const [x, c] of MATS) box(G, mat(c), x - 0.31, 0, -1.4, 0.62, 0.03, 1.8, 0, { cast: false });
for (const [x, c] of MATS) { cyl(G, 0.04, 0.04, 0.24, '#e9f2f7', x + 0.42, 0.0, -1.25); cyl(G, 0.042, 0.042, 0.05, c, x + 0.42, 0.24, -1.25); box(G, mat('#ffffff'), x - 0.3, 0.03, -1.36, 0.28, 0.04, 0.18, 0, { cast: false }); }
const LL = { dir: [0.4, 0.85, 0.45], tgt: [0, 0, -1], lit: [1.48, 1.36, 1.22], shade: [0.66, 0.58, 0.74], lift: [0.04, 0.03, 0.05], bg: '#f2b99a', sat: 1.08, tint: '#fff6ee' };
export const SETS = { studio: { group: G, light: LL } };
export function setWorld() {}
