// Zeus Is Snacking Again (Dec 23, mediterranean) — NEW sets.
// OLYMPUS (group G): a marble plaza (disc, top y 0, r 6.6) floating on clouds under a golden sky. Temple at the back
// (stylobate z -5.3..-3.7, five fluted columns at z -4.2, entablature + pediment), Zeus's gold throne back-left,
// an olive tree back-right, laurel bushes, a marble side table right of Zeus's mark (top 0.80) for the giant
// PUFFS bag, and a fluted column with a bronze bowl (the future Olympic flame) at the left.
// TOWN (group TG, 14 m below the plaza, toward +z): a little Greek coast village (white cubes, blue domes, sea)
// with a taverna table where two mortals snack on olives + crackers.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = []; // {name, set, obj}: text-bearing / must-be-whole props checked by main.js checkFrame
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const TG = new THREE.Group(); scene.add(TG);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);

// ---------- textures ----------
const marbleT = (key, base, vein) => ctex(key, 256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h);
  g.strokeStyle = vein; g.lineWidth = 2; for (let i = 0; i < 7; i++) { g.beginPath(); let x = (i * 53) % w, y = 0; g.moveTo(x, y); while (y < h) { x += Math.sin(y * 0.05 + i) * 9; y += 18; g.lineTo(x, y); } g.stroke(); }
  g.strokeStyle = 'rgba(120,100,90,0.35)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); });
const MARBLE = mat('#ffffff', marbleT('zMarble', '#f4efe6', 'rgba(190,170,160,0.55)'));
const MARBLE2 = mat('#ffffff', marbleT('zMarble2', '#ebe3d6', 'rgba(170,150,140,0.5)'));
const fluteT = ctex('zFlute', 256, 64, (g, w, h) => { g.fillStyle = '#f2ece2'; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = 'rgba(150,130,120,0.35)'; g.fillRect(i * 16 + 11, 0, 4, h); } });
const FLUTE = mat('#ffffff', fluteT);
const GOLD = mat('#e8b730'), BRONZE = mat('#b5763a');

// ---------- OLYMPUS ----------
cyl(G, 6.6, 5.8, 0.5, MARBLE2, 0, -0.56, -1.5, {}, 48);   // top at -0.06: well below the floor disc (no coplanar faces)
add(G, new THREE.CylinderGeometry(6.6, 6.6, 0.04, 64), mat('#ffffff', ctex('zFloor', 512, 512, (g, w, h) => { g.fillStyle = '#f1ebdf'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(170,150,135,0.35)'; g.lineWidth = 7;
  for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); }
  g.strokeStyle = '#d9b45a'; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h / 2, 230, 0, 7); g.stroke(); })), 0, -0.01, -1.5, { cast: false });
