// A Milkshake With a Job (Jan 3, 2027, cutting, Type B) — NEW set: a bright car dealership showroom, late afternoon.
// Camera looks −z, screen right = +x. Back wall at z −4.0: a big glass storefront x −7..2.6 (dark mullions, glass on the NOINK layer so it
// never inks) onto a sunny parking lot with parked cars, then a solid plaster wall x 2.6..7. NEW YEAR SALES EVENT banner hung in front of
// the glass (x −1.2, y 2.45..3.25, z −3.75). Show car A (red, glossy, on a low turntable) x −1.0, z −2.0, side-on, nose to +x; show car B
// (blue) back left x −4.6, z −3.0. Salesperson desk x 2.5..4.1, z −2.1..−1.3, top 0.76, monitor at its right end, Joanna's chair behind it
// (seat front edge z −2.36, seat 0.48), a guest chair. Glass-door beverage cooler against the solid wall x 5.0..5.7, z −4.0..−3.35, door
// hinged on its right edge (swings toward the room), stocked with tan Frappuccino-style bottles, dark mocha protein-coffee bottles, waters.
import * as THREE from 'three';
import { scene, mat, flat, add, box, NOINK } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);
const glassMat = new THREE.MeshBasicMaterial({ color: '#cfe8f4', transparent: true, opacity: 0.16, depthWrite: false });
const glass = (g, w, h, x, y, z, ry = 0) => { const m = add(g, new THREE.PlaneGeometry(w, h), glassMat, x, y, z, { cast: false, recv: false, ry }); m.layers.set(NOINK); m.renderOrder = 2; return m; };

// ---------------- floor + walls ----------------
const floorT = ctex('dlFloor', 512, 512, (g, w, h) => { g.fillStyle = '#eceef1'; g.fillRect(0, 0, w, h); g.fillStyle = '#d5d9df';
  for (let i = 0; i <= 4; i++) { g.fillRect(i * 128 - 2, 0, 4, h); g.fillRect(0, i * 128 - 2, w, 4); }
  g.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 4; i++) g.fillRect(i * 128 + 20, i * 128 + 20, 50, 10); });
