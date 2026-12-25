// Reason for Return: Beef (Dec 26, vegetarian) — one new set: H-E-B customer-service / returns desk the day after Christmas.
// Layout (group R at the origin, camera looks toward -z):
//   service counter x -0.95..2.6, front face z -1.0, back z -1.62, top 1.0 (register at x 0.95, receipt printer at x 0.15, z -1.47);
//   clerk stands behind it (z -1.95); back shelf of returned items (z -2.75..-2.45); service-area wall z -3.0..-2.8 (x -0.95..3.5)
//   with the RETURNS sign + real H-E-B logo (panel 3 cm proud of the wall face); queue stanchions along z -1.45 (x -1.25..-2.85);
//   two parked carts + a holiday clearance bin back left; store aisles behind (gondola end caps z -4.2, hanging AISLE 4 / AISLE 5 signs).
// Hero props are flat billboards using the SAME art as the card props (web/art.js): tower on the counter, receipt strip in the printer.
import * as THREE from 'three';
import { scene, mat, flat, add, box, NOINK } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
import { towerCanvas, slipCanvas, TOWER, SLIP } from './art.js';

export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 20) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 14, 10), typeof c === 'string' ? mat(c) : c, x, y, z, o);
const SANS = (px) => `bold ${px}px "Arial Black", Arial, sans-serif`;
const HEB = new Image(); HEB.src = 'assets/heb.png'; await HEB.decode();

const R = new THREE.Group(); scene.add(R);
// floor, back wall of the store, a high ceiling band
box(R, mat('#ffffff', P.tiles('#ece7dc', '#c9c0ae', 4)), -8, -0.1, -12, 16, 0.1, 20, 2.4, { cast: false });
box(R, mat('#ffffff', P.plaster('#e3ece6', 'rw')), -8, 0, -11.2, 16, 4.2, 0.2, 2.5, { cast: false });
box(R, flat('#d63a3a'), -8, 3.2, -10.97, 16, 0.25, 0.03, 0, { cast: false });
// ---- store aisles (background): gondolas running back from z -4.2, aisle gaps at x -3.3 (aisle 4) and -1.5 (aisle 5)
const shelfT = ctex('shelfRows', 512, 512, (g, w, h) => {
  g.fillStyle = '#dfe4e8'; g.fillRect(0, 0, w, h);
  const cols = ['#e8483f', '#4f8fd6', '#f2a02c', '#56a85e', '#f06ea9', '#c39be0', '#f2c14e', '#2a9d8f', '#ffffff', '#7a3b1f'];
  for (let r = 0; r < 4; r++) { const y0 = 20 + r * 125; g.fillStyle = '#b9c2c9'; g.fillRect(0, y0 + 100, w, 14);
    for (let i = 0; i < 9; i++) { const c = cols[(i * 3 + r * 7) % cols.length], hh = 70 + ((i + r) % 3) * 12; g.fillStyle = c; g.fillRect(6 + i * 56, y0 + 100 - hh, 48, hh);
      g.fillStyle = 'rgba(255,255,255,0.75)'; g.fillRect(12 + i * 56, y0 + 100 - hh * 0.6, 36, 12); g.strokeStyle = 'rgba(20,12,24,0.7)'; g.lineWidth = 3; g.strokeRect(6 + i * 56, y0 + 100 - hh, 48, hh); } }
}, [1, 1]);
for (const cx of [-4.2, -2.4, -0.6, 1.2]) {
  box(R, mat('#c9d1d6'), cx - 0.45, 0, -10.5, 0.9, 0.12, 6.3);
  box(R, mat('#ffffff', shelfT), cx - 0.45, 0.12, -10.5, 0.9, 1.68, 6.3, 0, {});
  box(R, mat('#d63a3a'), cx - 0.47, 1.8, -10.5, 0.94, 0.12, 6.32);
}
const aisleSign = (n) => ctex('aisle' + n, 512, 200, (g, w, h) => { g.fillStyle = '#d63a3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#d63a3a'; g.fillRect(16, 16, w - 32, h - 32); g.fillStyle = '#ffffff'; g.font = SANS(110); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('AISLE ' + n, w / 2, h / 2 + 6); });
export const SIGN5 = { x: -0.95, y: 3.62, z: -4.4, w: 0.8, h: 0.3 };
for (const [n, x] of [[5, SIGN5.x]]) {
  const m = add(R, new THREE.BoxGeometry(SIGN5.w, SIGN5.h, 0.03), [mat('#d63a3a'), mat('#d63a3a'), mat('#d63a3a'), mat('#d63a3a'), flat('#ffffff', aisleSign(n)), flat('#ffffff', aisleSign(n))], x, SIGN5.y, SIGN5.z, { cast: false });
  reg('aisle ' + n + ' sign', 'desk', m);
  for (const s of [-1, 1]) add(R, new THREE.CylinderGeometry(0.008, 0.008, 1.2, 6), mat('#4a4f5c'), x + s * 0.3, SIGN5.y + 0.75, SIGN5.z);
}
// ---- service-area wall + RETURNS sign (real H-E-B logo)
box(R, mat('#ffffff', P.plaster('#f4efe6', 'svc')), -0.95, 0, -3.0, 4.45, 2.9, 0.2, 2.0, { cast: false });
box(R, flat('#d63a3a'), -0.95, 2.9, -3.0, 4.45, 0.12, 0.2, 0, { cast: false });
box(R, mat('#c9c0ae'), -0.95, 0, -2.79, 4.45, 0.1, 0.02, 0, { cast: false });   // baseboard (1 cm proud, no decal)
const retT = ctex('returnsSign', 1280, 330, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#d63a3a'; g.fillRect(0, 0, w, 18); g.fillRect(0, h - 18, w, 18);
  const lh = 150, lw = lh * HEB.naturalWidth / HEB.naturalHeight; g.drawImage(HEB, 40, (h - lh) / 2, lw, lh);
  g.fillStyle = '#2a1630'; let fs = 150; g.font = SANS(fs); const tw = g.measureText('RETURNS').width, room = w - (90 + lw) - 40; if (tw > room) { fs = Math.floor(fs * room / tw); g.font = SANS(fs); } g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RETURNS', 90 + lw + room / 2, h / 2 + 8); });
export const RSIGN = { x: 0.1, y: 2.3, z: -2.76 };
reg('returns sign', 'desk', add(R, new THREE.BoxGeometry(1.4, 0.36, 0.03), [mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), mat('#ffffff'), flat('#ffffff', retT), mat('#ffffff')], RSIGN.x, RSIGN.y, RSIGN.z, { cast: false }));
// garland swag along the top of the wall + a few ornaments (holiday leftovers, nothing religious)
for (let i = 0; i < 18; i++) { const x = -0.85 + i * 0.25, y = 2.82 - 0.09 * Math.sin((i % 3) / 3 * Math.PI);
  add(R, new THREE.CylinderGeometry(0.035, 0.035, 0.27, 8), mat('#2f7a42'), x + 0.125, y, -2.74, { rz: Math.PI / 2 }); if (i % 2) sph(R, 0.03, i % 4 === 1 ? '#d63a3a' : '#f2c14e', x, y - 0.06, -2.72); }
