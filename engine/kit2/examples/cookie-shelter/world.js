// The Front Desk Is a Cookie Shelter (Dec 28, cutting) — new set: dental-office reception (group R at x 0, camera looks toward -z).
// Front desk x -1.3..1.5, front face z -1.0, back z -1.6, top 1.05. Back wall face z -3.0 with the office sign (tooth icon, fictional name)
// and a hand-lettered COOKIE SHELTER banner on kraft paper (both 4 cm proud). Window with a day city view on the left wall section,
// waiting chairs front-left, plant + tooth poster (no text) right. On the desk: a row of leftover holiday cookie tins/plates, each with a
// little tent-card tag (only the hero tags carry text: SUGAR COOKIE and FRUITCAKE), and the fruitcake alone on a red cushion at the end.
// The patient's tin (held → set on the desk at TIN0) is a movable group.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 14, 10), typeof c === 'string' ? mat(c) : c, x, y, z, o);
const SANS = (px) => `bold ${px}px "Arial Black", Arial, sans-serif`;
const HAND = (px) => `bold ${px}px "Comic Sans MS", "Archivo", sans-serif`;
const R = new THREE.Group(); scene.add(R);
// floor + walls
box(R, mat('#ffffff', P.tiles('#eef3f2', '#c6d3d1', 4)), -7, -0.1, -9, 14, 0.1, 14, 2.4, { cast: false });
box(R, mat('#ffffff', P.plaster('#d6ecef', 'dw')), -7, 0, -3.2, 14, 3.4, 0.2, 2.5, { cast: false });
box(R, mat('#8ec3cc'), -7, 0, -3.0, 14, 0.95, 0.04, 0, { cast: false });          // wainscot band 4 cm proud
box(R, mat('#6aa9b4'), -7, 0.95, -2.99, 14, 0.04, 0.05, 0, { cast: false });
// window (left), frame proud of the wall, view plane 5 cm behind the frame face
const city = P.cityDay();
add(R, new THREE.PlaneGeometry(1.1, 0.9), flat('#ffffff', city), -2.3, 1.75, -2.965, { cast: false });
for (const [x, y, w, h] of [[-2.9, 1.25, 1.2, 0.06], [-2.9, 2.2, 1.2, 0.06], [-2.9, 1.25, 0.06, 1.01], [-1.76, 1.25, 0.06, 1.01], [-2.33, 1.25, 0.05, 1.0]]) box(R, mat('#f4f1ea'), x, y, -2.94, w, h, 0.05);
// waiting chairs (front left) + magazine table
for (const x of [-3.1, -2.5]) { box(R, mat('#4f8fd6'), x - 0.24, 0.44, -1.9, 0.48, 0.07, 0.46); box(R, mat('#4f8fd6'), x - 0.24, 0.44, -1.94, 0.48, 0.5, 0.06);
  for (const dx of [-0.2, 0.2]) box(R, mat('#4a4f5c'), x + dx - 0.02, 0, -1.7, 0.04, 0.44, 0.04); }
box(R, mat('#ffffff', P.wood('#e2c99c', '#a88a62', 'magt')), -1.95, 0.42, -1.95, 0.4, 0.04, 0.4); for (const dx of [0.03, 0.33]) box(R, mat('#a88a62'), -1.95 + dx, 0, -1.92, 0.04, 0.42, 0.04);
box(R, mat('#e8483f'), -1.88, 0.46, -1.86, 0.22, 0.015, 0.16); box(R, mat('#56a85e'), -1.82, 0.475, -1.82, 0.2, 0.015, 0.15);
// plant (right back)
cyl(R, 0.18, 0.14, 0.42, '#c9773e', 2.5, 0, -2.55); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; sph(R, 0.17, i % 2 ? '#3f8f4f' : '#56a85e', 2.5 + Math.cos(a) * 0.14, 0.62 + (i % 3) * 0.12, -2.55 + Math.sin(a) * 0.1); }
sph(R, 0.2, '#4c9a52', 2.5, 0.95, -2.55);
// tooth poster (no text) right of the desk
const toothT = ctex('toothPoster', 256, 340, (g, w, h) => { g.fillStyle = '#fff6e0'; g.fillRect(0, 0, w, h); g.fillStyle = '#7cc8d6'; g.fillRect(14, 14, w - 28, h - 28);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.beginPath(); g.moveTo(70, 90); g.bezierCurveTo(70, 50, 120, 60, 128, 80); g.bezierCurveTo(136, 60, 186, 50, 186, 90);
  g.bezierCurveTo(186, 160, 170, 250, 155, 260); g.bezierCurveTo(140, 270, 136, 200, 128, 200); g.bezierCurveTo(120, 200, 116, 270, 101, 260); g.bezierCurveTo(86, 250, 70, 160, 70, 90); g.fill(); g.stroke();
  g.fillStyle = '#2a1630'; g.beginPath(); g.arc(108, 130, 8, 0, 7); g.arc(148, 130, 8, 0, 7); g.fill(); g.beginPath(); g.lineWidth = 5; g.arc(128, 150, 18, 0.2, Math.PI - 0.2); g.stroke(); });
