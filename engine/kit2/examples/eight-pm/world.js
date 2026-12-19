// Eight P.M., Again — nursery-in-progress living room at night (new set).
// Back wall face z -3.2 (half painted sage, half primer), doorway x 0.6..1.45 with a door that swings into the room,
// armchair (seat 0.47, front edge z -1.62) where Nina sits, big wall clock above the chair, crib carton leaning on the wall,
// paint tray + roller on the floor, floor lamp, rug. Pints: vanilla / chocolate / Halo Top Sea Salt Caramel (one look each).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex, clockFace } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 22), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
export const CHAIR = { x: -0.55, seat: 0.47, front: -1.62 };
export const DOOR = { x0: 0.6, x1: 1.45, z: -3.2 };
export const CLOCK = [-0.55, 2.2, -3.165];  // rim -3.21..-3.16, face at -3.13
// floor + walls
box(G, mat('#ffffff', P.wood('#a07650', '#5a3b22', 'npfloor')), -4, -0.1, -6, 8, 0.1, 9, 1.2, { cast: false });
const halfPaint = ctex('nphalf', 1024, 512, (g, w, h) => {
  g.fillStyle = '#efe6d2'; g.fillRect(0, 0, w, h); // primer
  g.fillStyle = '#8fb39a'; g.beginPath(); g.moveTo(0, 0); const ex = w * 0.62; // painted sage part, ragged roller edge
  for (let y = 0; y <= h; y += 16) g.lineTo(ex + 18 * Math.sin(y * 0.09) + 10 * Math.sin(y * 0.31), y);
  g.lineTo(0, h); g.closePath(); g.fill();
  g.globalAlpha = 0.18; g.fillStyle = '#ffffff'; for (let i = 0; i < 14; i++) g.fillRect(i * 44, 0, 18, h); g.globalAlpha = 1; // roller streaks
  g.globalAlpha = 0.5; g.fillStyle = '#8fb39a'; for (let i = 0; i < 9; i++) g.fillRect(ex + 30 + i * 9, 150 + (i * 37) % 200, 26, 70 - i * 5); g.globalAlpha = 1; // stray strokes
});
box(G, mat('#ffffff', halfPaint), -4, 0, -3.4, 4.6, 3, 0.2, 0, { cast: false }); // left of the doorway x -4..0.6
box(G, mat('#ffffff', P.plaster('#efe6d2', 'npprimer')), 1.45, 0, -3.4, 3.0, 3, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#efe6d2', 'npprimer')), 0.6, 2.15, -3.4, 0.85, 0.85, 0.2, 2.5, { cast: false });
box(G, mat('#e6dcc8'), -4.2, 0, -6, 0.2, 3, 9, 0, { cast: false }); box(G, mat('#e6dcc8'), 4.4, 0, -6, 0.2, 3, 9, 0, { cast: false });
box(G, mat('#dcd2be'), -4, 2.95, -6, 8.4, 0.1, 9, 0, { cast: false });
// baseboard (3 cm proud of the wall face, broken at the doorway)
box(G, mat('#ffffff'), -4, 0, -3.2, 4.6, 0.1, 0.03, 0, { cast: false }); box(G, mat('#ffffff'), 1.45, 0, -3.2, 3.0, 0.1, 0.03, 0, { cast: false });
// dark hallway behind the doorway
add(G, new THREE.PlaneGeometry(1.2, 2.4), flat('#1d1b2b'), 1.02, 1.2, -5.0, { cast: false, recv: false });
box(G, flat('#262438'), 0.45, 0, -5.1, 0.05, 2.4, 1.7, 0, { cast: false }); box(G, flat('#262438'), 1.55, 0, -5.1, 0.05, 2.4, 1.7, 0, { cast: false });
// door trim (3 cm proud) + door leaf hinged at x1, swings into the room
box(G, mat('#ffffff'), 0.52, 0, -3.2, 0.08, 2.23, 0.04, 0, { cast: false }); box(G, mat('#ffffff'), 1.45, 0, -3.2, 0.08, 2.23, 0.04, 0, { cast: false });
box(G, mat('#ffffff'), 0.52, 2.15, -3.2, 1.01, 0.08, 0.04, 0, { cast: false });
const door = new THREE.Group(); G.add(door); door.position.set(DOOR.x1 - 0.01, 0, DOOR.z - 0.08);
box(door, mat('#c98a4a'), -0.83, 0, -0.02, 0.83, 2.13, 0.045);
for (const [y, h] of [[0.25, 0.75], [1.15, 0.8]]) box(door, mat('#b5793f'), -0.73, y, 0.025, 0.63, h, 0.03, 0, { cast: false });
add(door, new THREE.SphereGeometry(0.035, 12, 10), mat('#e9c46a'), -0.75, 1.02, 0.07);
// armchair (seat top 0.47, front edge z -1.62), cushions + arms + back
const fab = mat('#ffffff', P.plaster('#c4673f', 'npchair'));
box(G, fab, -1.0, 0.08, -2.35, 0.9, 0.3, 0.73);
box(G, mat('#ffffff', P.plaster('#d8794f', 'npcush')), -0.95, 0.38, -2.3, 0.8, 0.09, 0.68);
box(G, fab, -1.12, 0.08, -2.35, 0.14, 0.62, 0.73); box(G, fab, -0.12, 0.08, -2.35, 0.14, 0.62, 0.73);
box(G, fab, -1.12, 0.08, -2.55, 1.14, 1.05, 0.22);
for (const x of [-1.08, -0.06]) for (const z of [-2.3, -1.68]) cyl(0.025, 0.02, 0.08, '#5a3b22', x, 0, z);
// side table + floor lamp on the chair's left
box(G, mat('#ffffff', P.wood('#9a6a42', '#5a3b22', 'npst')), -1.75, 0.55, -2.3, 0.45, 0.04, 0.45);
for (const [x, z] of [[-1.72, -2.27], [-1.35, -2.27], [-1.72, -1.9], [-1.35, -1.9]]) box(G, mat('#5a3b22'), x, 0, z, 0.03, 0.55, 0.03);
cyl(0.012, 0.012, 1.55, '#3b3f52', -1.5, 0, -2.75); cyl(0.16, 0.18, 0.03, '#3b3f52', -1.5, 0, -2.75);
add(G, new THREE.CylinderGeometry(0.14, 0.24, 0.3, 20, 1, true), flat('#ffe1a3'), -1.5, 1.62, -2.75);
// wall clock above the chair (face 3.5 cm in front of the wall, rim behind it)
cyl(0.3, 0.3, 0.05, '#2a2230', CLOCK[0], CLOCK[1], CLOCK[2] - 0.02, { rx: Math.PI / 2 });
const faceMat = flat('#ffffff', clockFace(8, 0));
add(G, new THREE.CircleGeometry(0.27, 40), faceMat, CLOCK[0], CLOCK[1], CLOCK[2] + 0.035, { cast: false });
// star decals on the painted wall (3 cm proud)
const starT = ctex('npstar', 128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.fillStyle = '#f2d16b'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 24 : 58; g.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a)); } g.closePath(); g.fill(); });
const starM = flat('#ffffff', starT); starM.transparent = true; starM.alphaTest = 0.5;
for (const [x, y, s] of [[-1.6, 2.3, 0.22], [-1.2, 1.75, 0.16], [0.05, 2.45, 0.18], [0.25, 1.55, 0.13], [-1.9, 1.45, 0.14]]) add(G, new THREE.PlaneGeometry(s, s), starM, x, y, -3.17, { cast: false, recv: false });
// crib carton leaning on the wall between the chair and the door
const cribT = ctex('npcrib', 512, 512, (g, w, h) => { g.fillStyle = '#c9a36a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a5532'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
  g.strokeStyle = '#ffffff'; g.lineWidth = 12; g.strokeRect(110, 170, 290, 200); for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(140 + i * 33, 170); g.lineTo(140 + i * 33, 370); g.stroke(); }
  g.beginPath(); g.moveTo(130, 370); g.lineTo(130, 420); g.moveTo(380, 370); g.lineTo(380, 420); g.stroke();
  /* no printed words: they read as garbled partial text behind the chair */ });
