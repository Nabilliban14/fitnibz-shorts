// Swim Lesson Pretzels (Dec 31, cutting, Type B) — two NEW sets.
// 1) gallery (origin): indoor pool viewing gallery. Back wall face z -2.6 with a big viewing window (opening x -2.9..0.3,
//    y 0.75..2.35); the frame stands 5 cm proud of the wall; only faint reflection streaks on the glass (unlit, no ink).
//    Parents' bench right of the window (seat top 0.45, front edge z -2.18, x 0.55..2.75). Wall clock above the bench
//    (canvas face redrawn only when its quarter-minute changes, lesson wedge 4:00-4:45). Plant, wordless swim poster, cubbies.
//    Beyond the wall: deck, the pool (water y -0.15, z -3.6..-12), lane ropes along x, backstroke flags, tiled hall + high windows.
//    Water: a static painted base + a slow ripple layer 4 cm above it whose texture drifts (no strobing).
// 2) lot (x 60): parking lot at dusk. Lot lines painted into the asphalt texture (no decals), a parked teal hatchback whose
//    rear door (near side) swings on its front hinge, lamp posts, the aquatic centre's brick front with a wave pictogram.
// 3D props: the old big pretzel bag (blue, "TINY TWISTS") and the hero small bag (charcoal + orange, "PROTEIN PRETZELS"),
// both open on top with a pretzel mound whose height = level; posed per frame (held in the hand).
import * as THREE from 'three';
import { scene, mat, flat, add, box, NOINK } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z, o);

// ======================= GALLERY =======================
const G = new THREE.Group(); scene.add(G);
export const WALLZ = -2.6, WIN = { x0: -2.4, x1: 0.6, y0: 0.35, y1: 2.25 }, WATER = -0.15;
const wallM = mat('#ffffff', P.plaster('#cfe3e8', 'pgwall')), wallT = mat('#ffffff', P.tiles('#e6f1f4', '#b8cfd6', 4));
box(G, mat('#ffffff', P.tiles('#d9d2c4', '#b3aa98', 4)), -3.4, -0.1, -2.62, 6.8, 0.1, 6.2, 1.2, { cast: false });
box(G, mat('#e9eef0'), -3.6, 3.2, -2.8, 7.2, 0.1, 6.4, 0, { cast: false });
// back wall with the window opening (pieces around the hole), z -2.8..-2.6
box(G, wallT, -3.4, 0, -2.8, 6.8, WIN.y0, 0.2, 0.9, { cast: false });
box(G, wallM, -3.4, WIN.y1, -2.8, 6.8, 3.2 - WIN.y1, 0.2, 2.5, { cast: false });
box(G, wallM, -3.4, WIN.y0, -2.8, WIN.x0 + 3.4, WIN.y1 - WIN.y0, 0.2, 2.5, { cast: false });
box(G, wallM, WIN.x1, WIN.y0, -2.8, 3.4 - WIN.x1, WIN.y1 - WIN.y0, 0.2, 2.5, { cast: false });
box(G, wallM, -3.6, 0, -2.8, 0.2, 3.2, 6.4, 2.5, { cast: false }); box(G, wallM, 3.4, 0, -2.8, 0.2, 3.2, 6.4, 2.5, { cast: false });
// window frame lines the opening, its room-side face 5 cm proud of the wall (z -2.55)
const frM = mat('#f4f6f7');
// (every frame face stands >= 3 cm off the wall faces it meets: no coplanar faces at the opening's edges)
box(G, frM, WIN.x0 - 0.08, WIN.y0 - 0.1, -2.83, WIN.x1 - WIN.x0 + 0.16, 0.14, 0.28);   // sill: top 4 cm above the dado top
box(G, frM, WIN.x0 - 0.08, WIN.y1 - 0.04, -2.83, WIN.x1 - WIN.x0 + 0.16, 0.12, 0.28); // head: bottom 4 cm below the wall above
box(G, frM, WIN.x0 - 0.08, WIN.y0 - 0.1, -2.83, 0.12, WIN.y1 - WIN.y0 + 0.18, 0.28);  // jambs reach 4 cm into the opening
box(G, frM, WIN.x1 - 0.04, WIN.y0 - 0.1, -2.83, 0.12, WIN.y1 - WIN.y0 + 0.18, 0.28);
// glass: no pane, only faint unlit reflection streaks inside the opening (no ink, not in the normal/depth pass)
{ const sm = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.08, depthWrite: false });
  for (const [x, w] of [[-1.9, 0.2], [-1.62, 0.07], [-0.2, 0.26], [0.1, 0.08]]) { const m = add(G, new THREE.PlaneGeometry(w, 1.5), sm, x, (WIN.y0 + WIN.y1) / 2, -2.7, { cast: false, recv: false, rz: -0.4 });
    m.layers.set(NOINK); m.renderOrder = 2; } }