add(R, new THREE.PlaneGeometry(0.55, 0.73), flat('#ffffff', toothT), 2.0, 1.75, -2.965, { cast: false });
// office sign (fictional practice) + COOKIE SHELTER banner on the wall behind the desk
const signT = ctex('dentSign', 1024, 220, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a9d8f'; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14);
  g.fillStyle = '#ffffff'; g.strokeStyle = '#2a9d8f'; g.lineWidth = 8; g.beginPath(); g.moveTo(60, 70); g.bezierCurveTo(60, 40, 100, 45, 110, 62); g.bezierCurveTo(120, 45, 160, 40, 160, 70); g.bezierCurveTo(160, 120, 150, 170, 140, 175); g.bezierCurveTo(130, 180, 120, 140, 110, 140); g.bezierCurveTo(100, 140, 90, 180, 80, 175); g.bezierCurveTo(70, 170, 60, 120, 60, 70); g.fill(); g.stroke();
  g.fillStyle = '#1f4f5a'; g.font = SANS(78); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('BRIGHT SMILE', 200, 88); g.font = SANS(44); g.fillStyle = '#2a9d8f'; g.fillText('FAMILY DENTAL', 204, 160); });
export const SIGN = { x: -0.1, y: 2.68, w: 1.5, h: 0.32 };
export const sign = reg('office sign', 'rec', add(R, new THREE.BoxGeometry(SIGN.w, SIGN.h, 0.03), [mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), flat('#ffffff', signT), mat('#ffffff')], SIGN.x, SIGN.y, -2.955, { cast: false }));
const banT = ctex('shelterBanner', 1024, 280, (g, w, h) => { g.fillStyle = '#d9b98a'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(122,74,47,0.35)'; g.lineWidth = 3; for (let i = 0; i < 30; i++) { g.beginPath(); g.moveTo(0, i * 11); g.lineTo(w, i * 11 + 6); g.stroke(); }
  g.fillStyle = '#c0392b'; g.font = HAND(120); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COOKIE SHELTER', w / 2, 120);
  g.fillStyle = '#2a1630'; g.font = HAND(46); g.fillText('♥ adopt, don\u2019t shop ♥', w / 2, 225); });