const crib = add(G, new THREE.BoxGeometry(0.95, 1.0, 0.16), [mat('#b8925a'), mat('#b8925a'), mat('#b8925a'), mat('#b8925a'), mat('#ffffff', cribT), mat('#b8925a')], -0.05, 0.5, -2.95, { rx: -0.1 });
// paint tray + roller + can on the floor in front of the door side
box(G, mat('#c9ccd2'), -0.1, 0, -2.55, 0.42, 0.05, 0.3); box(G, mat('#8fb39a'), -0.07, 0.05, -2.52, 0.36, 0.03, 0.24, 0, { cast: false });
add(G, new THREE.CylinderGeometry(0.035, 0.035, 0.22, 14), mat('#8fb39a'), 0.13, 0.09, -2.42, { rz: Math.PI / 2 });
box(G, mat('#3b3f52'), 0.01, 0.08, -2.43, 0.02, 0.02, 0.02); add(G, new THREE.CylinderGeometry(0.012, 0.012, 0.32, 8), mat('#3b3f52'), -0.05, 0.12, -2.35, { rx: 1.2 });
cyl(0.1, 0.1, 0.2, '#e9e2d0', 1.15, 0, -2.5); cyl(0.102, 0.102, 0.03, '#8fb39a', 1.15, 0.2, -2.5);
// rug
box(G, mat('#ffffff', P.carpet('#6b7fb0')), -1.6, 0, -2.4, 2.6, 0.008, 1.7, 1.5, { cast: false });
// pints (origin at base centre)
const pintMesh = (key, c1, c2, word, small, lid) => { const g = new THREE.Group(); scene.add(g);
  const tex = ctex('np' + key, 512, 128, (q, w, h) => { q.fillStyle = c1; q.fillRect(0, 0, w, h); q.fillStyle = c2; q.fillRect(0, h * 0.26, w, h * 0.48); q.fillStyle = c1; q.font = `bold ${word.length > 8 ? 30 : 42}px sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle';
    for (const x of [0, w * 0.5, w]) q.fillText(word, x, h / 2 + 2); if (small) { q.fillStyle = c2; q.font = 'bold 20px sans-serif'; for (const x of [0, w * 0.5, w]) q.fillText(small, x, h * 0.88); } });
  add(g, new THREE.CylinderGeometry(0.052, 0.045, 0.11, 24), [flat('#ffffff', tex), mat(c1), mat(c1)], 0, 0.055, 0);
  add(g, new THREE.CylinderGeometry(0.055, 0.055, 0.018, 24), mat(lid || c2), 0, 0.118, 0); g.visible = false; g.scale.setScalar(1.3); return g; };
const PINTS = {
  van: pintMesh('van', '#ffffff', '#4f8fd6', 'VANILLA'),
  choc: pintMesh('choc', '#6b3e22', '#f4ecd8', 'CHOCOLATE'),
  halo: pintMesh('halo', '#fbf6ea', '#d99a3e', 'CARAMEL', 'SEA SALT · 6g PROTEIN', '#d99a3e'),
};
const L = { dir: [-0.3, 0.9, 0.55], tgt: [0, 0, -2.2], lit: [1.28, 1.16, 1.05], shade: [0.55, 0.52, 0.72], lift: [0.04, 0.03, 0.06], bg: '#1d1b2b', sat: 1.05, tint: '#fff4ea' };
export const SETS = { room: { group: G, light: L } };
let lastClock = '';
export function setWorld(st) {
  const ck = st.clock || [8, 0], key = ck[0] + ':' + ck[1];
  if (key !== lastClock) { faceMat.map = clockFace(ck[0], ck[1]); faceMat.needsUpdate = true; lastClock = key; }
  door.rotation.y = 1.45 * (st.door ?? 1); // open the whole video (nobody needs to touch it)
  for (const k in PINTS) { const p = st.pints?.[k], m = PINTS[k]; m.visible = !!p; if (p) { m.position.set(p[0], p[1], p[2]); m.rotation.set(0, 0, p[3] || 0); } }
}
