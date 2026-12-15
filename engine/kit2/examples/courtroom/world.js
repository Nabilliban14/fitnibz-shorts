// The People vs. Tobi's Snack — courtroom (new set). Judge's bench (raised platform), seal plaque, jury box (right),
// defense table (left), prosecution table (right). Hero props: gavel (held by the judge), sound block.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const WOOD = mat('#ffffff', P.wood('#a8683a', '#7a4524', 'court')), DARK = mat('#ffffff', P.wood('#7a4524', '#5a321a', 'courtd'));
box(G, mat('#ffffff', P.wood('#c98f5a', '#a8703e', 'floor')), -6, -0.1, -5, 12, 0.1, 10, 1.6, { cast: false });
// back wall: cream plaster above dark wood wainscot (wainscot 4 cm proud of the plaster)
box(G, mat('#ffffff', P.plaster('#efe3cf', 'courtw')), -6, 0, -4.7, 12, 4.2, 0.2, 2.5, { cast: false });
box(G, DARK, -6, 0, -4.5, 12, 1.2, 0.06, 0, { cast: false });
for (let i = 0; i < 9; i++) box(G, WOOD, -5.6 + i * 1.3, 0.2, -4.44, 0.9, 0.8, 0.04, 0, { cast: false }); // raised panels
// pilasters either side of the bench
for (const x of [-1.75, 1.45]) box(G, DARK, x, 0, -4.5, 0.3, 4.0, 0.18, 0, { cast: false });
// seal plaque (scales of justice, no text)
const seal = ctex('courtSeal', 256, 256, (g, w, h) => { g.fillStyle = '#e9c46a'; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = '#7a4524'; g.stroke();
  g.fillStyle = '#7a4524'; g.fillRect(122, 60, 12, 130); g.fillRect(66, 70, 124, 10); g.fillRect(96, 188, 64, 12);
  for (const x of [72, 184]) { g.beginPath(); g.moveTo(x - 30, 140); g.lineTo(x + 30, 140); g.lineTo(x + 16, 156); g.lineTo(x - 16, 156); g.closePath(); g.fill(); g.lineWidth = 4; g.beginPath(); g.moveTo(x, 78); g.lineTo(x - 28, 140); g.moveTo(x, 78); g.lineTo(x + 28, 140); g.stroke(); } });
add(G, new THREE.CylinderGeometry(0.42, 0.42, 0.05, 40), DARK, 0, 2.75, -4.47, { rx: Math.PI / 2, cast: false });
add(G, new THREE.CircleGeometry(0.4, 40), flat('#ffffff', seal), 0, 2.75, -4.41, { cast: false, recv: false });
// judge's platform + bench (front face z -2.6, top 1.25)
box(G, DARK, -1.3, 0, -4.2, 2.6, 0.35, 1.6, 0, { cast: false });
box(G, WOOD, -1.2, 0, -3.2, 2.4, 1.25, 0.6);
box(G, DARK, -1.25, 1.25, -3.25, 2.5, 0.06, 0.7);
for (const x of [-0.9, -0.1, 0.7]) box(G, DARK, x, 0.25, -2.57, 0.5, 0.75, 0.04, 0, { cast: false });
export const BLOCK = [0.45, 1.31, -2.85];
add(G, new THREE.CylinderGeometry(0.08, 0.09, 0.05, 20), DARK, BLOCK[0], BLOCK[1] + 0.025, BLOCK[2]);
// nameplate on the bench (plain)
box(G, mat('#2b2e36'), -0.35, 1.31, -2.72, 0.5, 0.1, 0.06);
// jury box (right): low front rail + side rail; jurors stand behind it
box(G, WOOD, 1.9, 0, -1.45, 1.9, 0.95, 0.12);
box(G, DARK, 1.85, 0.95, -1.5, 2.0, 0.05, 0.2);
box(G, WOOD, 1.9, 0, -2.9, 0.1, 0.95, 1.45);
// tables (defense left, prosecution right): top 0.76, front edge z -0.35, papers 3 cm thick
function table(x0) { box(G, WOOD, x0, 0.72, -1.0, 1.3, 0.05, 0.65); for (const dx of [0.05, 1.18]) for (const dz of [0.05, 0.53]) box(G, DARK, x0 + dx, 0, -1.0 + dz, 0.07, 0.72, 0.07);
  box(G, DARK, x0 + 0.03, 0.2, -0.43, 1.24, 0.5, 0.04); box(G, mat('#f7f3ea'), x0 + 0.25, 0.77, -0.85, 0.3, 0.03, 0.22); box(G, mat('#f7f3ea'), x0 + 0.62, 0.77, -0.8, 0.25, 0.03, 0.2); }
table(-2.0); table(0.55);
// gallery rail behind the camera side (seen in wide shots)
box(G, DARK, -6, 0.0, 0.9, 12, 0.9, 0.08);
// gavel (held by the judge; head along x)
export const GAVEL = new THREE.Group(); G.add(GAVEL);
add(GAVEL, new THREE.CylinderGeometry(0.045, 0.045, 0.16, 16), DARK, 0, 0.0, 0, { rz: Math.PI / 2 });
add(GAVEL, new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16), WOOD, 0.075, 0, 0, { rz: Math.PI / 2 }); add(GAVEL, new THREE.CylinderGeometry(0.05, 0.05, 0.02, 16), WOOD, -0.075, 0, 0, { rz: Math.PI / 2 });
add(GAVEL, new THREE.CylinderGeometry(0.013, 0.013, 0.26, 10), WOOD, 0, -0.13, 0);
export const SETS = { court: { group: G, light: { dir: [-0.4, 0.85, 0.5], tgt: [0, 0, -2], lit: [1.42, 1.32, 1.18], shade: [0.62, 0.56, 0.72], lift: [0.04, 0.03, 0.04], bg: '#efe3cf', sat: 1.06, tint: '#ffffff' } } };
export function setWorld(st) {
  GAVEL.visible = !!st.gavel; if (st.gavel) { GAVEL.position.set(st.gavel[0], st.gavel[1], st.gavel[2]); GAVEL.rotation.set(0, 0, st.gavel[3] || 0); }
}
