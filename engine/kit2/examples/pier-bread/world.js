// The Seagull Eats Better Than Him (Jan 2, 2027, bulking, Type B) — wooden fishing pier on the Texas Gulf at SUNRISE
// (adapted from examples/gil-catch; first use of the pier for cutting/bulking). Warm pink-orange sky, a low sun over the far shore
// with a glitter path on the water, pink cloud billboards. Rohan's cooler (his seat) and tackle box on the deck; the fishing rod + line;
// a seagull on the right-hand railing with a whole fish in its beak (st.gull = { tilt 0..1 head up, fish 0..1 swallowed, bulge 0..1 }).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 16) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, m = mat) => add(g, new THREE.SphereGeometry(r, 16, 12), m(c), x, y, z);
const G = new THREE.Group(); scene.add(G);
// water (sunrise blue-violet with light ripples)
const waterT = ctex('gulfwater-dawn', 256, 256, (g, w, h) => { g.fillStyle = '#5b86b5'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,214,190,0.42)'; g.lineWidth = 4; for (let i = 0; i < 22; i++) { const x = (i * 67) % w, y = (i * 41) % h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 6, x + 28, y); g.stroke(); } });
waterT.wrapS = waterT.wrapT = THREE.RepeatWrapping; waterT.repeat.set(30, 30);
box(G, mat('#ffffff', waterT), -60, -1.3, -80, 120, 0.1, 100, 0, { cast: false });
// distant shore: sand strip, dunes, lighthouse
box(G, mat('#e6c39a'), -60, -1.25, -62, 120, 0.4, 6, 0, { cast: false });
for (let i = 0; i < 9; i++) add(G, new THREE.SphereGeometry(5 + (i % 3) * 2, 18, 10), mat(i % 2 ? '#b89a7a' : '#a88a6e'), -48 + i * 12, -2.6, -64, { cast: false });
cyl(G, 0.7, 0.9, 9, '#f4eee6', 18, -1.2, -60); for (let k = 0; k < 3; k++) cyl(G, 0.78 - k * 0.04, 0.8 - k * 0.04, 1.0, '#d64545', 18, 0.6 + k * 2.6, -60); cyl(G, 0.6, 0.6, 1.0, '#ffd84a', 18, 7.8, -60);
// the low sun + halo (flat, unlit) behind the far shore, a glitter path on the water toward the pier, pink clouds
const SUNP = [36, 3.2, -72];
add(G, new THREE.CircleGeometry(4.2, 40), flat('#fff1b8'), ...SUNP, { cast: false });
add(G, new THREE.CircleGeometry(7.5, 40), new THREE.MeshBasicMaterial({ color: '#ffd29a', transparent: true, opacity: 0.45, depthWrite: false }), SUNP[0], SUNP[1], SUNP[2] - 0.5, { cast: false });
for (let i = 0; i < 14; i++) { const t = i / 13, x = 36 - 30 * t + Math.sin(i * 2.3) * 1.2, z = -70 + 58 * t, w = 2.6 - 1.7 * t;
  add(G, new THREE.PlaneGeometry(w, 0.35 + 0.2 * t), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffd9a0' : '#ffc58a', transparent: true, opacity: 0.75, depthWrite: false }), x, -1.195, z, { rx: -Math.PI / 2, cast: false }); }
const cloudM = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.92, depthWrite: false });
for (const [x, y, z, s, c] of [[20, 14, -75, 1.0, '#f7a9a0'], [48, 18, -78, 1.3, '#f4b8c8'], [-4, 16, -76, 0.9, '#f7c0a8'], [62, 10, -74, 0.8, '#f29f96']]) {
  const cg = new THREE.Group(); G.add(cg); cg.position.set(x, y, z);
  for (const [dx, dy, r] of [[0, 0, 2.4], [2.6, 0.4, 2.0], [-2.5, -0.2, 1.8], [1.0, 1.2, 1.8], [4.6, -0.3, 1.4]]) add(cg, new THREE.CircleGeometry(r * s, 24), cloudM(c), dx * s, dy * s, 0, { cast: false }); }
// pier: under-deck, planks (3 cm proud), posts, railings
const DECK = { x0: -1.1, x1: 1.1, z0: -30, z1: 8 };
box(G, mat('#9a6a40'), DECK.x0, -0.25, DECK.z0, 2.2, 0.22, DECK.z1 - DECK.z0, 0, { cast: false });
const plankT = P.wood('#b98a5a', '#8a6038', 'pierplank');
for (let z = DECK.z0; z < DECK.z1; z += 0.32) box(G, mat('#ffffff', plankT), DECK.x0, -0.03, z, 2.2, 0.03, 0.29, 0, { cast: false });
for (let z = DECK.z0 + 1; z < DECK.z1; z += 3) for (const x of [DECK.x0 - 0.08, DECK.x1 + 0.08]) { cyl(G, 0.12, 0.12, 2.4, '#6b4a35', x, -1.5, z); }
export const RAIL = { x: 1.05, top: 1.07 };
for (const x of [-1.05, 1.05]) { for (let z = DECK.z0 + 1; z < DECK.z1; z += 1.5) box(G, mat('#8a6038'), x - 0.05, 0, z - 0.05, 0.1, 1.05, 0.1); box(G, mat('#a77b52'), x - 0.06, 1.0, DECK.z0, 0.12, 0.07, DECK.z1 - DECK.z0); box(G, mat('#a77b52'), x - 0.04, 0.55, DECK.z0, 0.08, 0.06, DECK.z1 - DECK.z0); }
// lamp posts along the left rail (lamps off at dawn)
const LAMPS = []; for (let z = -26; z < 6; z += 8) { LAMPS.push(cyl(G, 0.05, 0.05, 3, '#3b3f48', -0.98, 0, z), sph(G, 0.16, '#f4e6cf', -0.98, 3.05, z)); }
// cooler (Rohan's seat), bait bucket, tackle box
export const COOLER = { x: -0.15, z: -0.75, top: 0.42 };
box(G, mat('#ffffff'), COOLER.x - 0.32, 0, COOLER.z - 0.2, 0.64, 0.36, 0.4); box(G, mat('#e8833a'), COOLER.x - 0.33, 0.36, COOLER.z - 0.21, 0.66, 0.06, 0.42);
cyl(G, 0.15, 0.13, 0.3, '#f2c14e', 0.7, 0, -1.2); cyl(G, 0.152, 0.152, 0.02, '#e8a020', 0.7, 0.3, -1.2);
box(G, mat('#3f8f4f'), -0.8, 0, -1.5, 0.4, 0.18, 0.22); box(G, mat('#2f6b3f'), -0.81, 0.18, -1.51, 0.42, 0.03, 0.24);
// ---- hero props: rod, reel, line, bobber ----
const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 8);
export const rod = new THREE.Mesh(unitCyl, mat('#2a2a2a')); G.add(rod);
export const reel = add(G, new THREE.CylinderGeometry(0.035, 0.035, 0.04, 14), mat('#c9ccd2'), 0, 0, 0, { rz: Math.PI / 2 });
export const line = new THREE.Mesh(unitCyl, flat('#f4f1ea')); G.add(line);
const bobber = new THREE.Group(); G.add(bobber); sph(bobber, 0.045, '#e8483f', 0, 0.02, 0); sph(bobber, 0.046, '#ffffff', 0, -0.015, 0);
const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export function stick(m, a, b, r) { tmpA.set(...a); tmpB.set(...b); const d = tmpB.clone().sub(tmpA), L = d.length(); m.position.copy(tmpA).add(tmpB).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.set(r, L, r); }
// ---- the seagull (local +x = where its beak points) on the right railing, with a whole fish in its beak ----
export const GULL = { x: 1.05, y: RAIL.top, z: -1.15, ry: 2.75, s: 1.45 };
const gull = new THREE.Group(); G.add(gull); gull.position.set(GULL.x, GULL.y, GULL.z); gull.rotation.y = GULL.ry; gull.scale.setScalar(GULL.s);
for (const sz of [-0.035, 0.035]) { cyl(gull, 0.008, 0.008, 0.07, '#f0a04a', 0.0, 0.0, sz); box(gull, mat('#f0a04a'), -0.01, 0.0, sz - 0.02, 0.06, 0.012, 0.04); }
const body = add(gull, new THREE.SphereGeometry(1, 20, 14), mat('#f7f5f0'), 0, 0.15, 0); body.scale.set(0.17, 0.095, 0.095);
for (const sz of [-1, 1]) { const w = add(gull, new THREE.SphereGeometry(1, 16, 10), mat('#9aa4b0'), -0.03, 0.17, sz * 0.078); w.scale.set(0.14, 0.055, 0.022); w.rotation.z = 0.15;
  const tip = add(gull, new THREE.SphereGeometry(1, 12, 8), mat('#2b2e36'), -0.15, 0.19, sz * 0.07); tip.scale.set(0.05, 0.025, 0.015); }