// ---- parents' bench (seat top 0.45, front edge z -2.18) ----
export const BENCH = { x0: 0.75, x1: 2.75, seat: 0.45, front: -2.18 };
const benchW = mat('#ffffff', P.wood('#c98a4a', '#6b4426', 'pgbench'));
box(G, benchW, BENCH.x0, 0.39, -2.56, BENCH.x1 - BENCH.x0, 0.06, 0.38);
for (const x of [BENCH.x0 + 0.1, BENCH.x1 - 0.16]) box(G, mat('#5a6070'), x, 0, -2.5, 0.06, 0.39, 0.28);
// ---- Gwen's tote bag on the bench beside her (canvas tote, two strap loops) ----
{ const tote = mat('#e9dcc2'); box(G, tote, 1.62, 0.45, -2.48, 0.34, 0.3, 0.12); box(G, mat('#7a3b6e'), 1.61, 0.56, -2.40, 0.36, 0.07, 0.07, 0, { cast: false }); // plum band: a solid strip wrapped round the tote, 3 cm proud of its faces
  for (const x of [1.7, 1.88]) add(G, new THREE.TorusGeometry(0.06, 0.012, 6, 16, Math.PI), mat('#a0784a'), x, 0.75, -2.42, { cast: false }); }
// ---- wall clock above the bench ----
export const CLOCK = { x: 0.15, y: 2.55 };
const ckC = document.createElement('canvas'); ckC.width = ckC.height = 256; const ckg = ckC.getContext('2d');
const ckTex = new THREE.CanvasTexture(ckC); ckTex.colorSpace = THREE.SRGBColorSpace; ckTex.anisotropy = 8;
let ckKey = '';
function drawClock(min, arc) { // min: minutes after 4:00 (quantised to 1/4 min), arc: 0..1 of the 45-minute lesson wedge
  const m = Math.round(min * 4) / 4, key = m + '|' + arc.toFixed(2); if (key === ckKey) return; ckKey = key;
  const g = ckg; g.clearRect(0, 0, 256, 256);
  g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
  if (arc > 0) { g.fillStyle = 'rgba(234,88,12,0.3)'; g.beginPath(); g.moveTo(128, 128); g.arc(128, 128, 112, -Math.PI / 2, -Math.PI / 2 + arc * 1.5 * Math.PI); g.closePath(); g.fill(); }
  g.strokeStyle = '#2a2230';
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 5 : 10; g.beginPath(); g.moveTo(128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); g.lineTo(128 + Math.sin(a) * 110, 128 - Math.cos(a) * 110); g.stroke(); }
  const ha = (4 + m / 60) / 12 * Math.PI * 2, ma = m / 60 * Math.PI * 2;
  g.lineCap = 'round'; g.lineWidth = 13; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ha) * 58, 128 - Math.cos(ha) * 58); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ma) * 90, 128 - Math.cos(ma) * 90); g.stroke();
  g.fillStyle = '#d64545'; g.beginPath(); g.arc(128, 128, 10, 0, 7); g.fill();
  ckTex.needsUpdate = true;
}
drawClock(0, 0);
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.05, 40), mat('#2a2230'), CLOCK.x, CLOCK.y, WALLZ + 0.025, { rx: Math.PI / 2, cast: false });
add(G, new THREE.CircleGeometry(0.175, 48), flat('#ffffff', ckTex), CLOCK.x, CLOCK.y, WALLZ + 0.054, { cast: false, recv: false });
// ---- wordless swim poster (swimmer + waves), 4 cm proud of its backing board, board on the wall ----
const posterT = ctex('pgposter', 256, 340, (g, w, h) => { g.fillStyle = '#4fb3d9'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a'; g.beginPath(); g.arc(196, 70, 34, 0, 7); g.fill();
  g.strokeStyle = '#ffffff'; g.lineWidth = 12; for (let k = 0; k < 3; k++) { g.beginPath(); for (let x = 10; x <= w - 10; x += 6) g.lineTo(x, 230 + k * 36 + 10 * Math.sin(x / 20)); g.stroke(); }
  g.fillStyle = '#e8483f'; g.beginPath(); g.arc(110, 205, 20, 0, 7); g.fill(); g.strokeStyle = '#2a1630'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(90, 190); g.lineTo(52, 150); g.moveTo(130, 210); g.lineTo(186, 196); g.stroke();
  g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14); });