// back shelf of returned items behind the clerk
box(R, mat('#ffffff', P.wood('#cdb48e', '#a88a62', 'rshelf')), 0.05, 0, -2.78, 2.3, 0.05, 0.3);
for (const y of [0.55, 1.1, 1.6]) box(R, mat('#ffffff', P.wood('#cdb48e', '#a88a62', 'rshelf')), 0.05, y, -2.78, 2.3, 0.04, 0.3);
for (const s of [0.05, 2.31]) box(R, mat('#a88a62'), s, 0, -2.78, 0.04, 1.64, 0.3);
[[0.2, 0.59, 0.3, 0.22, '#4f8fd6'], [0.6, 0.59, 0.24, 0.3, '#f2c14e'], [1.0, 0.59, 0.4, 0.18, '#e0457b'], [1.6, 0.59, 0.3, 0.26, '#56a85e'],
 [0.15, 1.14, 0.36, 0.2, '#c39be0'], [0.65, 1.14, 0.2, 0.32, '#f2a02c'], [1.1, 1.14, 0.3, 0.24, '#2a9d8f'], [1.6, 1.14, 0.42, 0.16, '#d63a3a'],
 [0.3, 0.05, 0.5, 0.35, '#c49a62'], [1.2, 0.05, 0.6, 0.4, '#c49a62']].forEach(([x, y, w, h, c]) => box(R, mat(c), x, y, -2.72, w, h, 0.22));
// ---- service counter
export const CTR = { x0: -0.95, x1: 2.6, zf: -1.0, zb: -1.62, top: 1.0 };
const ctrFront = ctex('ctrFront', 512, 256, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#d63a3a'; g.fillRect(0, h * 0.62, w, h * 0.16); g.fillStyle = '#b52f2f'; g.fillRect(0, h * 0.78, w, h * 0.04);
  g.fillStyle = 'rgba(0,0,0,0.06)'; for (let x = 0; x < w; x += 128) g.fillRect(x, 0, 4, h); }, [3, 1]);