box(G, mat('#ffffff', floorT), -8, -0.1, -4.0, 16, 0.1, 9, 2.4, { cast: false });
const wallT = P.plaster('#eef1f5', 'dlWall');
box(G, mat('#ffffff', wallT), 2.6, 0, -4.2, 5.0, 4.5, 0.2, 2.5, { cast: false });       // solid wall (face z −4.0)
box(G, mat('#ffffff', wallT), 7.0, 0, -4.2, 0.2, 4.5, 9.0, 2.5, { cast: false });       // right wall
box(G, mat('#ffffff', wallT), -8.0, 3.05, -4.2, 10.6, 1.45, 0.2, 2.5, { cast: false });  // wall above the glass
box(G, mat('#d8dde4'), 2.6, 0, -4.0, 4.4, 0.1, 0.04, 0, { cast: false });                // baseboard, 4 cm proud
box(G, mat('#f4f6f8'), -8, 4.3, -4.2, 15.2, 0.1, 9.0, 0, { cast: false });              // ceiling
// storefront: mullions (3 cm proud of the glass line), sill, transom; glass panes on NOINK
const mul = mat('#3b3f48');
for (const x of [-7.0, -5.4, -3.8, -2.2, -0.6, 1.0, 2.55]) box(G, mul, x - 0.05, 0, -4.12, 0.1, 3.05, 0.12);
box(G, mul, -7.05, 0, -4.12, 9.7, 0.12, 0.12); box(G, mul, -7.05, 2.95, -4.12, 9.7, 0.12, 0.12);
for (const x of [-6.2, -4.6, -3.0, -1.4, 0.2, 1.78]) glass(G, 1.5, 2.83, x, 1.535, -4.06);
// ---------------- outside: parking lot, parked cars, trees, sky ----------------
box(G, mat('#ffffff', P.plaster('#7d828c', 'dlAsph')), -30, -0.2, -40, 60, 0.1, 35.8, 6, { cast: false });
box(G, mat('#d9d4c7'), -30, -0.1, -5.6, 60, 0.1, 1.3, 0, { cast: false });              // sidewalk
for (let i = 0; i < 12; i++) box(G, mat('#f4f1ea'), -12 + i * 2.6, -0.095, -11.5, 0.1, 0.01, 4.2, 0, { cast: false });
const skyT = ctex('dlSky', 64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6fa8dc'); gr.addColorStop(0.6, '#bcd8ef'); gr.addColorStop(1, '#f6dcb0'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
add(G, new THREE.PlaneGeometry(90, 30), flat('#ffffff', skyT), 0, 12, -40, { cast: false, recv: false });
for (const [x, z, s] of [[-9, -17, 1.2], [-4, -19, 1.0], [1.5, -18, 1.3], [6, -17, 1.1], [11, -19, 1.2]]) { cyl(G, 0.12 * s, 0.16 * s, 1.8 * s, '#7a4a2f', x, 0, z); for (let k = 0; k < 6; k++) sph(G, 0.7 * s, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.5 * s * Math.cos(k * 1.1), (2.1 + 0.3 * (k % 3)) * s, z + 0.5 * s * Math.sin(k * 1.1)); }
for (const x of [-7, 4]) { cyl(G, 0.06, 0.08, 5, '#3b3f52', x, 0, -14); box(G, mat('#3b3f52'), x - 0.5, 5, -14.05, 1.0, 0.1, 0.12); }
// ---------------- cars ----------------
/** side-on sedan, nose toward +x, centred at (x, z); y0 = floor height under the wheels */
function sedan(par, col, x, z, y0 = 0, s = 1) {
  const c = new THREE.Group(); par.add(c); c.position.set(x, y0, z); c.scale.setScalar(s); const m = mat(col), dark = mat('#2b2e36'), gl = mat('#2f3e52'), chrome = mat('#dfe3e8');
  box(c, m, -2.05, 0.32, -0.86, 4.1, 0.5, 1.72);                                   // lower body
  box(c, m, -1.95, 0.82, -0.8, 1.0, 0.08, 1.6); box(c, m, 0.85, 0.82, -0.8, 1.15, 0.08, 1.6); // trunk + hood decks
  box(c, m, -1.05, 0.82, -0.78, 1.95, 0.52, 1.56);                                 // cabin
  add(c, new THREE.BoxGeometry(0.12, 0.6, 1.5), m, 1.0, 1.06, 0, { rz: 0.75 });    // windshield pillar mass (slope)
  add(c, new THREE.BoxGeometry(0.12, 0.58, 1.5), m, -1.15, 1.06, 0, { rz: -0.7 });
  for (const sd of [-1, 1]) {
    box(c, gl, -0.95, 0.92, sd > 0 ? 0.78 : -0.81, 0.82, 0.34, 0.03, 0, { cast: false });   // side windows, 3 cm proud
    box(c, gl, 0.0, 0.92, sd > 0 ? 0.78 : -0.81, 0.78, 0.34, 0.03, 0, { cast: false });
    box(c, chrome, -1.9, 0.5, sd > 0 ? 0.86 : -0.895, 3.8, 0.04, 0.035, 0, { cast: false });  // chrome strip
    box(c, dark, 0.12, 0.62, sd > 0 ? 0.86 : -0.9, 0.16, 0.035, 0.04, 0, { cast: false });   // door handles
    box(c, dark, -0.75, 0.62, sd > 0 ? 0.86 : -0.9, 0.16, 0.035, 0.04, 0, { cast: false });
    for (const wx of [-1.35, 1.35]) { add(c, new THREE.CylinderGeometry(0.34, 0.34, 0.24, 24), mat('#24262c'), wx, 0.34, sd * 0.8, { rx: Math.PI / 2 });
      add(c, new THREE.CylinderGeometry(0.2, 0.2, 0.06, 20), chrome, wx, 0.34, sd * 0.94, { rx: Math.PI / 2 }); }
  }
  box(c, flat('#fff3c4'), 2.03, 0.58, -0.7, 0.05, 0.12, 0.34, 0, { cast: false }); box(c, flat('#fff3c4'), 2.03, 0.58, 0.36, 0.05, 0.12, 0.34, 0, { cast: false });
  box(c, flat('#e8483f'), -2.09, 0.62, -0.7, 0.05, 0.12, 0.3, 0, { cast: false }); box(c, flat('#e8483f'), -2.09, 0.62, 0.4, 0.05, 0.12, 0.3, 0, { cast: false });
  box(c, dark, 2.02, 0.3, -0.85, 0.1, 0.14, 1.7); box(c, dark, -2.12, 0.3, -0.85, 0.1, 0.14, 1.7);              // bumpers
  box(c, flat('#ffffff'), -1.9, 0.795, 0.86, 3.6, 0.018, 0.012, 0, { cast: false });                         // glossy highlight line
  return c;
}
// show cars inside
export const CARA = { x: -1.0, z: -2.0 };
cyl(G, 2.5, 2.5, 0.06, '#c9ced6', CARA.x, 0, CARA.z, {}, 48);                           // turntable
cyl(G, 2.52, 2.52, 0.02, '#aeb4bd', CARA.x, 0, CARA.z, { cast: false }, 48);
sedan(G, '#d63a3a', CARA.x, CARA.z, 0.06);
sedan(G, '#2f6fb3', -4.9, -2.9, 0, 1);
// parked cars outside
sedan(G, '#f4f1ea', -6.0, -9.5, -0.1); sedan(G, '#3b3f52', -1.0, -10.0, -0.1); sedan(G, '#e9c46a', 4.2, -9.5, -0.1); sedan(G, '#7fb7a4', 9.0, -10.0, -0.1);
// ---------------- banner ----------------
const bannerT = ctex('dlBanner', 900, 300, (g, w, h) => { g.fillStyle = '#d6335c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd84a'; g.lineWidth = 14; g.strokeRect(18, 18, w - 36, h - 36);
  g.fillStyle = '#ffffff'; g.font = 'bold 112px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NEW YEAR', w / 2, 100); g.fillText('SALES EVENT', w / 2, 210);
  g.fillStyle = '#ffd84a'; for (const x of [70, w - 70]) { g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 14 : 34, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(x + r * Math.cos(a), 150 + r * Math.sin(a)); } g.fill(); } });