box(G, mat('#2a1630'), 2.12, 1.28, WALLZ, 0.48, 0.64, 0.02, 0, { cast: false });
add(G, new THREE.PlaneGeometry(0.44, 0.6), flat('#ffffff', posterT), 2.36, 1.6, WALLZ + 0.05, { cast: false, recv: false });
// ---- cubbies with rolled towels (right of the bench) ----
const cubM = mat('#ffffff', P.wood('#e2c08a', '#8a6236', 'pgcub'));
box(G, cubM, 2.85, 0, -2.58, 0.5, 1.2, 0.36);
for (let r = 0; r < 3; r++) add(G, new THREE.CylinderGeometry(0.08, 0.08, 0.34, 14), mat(['#f06ea9', '#ffd84a', '#56a85e'][r]), 3.1, 0.2 + r * 0.38 + 0.08, -2.12, { rz: Math.PI / 2 });
for (let r = 0; r < 4; r++) box(G, mat('#8a6236'), 2.85, r * 0.38, -2.22, 0.5, 0.04, 0.02, 0, { cast: false });
// ---- plant between window and bench ----
cyl(G, 0.16, 0.12, 0.42, '#c0567a', -2.85, 0, -2.3); for (let k = 0; k < 7; k++) sph(G, 0.15, k % 2 ? '#3f8f4f' : '#56a85e', -2.85 + 0.13 * Math.cos(k * 0.9), 0.62 + 0.18 * (k % 3), -2.3 + 0.1 * Math.sin(k * 0.9));
for (const x of [-1.6, 1.4]) add(G, new THREE.BoxGeometry(1.2, 0.03, 0.5), flat('#fffbe8'), x, 3.18, -0.8, { cast: false });

