// Yellow Card (Dec 27, cutting) — new set: bowling alley on family night (group G at x 0).
// Grass (top 0), painted touchline along z -1.2 and a halfway line (3 cm proud boxes), far goal (white frame + net) at z -14,
// aluminium bleachers on the left (x -4.6), sideline folding snack table (top 0.74, x -0.9..0.9, z -0.35..0.35) with two open pink
// donut boxes (12 donuts each), a cooler and a water jug; trees + hills beyond. Hero props: the two donut boxes (donuts vanish only on
// screen with a hand), Lily's yellow card (plain yellow, no text), the blue protein-donut box ("PROTEIN DONUTS") for "next game".
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
const G = new THREE.Group(); scene.add(G);
// concourse carpet (z > -1.4) + lanes (glossy maple, 1.05 m wide) from z -1.4 to -19, gutters 0.24 m each side (top -0.04)
const carpT = ctex('bowlcarpet', 256, 256, (g, w, h) => { g.fillStyle = '#23264a'; g.fillRect(0, 0, w, h); const cs = ['#f06ea9', '#ffd84a', '#3fb3a3', '#8f6ee0']; for (let i = 0; i < 26; i++) { g.strokeStyle = cs[i % 4]; g.lineWidth = 4; g.beginPath(); const x = (i * 71) % w, y = (i * 113) % h; g.arc(x, y, 10 + (i % 3) * 6, 0, 4); g.stroke(); } });
carpT.wrapS = carpT.wrapT = THREE.RepeatWrapping; carpT.repeat.set(20, 7.5);
box(G, mat('#ffffff', carpT), -12, -0.1, -1.4, 24, 0.1, 9, 0, { cast: false });
box(G, mat('#2a2d48'), -12, -0.2, -20, 24, 0.1, 19, 0, { cast: false });
export const LANES = [-0.8, 0.9];
const maple = mat('#ffffff', P.wood('#e3b87c', '#c99a5e', 'lane'));
for (const x of [-4.2, -2.5, ...LANES, 2.6, 4.3]) {
  box(G, maple, x - 0.525, -0.1, -19, 1.05, 0.1, 17.6, 0, { cast: false });
  for (const s of [-1, 1]) box(G, mat('#3b3f52'), x + s * 0.525 + (s > 0 ? 0 : -0.24), -0.14, -19, 0.24, 0.1, 17.6, 0, { cast: false });   // gutters (top -0.04)
  for (let k = 0; k < 7; k++) add(G, new THREE.ConeGeometry(0.035, 0.07, 3), flat('#5a3b22'), x - 0.3 + k * 0.1, 0.002, -5.2 - Math.abs(k - 3) * 0.12, { rx: -Math.PI / 2, cast: false });   // aiming arrows
  // pins at the far end
  const row = [[0], [-0.15, 0.15], [-0.3, 0, 0.3], [-0.45, -0.15, 0.15, 0.45]];
  row.forEach((r, i) => r.forEach((dx) => { cyl(G, 0.04, 0.06, 0.3, '#ffffff', x + dx, 0, -17.6 - i * 0.26); sph(G, 0.045, '#ffffff', x + dx, 0.34, -17.6 - i * 0.26); add(G, new THREE.TorusGeometry(0.045, 0.008, 6, 14), mat('#e8483f'), x + dx, 0.27, -17.6 - i * 0.26, { rx: Math.PI / 2 }); }));
}
// foul line, ball returns between lanes, pinsetter hood + neon back wall
box(G, mat('#e8483f'), -6, -0.02, -1.44, 12, 0.03, 0.04, 0, { cast: false });
export const RET = { x: 0.05, z: -1.0 };
box(G, mat('#3b3f52'), RET.x - 0.16, 0, RET.z - 0.5, 0.32, 0.55, 0.7); add(G, new THREE.TorusGeometry(0.2, 0.05, 8, 20, Math.PI), mat('#8f6ee0'), RET.x, 0.55, RET.z - 0.15, { rx: -Math.PI / 2 });
sph(G, 0.11, '#2f6fb3', RET.x - 0.06, 0.66, RET.z - 0.05); sph(G, 0.11, '#e8483f', RET.x + 0.08, 0.66, RET.z - 0.25);
box(G, mat('#15172a'), -12, 1.0, -19.8, 24, 2.4, 1.4, 0, { cast: false });
box(G, mat('#15172a'), -12, 0, -21, 24, 5, 0.2, 0, { cast: false });
for (const [y, c] of [[1.55, '#f06ea9'], [1.9, '#3fb3a3'], [2.25, '#ffd84a']]) box(G, flat(c), -12, y, -18.35, 24, 0.06, 0.05, 0, { cast: false });
box(G, mat('#1d1f3a'), -12, 3.4, -21, 24, 0.1, 30, 0, { cast: false });   // ceiling
for (let i = 0; i < 6; i++) box(G, flat('#fff3d0'), -4.5 + i * 1.8, 3.35, -6, 0.9, 0.03, 0.2, 0, { cast: false });
// side wall left with a mural stripe + molded chairs behind the table
box(G, mat('#ffffff', P.plaster('#2f3366', 'bwall')), -6.2, 0, -21, 0.2, 3.4, 30, 3, { cast: false });
for (const [x, c] of [[-2.6, '#f2a02c'], [-2.0, '#3fb3a3'], [1.9, '#f06ea9'], [2.5, '#f2a02c']]) { box(G, mat(c), x - 0.22, 0.42, 1.2, 0.44, 0.06, 0.42); box(G, mat(c), x - 0.22, 0.48, 1.58, 0.44, 0.45, 0.05); cyl(G, 0.03, 0.03, 0.42, '#5a5f6a', x, 0, 1.4); }
// folding snack table
export const TOP = 0.74, TBL = { x0: -0.9, x1: 0.9, z0: -0.35, z1: 0.35 };
box(G, mat('#f4f1ea'), TBL.x0, TOP - 0.04, TBL.z0, 1.8, 0.04, 0.7);
for (const x of [TBL.x0 + 0.08, TBL.x1 - 0.1]) for (const z of [TBL.z0 + 0.06, TBL.z1 - 0.08]) box(G, mat('#5a5f6a'), x, 0, z, 0.03, TOP - 0.04, 0.03);
// cooler + water jug at the right end
box(G, mat('#2f6fb3'), 0.42, TOP, -0.25, 0.42, 0.3, 0.3); box(G, mat('#ffffff'), 0.4, TOP + 0.3, -0.27, 0.46, 0.05, 0.34);
cyl(G, 0.11, 0.11, 0.32, '#e8483f', 0.72, TOP, 0.12); cyl(G, 0.03, 0.03, 0.04, '#f4f1ea', 0.72, TOP + 0.32, 0.12);
// donut boxes (open pink boxes, lids hinged back)
const DCOL = ['#f06ea9', '#6b3e22', '#f2c14e', '#f4f1ea'];
export const BOXES = [];
function donutBox(x, z) { const g = new THREE.Group(); g.position.set(x, TOP, z); G.add(g);
  box(g, mat('#f6b6cf'), -0.2, 0, -0.15, 0.4, 0.07, 0.3);
  const lid = add(g, new THREE.BoxGeometry(0.4, 0.3, 0.01), mat('#f6b6cf'), 0, 0.2, -0.17, { rx: -0.3 });
  const ds = [];
  for (let i = 0; i < 12; i++) { const gx = i % 4, gz = Math.floor(i / 4); const d = new THREE.Group(); d.position.set(-0.15 + gx * 0.1, 0.075, -0.1 + gz * 0.1); g.add(d);
    add(d, new THREE.TorusGeometry(0.03, 0.016, 8, 16), mat('#d9a05a'), 0, 0, 0, { rx: Math.PI / 2 });
    add(d, new THREE.TorusGeometry(0.03, 0.013, 8, 16), mat(DCOL[(i + gz) % 4]), 0, 0.009, 0, { rx: Math.PI / 2 }); ds.push(d); }
  BOXES.push({ g, ds }); }