box(R, mat('#ffffff', ctrFront), CTR.x0, 0.06, CTR.zf - 0.04, CTR.x1 - CTR.x0, CTR.top - 0.1, 0.04);
box(R, mat('#e2ddd2'), CTR.x0, 0.06, CTR.zb, CTR.x1 - CTR.x0, CTR.top - 0.1, CTR.zf - CTR.zb - 0.04);
box(R, mat('#3b3f48'), CTR.x0 + 0.03, 0, CTR.zb + 0.03, CTR.x1 - CTR.x0 - 0.06, 0.06, CTR.zf - CTR.zb - 0.06);
box(R, mat('#9aa3ad'), CTR.x0 - 0.03, CTR.top - 0.04, CTR.zb - 0.02, CTR.x1 - CTR.x0 + 0.06, 0.04, CTR.zf - CTR.zb + 0.06);   // top (overhang to z -0.96)
// register (customer display faces the front) + cash drawer
const REGX = 1.35, REGZ = -1.38;
box(R, mat('#2b2e36'), REGX - 0.2, CTR.top, REGZ - 0.18, 0.4, 0.1, 0.34);
cyl(R, 0.025, 0.025, 0.22, '#3b3f48', REGX - 0.05, CTR.top + 0.1, REGZ - 0.1);
const regScr = ctex('regScreen', 256, 160, (g, w, h) => { g.fillStyle = '#1d3b5a'; g.fillRect(0, 0, w, h); g.fillStyle = '#7fd1ff'; for (let i = 0; i < 4; i++) g.fillRect(20, 24 + i * 30, 120 + (i % 2) * 70, 12); g.fillStyle = '#ffd84a'; g.fillRect(170, 110, 64, 26); });
box(R, mat('#2b2e36'), REGX - 0.19, CTR.top + 0.3, REGZ - 0.13, 0.28, 0.2, 0.04, 0, { rx: -0.15 });
add(R, new THREE.PlaneGeometry(0.24, 0.16), flat('#ffffff', regScr), REGX - 0.05, CTR.top + 0.4, REGZ - 0.085, { rx: -0.15, cast: false });
box(R, mat('#3b3f48'), REGX + 0.24, CTR.top, REGZ - 0.12, 0.22, 0.05, 0.26);    // card reader base
box(R, mat('#20232c'), REGX + 0.28, CTR.top + 0.05, REGZ - 0.06, 0.14, 0.1, 0.12, 0, { rx: -0.3 });
// receipt printer (paper slot on top) + the store-credit strip that prints out of it
export const PRN = { x: 0.62, z: -1.47, top: CTR.top + 0.12 };
box(R, mat('#3b3f48'), PRN.x - 0.09, CTR.top, PRN.z - 0.11, 0.18, 0.12, 0.22);
box(R, mat('#20232c'), PRN.x - 0.06, PRN.top, PRN.z - 0.02, 0.12, 0.006, 0.03);
cyl(R, 0.008, 0.008, 0.004, '#5ad17a', PRN.x + 0.06, PRN.top, PRN.z + 0.07);
const stripT = new THREE.CanvasTexture(slipCanvas); stripT.colorSpace = THREE.SRGBColorSpace;
export const strip = add(R, new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: stripT, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide }), 0, 0, 0, { cast: false });
strip.visible = false; strip.layers.set(NOINK);
reg('credit slip', 'desk', strip, { noCover: true });
// garland on the counter front lip (5 cm in front of the front face)
for (let i = 0; i < 14; i++) { const x = CTR.x0 + 0.1 + i * 0.25; add(R, new THREE.CylinderGeometry(0.03, 0.03, 0.26, 8), mat('#3f8f4f'), x + 0.125, CTR.top - 0.08 - 0.04 * Math.sin((i % 2) * Math.PI / 2), CTR.zf + 0.05, { rz: Math.PI / 2 }); }
// tower billboard (same art as the held card prop)
const towerT = new THREE.CanvasTexture(towerCanvas); towerT.colorSpace = THREE.SRGBColorSpace;
export const tower = add(R, new THREE.PlaneGeometry(TOWER.w, TOWER.h), new THREE.MeshBasicMaterial({ map: towerT, transparent: true, alphaTest: 0.5 }), 0, 0, 0, { cast: false });
tower.visible = false; tower.layers.set(NOINK);   // billboard: keep it out of the normal/ink pass (no rectangle outline)
reg('jerky tower', 'desk', tower, { noCover: true });
// ---- queue stanchions (posts + red belts) along z -1.45
export const STAN = { z: -1.45, xs: [-1.2, -2.0, -2.8] };
for (const x of STAN.xs) { cyl(R, 0.14, 0.14, 0.03, '#9aa3ad', x, 0, STAN.z); cyl(R, 0.025, 0.025, 0.92, '#c9ccd2', x, 0.03, STAN.z); sph(R, 0.04, '#c9ccd2', x, 0.97, STAN.z); }
for (let i = 0; i < STAN.xs.length - 1; i++) { const a = STAN.xs[i], b = STAN.xs[i + 1]; box(R, mat('#d63a3a'), b + 0.03, 0.86, STAN.z - 0.01, a - b - 0.06, 0.06, 0.02); }
// ---- parked carts (back left)
function cart(x, z, ry) { const c = new THREE.Group(); R.add(c); c.position.set(x, 0, z); c.rotation.y = ry; const wire = mat('#c9ccd2');
  box(c, wire, -0.28, 0.45, -0.4, 0.56, 0.04, 0.8); box(c, wire, -0.28, 0.45, -0.4, 0.04, 0.4, 0.8); box(c, wire, 0.24, 0.45, -0.4, 0.04, 0.4, 0.8);
  box(c, wire, -0.28, 0.45, -0.42, 0.56, 0.4, 0.04); box(c, wire, -0.28, 0.45, 0.38, 0.56, 0.4, 0.04);
  box(c, mat('#e8483f'), -0.3, 0.95, 0.45, 0.6, 0.05, 0.05);
  for (const xx of [-0.27, 0.27]) add(c, new THREE.BoxGeometry(0.03, 0.12, 0.03), wire, xx, 0.91, 0.45);
  for (const [xx, zz] of [[-0.24, -0.35], [0.24, -0.35], [-0.24, 0.35], [0.24, 0.35]]) { box(c, mat('#4a4f5c'), xx - 0.015, 0.08, zz - 0.015, 0.03, 0.37, 0.03); add(c, new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12), mat('#2b2e36'), xx, 0.05, zz, { rz: Math.PI / 2 }); }
  return c; }