// ---- the pool (beyond the wall) ----
const deckM = mat('#ffffff', P.tiles('#e9f1f2', '#b9ccd0', 4));
box(G, deckM, -9, -0.1, -3.6, 16, 0.1, 0.8, 0.6, { cast: false });
box(G, mat('#f4f6f7'), -9, -0.12, -3.66, 16, 0.12, 0.1, 0, { cast: false });
box(G, deckM, -9, -0.1, -13.4, 16, 0.1, 1.4, 0.6, { cast: false });
box(G, mat('#ffffff', P.tiles('#cfe7ee', '#9fc3cc', 4)), -9, -0.1, -13.6, 16, 5, 0.2, 1.0, { cast: false });
for (let i = 0; i < 5; i++) add(G, new THREE.PlaneGeometry(1.6, 0.9), flat('#bfe3f5'), -6 + i * 3, 3.2, -13.35, { cast: false, recv: false });
box(G, mat('#e9eef0'), -9, 4.9, -13.6, 16, 0.1, 11, 0, { cast: false });
box(G, mat('#ffffff', P.tiles('#cfe7ee', '#9fc3cc', 4)), 4.4, -0.1, -13.6, 0.2, 5, 11, 1.0, { cast: false });
box(G, mat('#ffffff', P.tiles('#cfe7ee', '#9fc3cc', 4)), -8.6, -0.1, -13.6, 0.2, 5, 11, 1.0, { cast: false });
const waterT = ctex('pgwater', 512, 512, (g, w, h) => { g.fillStyle = '#3fa7d6'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const x = (i * 211) % w, y = (i * 97) % h; g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(10,60,110,0.05)'; g.beginPath(); g.ellipse(x, y, 40, 12, 0, 0, 7); g.fill(); } });
add(G, new THREE.PlaneGeometry(13.0, 8.4), mat('#ffffff', waterT), -2.1, WATER, -7.9, { rx: -Math.PI / 2, cast: false });
const ripC = ctex('pgrip', 512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.2)'; g.lineWidth = 5; g.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const x = (i * 173) % w, y = (i * 59) % h, L = 30 + (i * 13) % 50; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + L / 2, y - 7, x + L, y); g.stroke(); } }, [3, 2]);
const ripM = new THREE.MeshBasicMaterial({ map: ripC, transparent: true, depthWrite: false });
const ripple = add(G, new THREE.PlaneGeometry(13.0, 8.4), ripM, -2.1, WATER + 0.04, -7.9, { rx: -Math.PI / 2, cast: false, recv: false }); ripple.layers.set(NOINK); ripple.renderOrder = 1;
export const LANES = [-5.05, -6.65, -8.25, -9.85];
for (const z of LANES) for (let i = 0; i < 40; i++) add(G, new THREE.CylinderGeometry(0.045, 0.045, 0.26, 10), mat(['#e8483f', '#ffffff', '#2f6fb3', '#ffffff'][i % 4]), -7.5 + i * 0.28, WATER + 0.01, z, { rz: Math.PI / 2, cast: false });
for (const x of [-6.6, 2.6]) { cyl(G, 0.025, 0.025, 2.1, '#c9ccd2', x, 0, -3.35); cyl(G, 0.025, 0.025, 2.1, '#c9ccd2', x, 0, -12.6);
  add(G, new THREE.CylinderGeometry(0.006, 0.006, 9.25, 6), mat('#5a6070'), x, 2.0, -7.97, { rx: Math.PI / 2, cast: false });
  for (let k = 0; k < 18; k++) add(G, new THREE.ConeGeometry(0.07, 0.16, 3), mat(['#e8483f', '#ffd84a', '#2f6fb3'][k % 3]), x, 1.9, -3.75 - k * 0.5, { rx: Math.PI, cast: false }); }
for (let k = 0; k < 4; k++) box(G, mat(['#f2a02c', '#56a85e', '#4f8fd6', '#f06ea9'][k]), 1.6, k * 0.04, -3.42, 0.45, 0.035, 0.28);
{ const lc = mat('#f4f6f7'); for (const [x, z] of [[3.3, -11.8], [3.9, -11.8], [3.3, -12.4], [3.9, -12.4]]) cyl(G, 0.03, 0.03, 1.4, lc, x, 0, z); box(G, mat('#e8483f'), 3.2, 1.4, -12.5, 0.8, 0.08, 0.8); box(G, mat('#e8483f'), 3.2, 1.48, -12.55, 0.8, 0.6, 0.06); }

// ======================= PARKING LOT (x 60) =======================
export const LX = 60;
const L = new THREE.Group(); scene.add(L); L.position.x = LX;
const lotT = ctex('pglot', 1024, 1024, (g, w, h) => { g.fillStyle = '#4b4f5a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1600; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)'; g.fillRect((i * 97) % w, (i * 57) % h, 4, 4); }
  g.fillStyle = '#f1ede2'; const px = w / 13; for (let k = 0; k <= 5; k++) g.fillRect((0.3 + k * 2.6) * px - 5, 1.2 * px, 10, 5.4 * px); g.fillRect(0.3 * px, 1.2 * px - 5, 13 * px, 10);
  g.fillStyle = '#e9c34a'; for (let k = 0; k < 6; k++) g.fillRect((1 + k * 2.2) * px, 10.2 * px, 1.1 * px, 10); });
box(L, mat('#ffffff', lotT), -6.5, -0.1, -9.5, 13, 0.1, 13, 0, { cast: false });
box(L, mat('#cfc9bb'), -6.5, -0.1, -9.9, 13, 0.16, 0.4, 0, { cast: false });
box(L, mat('#ffffff', P.tiles('#dcd6c8', '#bdb5a3', 4)), -6.5, -0.1, -12.5, 13, 0.14, 2.6, 1.4, { cast: false });
const brick = ctex('pgbrick', 512, 512, (g, w, h) => { g.fillStyle = '#7a3a2a'; g.fillRect(0, 0, w, h); g.fillStyle = '#b8644a';
  for (let r = 0; r < 16; r++) for (let c = 0; c < 9; c++) g.fillRect(c * 64 - (r % 2) * 32 + 2, r * 32 + 2, 60, 28); });
box(L, mat('#ffffff', brick), -6.5, 0, -13.2, 13, 4.2, 0.4, 1.6, { cast: false });
box(L, mat('#d9dde0'), -6.6, 4.2, -13.3, 13.2, 0.2, 0.6, 0, { cast: false });
for (const x of [-4.4, -1.0, 2.6]) { add(L, new THREE.PlaneGeometry(2.0, 1.4), flat('#ffd98a'), x, 2.3, -12.76, { cast: false, recv: false }); box(L, mat('#3b3f52'), x - 1.06, 1.53, -12.8, 2.12, 0.06, 0.07, 0, { cast: false }); }
const waveT = ctex('pgwave', 256, 256, (g, w, h) => { g.fillStyle = '#2f6fb3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 16; g.lineCap = 'round';
  for (let k = 0; k < 2; k++) { g.beginPath(); for (let x = 30; x <= 226; x += 4) g.lineTo(x, 160 + k * 46 + 14 * Math.sin(x / 22)); g.stroke(); } g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 86, 28, 0, 7); g.fill(); g.lineWidth = 12; g.strokeRect(8, 8, w - 16, h - 16); });