donutBox(-0.62, 0.0); donutBox(-0.16, 0.0);
// protein-donut box (next game): blue box, front label
const pdT = ctex('pdbox', 256, 96, (g, w, h) => { g.fillStyle = '#2f6fb3'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = 'bold 30px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PROTEIN', w / 2, 32); g.fillStyle = '#ffd84a'; g.fillText('DONUTS', w / 2, 68); });
export const pdbox = new THREE.Group(); G.add(pdbox);
reg('protein box', 'alley', add(pdbox, new THREE.BoxGeometry(0.34, 0.13, 0.24), [mat('#2f6fb3'), mat('#2f6fb3'), mat('#2f6fb3'), mat('#2f6fb3'), flat('#ffffff', pdT), mat('#2f6fb3')], 0, 0.065, 0));
// Lily's yellow card + the coach's donut (held props)
export const card = add(G, new THREE.BoxGeometry(0.1, 0.14, 0.005), mat('#ffd400'), 0, 0, 0, { cast: false });
export const cardR = add(G, new THREE.BoxGeometry(0.1, 0.14, 0.005), mat('#e0262b'), 0, 0, 0, { cast: false });
export const cdonut = new THREE.Group(); G.add(cdonut);
add(cdonut, new THREE.TorusGeometry(0.03, 0.016, 8, 16), mat('#d9a05a'), 0, 0, 0); add(cdonut, new THREE.TorusGeometry(0.03, 0.013, 8, 16), mat('#f06ea9'), 0, 0, 0.008);
const LL = { dir: [-0.35, 0.9, 0.45], tgt: [0, 0, -1], lit: [1.32, 1.24, 1.2], shade: [0.5, 0.5, 0.78], lift: [0.03, 0.03, 0.07], bg: '#1d1f3a', sat: 1.08, tint: '#ffffff' };
export const ball = new THREE.Group(); G.add(ball); add(ball, new THREE.SphereGeometry(0.11, 20, 14), mat('#2a9d8f'), 0, 0, 0); for (const [a, b] of [[0.04, 0.07], [-0.03, 0.08], [0.0, 0.1]]) add(ball, new THREE.CylinderGeometry(0.014, 0.014, 0.02, 8), flat('#15172a'), a, b, 0.06, { rx: 0.9 });
export const SETS = { alley: { group: G, light: LL } };
/** st.boxes = [n0, n1] donuts left; st.pd = [x,y,z] | null; st.card = {p, ry, rz} | null; st.cdonut = [x,y,z] | null; st.boxesOn */
export function setWorld(st) {
  BOXES.forEach((b, i) => { b.g.visible = st.boxesOn !== false; const n = (st.boxes || [12, 12])[i]; b.ds.forEach((d, k) => { d.visible = k < n; }); });
  pdbox.visible = !!st.pd; if (st.pd) { pdbox.position.set(...st.pd); pdbox.rotation.set(0, st.pdRy || 0, 0); }
  for (const [m, on] of [[card, !st.cardRed], [cardR, !!st.cardRed]]) { m.visible = !!st.card && on; if (st.card) { m.position.set(...st.card.p); m.rotation.set(0, st.card.ry || 0, st.card.rz || 0); } }
  ball.visible = !!st.ball; if (st.ball) { ball.position.set(...st.ball); ball.rotation.x = st.ballRot || 0; }
  cdonut.visible = !!st.cdonut; if (st.cdonut) { cdonut.position.set(...st.cdonut); cdonut.rotation.set(0, st.cdRy || 0, 0); }
}