add(gull, new THREE.ConeGeometry(0.05, 0.12, 4), mat('#f0eee8'), -0.19, 0.17, 0, { rz: Math.PI / 2 + 0.25 });
const neck = new THREE.Group(); gull.add(neck); neck.position.set(0.11, 0.2, 0);
const bulge = add(gull, new THREE.SphereGeometry(1, 14, 10), mat('#f7f5f0'), 0.1, 0.19, 0); bulge.scale.set(0.001, 0.001, 0.001);
add(neck, new THREE.SphereGeometry(0.058, 18, 12), mat('#f7f5f0'), 0.03, 0.05, 0);
for (const sz of [-1, 1]) { sph(neck, 0.011, '#1b1b22', 0.06, 0.07, sz * 0.045); sph(neck, 0.004, '#ffffff', 0.064, 0.075, sz * 0.054, flat); }
add(neck, new THREE.ConeGeometry(0.02, 0.085, 10), mat('#f2c14e'), 0.12, 0.04, 0, { rz: -Math.PI / 2 });
add(neck, new THREE.SphereGeometry(0.006, 8, 6), mat('#d64545'), 0.125, 0.027, 0);
// the fish: silver body + tail fin, held crosswise in the beak; when swallowed it turns head-first into the beak and slides in
const fish = new THREE.Group(); neck.add(fish);
add(fish, new THREE.SphereGeometry(1, 16, 10), mat('#b9c6d2'), 0, 0, 0).scale.set(0.085, 0.028, 0.018);
add(fish, new THREE.SphereGeometry(1, 10, 8), mat('#7f93a6'), 0.0, 0.012, 0).scale.set(0.07, 0.01, 0.016);
add(fish, new THREE.ConeGeometry(0.03, 0.05, 4), mat('#8fa2b4'), -0.1, 0, 0, { rz: -Math.PI / 2 });
for (const sz of [-1, 1]) sph(fish, 0.006, '#1b1b22', 0.06, 0.006, sz * 0.015);
// ---- light: sunrise ----
const LL = { dir: [0.5, 0.42, -0.75], tgt: [0, 0, -1], lit: [1.52, 1.32, 1.14], shade: [0.66, 0.58, 0.72], lift: [0.05, 0.035, 0.05], bg: '#f3b596', sat: 1.08, tint: '#fff0e4' };
export const SETS = { pier: { group: G, light: LL } };
/** st.rod = {a, b} | null; st.lineEnd = [x,y,z]; st.gull = { tilt, fish, bulge, hop } | null */
export function setWorld(st, f) {
  waterT.offset.set(f * 0.0016, f * 0.0009);
  for (const m of LAMPS) m.visible = st.lamps !== false;
  rod.visible = reel.visible = !!st.rod; line.visible = !!(st.rod && st.lineEnd);
  if (st.rod) { stick(rod, st.rod.a, st.rod.b, 0.012); reel.position.set(st.rod.a[0] + (st.rod.b[0] - st.rod.a[0]) * 0.12, st.rod.a[1] + (st.rod.b[1] - st.rod.a[1]) * 0.12 - 0.04, st.rod.a[2] + (st.rod.b[2] - st.rod.a[2]) * 0.12); if (st.lineEnd) stick(line, st.rod.b, st.lineEnd, 0.004); }
  bobber.visible = line.visible; if (bobber.visible) bobber.position.set(st.lineEnd[0], -1.2 + 0.012 * Math.sin(f * 0.18), st.lineEnd[2]);
  const gs = st.gull || { tilt: 0, fish: 0, bulge: 0 };
  gull.visible = st.gull !== null;
  neck.rotation.z = 1.05 * gs.tilt; neck.position.y = 0.2 + 0.02 * gs.tilt;
  // fish: crosswise in the beak (k = 0) → turned head-first along the beak (k 0.25) → sliding in and shrinking (k → 1)
  const k = gs.fish, turn = Math.min(1, k / 0.25), slide = Math.max(0, (k - 0.25) / 0.75);
  fish.visible = k < 0.98;
  fish.position.set(0.23 - 0.27 * slide, 0.035 - 0.02 * (1 - turn), 0); fish.rotation.set(0, Math.PI, 0.22 * Math.sin(f * 0.7) * (1 - Math.min(1, slide * 3)) + 0.35 * (1 - turn));
  const FS = 1.8, sc = 1 - 0.85 * slide; fish.scale.set(FS * sc, FS * (1 - 0.3 * slide), FS * (1 - 0.3 * slide));
  const b = gs.bulge; bulge.visible = b > 0.01; bulge.position.set(0.1 - 0.08 * b, 0.19 - 0.02 * b, 0); bulge.scale.setScalar(0.001 + 0.06 * Math.sin(Math.PI * Math.min(1, b)));
  gull.position.y = GULL.y + 0.03 * (gs.hop || 0);
}
