// Taco Truck (Dec 31, bulking, Type B) — two NEW sets.
// 1) 'lot' (origin): a parked teal taco truck on a lunchtime parking lot. Front wall outer face z -1.2; service window x -1.55..0.35,
//    y 1.5..2.7; interior floor y 0.6 (Javi stands inside at z -1.55); ledge outside the window (top 1.52, z -1.2..-0.9); striped
//    awning; string lights on its front edge; JAVI'S TACOS sign; MENU board (x 0.62..1.98) with no burrito on it; wheels, cab, napkin
//    stand; shops, trees and lamp posts behind. The truck never moves.
// 2) 'kit' (x 40): inside the truck as an open-front stage: counter (top 0.94) with flat-top griddle, chicken, tortilla stacks, salsa
//    bins; ticket rail + shelves on the back wall; hood; a tower of Carb Balance packs on the floor right of the counter.
// Every decal/sign sits >= 3 cm in front of the face behind it.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, m = null) => add(g, new THREE.SphereGeometry(r, 14, 10), m || mat(c), x, y, z);
const INK = '#2a1630';
const FONT = (px) => `bold ${px}px "Arial Black", Arial`;

// ---------------- package labels (our own drawing, short words, no brand art) ----------------
const cbLabel = ctex('cbpack', 256, 320, (g, w, h) => {
  g.fillStyle = '#f6f2e6'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#3f9a4f'; g.fillRect(0, 0, w, 96); g.fillStyle = '#2f7a3d'; g.fillRect(0, 90, w, 8);
  g.fillStyle = '#ffffff'; g.font = FONT(44); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('CARB', w / 2, 32); g.fillText('BALANCE', w / 2, 72);
  g.fillStyle = '#efd9a6'; g.beginPath(); g.ellipse(w / 2, 200, 82, 56, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#c9a466'; g.stroke();
  g.fillStyle = '#d9bd84'; for (const [x, y] of [[100, 180], [150, 215], [170, 185], [110, 225]]) { g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); }
  g.fillStyle = INK; g.font = FONT(34); g.fillText('SOFT TACO', w / 2, 290);
  g.lineWidth = 10; g.strokeStyle = '#2f7a3d'; g.strokeRect(5, 5, w - 10, h - 10);
});
const bzLabel = ctex('bzpack', 256, 288, (g, w, h) => {
  g.fillStyle = '#fbf3df'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8483f'; g.fillRect(0, 0, w, 92); g.fillStyle = '#f2a02c'; g.fillRect(0, 88, w, 10);
  g.fillStyle = '#ffffff'; g.font = FONT(46); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BURRITO', w / 2, 32); g.fillText('SIZE', w / 2, 72);
  g.fillStyle = '#efd9a6'; g.beginPath(); g.ellipse(w / 2, 190, 104, 70, 0, 0, 7); g.fill(); g.lineWidth = 6; g.strokeStyle = '#c9a466'; g.stroke();
  g.fillStyle = '#d9bd84'; for (const [x, y] of [[90, 170], [150, 210], [175, 165], [115, 215], [130, 185]]) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); }
  g.lineWidth = 10; g.strokeStyle = '#c0392b'; g.strokeRect(5, 5, w - 10, h - 10);
});
const cbEdge = ctex('cbedge', 128, 16, (g, w, h) => { g.fillStyle = '#f6f2e6'; g.fillRect(0, 0, w, h); g.fillStyle = '#3f9a4f'; g.fillRect(0, 5, w, 6); });
export const CB = { w: 0.2, h: 0.25, d: 0.03 }, BZ = { w: 0.27, h: 0.3, d: 0.035 };
/** a standing tortilla pack: origin at the bottom centre, label faces +z */
function mkPack(dim, label, side) { const g = new THREE.Group(); const sm = mat(side), lm = flat('#ffffff', label);
  const front = add(g, new THREE.BoxGeometry(dim.w, dim.h, dim.d), [sm, sm, sm, sm, lm, sm], 0, dim.h / 2, 0);
  add(g, new THREE.BoxGeometry(dim.w * 0.96, 0.02, dim.d * 0.7), mat(side), 0, dim.h + 0.008, 0); // zip seal
  g.userData.front = front; return g; }