export const BANNER = { x: -1.2, y: 2.85, z: -3.72, w: 2.4, h: 0.8 };
box(G, mat('#a82a48'), BANNER.x - BANNER.w / 2, BANNER.y - BANNER.h / 2, BANNER.z - 0.05, BANNER.w, BANNER.h, 0.02, 0, { cast: false });
reg('banner', 'show', add(G, new THREE.PlaneGeometry(BANNER.w, BANNER.h), mat('#ffffff', bannerT), BANNER.x, BANNER.y, BANNER.z, { cast: false }));
for (const sx of [-1, 1]) box(G, mat('#3b3f48'), BANNER.x + sx * (BANNER.w / 2 - 0.15) - 0.01, BANNER.y + BANNER.h / 2, BANNER.z - 0.04, 0.02, 4.3 - BANNER.y - BANNER.h / 2, 0.02, 0, { cast: false });
// ---------------- desk area ----------------
export const DESK = { x0: 2.5, x1: 4.1, z0: -2.1, z1: -1.3, top: 0.76 };
const deskW = mat('#ffffff', P.wood('#e9dcc6', '#b8a583', 'dlDesk'));
box(G, deskW, DESK.x0, DESK.top - 0.04, DESK.z0, DESK.x1 - DESK.x0, 0.04, DESK.z1 - DESK.z0);
box(G, mat('#f4f6f8'), DESK.x0 + 0.03, 0, DESK.z0 + 0.05, 0.04, DESK.top - 0.04, DESK.z1 - DESK.z0 - 0.1);
box(G, mat('#f4f6f8'), DESK.x1 - 0.07, 0, DESK.z0 + 0.05, 0.04, DESK.top - 0.04, DESK.z1 - DESK.z0 - 0.1);
box(G, mat('#d9d4ca'), DESK.x0 + 0.07, 0.34, DESK.z1 - 0.08, DESK.x1 - DESK.x0 - 0.14, 0.36, 0.03);      // modesty panel
// laptop at the right end, open toward her chair (we see the back of the lid)
{ const M = new THREE.Group(); G.add(M); M.position.set(3.55, DESK.top, -1.95); M.rotation.y = -0.4;
  box(M, mat('#b9bec6'), -0.17, 0, -0.12, 0.34, 0.018, 0.24);
  const lid = new THREE.Group(); M.add(lid); lid.position.set(0, 0.018, -0.12); lid.rotation.x = -0.25;
  box(lid, mat('#c9ced6'), -0.17, 0, -0.012, 0.34, 0.23, 0.012); sph(lid, 0.02, '#f4f6f8', 0, 0.12, 0.004); }