const c1 = cart(-2.55, -2.45, 0.35); box(c1, mat('#f2c14e'), -0.18, 0.49, -0.25, 0.22, 0.2, 0.18); box(c1, mat('#4f8fd6'), 0.02, 0.49, 0.0, 0.18, 0.26, 0.16);
const c2 = cart(-3.35, -2.0, -0.25); box(c2, mat('#e0457b'), -0.1, 0.49, -0.1, 0.3, 0.16, 0.24);
// holiday clearance bin (wrapping-paper rolls + plain ornaments)
box(R, mat('#d63a3a'), -1.95, 0, -2.55, 0.7, 0.55, 0.5); box(R, mat('#b52f2f'), -1.97, 0.55, -2.57, 0.74, 0.04, 0.54);
[['#2a9d8f', -0.15], ['#f2c14e', 0.0], ['#7b5cd6', 0.15]].forEach(([c, dx]) => cyl(R, 0.035, 0.035, 0.6, c, -1.6 + dx, 0.45, -2.3, { rz: 0.15 * Math.sign(dx || 1) }));
for (let i = 0; i < 6; i++) sph(R, 0.05, ['#d63a3a', '#f2c14e', '#4f8fd6', '#56a85e'][i % 4], -1.85 + (i % 3) * 0.12, 0.62, -2.45 + Math.floor(i / 3) * 0.14);
const LD = { dir: [-0.3, 0.9, 0.45], tgt: [0, 0, -1.5], lit: [1.44, 1.42, 1.36], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#e3ece6', sat: 1.08, tint: '#ffffff' };

export const SETS = { desk: { group: R, light: LD } };
const face = (m, cam) => { if (cam) m.rotation.set(0, Math.atan2(cam.pos.x - m.position.x, cam.pos.z - m.position.z), 0); };
export function setWorld(st, f) {
  tower.visible = !!st.towerAt;
  if (st.towerAt) { tower.position.set(st.towerAt[0], st.towerAt[1] + TOWER.h / 2, st.towerAt[2]); face(tower, st.cam); }
  strip.visible = !!st.strip && st.strip > 0.02;
  if (strip.visible) { const k = st.strip, h = SLIP.h * k; strip.scale.set(SLIP.w, h, 1); strip.position.set(PRN.x, PRN.top + h / 2, PRN.z);
    stripT.repeat.set(1, k); stripT.offset.set(0, 1 - k); face(strip, st.cam); }
}