// =============================================================== EXTERIOR: LOT ===============================================================
const L = new THREE.Group(); scene.add(L);
export const WALLZ = -1.2, FL = 0.6, WIN = { x0: -1.55, x1: 0.35, y0: 1.5, y1: 2.7 }, LEDGE = { y: 1.52, z0: -1.2, z1: -0.9 };
const asphalt = ctex('asphT', 256, 256, (g, w, h) => { g.fillStyle = '#5a5e68'; g.fillRect(0, 0, w, h); for (let i = 0; i < 600; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)'; g.fillRect((i * 97) % w, (i * 57) % h, 3, 3); } });
box(L, mat('#ffffff', asphalt), -16, -0.1, -14, 32, 0.1, 24, 2, { cast: false });
for (let i = 0; i < 9; i++) box(L, mat('#f4f1ea'), -12 + i * 3, 0, -6.4, 0.1, 0.02, 2.4, 0, { cast: false }); // parking stripes behind the truck
for (let i = 0; i < 6; i++) box(L, mat('#f4f1ea'), -9 + i * 3.2, 0, 2.6, 0.1, 0.02, 2.4, 0, { cast: false }); // stripes in front
box(L, mat('#cfc9bb'), -16, 0, -9.2, 32, 0.14, 0.3, 0, { cast: false }); // curb
box(L, mat('#ffffff', P.tiles('#dcd6c8', '#bdb5a3', 4)), -16, 0, -12.6, 32, 0.12, 3.4, 1.4, { cast: false }); // sidewalk
const facade = (x, w, h, wall, trim, seed) => {
  const t = ctex('lotw' + seed, 256, 256, (g, W, H) => { g.fillStyle = wall; g.fillRect(0, 0, W, H); for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { g.fillStyle = '#3c5a78'; g.fillRect(24 + c * 78, 26 + r * 96, 50, 62); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(28 + c * 78, 30 + r * 96, 12, 54); g.strokeStyle = trim; g.lineWidth = 6; g.strokeRect(24 + c * 78, 26 + r * 96, 50, 62); } });
  box(L, mat('#ffffff', t), x, 0, -13.4, w, h, 0.4, 0, { cast: false });
  box(L, mat(trim), x - 0.05, h, -13.45, w + 0.1, 0.18, 0.5, 0, { cast: false });
  add(L, new THREE.BoxGeometry(w * 0.8, 0.07, 0.9), mat(trim), x + w / 2, 2.4, -12.65, { rx: 0.35 }); // shop awning
};
facade(-13, 4.4, 5.8, '#f2dca6', '#b08a3a', 1); facade(-8.4, 4.0, 4.8, '#c9d9e6', '#4f6f8f', 2); facade(-4.2, 4.6, 6.4, '#e8b4a8', '#a0524a', 3);
facade(0.6, 4.0, 5.2, '#d9e6c4', '#5a7a3a', 4); facade(4.8, 4.4, 6.0, '#d6cbe6', '#6b5a8f', 5); facade(9.4, 4.4, 5.0, '#f4d0b0', '#b5651d', 6);
for (const x of [-10.5, -5.8, -1.4, 3.6, 8.2]) { cyl(L, 0.09, 0.12, 1.6, '#7a4a2f', x, 0, -10.6); for (let k = 0; k < 5; k++) sph(L, 0.55, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.38 * Math.cos(k * 1.3), 1.95 + 0.2 * (k % 2), -10.6 + 0.38 * Math.sin(k * 1.3)); }
for (const x of [-7.6, 5.6]) { cyl(L, 0.05, 0.06, 4.2, '#4a4f5c', x, 0, -8.6); add(L, new THREE.BoxGeometry(0.6, 0.1, 0.22), mat('#4a4f5c'), x - 0.25, 4.2, -8.6); }
// a parked hatchback far left (plain, no text)
{ const c = new THREE.Group(); L.add(c); c.position.set(-6.4, 0, -4.6);
  box(c, mat('#4f8fd6'), -1.9, 0.3, -0.85, 3.8, 0.7, 1.7); box(c, mat('#4f8fd6'), -1.1, 1.0, -0.8, 2.2, 0.55, 1.6); box(c, mat('#a9d8f5'), -1.0, 1.05, 0.81, 2.0, 0.42, 0.03, 0, { cast: false });
  for (const x of [-1.25, 1.25]) add(c, new THREE.CylinderGeometry(0.32, 0.32, 0.25, 18), mat('#22252b'), x, 0.32, 0.8, { rx: Math.PI / 2 }); }

// ---------------- the truck ----------------
const TX0 = -3.0, TX1 = 2.4, TZ0 = -3.4, ROOF = 3.12;
const teal = mat('#2a9d8f'), tealD = mat('#23867a'), steel = mat('#b9bec6'), dark = mat('#2a3348');
box(L, tealD, TX0, 0.45, TZ0, TX1 - TX0, 0.15, -1.2 - TZ0); // floor slab (interior floor top 0.6)
box(L, mat('#5a5f6a'), TX0 + 0.05, FL, TZ0 + 0.06, TX1 - TX0 - 0.1, 0.005, -1.26 - TZ0 - 0.06, 0, { cast: false }); // interior floor
// front wall with the window opening (outer face z -1.2)
const fw = (x0, x1, y0, y1) => box(L, teal, x0, y0, -1.26, x1 - x0, y1 - y0, 0.06);
fw(TX0, TX1, 0.6, WIN.y0); fw(TX0, TX1, WIN.y1, ROOF); fw(TX0, WIN.x0, WIN.y0, WIN.y1); fw(WIN.x1, TX1, WIN.y0, WIN.y1);
box(L, teal, TX0, 0.45, -1.26, TX1 - TX0, 0.15, 0.06);
box(L, mat('#d6332f'), TX0, 0.86, -1.17, TX1 - TX0, 0.12, 0.03, 0, { cast: false }); // red stripe (3 cm proud)
box(L, mat('#f2c14e'), TX0, 1.02, -1.17, TX1 - TX0, 0.06, 0.03, 0, { cast: false }); // yellow stripe
box(L, mat('#e9eef3'), WIN.x0 - 0.06, WIN.y0 - 0.02, -1.24, WIN.x1 - WIN.x0 + 0.12, 0.04, 0.08, 0, { cast: false }); // window frame
for (const x of [WIN.x0 - 0.06, WIN.x1 + 0.02]) box(L, mat('#e9eef3'), x, WIN.y0, -1.24, 0.04, WIN.y1 - WIN.y0, 0.08, 0, { cast: false });
box(L, mat('#e9eef3'), WIN.x0 - 0.06, WIN.y1 - 0.02, -1.24, WIN.x1 - WIN.x0 + 0.12, 0.04, 0.08, 0, { cast: false });
// back + end walls + roof
box(L, tealD, TX0, FL, TZ0, TX1 - TX0, ROOF - FL, 0.06);
box(L, teal, TX0, 0.45, TZ0, 0.06, ROOF - 0.45, -1.2 - TZ0); box(L, teal, TX1 - 0.06, 0.45, TZ0, 0.06, ROOF - 0.45, -1.2 - TZ0);
box(L, mat('#e9eef3'), TX0 - 0.04, ROOF, TZ0 - 0.04, TX1 - TX0 + 0.08, 0.1, -1.2 - TZ0 + 0.08);
box(L, mat('#9aa0a8'), -1.6, ROOF + 0.1, -2.6, 0.7, 0.22, 0.6); // roof vent
// what you see inside through the window: warm back wall, hood, shelf with bottles, back counter
box(L, mat('#ffffff', P.plaster('#c9a47e', 'trkin')), TX0 + 0.06, FL, TZ0 + 0.06, TX1 - TX0 - 0.12, ROOF - FL - 0.02, 0.03, 2, { cast: false });
box(L, steel, -1.5, 2.3, -3.31, 1.1, 0.35, 0.6); // hood
box(L, mat('#c79a6a'), -0.3, 1.95, -3.31, 1.0, 0.04, 0.28); // shelf
for (const [x, c] of [[-0.2, '#d6332f'], [0.0, '#3f9a4f'], [0.2, '#f2c14e'], [0.45, '#e8833a']]) cyl(L, 0.045, 0.045, 0.16, c, x, 1.99, -3.18);
box(L, steel, TX0 + 0.1, FL, -3.31, 1.2, 0.85, 0.55); // back counter inside
// ledge outside the window + brackets
box(L, mat('#ffffff', P.wood('#e9d3a5', '#9a7a4a', 'ledge')), WIN.x0 - 0.1, LEDGE.y - 0.05, LEDGE.z0, WIN.x1 - WIN.x0 + 0.2, 0.05, LEDGE.z1 - LEDGE.z0);
for (const x of [WIN.x0 + 0.05, WIN.x1 - 0.1]) add(L, new THREE.BoxGeometry(0.04, 0.32, 0.04), steel, x, LEDGE.y - 0.2, -1.07, { rx: 0.75 });
// awning (red/white stripes), from above the window out over the ledge
const awnT = ctex('awn', 256, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#d6332f'; g.fillRect(i * 32, 0, 32, h); } });
const AW = { x0: WIN.x0 - 0.25, x1: WIN.x1 + 0.25, yIn: 2.76, zIn: -1.17, yOut: 2.48, zOut: -0.35 };
{ const len = Math.hypot(AW.yIn - AW.yOut, AW.zOut - AW.zIn), ang = Math.atan2(AW.yIn - AW.yOut, AW.zOut - AW.zIn);
  add(L, new THREE.BoxGeometry(AW.x1 - AW.x0, 0.02, len), mat('#ffffff', awnT), (AW.x0 + AW.x1) / 2, (AW.yIn + AW.yOut) / 2, (AW.zIn + AW.zOut) / 2, { rx: ang });
  const valT = ctex('awnv', 256, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#d6332f'; g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 32, 0); g.lineTo(i * 32 + 32, 16); g.arc(i * 32 + 16, 16, 16, 0, Math.PI); g.closePath(); g.fill(); } });
  add(L, new THREE.PlaneGeometry(AW.x1 - AW.x0, 0.12), new THREE.MeshLambertMaterial({ map: valT, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), (AW.x0 + AW.x1) / 2, AW.yOut - 0.06, AW.zOut + 0.012, { cast: false });
  for (const x of [AW.x0 + 0.04, AW.x1 - 0.04]) add(L, new THREE.CylinderGeometry(0.012, 0.012, len, 6), steel, x, (AW.yIn + AW.yOut) / 2 - 0.03, (AW.zIn + AW.zOut) / 2, { rx: ang + Math.PI / 2 });
}
// string lights: wire sagging along the awning edge and from the roof corner; bulbs are unlit-material (steady, never blink)
const bulbCols = ['#ffd84a', '#ff8a3a', '#f06ea9', '#7cd3f2', '#9be07a'];
const strand = (a, b, sag, n, key) => { for (let i = 0; i <= n; i++) { const pt = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag * 4 * t * (1 - t), a[2] + (b[2] - a[2]) * t];
    const [x, y, z] = pt(i / n);
    if (i < n) { const [x2, y2, z2] = pt((i + 1) / n), dl = Math.hypot(x2 - x, y2 - y, z2 - z);
      const m = add(L, new THREE.CylinderGeometry(0.005, 0.005, dl, 4), mat('#2a2a2a'), (x + x2) / 2, (y + y2) / 2, (z + z2) / 2, { cast: false }); m.lookAt(L.localToWorld(new THREE.Vector3(x2, y2, z2))); m.rotateX(Math.PI / 2); }
    if (i > 0 && i < n) { sph(L, 0.028, null, x, y - 0.035, z, flat(bulbCols[(i + key) % bulbCols.length])); add(L, new THREE.CylinderGeometry(0.01, 0.01, 0.02, 6), mat('#2a2a2a'), x, y - 0.005, z, { cast: false }); } } };
strand([AW.x0, AW.yOut - 0.13, AW.zOut + 0.03], [AW.x1, AW.yOut - 0.13, AW.zOut + 0.03], 0.1, 10, 0);
strand([TX0 + 0.05, ROOF + 0.02, -1.15], [AW.x0, AW.yOut - 0.13, AW.zOut + 0.03], 0.1, 5, 2);
// JAVI'S TACOS sign above the awning (3 cm proud of the wall)
const signT = ctex('jsign', 512, 96, (g, w, h) => { g.fillStyle = '#fbf3df'; g.fillRect(0, 0, w, h); g.lineWidth = 12; g.strokeStyle = '#d6332f'; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#d6332f'; g.font = FONT(58); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText("JAVI'S TACOS", w / 2, h / 2 + 3); });
export const SIGN = reg('truck sign', 'lot', box(L, flat('#ffffff', signT), -1.15, 2.8, -1.17, 1.1, 0.22, 0.02, 0, { cast: false }));
// menu board right of the window (no burrito on it)
const menuT = ctex('menu', 360, 280, (g, w, h) => { g.fillStyle = '#1f2a26'; g.fillRect(0, 0, w, h); g.lineWidth = 14; g.strokeStyle = '#c79a6a'; g.strokeRect(7, 7, w - 14, h - 14);
  g.textBaseline = 'middle'; g.fillStyle = '#ffd84a'; g.font = FONT(44); g.textAlign = 'center'; g.fillText('MENU', w / 2, 46);
  const items = [['TACO', '$3'], ['QUESADILLA', '$6'], ['NACHOS', '$5'], ['ELOTE', '$4']];
  items.forEach(([a, b], i) => { const y = 104 + i * 46; g.fillStyle = '#ffffff'; g.font = FONT(30); g.textAlign = 'left'; g.fillText(a, 30, y); g.textAlign = 'right'; g.fillStyle = '#9be07a'; g.fillText(b, w - 30, y); }); });
export const MENU = { x0: 1.06, x1: 2.3, y0: 1.42, y1: 2.48 };
box(L, mat('#7a5636'), MENU.x0 - 0.04, MENU.y0 - 0.04, -1.18, MENU.x1 - MENU.x0 + 0.08, MENU.y1 - MENU.y0 + 0.08, 0.015, 0, { cast: false }); // frame 2 cm off the wall
export const MENUB = reg('menu board', 'lot', box(L, flat('#ffffff', menuT), MENU.x0, MENU.y0, -1.15, MENU.x1 - MENU.x0, MENU.y1 - MENU.y0, 0.015, 0, { cast: false }));
// taco picture decal below the window (no text), 3 cm proud
const tacoPic = ctex('tacopic', 256, 160, (g, w, h) => { g.fillStyle = '#fbf3df'; g.fillRect(0, 0, w, h); g.lineWidth = 10; g.strokeStyle = '#d6332f'; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = '#efd9a6'; g.beginPath(); g.moveTo(48, 128); g.arc(128, 128, 80, Math.PI, 0); g.closePath(); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke();
  for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#6fbf4a' : '#d6332f'; g.beginPath(); g.arc(66 + i * 21, 122 - Math.sin(i / 6 * Math.PI) * 14, 11, 0, 7); g.fill(); } });
box(L, mat('#ffffff', tacoPic), -0.92, 1.12, -1.17, 0.62, 0.39, 0.02, 0, { cast: false });
// wheels, cab (front faces +x)
for (const x of [-1.9, 1.3]) { add(L, new THREE.CylinderGeometry(0.42, 0.42, 0.3, 22), mat('#22252b'), x, 0.42, -1.3, { rx: Math.PI / 2 }); add(L, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), mat('#c9ccd2'), x, 0.42, -1.14, { rx: Math.PI / 2 }); }
box(L, mat('#e9eef3'), TX1, 0.45, -3.3, 1.35, 1.95, 2.08); box(L, mat('#e9eef3'), TX1 + 1.35, 0.45, -3.3, 0.4, 1.0, 2.08);
box(L, dark, TX1 + 0.2, 1.55, -1.2, 0.9, 0.62, 0.03, 0, { cast: false }); // side window (3 cm proud)
box(L, mat('#9aa0a8'), TX1 + 0.35, 1.25, -1.2, 0.14, 0.04, 0.04, 0, { cast: false }); // door handle
add(L, new THREE.CylinderGeometry(0.42, 0.42, 0.3, 22), mat('#22252b'), 3.45, 0.42, -1.3, { rx: Math.PI / 2 }); add(L, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), mat('#c9ccd2'), 3.45, 0.42, -1.14, { rx: Math.PI / 2 });
// napkin + salsa stand on the left
box(L, mat('#ffffff', P.wood('#b07a4a', '#5a3a22', 'stand')), -2.9, 0.86, -0.6, 0.6, 0.04, 0.4); for (const [x, z] of [[-2.86, -0.56], [-2.38, -0.56], [-2.86, -0.26], [-2.38, -0.26]]) box(L, mat('#5a3a22'), x, 0, z, 0.04, 0.86, 0.04);
box(L, mat('#c9ccd2'), -2.82, 0.9, -0.48, 0.14, 0.12, 0.08); box(L, mat('#ffffff'), -2.8, 0.97, -0.47, 0.1, 0.07, 0.06);
cyl(L, 0.03, 0.03, 0.16, '#d6332f', -2.55, 0.9, -0.42); cyl(L, 0.03, 0.03, 0.16, '#3f9a4f', -2.45, 0.9, -0.45); sph(L, 0.014, '#ffffff', -2.55, 1.07, -0.42); sph(L, 0.014, '#ffffff', -2.45, 1.07, -0.45);
// ---------------- his lunch on the ledge: paper plate + small tacos (3D) and the Carb Balance pack ----------------
function mkTaco(s = 1) { const g = new THREE.Group(); const sh = new THREE.Shape(); const r = 0.06 * s; sh.moveTo(-r, 0); sh.absarc(0, 0, r, Math.PI, 2 * Math.PI, false); sh.lineTo(-r, 0);
  add(g, new THREE.ExtrudeGeometry(sh, { depth: 0.03 * s, bevelEnabled: false, curveSegments: 14 }), mat('#f2deb0'), 0, r * 0.95, -0.015 * s);
  for (let i = 0; i < 5; i++) sph(g, 0.012 * s, i % 2 ? '#6fbf4a' : '#8a5530', -r * 0.75 + i * r * 0.37, r * 0.98, 0.0);
  sph(g, 0.009 * s, '#d6332f', -r * 0.2, r * 1.04, 0.008); sph(g, 0.009 * s, '#d6332f', r * 0.45, r * 1.02, 0.006); return g; }
export const PLATE = new THREE.Group(); L.add(PLATE); PLATE.position.set(-0.3, LEDGE.y, -1.05);
add(PLATE, new THREE.CylinderGeometry(0.13, 0.11, 0.015, 24), mat('#ffffff'), 0, 0.008, 0);
const pT1 = mkTaco(); PLATE.add(pT1); pT1.position.set(-0.045, 0.015, -0.03); pT1.rotation.y = 0.15;
const pT2 = mkTaco(); PLATE.add(pT2); pT2.position.set(0.05, 0.015, 0.035); pT2.rotation.y = -0.1;
export const CBPACK = mkPack(CB, cbLabel, '#f6f2e6'); scene.add(CBPACK); // the one Carb Balance pack (ledge / held), placed per frame
reg('carb balance pack', 'lot', CBPACK.userData.front, { noCover: true });

// =============================================================== INTERIOR: KITCHEN (x 40) ===============================================================
export const KX = 40;
const K = new THREE.Group(); K.position.set(KX, 0, 0); scene.add(K);
box(K, mat('#ffffff', P.tiles('#4a4f5c', '#3a3e48', 6)), -1.8, -0.1, -1.7, 3.6, 0.1, 2.6, 1.2, { cast: false }); // rubber-tile floor
box(K, mat('#ffffff', P.plaster('#e9e3d6', 'kwall')), -1.8, 0, -1.72, 3.6, 2.45, 0.1, 2, { cast: false }); // back wall (face z -1.62)
box(K, mat('#ffffff', P.plaster('#2a9d8f', 'kside')), -1.9, 0, -1.72, 0.1, 2.45, 2.4, 2, { cast: false }); box(K, mat('#ffffff', P.plaster('#2a9d8f', 'kside')), 1.8, 0, -1.72, 0.1, 2.45, 2.4, 2, { cast: false });
box(K, mat('#d9d4c7'), -1.9, 2.45, -1.72, 3.8, 0.1, 2.4, 0, { cast: false }); // ceiling
box(K, mat('#ffffff', P.tiles('#f4f1ea', '#cfc9bb', 8)), -1.8, 0.94, -1.62, 3.6, 0.6, 0.03, 0.6, { cast: false }); // backsplash tiles, 3 cm proud of the wall
// hood over the griddle
box(K, mat('#c9ccd2'), -1.5, 2.0, -1.59, 1.25, 0.4, 0.75); box(K, mat('#9aa0a8'), -1.5, 1.98, -0.86, 1.25, 0.04, 0.03, 0, { cast: false });
// ticket rail with order tickets (squiggles only, no legible text)
box(K, mat('#9aa0a8'), -0.15, 1.72, -1.59, 1.4, 0.05, 0.04); // rail (front face z -1.55)
const tickT = ctex('ticket', 64, 96, (g, w, h) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a7a86'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(8, 18 + i * 13); for (let x = 8; x < 54 - (i % 3) * 8; x += 6) g.lineTo(x, 18 + i * 13 + (x % 12 ? -2 : 2)); g.stroke(); } g.fillStyle = '#d6332f'; g.fillRect(8, 6, 26, 5); });
for (let i = 0; i < 5; i++) add(K, new THREE.PlaneGeometry(0.1, 0.15), mat('#ffffff', tickT), -0.05 + i * 0.27, 1.66, -1.52, { cast: false, rz: (i % 2 ? 0.04 : -0.03) });
// shelves (right) with jars + squeeze bottles
for (const y of [1.25, 2.0]) box(K, mat('#ffffff', P.wood('#c79a6a', '#7a5636', 'kshelf')), 0.2, y, -1.59, 1.45, 0.035, 0.26);
for (let i = 0; i < 6; i++) cyl(K, 0.045, 0.045, 0.14, ['#d6332f', '#f2c14e', '#3f9a4f', '#e8833a', '#7a4a2f', '#f4f1ea'][i], 0.32 + i * 0.22, 2.035, -1.46);
for (let i = 0; i < 4; i++) cyl(K, 0.035, 0.03, 0.2, ['#d6332f', '#3f9a4f', '#f2c14e', '#d6332f'][i], 0.5 + i * 0.12, 1.285, -1.44);
// counter (top 0.94) with stainless front
export const CTR = { x0: -1.45, x1: 0.78, z0: -0.44, z1: -0.04, top: 0.94 };
box(K, mat('#b9bec6'), CTR.x0, 0, CTR.z0, CTR.x1 - CTR.x0, CTR.top, CTR.z1 - CTR.z0);
box(K, mat('#9aa0a8'), CTR.x0, 0.02, CTR.z1, CTR.x1 - CTR.x0, 0.08, 0.03, 0, { cast: false }); // kick plate
for (const x of [-0.9, -0.1, 0.45]) box(K, mat('#7a8088'), x, 0.6, CTR.z1, 0.18, 0.03, 0.035, 0, { cast: false }); // drawer pulls
// griddle (flat-top) on the left: plate top 0.985
export const GR = { x0: -1.38, x1: -0.3, z0: -0.4, z1: -0.08, top: 0.985 };
box(K, mat('#2b2d33'), GR.x0, CTR.top, GR.z0, GR.x1 - GR.x0, GR.top - CTR.top, GR.z1 - GR.z0);
for (const x of [GR.x0 - 0.02, GR.x1]) box(K, mat('#4a4f5c'), x, CTR.top, GR.z0, 0.02, 0.07, GR.z1 - GR.z0);
for (const x of [-1.2, -0.95, -0.7, -0.45]) add(K, new THREE.CylinderGeometry(0.018, 0.018, 0.03, 10), mat('#1b1a22'), x, 0.8, CTR.z1 + 0.015, { rx: Math.PI / 2 }); // knobs
// chicken on the griddle (diced, browned) — a group that slides onto the big tortilla in shot 8
export const CHICK = new THREE.Group(); K.add(CHICK);
for (let i = 0; i < 14; i++) { const a = i * 2.4, r = 0.02 + 0.06 * ((i * 0.37) % 1); box(CHICK, mat(i % 3 ? '#9a6234' : '#7a4a22'), Math.cos(a) * r * 1.4 - 0.015, 0, Math.sin(a) * r * 0.7 - 0.012, 0.03, 0.018, 0.025, 0, { ry: a }); }
export const CHICK0 = [-0.52, GR.top, -0.24];
// tortilla stacks on the counter
for (const [x, n] of [[0.08, 9], [0.25, 6]]) for (let i = 0; i < n; i++) add(K, new THREE.CylinderGeometry(0.075, 0.075, 0.006, 22), mat(i % 2 ? '#f2deb0' : '#ead2a0'), x, CTR.top + 0.003 + i * 0.006, -0.32);
// salsa bins (red, green, onion) in a steel insert
box(K, mat('#9aa0a8'), 0.36, CTR.top, -0.42, 0.42, 0.006, 0.2); // drop-in insert, nearly flush
for (const [i, c] of [[0, '#d6332f'], [1, '#3f9a4f'], [2, '#f4f1ea']]) { box(K, mat('#c9ccd2'), 0.375 + i * 0.13, CTR.top + 0.006, -0.41, 0.12, 0.012, 0.18); box(K, mat(c), 0.385 + i * 0.13, CTR.top + 0.018, -0.4, 0.10, 0.008, 0.16, 0, { cast: false }); }
// the 2-year leftover tower: Carb Balance packs (the same pack model) stacked upright, label to the front, two columns on the floor right of the counter
export const TOWER = { x: 1.08, z: -0.45, rows: 6, cols: 2 };
export const TOWER_PACKS = [];
for (let r = 0; r < TOWER.rows; r++) for (let c = 0; c < TOWER.cols; c++) { const pk = mkPack(CB, cbLabel, '#f6f2e6'); K.add(pk);
  pk.position.set(TOWER.x + (c - 0.5) * 0.222 + 0.006 * Math.sin(r * 2.3 + c), r * (CB.h + 0.022), TOWER.z + 0.01 * Math.sin(r * 1.7 + c * 2)); pk.rotation.y = 0.04 * Math.sin(r * 3.1 + c);
  TOWER_PACKS.push(pk); reg('tower pack ' + r + c, 'kit', pk.userData.front, { noCover: true, shots: [6] }); }
export const TOWER_TOP = TOWER.rows * (CB.h + 0.022);
// big tortilla (warming / folding), the 3D burrito, the hero pack (Burrito Size) — placed per frame
export const BIGT = new THREE.Group(); K.add(BIGT);
add(BIGT, new THREE.CylinderGeometry(0.165, 0.165, 0.006, 32), mat('#f0d9a4'), 0, 0.003, 0);
for (const [a, b] of [[0.06, 0.04], [-0.07, -0.05], [0.02, -0.09], [-0.03, 0.08]]) add(BIGT, new THREE.CylinderGeometry(0.012, 0.012, 0.002, 10), mat('#d9b878'), a, 0.0065, b, { cast: false });
export const BURR3 = new THREE.Group(); K.add(BURR3);
add(BURR3, new THREE.CapsuleGeometry(0.038, 0.16, 6, 14), mat('#f0d9a4'), 0, 0.038, 0, { rz: Math.PI / 2 });
export const BURRPAPER = add(BURR3, new THREE.CylinderGeometry(0.043, 0.043, 0.11, 16, 1, true), mat('#ffffff', null, { side: THREE.DoubleSide }), 0.06, 0.038, 0, { rz: Math.PI / 2 });
export const BZPACK = mkPack(BZ, bzLabel, '#fbf3df'); K.add(BZPACK); BZPACK.position.set(-0.12, CTR.top, -0.3); BZPACK.rotation.y = -0.1;
reg('burrito size pack', 'kit', BZPACK.userData.front, { noCover: true });

export const SETS = {
  lot: { group: L, light: { dir: [0.45, 0.85, 0.6], tgt: [-0.5, 0, -1.2], lit: [1.48, 1.4, 1.26], shade: [0.6, 0.64, 0.84], lift: [0.04, 0.035, 0.05], bg: '#9fd3f2', sat: 1.08, tint: '#ffffff' } },
  kit: { group: K, light: { dir: [-0.35, 0.8, 0.65], tgt: [0, 0, -0.6], lit: [1.42, 1.34, 1.22], shade: [0.62, 0.6, 0.76], lift: [0.05, 0.04, 0.05], bg: '#e9e3d6', sat: 1.06, tint: '#ffffff' } },
};
const pose = (o, s) => { o.visible = !!s; if (s) { o.position.set(s.p[0], s.p[1], s.p[2]); o.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0); } };
/** st.plate = tacos on the ledge plate (0..2; null hides it); st.cb = Carb Balance pack pose (world); st.chick = chicken pos (kit local) or false;
 *  st.bigT = {p, fold 0..1} (kit local); st.burr = {p, ry, paper} (kit local); st.bz = hero pack on the counter */
export function setWorld(st) {
  PLATE.visible = st.plate != null; if (st.plate != null) { pT1.visible = st.plate >= 1; pT2.visible = st.plate >= 2; }
  pose(CBPACK, st.cb);
  const c = st.chick || CHICK0; CHICK.position.set(c[0], c[1], c[2]); CHICK.visible = st.chick !== false;
  BIGT.visible = !!st.bigT && (st.bigT.sz ?? 1) > 0.01; if (st.bigT) { BIGT.position.set(...st.bigT.p); BIGT.scale.set(st.bigT.sx ?? 1, 1, st.bigT.sz ?? 1); }
  pose(BURR3, st.burr); if (st.burr) { BURRPAPER.visible = (st.burr.paper ?? 1) > 0.5; const s = st.burr.s ?? 1; BURR3.scale.set(1, s, s); }
  CHICK.scale.set(1, 1, st.chickSz ?? 1);
  BZPACK.visible = !!st.bz;
}