export const BANNER = { x: -0.1, y: 2.06, w: 1.5, h: 0.41 };
export const banner = reg('shelter banner', 'rec', add(R, new THREE.BoxGeometry(BANNER.w, BANNER.h, 0.012), [mat('#d9b98a'), mat('#d9b98a'), mat('#d9b98a'), mat('#d9b98a'), flat('#ffffff', banT), mat('#d9b98a')], BANNER.x, BANNER.y, -2.955, { cast: false, rz: 0.02 }));
const pins = [-1, 1].map((s) => cyl(R, 0.02, 0.02, 0.01, '#e8483f', BANNER.x + s * 0.68, BANNER.y + 0.15, -2.945, { rx: Math.PI / 2 }));
// back counter behind the receptionist: files + printer
box(R, mat('#ffffff', P.cabinet('#f0e6d6')), -1.6, 0, -2.95, 3.2, 0.9, 0.45); box(R, mat('#c9c0ae'), -1.62, 0.9, -2.97, 3.24, 0.04, 0.49);
box(R, mat('#3b3f48'), 0.9, 0.94, -2.85, 0.4, 0.2, 0.32); box(R, mat('#f4f1ea'), 0.95, 1.14, -2.8, 0.3, 0.01, 0.2);
for (let i = 0; i < 5; i++) box(R, mat(['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e', '#c39be0'][i]), -1.3 + i * 0.09, 0.94, -2.85, 0.07, 0.3, 0.26);
// ---- front desk
export const DESK = { x0: -1.3, x1: 1.5, zf: -1.0, zb: -1.6, top: 1.05 };
const deskF = ctex('deskFront', 512, 256, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a9d8f'; g.fillRect(0, h * 0.7, w, h * 0.12); g.fillStyle = 'rgba(0,0,0,0.06)'; for (let x = 0; x < w; x += 128) g.fillRect(x, 0, 4, h); }, [3, 1]);
box(R, mat('#ffffff', deskF), DESK.x0, 0.06, DESK.zf - 0.04, DESK.x1 - DESK.x0, DESK.top - 0.1, 0.04);
box(R, mat('#e2ddd2'), DESK.x0, 0.06, DESK.zb, DESK.x1 - DESK.x0, DESK.top - 0.1, DESK.zf - DESK.zb - 0.04);
box(R, mat('#3b3f48'), DESK.x0 + 0.03, 0, DESK.zb + 0.03, DESK.x1 - DESK.x0 - 0.06, 0.06, DESK.zf - DESK.zb - 0.06);
box(R, mat('#ffffff', P.wood('#e9d3a5', '#b89466', 'desktop')), DESK.x0 - 0.03, DESK.top - 0.04, DESK.zb - 0.02, DESK.x1 - DESK.x0 + 0.06, 0.04, DESK.zf - DESK.zb + 0.06);
// monitor (back seen) at the left end + a pen cup
box(R, mat('#2b2e36'), -1.2, DESK.top, -1.55, 0.36, 0.26, 0.03); box(R, mat('#2b2e36'), -1.05, DESK.top, -1.52, 0.06, 0.08, 0.08);
cyl(R, 0.035, 0.035, 0.1, '#4f8fd6', 1.42, DESK.top, -1.5); for (const dx of [-0.01, 0.012]) cyl(R, 0.005, 0.005, 0.08, '#2a1630', 1.42 + dx, DESK.top + 0.08, -1.5);
// ---- cookie tins (z TZ) and tags
const TZ = -1.25, TOP = DESK.top;
function tin(g, x, z, col, band, r = 0.11, h = 0.09) { cyl(g, r, r, h, col, x, TOP, z); cyl(g, r + 0.006, r + 0.006, 0.025, band, x, TOP + h - 0.02, z); }
function openTin(g, x, z, col, band, cookie, icing) { // open tin: lid leaning behind, cookies piled inside
  cyl(g, 0.12, 0.12, 0.07, col, x, TOP, z); cyl(g, 0.105, 0.105, 0.072, '#f4efe4', x, TOP + 0.001, z);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; add(g, new THREE.CylinderGeometry(0.04, 0.04, 0.014, 16), mat(cookie), x + Math.cos(a) * 0.05, TOP + 0.078 + (i % 2) * 0.006, z + Math.sin(a) * 0.05, { rx: 0.15 * Math.cos(a), rz: 0.15 * Math.sin(a) });
    add(g, new THREE.CylinderGeometry(0.03, 0.03, 0.006, 16), mat(icing[i % icing.length]), x + Math.cos(a) * 0.05, TOP + 0.089 + (i % 2) * 0.006, z + Math.sin(a) * 0.05, { rx: 0.15 * Math.cos(a), rz: 0.15 * Math.sin(a) }); }
  add(g, new THREE.CylinderGeometry(0.128, 0.128, 0.02, 24), mat(band), x + 0.14, TOP + 0.011, z - 0.24, {}); }
const tagCanvas = (key, lines, bg = '#ffffff', heart = true) => ctex(key, 320, 200, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#c0392b'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
  if (!lines.length) { g.fillStyle = '#e0457b'; g.beginPath(); g.moveTo(160, 150); g.bezierCurveTo(90, 100, 110, 50, 160, 80); g.bezierCurveTo(210, 50, 230, 100, 160, 150); g.fill(); return; }
  g.fillStyle = '#2a1630'; g.textAlign = 'center'; g.textBaseline = 'middle'; lines.forEach(([t, px, c], i) => { g.fillStyle = c || '#2a1630'; g.font = HAND(px); g.fillText(t, w / 2, 48 + i * 56); }); });