add(L, new THREE.PlaneGeometry(0.9, 0.9), flat('#ffffff', waveT), 4.6, 3.2, -12.76, { cast: false, recv: false });
for (const x of [-4.8, 4.2]) { cyl(L, 0.06, 0.08, 4.2, '#3b3f52', x, 0, -10.6); add(L, new THREE.BoxGeometry(0.6, 0.1, 0.22), mat('#3b3f52'), x + 0.25, 4.2, -10.6); add(L, new THREE.BoxGeometry(0.4, 0.04, 0.16), flat('#ffe7a8'), x + 0.3, 4.14, -10.6, { cast: false }); }
for (const x of [-2.6, 1.0]) { cyl(L, 0.1, 0.13, 1.6, '#6b4426', x, 0, -11.4); for (let k = 0; k < 5; k++) sph(L, 0.55, k % 2 ? '#3f6f4a' : '#4f8a55', x + 0.4 * Math.cos(k * 1.3), 2.0 + 0.25 * (k % 2), -11.4 + 0.35 * Math.sin(k * 1.3)); }
function carBody(par, col, x, z) { const c = new THREE.Group(); par.add(c); c.position.set(x, 0, z); const m = mat(col);
  box(c, m, -2.0, 0.3, -0.85, 4.0, 0.62, 1.7); box(c, m, -1.2, 0.92, -0.78, 2.3, 0.55, 1.56);
  for (const [wx, wz] of [[-1.3, -0.86], [1.3, -0.86], [-1.3, 0.86], [1.3, 0.86]]) { add(c, new THREE.CylinderGeometry(0.34, 0.34, 0.24, 20), mat('#3a3d46'), wx, 0.34, wz, { rx: Math.PI / 2 });
    add(c, new THREE.CylinderGeometry(0.19, 0.19, 0.11, 20), mat('#c9ccd2'), wx, 0.34, wz + Math.sign(wz) * 0.095, { rx: Math.PI / 2 }); } // hubcap, 3 cm proud of the tyre
  return c; }