box(G, mat('#ffffff'), 3.35, DESK.top, -1.72, 0.26, 0.01, 0.3, 0, { cast: false });       // paperwork
cyl(G, 0.05, 0.04, 0.1, '#e8833a', 3.92, DESK.top, -1.48); for (let k = 0; k < 5; k++) sph(G, 0.05, k % 2 ? '#3f8f4f' : '#56a85e', 3.92 + 0.04 * Math.cos(k * 1.3), DESK.top + 0.15 + 0.02 * (k % 2), -1.48 + 0.04 * Math.sin(k * 1.3)); // little plant
// her office chair (faces +z, toward the desk): seat top 0.48, seat front edge z −2.36
export const CHAIR = { x: 3.2, zf: -2.36, seat: 0.48 };
{ const C = new THREE.Group(); G.add(C); C.position.set(CHAIR.x, 0, CHAIR.zf - 0.22); const blk = mat('#2b2e36');
  cyl(C, 0.26, 0.26, 0.03, blk, 0, 0.04, 0); cyl(C, 0.03, 0.03, 0.38, mat('#9aa0aa'), 0, 0.05, 0);
  box(C, blk, -0.24, 0.41, -0.22, 0.48, 0.07, 0.44); box(C, mat('#5a6070'), -0.23, 0.48, -0.26, 0.46, 0.4, 0.06); }   // mid-back, grey-blue (never reads as a screen)
// bottles on the desk: up to 4 empties lined up at the front left (the tally), one hero bottle spot
export const DESKB = [[2.66, -1.86], [2.78, -1.86], [2.9, -1.86], [3.02, -1.86]];
function bottle3(par, kind) { const g = new THREE.Group(); par.add(g);
  const body = kind === 'sbcp' || kind === 'sbcpOpen' ? '#4a2c1c' : kind === 'empty' ? '#ead9c2' : kind === 'water' ? '#cfeaf7' : '#c89b6d', band = kind === 'sbcp' || kind === 'sbcpOpen' ? '#c89b6d' : kind === 'water' ? '#ffffff' : '#f4ecd8';
  if (kind === 'water') { cyl(g, 0.028, 0.028, 0.16, body, 0, 0, 0); cyl(g, 0.0285, 0.0285, 0.035, band, 0, 0.07, 0); cyl(g, 0.015, 0.024, 0.03, body, 0, 0.16, 0); cyl(g, 0.016, 0.016, 0.02, '#2f6fb3', 0, 0.19, 0); return g; }
  cyl(g, 0.031, 0.031, 0.1, body, 0, 0, 0); cyl(g, 0.0315, 0.0315, 0.032, band, 0, 0.034, 0);
  cyl(g, 0.016, 0.031, 0.03, body, 0, 0.1, 0); cyl(g, 0.016, 0.016, 0.028, body, 0, 0.13, 0);
  if (kind !== 'empty' && kind !== 'sbcpOpen') cyl(g, 0.018, 0.018, 0.02, '#ffffff', 0, 0.156, 0);
  return g; }
export const EMPTIES = DESKB.map(([x, z]) => { const b = bottle3(G, 'empty'); b.position.set(x, DESK.top, z); b.visible = false; return b; });
export const HEROB = bottle3(G, 'frap'); HEROB.visible = false;           // a full Frappuccino on the desk (being scanned)
export const ONEB = bottle3(G, 'sbcpOpen'); ONEB.visible = false;             // her one protein coffee on the desk
// ---------------- beverage cooler ----------------
export const FR = { x0: 5.0, x1: 5.7, z0: -4.0, z1: -3.35, h: 1.62, shelves: [0.42, 0.78, 1.14] };
{ const body = mat('#2b2e36'), inside = mat('#f3f8fb');
  box(G, body, FR.x0, 0, FR.z0, 0.05, FR.h, FR.z1 - FR.z0); box(G, body, FR.x1 - 0.05, 0, FR.z0, 0.05, FR.h, FR.z1 - FR.z0);
  box(G, body, FR.x0, 0, FR.z0, FR.x1 - FR.x0, 0.14, FR.z1 - FR.z0); box(G, body, FR.x0, FR.h - 0.18, FR.z0, FR.x1 - FR.x0, 0.18, FR.z1 - FR.z0);
  box(G, inside, FR.x0 + 0.05, 0.14, FR.z0, FR.x1 - FR.x0 - 0.1, FR.h - 0.32, 0.03, 0, { cast: false });
  box(G, flat('#fff7dc'), FR.x0 + 0.08, FR.h - 0.14, FR.z1 + 0.005, FR.x1 - FR.x0 - 0.16, 0.08, 0.03, 0, { cast: false });  // lit header strip
  for (const y of FR.shelves) box(G, mat('#dfe8ee'), FR.x0 + 0.05, y - 0.012, FR.z0 + 0.03, FR.x1 - FR.x0 - 0.1, 0.012, FR.z1 - FR.z0 - 0.08, 0, { cast: false });
  // stock: top = Frappuccino-style (tan), middle = protein coffee (dark) + waters, bottom = waters
  const row = (y, kinds, zz) => kinds.forEach((k, i) => { const b = bottle3(G, k); b.position.set(FR.x0 + 0.12 + i * 0.092, y, zz); });
  for (const zz of [-3.8, -3.62]) { row(FR.shelves[2], ['frap', 'frap', 'frap', 'frap', 'frap', 'frap'], zz); row(FR.shelves[1], ['sbcp', 'sbcp', 'sbcp', 'water', 'water', 'water'], zz); row(FR.shelves[0], ['water', 'water', 'water', 'water', 'water', 'water'], zz); } }
