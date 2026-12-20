// Earl's Guide to Movie Night (Dec 21, kidneys) — NEW set: a small movie theater auditorium (x 0).
// Screen wall at z -7 (the glowing screen is a flat plane 10 cm in front of its frame), side walls x ±4.6 with sconces,
// back wall z 4.2 with an EXIT sign. Seat rows face -z (toward the screen): cushion front edge at zF, backrest on +z side,
// seat top 0.45. Left block seat centres SEATX, aisle x 1.75..2.65 with floor step lights, right block x 2.9..3.95.
// Cameras look +z from the screen side, so world -x is screen right: the aisle sits at x -2.65..-1.75.
// Earl's seat: FRONT row (zF -2.0), x -1.45 (aisle seat) — nothing between the camera and him.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.carpet('#3a2548')), -5, -0.1, -8, 10, 0.1, 13, 1.4, { cast: false });
// walls
box(G, mat('#ffffff', P.plaster('#2a2340', 'thw')), -5, 0, -7.3, 10, 5, 0.3, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#33294d', 'thw2')), -4.8, 0, -7.3, 0.2, 5, 11.6, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#33294d', 'thw2')), 4.6, 0, -7.3, 0.2, 5, 11.6, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#2e2546', 'thw3')), -5, 0, 4.2, 10, 5, 0.2, 2.5, { cast: false });
// wainscot bands on the side walls (4 cm proud of the wall faces)
box(G, mat('#5a2a3a'), -4.6, 0, -7.0, 0.04, 1.0, 11.1, 0, { cast: false });
box(G, mat('#5a2a3a'), 4.56, 0, -7.0, 0.04, 1.0, 11.1, 0, { cast: false });
// screen frame + glowing screen (10 cm in front of the frame)
box(G, mat('#14111c'), -3.4, 0.9, -7.0, 6.8, 3.5, 0.06);
const scr = ctex('thScreen', 512, 256, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#bfe0ff'); gr.addColorStop(1, '#e8f1ff'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(90,140,200,0.35)'; g.beginPath(); g.ellipse(w * 0.3, h * 0.75, 160, 60, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,220,150,0.5)'; g.beginPath(); g.arc(w * 0.72, h * 0.3, 36, 0, 7); g.fill();
});
add(G, new THREE.PlaneGeometry(6.5, 3.2), flat('#ffffff', scr), 0, 2.65, -6.84, { cast: false, recv: false });
// curtains either side of the screen
for (const x of [-3.9, 3.9]) for (let i = 0; i < 5; i++) add(G, new THREE.CylinderGeometry(0.11, 0.11, 4.4, 10), mat(i % 2 ? '#8e1f3a' : '#a8243f'), x + (i - 2) * 0.17, 2.2, -6.8);
// wall sconces (domes 8 cm off the side walls)
for (const z of [-5, -2, 1]) { add(G, new THREE.SphereGeometry(0.12, 14, 10), flat('#ffcf8a'), -4.48, 2.6, z, { cast: false, recv: false }); add(G, new THREE.SphereGeometry(0.12, 14, 10), flat('#ffcf8a'), 4.48, 2.6, z, { cast: false, recv: false }); }
// back wall EXIT sign (glowing, 4 cm off the wall)
const exitT = ctex('thExit', 256, 96, (g, w, h) => { g.fillStyle = '#1b5e20'; g.fillRect(0, 0, w, h); g.fillStyle = '#c8ffcf'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EXIT', w / 2, h / 2 + 3); });
const exitSign = add(G, new THREE.PlaneGeometry(0.7, 0.26), flat('#ffffff', exitT), -2.2, 2.75, 4.16, { cast: false, recv: false, ry: Math.PI });
// seats
export const SEATH = 0.45, ROWS = [-2.0, -0.8, 0.4, 1.6];
export const SEATX = [2.95, 2.4, 1.85, 1.3, 0.75, 0.2, -0.35, -0.9, -1.45];
const RED = mat('#b3263f'), RED2 = mat('#8e1f3a'), ARM = mat('#2b2230'), CUP = mat('#3b3445');
function seat(x, zF) {
  box(G, RED, x - 0.24, 0.36, zF, 0.48, 0.09, 0.46);              // cushion, top 0.45
  box(G, RED2, x - 0.25, 0.42, zF + 0.46, 0.5, 0.62, 0.08);       // backrest
  box(G, ARM, x + 0.25, 0.0, zF + 0.04, 0.05, 0.62, 0.5);         // armrest/standard on the +x side
}
for (const z of ROWS) {
  for (const x of SEATX) seat(x, z);
  box(G, ARM, -1.45 - 0.3, 0, z + 0.04, 0.05, 0.62, 0.5);         // aisle armrest (x -1.75..-1.70)
  for (const x of [-3.15, -3.7]) seat(x, z);
  box(G, ARM, -4.0, 0, z + 0.04, 0.05, 0.62, 0.5);
  // aisle step lights on the floor (2 cm high strips)
  for (const x of [-1.82, -2.58]) box(G, flat('#ffd98a'), x - 0.03, 0, z - 0.1, 0.06, 0.02, 0.2, 0, { cast: false });
}
// 3D popcorn bags (shot 4): white cheddar (orange band) and SkinnyPop-style (teal band); one shows at a time on the aisle armrest
function popBag(band) {
  const b = new THREE.Group(); G.add(b); b.visible = false;
  const tex = ctex('popbag' + band, 128, 192, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(0, 70, w, 44);
    g.beginPath(); g.ellipse(w / 2, 150, 26, 18, 0, 0, 7); g.fill(); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
  const side = mat('#f4f1ea'), face = mat('#ffffff', tex);
  add(b, new THREE.BoxGeometry(0.13, 0.2, 0.07), [side, side, side, side, face, face], 0, 0.1, 0);
  for (const [x, z] of [[-0.04, 0], [0.0, 0.01], [0.045, -0.01], [-0.015, -0.015], [0.025, 0.02]]) add(b, new THREE.SphereGeometry(0.024, 10, 8), mat('#fff3cc'), x, 0.215, z);
  return b;
}
const bags = { ricos: popBag('#f2a02c'), skpop: popBag('#2bb3a3') };
const theater = { group: G, light: { dir: [0.15, 0.55, -0.82], tgt: [-1, 0, -1.5], lit: [1.22, 1.2, 1.36], shade: [0.36, 0.32, 0.54], lift: [0.03, 0.02, 0.06], bg: '#17132a', sat: 1.04, tint: '#ecebff' } };
export const SETS = { theater };
export function setWorld(st) { exitSign.visible = !st.noExit; for (const k in bags) bags[k].visible = st.bag === k || st.bag === 'both'; bags.ricos.position.set(-1.725, 0.62, ROWS[0] + 0.1); bags.ricos.rotation.y = 0.35; bags.skpop.position.set(-1.725, 0.62, ROWS[0] + 0.42); bags.skpop.rotation.y = 0.2; }