carBody(L, '#c9ccd2', -4.6, -8.6);
// Gwen's teal hatchback, side-on to the camera (front toward +x); near side at z CAR.z + 0.85
export const CAR = { x: 0.6, z: -5.4 };
const car = carBody(L, '#2a9d8f', CAR.x, CAR.z);
{ const gl = mat('#bfe0ea'); box(car, gl, 0.08, 1.0, 0.78, 1.0, 0.38, 0.03, 0, { cast: false });
  box(car, gl, -1.2, 1.0, 0.75, 0.0001 + 0.06, 0.38, 0.03, 0, { cast: false });
  box(car, gl, 1.1, 0.98, -0.7, 0.04, 0.42, 1.4, 0, { cast: false });
  for (const zz of [-0.7, 0.4]) { box(car, mat('#ffe7a8'), 1.98, 0.55, zz, 0.05, 0.14, 0.3, 0, { cast: false }); box(car, mat('#c0392b'), -2.03, 0.6, zz, 0.05, 0.16, 0.3, 0, { cast: false }); }
  box(car, mat('#1f2128'), 0.02, 0.32, 0.85, 0.03, 1.15, 0.03, 0, { cast: false });
  box(car, mat('#d9dde0'), 0.75, 0.78, 0.85, 0.16, 0.04, 0.04, 0, { cast: false }); }
// rear door (near side): hinge at its front edge (car-local x -0.02), swings out toward +z; st.door = angle (rad)
export const DOOR = { w: 1.05, hx: CAR.x - 0.02, hz: CAR.z + 0.86 };
const door = new THREE.Group(); car.add(door); door.position.set(-0.02, 0, 0.86);
box(door, mat('#2a9d8f'), -DOOR.w, 0.32, -0.05, DOOR.w, 0.62, 0.05);
box(door, mat('#2a9d8f'), -DOOR.w + 0.06, 0.94, -0.05, 0.06, 0.48, 0.04); box(door, mat('#2a9d8f'), -0.06, 0.94, -0.05, 0.06, 0.48, 0.04); box(door, mat('#2a9d8f'), -DOOR.w + 0.06, 1.38, -0.05, DOOR.w - 0.06, 0.05, 0.04);
box(door, mat('#bfe0ea'), -DOOR.w + 0.12, 0.98, -0.045, DOOR.w - 0.18, 0.38, 0.02, 0, { cast: false });
box(door, mat('#d9dde0'), -DOOR.w + 0.12, 0.78, 0.0, 0.16, 0.04, 0.035, 0, { cast: false });
/** world point of the rear door's handle at opening angle a (rad) */
export const doorHandle = (a) => { const lx = -DOOR.w + 0.2; return new THREE.Vector3(LX + DOOR.hx + lx * Math.cos(a), 0.8, DOOR.hz + 0.03 - lx * Math.sin(a)); };
const skyT = ctex('pgsky', 64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a4f8f'); gr.addColorStop(0.55, '#e98a6a'); gr.addColorStop(1, '#f6c98a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
add(L, new THREE.PlaneGeometry(60, 20), flat('#ffffff', skyT), 0, 8, -20, { cast: false, recv: false });

// ======================= BAGS =======================
const bagTex = (key, body, band, word) => ctex(key, 256, 360, (g, w, h) => { g.fillStyle = body; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, 62, w, 108);
  g.fillStyle = '#1b1530'; g.fillRect(0, 0, w, 16);
  g.font = '42px "Archivo Black", "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const lines = word.split('\n'); lines.forEach((l, i) => { const y = 116 + (i - (lines.length - 1) / 2) * 44; let s = 1; const tw = g.measureText(l).width; if (tw > 230) s = 230 / tw;
    g.save(); g.translate(w / 2, y); g.scale(s, 1); g.lineWidth = 8; g.strokeStyle = '#1b1530'; g.strokeText(l, 0, 0); g.fillStyle = '#ffffff'; g.fillText(l, 0, 0); g.restore(); });
  for (const [x, y, r] of [[78, 250, 0.2], [170, 262, -0.3], [124, 310, 0.1]]) { g.save(); g.translate(x, y); g.rotate(r);
    const knot = () => { g.beginPath(); g.arc(0, 4, 26, 0.1 * Math.PI, 0.9 * Math.PI); g.moveTo(13, -4); g.arc(-1, -4, 14, 0, 2 * Math.PI); g.moveTo(27, -4); g.arc(13, -4, 14, 0, 2 * Math.PI); g.stroke(); };
    g.strokeStyle = '#1b1530'; g.lineWidth = 15; knot(); g.strokeStyle = '#c98a3f'; g.lineWidth = 9; knot(); g.restore(); } });