// the front-row bottles she takes are separate so they can leave the shelf
export const TAKE = { frap: [FR.x0 + 0.12, FR.shelves[2], -3.5], sbcp: [FR.x0 + 0.12, FR.shelves[1], -3.5], water: [FR.x0 + 0.396, FR.shelves[1], -3.5] };
export const TAKEB = { frap: bottle3(G, 'frap'), sbcp: bottle3(G, 'sbcp'), water: bottle3(G, 'water') };
for (const k in TAKEB) TAKEB[k].position.set(...TAKE[k]);
// door: hinge on the right edge (x1, z1); door spans −x; rotation.y > 0 swings it toward the room
export const FDOOR = new THREE.Group(); G.add(FDOOR); FDOOR.position.set(FR.x1, 0.14, FR.z1 + 0.02);
{ const fr = mat('#2b2e36'), W = FR.x1 - FR.x0, Hh = FR.h - 0.32;
  box(FDOOR, fr, -W, 0, -0.02, W, 0.06, 0.04); box(FDOOR, fr, -W, Hh - 0.06, -0.02, W, 0.06, 0.04);
  box(FDOOR, fr, -W, 0, -0.02, 0.06, Hh, 0.04); box(FDOOR, fr, -0.06, 0, -0.02, 0.06, Hh, 0.04);
  glass(FDOOR, W - 0.12, Hh - 0.12, -W / 2, Hh / 2, 0.0);
  box(FDOOR, mat('#c9ccd2'), -W + 0.07, 0.45, 0.02, 0.03, 0.5, 0.04); }   // handle on the free (left) edge, 4 cm proud
export const handleAt = (a) => { const lx = -(FR.x1 - FR.x0) + 0.085; return new THREE.Vector3(FR.x1 + lx * Math.cos(a), 0.14 + 0.7, FR.z1 + 0.02 + 0.06 - lx * Math.sin(a)); };
export const doorEdgeAt = (a, y = 0.95) => { const lx = -(FR.x1 - FR.x0) + 0.03; return new THREE.Vector3(FR.x1 + lx * Math.cos(a), y, FR.z1 + 0.02 - lx * Math.sin(a) + 0.03); };
export const DOOR_OPEN = 1.7;

export const SETS = { show: { group: G, light: { dir: [-0.45, 0.78, 0.45], tgt: [1.5, 0, -2.0], lit: [1.44, 1.32, 1.14], shade: [0.68, 0.64, 0.8], lift: [0.03, 0.03, 0.05], bg: '#bcd8ef', sat: 1.06, tint: '#fff6ea' } } };
const pose = (o, p) => { o.visible = !!p; if (!p) return; o.position.set(p.p[0], p.p[1], p.p[2]); o.rotation.set(p.rx || 0, p.ry || 0, p.rz || 0); };
/** st.door 0..1, st.empties n, st.hero {p}|null, st.one {p}|null, st.taken {frap, sbcp, water} (true = gone from the shelf) */
export function setWorld(st) {
  FDOOR.rotation.y = (st.door ?? 0) * DOOR_OPEN;
  EMPTIES.forEach((b, i) => { b.visible = i < (st.empties ?? 0); });
  pose(HEROB, st.hero); pose(ONEB, st.one);
  for (const k in TAKEB) TAKEB[k].visible = !(st.taken?.[k]);
}
