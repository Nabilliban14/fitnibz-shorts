// Gil Caught These Himself (Dec 27, pescatarian) — new set: a wooden fishing pier on the Texas Gulf (group G at x 0).
// The pier deck (top 0.0, planks 3 cm proud of a dark under-deck) runs along z; railings on both sides (x ±1.05), posts into the water.
// Water (top -1.2) all around with a moving ripple texture; a distant shoreline with dunes, a lighthouse and an H-E-B-free skyline.
// Props on the deck: Gil's cooler (seat, top 0.42) at x 0.2, z -0.9, a bait bucket, a tackle box. Hero props: the fishing rod (from
// Gil's hand over the right railing), the line, the old boot (hangs on the line when reeled in, sits on the deck after), the salmon
// bites pouch ("SMOKED SALMON BITES", held up for the photo).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 16) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
const G = new THREE.Group(); scene.add(G);
// water
const waterT = ctex('gulfwater', 256, 256, (g, w, h) => { g.fillStyle = '#3f8fc0'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 4; for (let i = 0; i < 22; i++) { const x = (i * 67) % w, y = (i * 41) % h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 6, x + 28, y); g.stroke(); } });
waterT.wrapS = waterT.wrapT = THREE.RepeatWrapping; waterT.repeat.set(30, 30);
box(G, mat('#ffffff', waterT), -60, -1.3, -80, 120, 0.1, 100, 0, { cast: false });
// distant shore: sand strip, dunes, lighthouse
box(G, mat('#e9d3a5'), -60, -1.25, -62, 120, 0.4, 6, 0, { cast: false });
for (let i = 0; i < 9; i++) add(G, new THREE.SphereGeometry(5 + (i % 3) * 2, 18, 10), mat(i % 2 ? '#c9b37a' : '#b9a36a'), -48 + i * 12, -2.6, -64, { cast: false });
cyl(G, 0.7, 0.9, 9, '#f4f1ea', 18, -1.2, -60); for (let k = 0; k < 3; k++) cyl(G, 0.78 - k * 0.04, 0.8 - k * 0.04, 1.0, '#d64545', 18, 0.6 + k * 2.6, -60); cyl(G, 0.6, 0.6, 1.0, '#ffd84a', 18, 7.8, -60);
// pier: under-deck, planks (3 cm proud), stringers, posts, railings
const DECK = { x0: -1.1, x1: 1.1, z0: -30, z1: 8 };
box(G, mat('#9a6a40'), DECK.x0, -0.25, DECK.z0, 2.2, 0.22, DECK.z1 - DECK.z0, 0, { cast: false });
const plankT = P.wood('#b98a5a', '#8a6038', 'pierplank');
for (let z = DECK.z0; z < DECK.z1; z += 0.32) box(G, mat('#ffffff', plankT), DECK.x0, -0.03, z, 2.2, 0.03, 0.29, 0, { cast: false });
for (let z = DECK.z0 + 1; z < DECK.z1; z += 3) for (const x of [DECK.x0 - 0.08, DECK.x1 + 0.08]) { cyl(G, 0.12, 0.12, 2.4, '#6b4a35', x, -1.5, z); }
for (const x of [-1.05, 1.05]) { for (let z = DECK.z0 + 1; z < DECK.z1; z += 1.5) box(G, mat('#8a6038'), x - 0.05, 0, z - 0.05, 0.1, 1.05, 0.1); box(G, mat('#a77b52'), x - 0.06, 1.0, DECK.z0, 0.12, 0.07, DECK.z1 - DECK.z0); box(G, mat('#a77b52'), x - 0.04, 0.55, DECK.z0, 0.08, 0.06, DECK.z1 - DECK.z0); }
// lamp posts along the pier
for (let z = -26; z < 6; z += 8) { cyl(G, 0.05, 0.05, 3, '#3b3f48', -0.98, 0, z); sph(G, 0.16, '#fff6d6', -0.98, 3.05, z); }
// cooler (Gil's seat), bait bucket, tackle box
export const COOLER = { x: -0.15, z: -0.75, top: 0.42 };
box(G, mat('#ffffff'), COOLER.x - 0.32, 0, COOLER.z - 0.2, 0.64, 0.36, 0.4); box(G, mat('#2f6fb3'), COOLER.x - 0.33, 0.36, COOLER.z - 0.21, 0.66, 0.06, 0.42);
cyl(G, 0.15, 0.13, 0.3, '#f2c14e', 0.7, 0, -1.2); cyl(G, 0.152, 0.152, 0.02, '#e8a020', 0.7, 0.3, -1.2);
box(G, mat('#3f8f4f'), -0.8, 0, -1.5, 0.4, 0.18, 0.22);
// ---- hero props ----
const unitCyl = new THREE.CylinderGeometry(1, 1, 1, 8);
export const rod = new THREE.Mesh(unitCyl, mat('#2a2a2a')); G.add(rod);
export const reel = add(G, new THREE.CylinderGeometry(0.035, 0.035, 0.04, 14), mat('#c9ccd2'), 0, 0, 0, { rz: Math.PI / 2 });
export const line = new THREE.Mesh(unitCyl, flat('#f4f1ea')); G.add(line);
const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
export function stick(m, a, b, r) { tmpA.set(...a); tmpB.set(...b); const d = tmpB.clone().sub(tmpA), L = d.length(); m.position.copy(tmpA).add(tmpB).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.set(r, L, r); }
export const boot = new THREE.Group(); G.add(boot);
box(boot, mat('#3b2a24'), -0.06, 0, -0.06, 0.12, 0.26, 0.12); box(boot, mat('#3b2a24'), -0.06, 0, -0.06, 0.12, 0.09, 0.26); box(boot, mat('#1d1510'), -0.065, -0.02, -0.065, 0.13, 0.03, 0.27);
box(boot, flat('#7cc36a'), -0.07, 0.22, 0.0, 0.03, 0.08, 0.02, 0, { cast: false });   // a strand of seaweed
const pouchT = ctex('salmonpouch', 200, 260, (g, w, h) => { g.fillStyle = '#1f3d5a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2a07a'; g.beginPath(); g.ellipse(w / 2, 170, 64, 36, 0, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = 'bold 30px "Arial Black", Arial'; g.fillText('SMOKED', w / 2, 52); g.fillText('SALMON', w / 2, 88); g.fillStyle = '#ffd84a'; g.fillText('BITES', w / 2, 124); });
export const POUCH = { w: 0.15, h: 0.2 };
export const pouch = reg('salmon pouch', 'pier', add(G, new THREE.BoxGeometry(POUCH.w, POUCH.h, 0.03), [mat('#1f3d5a'), mat('#1f3d5a'), mat('#1f3d5a'), mat('#1f3d5a'), flat('#ffffff', pouchT), mat('#1f3d5a')], 0, 0, 0), { noCover: true });
const LL = { dir: [-0.5, 0.8, 0.4], tgt: [0, 0, -1], lit: [1.5, 1.42, 1.28], shade: [0.6, 0.64, 0.84], lift: [0.03, 0.04, 0.06], bg: '#9fd6f2', sat: 1.08, tint: '#ffffff' };
export const SETS = { pier: { group: G, light: LL } };
/** st.rod = {a:[x,y,z], b:[x,y,z]} | null; st.lineEnd = [x,y,z]; st.boot = [x,y,z] | null; st.pouch = {p, ry} | null */
export function setWorld(st, f) {
  waterT.offset.set(f * 0.0016, f * 0.0009);
  rod.visible = reel.visible = !!st.rod; line.visible = !!(st.rod && st.lineEnd);
  if (st.rod) { stick(rod, st.rod.a, st.rod.b, 0.012); reel.position.set(st.rod.a[0] + (st.rod.b[0] - st.rod.a[0]) * 0.12, st.rod.a[1] + (st.rod.b[1] - st.rod.a[1]) * 0.12 - 0.04, st.rod.a[2] + (st.rod.b[2] - st.rod.a[2]) * 0.12); if (st.lineEnd) stick(line, st.rod.b, st.lineEnd, 0.004); }
  boot.visible = !!st.boot; if (st.boot) { boot.position.set(...st.boot); boot.rotation.set(st.bootRx || 0, 0.6, st.bootRz || 0); }
  pouch.visible = !!st.pouch; if (st.pouch) { pouch.position.set(...st.pouch.p); pouch.rotation.set(0, st.pouch.ry || 0, st.pouch.rz || 0); }
}