// temple
box(G, MARBLE, -2.9, 0, -5.4, 5.8, 0.14, 1.75, 1.2);
box(G, MARBLE, -2.75, 0.14, -5.35, 5.5, 0.14, 1.55, 1.2);
box(G, MARBLE, -2.6, 0.28, -5.3, 5.2, 0.14, 1.4, 1.2);
box(G, MARBLE2, -2.5, 0.42, -6.2, 5.0, 3.0, 1.0, 1.5);                          // cella wall behind the columns
add(G, new THREE.PlaneGeometry(1.0, 2.0), flat('#5a4032'), 0, 1.42, -5.16, { cast: false, recv: false }); // dark doorway (4 cm proud)
for (let i = 0; i < 5; i++) { const x = -2.2 + i * 1.1; cyl(G, 0.2, 0.2, 0.08, MARBLE, x, 0.42, -4.25); cyl(G, 0.16, 0.18, 2.62, FLUTE, x, 0.5, -4.25); cyl(G, 0.24, 0.18, 0.1, MARBLE, x, 3.12, -4.25); }
box(G, MARBLE, -2.65, 3.22, -4.55, 5.3, 0.36, 1.45, 1.2);
const frieze = ctex('zFrieze', 512, 64, (g, w, h) => { g.fillStyle = '#e9e1d2'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9b45a'; for (let x = 0; x < w; x += 32) { g.fillRect(x + 4, 18, 6, 28); g.fillRect(x + 14, 18, 6, 28); } });
reg('frieze', 'olympus', add(G, new THREE.PlaneGeometry(5.3, 0.36), flat('#ffffff', frieze), 0, 3.4, -3.06, { cast: false, recv: false }), { shots: [1] });
const ped = reg('pediment', 'olympus', add(G, new THREE.CylinderGeometry(1, 1, 1.45, 3), MARBLE, 0, 3.95, -3.83, { rx: Math.PI / 2 }), { shots: [1] });   // architecture: whole in the hook wide
ped.scale.set(2.75, 1, 0.55); ped.rotation.set(Math.PI / 2, 0, Math.PI / 2);   // triangular pediment, apex up
// throne (back-left)
export const THRONE = [-1.6, -2.7];
box(G, GOLD, THRONE[0] - 0.4, 0, THRONE[1] - 0.3, 0.8, 0.5, 0.6);
box(G, GOLD, THRONE[0] - 0.4, 0.5, THRONE[1] - 0.32, 0.8, 1.1, 0.12);
box(G, mat('#b3263f'), THRONE[0] - 0.33, 0.5, THRONE[1] - 0.2, 0.66, 0.06, 0.48);
for (const s of [-1, 1]) { box(G, GOLD, THRONE[0] + s * 0.38 - 0.05, 0.5, THRONE[1] - 0.3, 0.1, 0.3, 0.6); sph(G, 0.07, GOLD, THRONE[0] + s * 0.38, 0.85, THRONE[1] + 0.28); }
// olive tree (back-right): trunk + leafy spheres with little dark olives
export const OLIVE = [2.4, -2.9];
add(G, new THREE.CylinderGeometry(0.1, 0.17, 1.5, 10), mat('#7a5a3e'), OLIVE[0], 0.75, OLIVE[1], { rz: 0.12 });
for (const [dx, dy, dz, r] of [[0, 1.75, 0, 0.6], [-0.45, 1.55, 0.15, 0.42], [0.45, 1.6, -0.1, 0.45], [0.1, 2.15, 0.05, 0.42], [-0.2, 1.95, -0.3, 0.4]]) sph(G, r, '#7a9a4a', OLIVE[0] + dx, dy, OLIVE[1] + dz);
for (let i = 0; i < 14; i++) sph(G, 0.04, '#3a2340', OLIVE[0] - 0.5 + (i * 0.29) % 1.0, 1.4 + (i * 0.17) % 0.7, OLIVE[1] + 0.45 - (i % 3) * 0.05);
// laurel bushes in marble planters
for (const [x, z] of [[-2.9, -3.2], [3.3, -3.8], [-3.6, -1.6]]) { cyl(G, 0.3, 0.24, 0.42, MARBLE, x, 0, z); sph(G, 0.42, '#4f8f3f', x, 0.75, z); sph(G, 0.28, '#5f9f4a', x + 0.2, 1.0, z + 0.1); }
// marble side table (right of Zeus's mark): top 0.80, x 0.32..1.02, z -1.35..-0.85
export const TTOP = 0.8, TABLE = { x0: 0.38, x1: 1.02, z0: -1.3, z1: -0.8 };
box(G, MARBLE, TABLE.x0, TTOP - 0.07, TABLE.z0, TABLE.x1 - TABLE.x0, 0.07, TABLE.z1 - TABLE.z0);
cyl(G, 0.09, 0.14, TTOP - 0.07, FLUTE, (TABLE.x0 + TABLE.x1) / 2, 0, (TABLE.z0 + TABLE.z1) / 2);
// the bowl column (future Olympic flame), left of the plaza
export const COL = [-1.78, -2.0], BOWL_Y = 1.32;
cyl(G, 0.3, 0.3, 0.1, MARBLE, COL[0], 0, COL[1]);
cyl(G, 0.18, 0.2, 1.08, FLUTE, COL[0], 0.1, COL[1]);
cyl(G, 0.26, 0.2, 0.08, MARBLE, COL[0], 1.18, COL[1]);
add(G, new THREE.CylinderGeometry(0.36, 0.2, 0.18, 24, 1, true), BRONZE, COL[0], BOWL_Y + 0.03, COL[1]);
cyl(G, 0.2, 0.2, 0.03, BRONZE, COL[0], 1.24, COL[1]);
add(G, new THREE.TorusGeometry(0.36, 0.025, 8, 28), mat('#8a5228'), COL[0], BOWL_Y + 0.12, COL[1], { rx: Math.PI / 2 });
// clouds: rings around the plaza rim + a far cloud sea + painted billboards (all low and soft)
const CLOUD = mat('#ffffff'), CLOUD2 = mat('#fdf3e3');
for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, r = 6.7 + (i % 3) * 0.35; if (Math.cos(a) * 0 + Math.sin(a) > 0.82 && false) continue;
  sph(G, 0.75 + (i % 4) * 0.18, i % 2 ? CLOUD : CLOUD2, Math.cos(a) * r, -0.35 + (i % 3) * 0.12, -1.5 + Math.sin(a) * r, { cast: false }); }
for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + 0.2, r = 12 + (i % 4) * 2.5; sph(G, 2.2 + (i % 3) * 0.6, i % 2 ? CLOUD : CLOUD2, Math.cos(a) * r, -3.5 - (i % 2) * 0.8, -1.5 + Math.sin(a) * r, { cast: false, recv: false }); }
const cloudT = ctex('zCloudBB', 512, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#fff6e6'; for (const [x, y, r] of [[120, 170, 70], [200, 140, 90], [300, 150, 80], [380, 175, 60], [250, 190, 70]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } });
const cloudM = new THREE.MeshBasicMaterial({ map: cloudT, transparent: true, alphaTest: 0.5 });
for (const [x, y, z, s] of [[-9, 6, -22, 9], [8, 8, -26, 11], [0, 11, -30, 12], [-14, 3, -12, 7], [14, 4, -10, 8]]) { const m = add(G, new THREE.PlaneGeometry(s, s / 2), cloudM, x, y, z, { cast: false, recv: false }); m.lookAt(0, 1.5, 4); }

// giant PUFFS bag (party size): origin at its bottom centre; open crimped top. Posed by the story (st.bag).
const bagT = ctex('zBag', 256, 384, (g, w, h) => { g.fillStyle = '#ff8a1a'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8483f'; g.fillRect(0, 0, w, 54); g.fillRect(0, h - 40, w, 40);
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(w / 2, 160, 104, 66, -0.1, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#2a1630'; g.stroke();
  g.fillStyle = '#e8483f'; g.font = 'bold 62px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('PUFFS', w / 2, 162);
  g.fillStyle = '#ffd84a'; g.beginPath(); g.ellipse(w / 2, 280, 96, 30, 0, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); g.fillStyle = '#2a1630'; g.font = 'bold 27px sans-serif'; g.fillText('PARTY SIZE', w / 2, 282);
  for (const [x, y] of [[40, 330], [200, 320], [70, 90], [190, 95]]) { g.fillStyle = '#ffb347'; g.beginPath(); g.ellipse(x, y, 20, 12, 0.4, 0, 7); g.fill(); g.lineWidth = 4; g.stroke(); } });
export const BAG = new THREE.Group(); G.add(BAG);
const bagSide = mat('#ff8a1a'), bagFront = flat('#ffffff', bagT);
export const bagBody = reg('PUFFS bag', 'olympus', add(BAG, new THREE.BoxGeometry(0.42, 0.52, 0.17), [bagSide, bagSide, bagSide, bagSide, bagFront, bagFront], 0, 0.26, 0));
add(BAG, new THREE.BoxGeometry(0.44, 0.035, 0.05), mat('#e8483f'), 0, 0.535, -0.07, { rx: -0.25 });  // crimp, back lip (open top)
add(BAG, new THREE.BoxGeometry(0.44, 0.035, 0.05), mat('#e8483f'), 0, 0.535, 0.07, { rx: 0.25 });   // crimp, front lip
add(BAG, new THREE.BoxGeometry(0.4, 0.01, 0.13), flat('#5a2a10'), 0, 0.515, 0, { cast: false });   // dark opening
for (const [x, z] of [[-0.1, 0.0], [0.06, 0.02], [0.13, -0.02]]) sph(BAG, 0.035, '#ff9a2a', x, 0.53, z);   // puffs peeking out
// FLAME in the bowl: stylized flat flame cones; posed by st.flame (0..1 size), flicker from the frame number (>= 8-frame period)
export const FLAME = new THREE.Group(); G.add(FLAME); FLAME.position.set(COL[0], BOWL_Y + 0.1, COL[1]);
const FL = [];
for (const [dx, dz, h, r, c] of [[0, 0, 0.95, 0.3, '#ff6a1a'], [-0.14, 0.05, 0.65, 0.2, '#ff8f2a'], [0.15, -0.03, 0.7, 0.21, '#ff8f2a'], [0, 0.06, 0.6, 0.18, '#ffd23a'], [0.04, 0.1, 0.32, 0.1, '#fff2b0']]) {
  const m = add(FLAME, new THREE.ConeGeometry(r, h, 14), flat(c), dx, h / 2, dz, { cast: false, recv: false }); m.userData = { h, dx, dz }; FL.push(m); }
reg('flame', 'olympus', FL[0], { shots: [9], noCover: true });

// ---------- TOWN (14 m below, toward +z) ----------
export const TY = -14, TC = [0, 15];
add(TG, new THREE.PlaneGeometry(120, 120), mat('#4fa3d9'), 0, TY - 0.25, 20, { rx: -Math.PI / 2, cast: false });
add(TG, new THREE.CylinderGeometry(7.2, 8, 0.5, 40), mat('#ffffff', ctex('zSand', 256, 256, (g, w, h) => { g.fillStyle = '#e9d3a3'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(180,150,100,0.35)'; for (let i = 0; i < 60; i++) g.fillRect((i * 37) % w, (i * 53) % h, 6, 4); })), TC[0], TY - 0.25, TC[1], { cast: false });
const WHITE = mat('#f7f4ee'), DOME = mat('#2f6fb3');
for (const [x, z, s, d] of [[-3.5, 9.5, 1.3, 1], [-1.8, 8.6, 1.1, 0], [1.9, 8.8, 1.4, 1], [3.8, 10.2, 1.0, 0], [-4.6, 12.4, 1.0, 0], [4.8, 13.0, 1.2, 1], [-2.6, 17.5, 1.1, 1], [2.8, 18.0, 1.3, 0], [0.2, 20.0, 1.5, 1], [-5.2, 16.0, 0.9, 0]]) {
  box(TG, WHITE, x - s / 2, TY, z - s / 2, s, s, s);
  box(TG, mat('#2f6fb3'), x - 0.15, TY, z + s / 2, 0.3, 0.55, 0.04);               // blue door, 4 cm proud
  if (d) add(TG, new THREE.SphereGeometry(s * 0.38, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), DOME, x, TY + s, z);
  else box(TG, mat('#e7dfd2'), x - s / 2 - 0.03, TY + s, z - s / 2 - 0.03, s + 0.06, 0.08, s + 0.06); }
for (const [x, z] of [[-1.2, 11.5], [2.2, 12.0], [-3.2, 14.4], [3.6, 15.8]]) { add(TG, new THREE.CylinderGeometry(0.06, 0.1, 0.9, 8), mat('#7a5a3e'), x, TY + 0.45, z); sph(TG, 0.5, '#7a9a4a', x, TY + 1.05, z); }
// taverna: table with a blue-white cloth, a jar of kalamata olives + a cracker box, two chairs (mortals sit at it)
export const TAV = [0.0, 13.2], TAVTOP = TY + 0.76;
box(TG, mat('#ffffff', ctex('zCheck', 128, 128, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#4f8fd6'; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 32, j * 32, 32, 32); })), TAV[0] - 0.5, TAVTOP - 0.05, TAV[1] - 0.35, 1.0, 0.05, 0.7);
for (const [dx, dz] of [[-0.44, -0.3], [0.44, -0.3], [-0.44, 0.3], [0.44, 0.3]]) box(TG, mat('#6b4a2e'), TAV[0] + dx - 0.025, TY, TAV[1] + dz - 0.025, 0.05, 0.71, 0.05);
cyl(TG, 0.07, 0.07, 0.15, mat('#3a2340', null, { transparent: true, opacity: 0.9 }), TAV[0] - 0.15, TAVTOP, TAV[1] + 0.05); cyl(TG, 0.075, 0.075, 0.03, '#e8b730', TAV[0] - 0.15, TAVTOP + 0.15, TAV[1] + 0.05);
for (let i = 0; i < 5; i++) sph(TG, 0.03, '#3a2340', TAV[0] + 0.05 + (i % 3) * 0.05, TAVTOP + 0.025, TAV[1] + 0.15 + Math.floor(i / 3) * 0.05);
cyl(TG, 0.12, 0.1, 0.015, '#ffffff', TAV[0] + 0.1, TAVTOP, TAV[1] + 0.17);
box(TG, mat('#3f7f3a'), TAV[0] + 0.18, TAVTOP, TAV[1] - 0.05, 0.16, 0.22, 0.05);
for (let i = 0; i < 3; i++) box(TG, mat('#e3b96a'), TAV[0] + 0.28 - i * 0.07, TAVTOP + 0.003, TAV[1] + 0.22, 0.05, 0.008, 0.05);
for (const s of [-1, 1]) { box(TG, mat('#2f6fb3'), TAV[0] + s * 0.75 - 0.2, TY, TAV[1] - 0.45, 0.4, 0.46, 0.4); box(TG, mat('#2f6fb3'), TAV[0] + s * 0.75 - 0.2, TY + 0.46, TAV[1] - 0.47, 0.4, 0.5, 0.05); }
// stone patio around the taverna + white houses right behind it (no empty background)
add(TG, new THREE.CylinderGeometry(2.6, 2.6, 0.04, 40), mat('#ffffff', ctex('zPatio', 256, 256, (g, w, h) => { g.fillStyle = '#e9e4da'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(150,135,120,0.35)'; g.lineWidth = 8; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke(); g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke(); } })), TAV[0], TY + 0.01, TAV[1] + 0.4, { cast: false });   // top 3 cm above the sand (no coplanar faces)
for (const [x, z, sx, sy, d] of [[-1.5, 11.2, 1.6, 1.9, 1], [0.4, 10.9, 1.4, 2.3, 0], [2.0, 11.3, 1.5, 1.7, 1]]) {
  box(TG, WHITE, x - sx / 2, TY, z - 0.7, sx, sy, 1.4);
  box(TG, mat('#2f6fb3'), x - 0.2, TY, z + 0.7, 0.4, 0.9, 0.04);
  box(TG, mat('#4f8fd6'), x - sx / 4 - 0.15, TY + sy * 0.55, z + 0.7, 0.3, 0.35, 0.04);
  if (d) add(TG, new THREE.SphereGeometry(0.5, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), DOME, x, TY + sy, z); }
// a few low clouds drifting under the plaza (they frame the peek-down shots)
for (const [x, y, z, r] of [[-3.2, -3.2, 8.5, 1.6], [3.4, -3.6, 9.0, 1.8], [-1.0, -4.4, 10.5, 1.2], [2.0, -5.5, 6.5, 1.5]]) sph(TG, r, CLOUD, x, y, z, { cast: false, recv: false });

export const SETS = {
  olympus: { group: G, light: { dir: [-0.45, 0.8, 0.5], tgt: [0, 0, -1.5], lit: [1.42, 1.25, 1.02], shade: [0.55, 0.48, 0.6], lift: [0.04, 0.03, 0.03], bg: '#f3c27a', sat: 1.06, tint: '#fff3e2' } },
  town: { group: TG, light: { dir: [-0.45, 0.8, 0.5], tgt: [0, TY, 13], lit: [1.42, 1.25, 1.02], shade: [0.55, 0.48, 0.6], lift: [0.04, 0.03, 0.03], bg: '#8fd0f0', sat: 1.06, tint: '#fff3e2' } },
};
export function setWorld(st, f) {
  if (st.set === 'olympus') TG.visible = !!st.showTown;
  BAG.visible = !!st.bag; if (st.bag) { BAG.position.set(st.bag[0], st.bag[1], st.bag[2]); BAG.rotation.set(st.bag[4] || 0, st.bag[3] || 0, st.bag[5] || 0); const sy = st.bag[6] ?? 1; BAG.scale.set(0.6 + 0.4 * sy, sy, 0.6 + 0.4 * sy); }
  const k = st.flame || 0; FLAME.visible = k > 0.01;
  FL.forEach((m, i) => { const w = 1 + 0.12 * Math.sin(f * (2 * Math.PI / (10 + i * 2)) + i * 1.3); m.scale.set(k * (1 + 0.06 * Math.cos(f * 0.5 + i)), k * w, k * (1 + 0.06 * Math.cos(f * 0.5 + i))); m.position.y = (m.userData.h * k * w) / 2; });
}