function makeBag(B, tex, side) { const grp = new THREE.Group(); scene.add(grp); const fr = flat('#ffffff', tex), sm = mat(side);
  const front = add(grp, new THREE.BoxGeometry(B.w, B.h, B.d), [sm, sm, mat('#2a1a1a'), sm, fr, sm], 0, B.h / 2, 0);
  box(grp, sm, -B.w / 2 - 0.004, B.h - 0.05, -B.d / 2 - 0.006, B.w + 0.008, 0.06, 0.012, 0, { cast: false }); // back lip
  const mound = new THREE.Group(); grp.add(mound);
  for (let i = 0; i < 8; i++) { const a = i * 2.4, r = 0.02 + 0.03 * ((i * 0.37) % 1); add(mound, new THREE.TorusGeometry(0.014 * B.k, 0.005 * B.k, 6, 12), mat('#b5702f'), Math.cos(a) * r * B.k, 0, Math.sin(a) * r * 0.45 * B.k, { rx: 1.2, rz: a }); }
  return { grp, mound, front }; }
export const OLD = { w: 0.24, h: 0.32, d: 0.09, k: 1.4 };
export const HERO = { w: 0.15, h: 0.2, d: 0.05, k: 0.9 };
const oldBag = makeBag(OLD, bagTex('pgold', '#2f6fb3', '#ffd23a', 'TINY\nTWISTS'), '#2f6fb3');
const heroBag = makeBag(HERO, bagTex('pghero', '#2a2f3a', '#f2a02c', 'PROTEIN\nPRETZELS'), '#2a2f3a');
reg('old bag label', 'gallery', oldBag.front); reg('old bag label (lot)', 'lot', oldBag.front); reg('hero bag label', 'gallery', heroBag.front);

// ---- kickboard (foam, rounded nose) for the first-try drill; st.board = {p, ry} ----
export const BOARD = { w: 0.42, d: 0.28, h: 0.035 };
const board = new THREE.Group(); scene.add(board);
box(board, mat('#4fb3d9'), -BOARD.w / 2, 0, -BOARD.d / 2, BOARD.w, BOARD.h, BOARD.d);
add(board, new THREE.CylinderGeometry(BOARD.w / 2, BOARD.w / 2, BOARD.h, 24, 1, false, -Math.PI / 2, Math.PI), mat('#4fb3d9'), 0, BOARD.h / 2, -BOARD.d / 2);
box(board, mat('#ffd84a'), -BOARD.w / 2 - 0.004, -0.004, 0.02, BOARD.w + 0.008, BOARD.h + 0.008, 0.05, 0, { cast: false }); // yellow band wrapped round it
export const SETS = {
  gallery: { group: G, light: { dir: [0.3, 0.8, 0.5], tgt: [-0.5, 0, -3], lit: [1.04, 1.02, 0.98], shade: [0.5, 0.56, 0.66], lift: [0.05, 0.06, 0.08], bg: '#cfe3e8', sat: 1.05, tint: '#f4f6f8' } },
  lot: { group: L, light: { dir: [0.7, 0.35, 0.45], tgt: [0, 0, -6], lit: [1.08, 0.86, 0.7], shade: [0.34, 0.3, 0.48], lift: [0.05, 0.03, 0.07], bg: '#e9a37a', sat: 1.05, tint: '#f3dccb' } },
};
const pose = (o, s) => { o.visible = !!s; if (s) { o.position.set(s.p[0], s.p[1], s.p[2]); o.rotation.set(s.rx || 0, s.ry || 0, s.rz || 0); } };
/** st.old / st.hero = {p, ry, rx, level 0..1}; st.clock = {min, arc}; st.door = opening angle (rad) */
export function setWorld(st, f) {
  for (const [B, s, D] of [[oldBag, st.old, OLD], [heroBag, st.hero, HERO]]) { pose(B.grp, s); if (s) { const lv = Math.max(0, s.level ?? 1); B.mound.visible = lv > 0.04; B.mound.position.y = 0.05 + (D.h - 0.07) * lv; } }
  const c = st.clock || { min: 0, arc: 0 }; drawClock(c.min, c.arc);
  ripC.offset.set((f * 0.0011) % 1, (f * 0.0004) % 1);
  door.rotation.y = st.door || 0;
  pose(board, st.board);
}