function tag(g, x, z, tex, w = 0.13, h = 0.081) { const m = add(g, new THREE.BoxGeometry(w, h, 0.006), [mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), flat('#ffffff', tex), mat('#ffffff')], x, TOP + h / 2 * Math.cos(0.3) + 0.004, z, { rx: -0.3, cast: false }); return m; }
const blank = tagCanvas('tagBlank', []);
tin(R, -0.95, TZ, '#c0392b', '#f2c14e'); tag(R, -0.95, TZ + 0.17, blank);
export const SUGAR = { x: -0.12, z: TZ };
openTin(R, SUGAR.x, SUGAR.z, '#4f8fd6', '#2f6fb3', '#f6e7c8', ['#ffffff', '#f8bbd0', '#bfe3f2']);
export const sugarTag = reg('sugar cookie tag', 'rec', tag(R, SUGAR.x, TZ + 0.19, tagCanvas('tagSugar', [['SUGAR COOKIE', 34, '#c0392b'], ['4 days old', 34], ['good with kids', 34]]), 0.17, 0.106));
// gingerbread plate under wrap
cyl(R, 0.13, 0.11, 0.02, '#ffffff', 0.32, TOP, TZ); for (let i = 0; i < 3; i++) add(R, new THREE.BoxGeometry(0.06, 0.012, 0.09), mat('#b5651d'), 0.27 + i * 0.05, TOP + 0.03 + i * 0.004, TZ, { ry: 0.3 * i });
tag(R, 0.32, TZ + 0.17, blank);
tin(R, -0.54, TZ, '#f2c14e', '#c0392b', 0.105, 0.1); tag(R, -0.54, TZ + 0.17, blank);
// the fruitcake on its cushion
export const FRUIT = { x: 1.18, z: TZ - 0.02 };
box(R, mat('#c0392b'), FRUIT.x - 0.18, TOP, FRUIT.z - 0.12, 0.36, 0.05, 0.24); for (const [dx, dz] of [[-0.18, -0.12], [0.18, -0.12], [-0.18, 0.12], [0.18, 0.12]]) sph(R, 0.018, '#f2c14e', FRUIT.x + dx, TOP + 0.04, FRUIT.z + dz);
box(R, mat('#5a2e1a'), FRUIT.x - 0.13, TOP + 0.05, FRUIT.z - 0.06, 0.26, 0.1, 0.12);
box(R, mat('#4a2414'), FRUIT.x - 0.135, TOP + 0.145, FRUIT.z - 0.065, 0.27, 0.012, 0.13);
for (let i = 0; i < 7; i++) sph(R, 0.014, i % 2 ? '#d63a3a' : '#56a85e', FRUIT.x - 0.1 + i * 0.033, TOP + 0.16, FRUIT.z - 0.03 + (i % 3) * 0.03);
export const fruitTag = reg('fruitcake tag', 'rec', tag(R, FRUIT.x, TZ + 0.19, tagCanvas('tagFruit', [['FRUITCAKE', 44, '#5a2e1a'], ['since 2019', 36], ['still waiting', 34]], '#fff6dc'), 0.17, 0.106));
// cobweb strands from the fruitcake to the pen cup (thin flat sticks, no decals)
const web = flat('#f4f4f4'); for (const [a, b] of [[[FRUIT.x + 0.13, TOP + 0.15, FRUIT.z - 0.04], [1.42, TOP + 0.16, -1.5]], [[FRUIT.x + 0.13, TOP + 0.1, FRUIT.z - 0.06], [1.42, TOP + 0.11, -1.48]], [[FRUIT.x + 0.13, TOP + 0.13, FRUIT.z - 0.01], [1.4, TOP + 0.06, -1.46]]]) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), m = add(R, new THREE.CylinderGeometry(0.0022, 0.0022, d.length(), 4), web, 0, 0, 0, { cast: false });
  m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
// ---- the patient's tin (movable): red-and-white striped holiday tin
export const ptin = new THREE.Group(); R.add(ptin);
const stripeT = ctex('candyStripe', 256, 64, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#d63a3a'; for (let x = -64; x < w; x += 40) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + 20, h); g.lineTo(x + 52, 0); g.lineTo(x + 32, 0); g.fill(); } }, [2, 1]);
cyl(ptin, 0.11, 0.11, 0.08, mat('#ffffff', stripeT), 0, 0, 0); cyl(ptin, 0.116, 0.116, 0.025, '#2f7a42', 0, 0.065, 0);
ptin.traverse((m) => { if (m.isMesh) m.castShadow = false; });
export const PTIN0 = { x: 0.74, z: TZ };   // the empty slot where the patient sets it down
const LR = { dir: [-0.35, 0.85, 0.5], tgt: [0, 0, -1.5], lit: [1.44, 1.42, 1.38], shade: [0.6, 0.65, 0.84], lift: [0.03, 0.035, 0.06], bg: '#d6ecef', sat: 1.06, tint: '#ffffff' };
export const SETS = { rec: { group: R, light: LR } };
export function setWorld(st) {
  sign.visible = banner.visible = !st.hideWall; for (const p of pins) p.visible = !st.hideWall;
  ptin.visible = !!st.ptin; if (st.ptin) ptin.position.set(...st.ptin);
}
