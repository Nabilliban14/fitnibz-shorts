// In Loving Memory of the Snack Packs (Dec 20, bulking) — two NEW sets:
//  chapel: small memorial service room (carpet, cream walls + wainscot, podium with gooseneck mic, easel with a framed portrait
//          of a snack pack, pedestal with a velvet pillow + the tiny pack, lily arrangements, candle stands, wooden pews).
//  pantry: Dante's kitchen corner (x +20) with a tall pantry (single door hinged on its RIGHT edge) holding 42 identical packs.
// Hero prop: ONE snack-pack model (packMesh) — same size/print on the pillow and on every pantry shelf.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex, clockFace } from './paint.js';

// ---------- shared: the 100-cal snack pack (0.075 x 0.11 x 0.025, origin bottom centre) ----------
const packTex = ctex('packFront', 150, 220, (g, w, h) => {
  g.fillStyle = '#7a3b1f'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#f2c14e'; g.fillRect(0, 70, w, 70);
  g.fillStyle = '#7a3b1f'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('100', w / 2, 110); g.font = 'bold 26px sans-serif'; g.fillText('CAL', w / 2, 134);
  for (const [x, y] of [[40, 36], [100, 30], [72, 178], [112, 190], [34, 186]]) { g.fillStyle = '#d9a05a'; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); g.fillStyle = '#4a2a18'; g.beginPath(); g.arc(x - 4, y - 3, 3.5, 0, 7); g.arc(x + 5, y + 4, 3.5, 0, 7); g.fill(); }
  g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
  g.fillStyle = 'rgba(255,255,255,0.55)'; for (let x = 8; x < w - 8; x += 12) g.fillRect(x, 6, 6, 8); // crimp
});
const packFace = flat('#ffffff', packTex), packSide = mat('#6b331b');
function packMesh(parent, x, y, z, ry = 0, rz = 0) {
  const m = add(parent, new THREE.BoxGeometry(0.075, 0.11, 0.025), [packSide, packSide, packSide, packSide, packFace, packFace], x, y + 0.055, z, { ry, rz });
  return m;
}

// ---------- chapel ----------
const C = new THREE.Group(); scene.add(C);
const WOOD = mat('#ffffff', P.wood('#a8683a', '#7a4524', 'chap')), DARK = mat('#ffffff', P.wood('#6b3a1f', '#4a2614', 'chapd'));
box(C, mat('#ffffff', P.carpet('#7a2f3a')), -6, -0.1, -5, 12, 0.1, 9, 1.6, { cast: false });
// back wall (front face z -4.5), wainscot 4 cm proud, panel rails 4 cm proud of the wainscot
box(C, mat('#ffffff', P.plaster('#efe3cf', 'chapw')), -6, 0, -4.7, 12, 4.2, 0.2, 2.5, { cast: false });
box(C, DARK, -6, 0, -4.5, 12, 1.0, 0.04, 0, { cast: false });
box(C, WOOD, -6, 1.0, -4.5, 12, 0.06, 0.08, 0, { cast: false });
// side walls (seen only at the edges of the reverse shot)
box(C, mat('#ffffff', P.plaster('#e9dcc6', 'chapw2')), -3.4, 0, -4.7, 0.2, 4.2, 9, 2.5, { cast: false });
box(C, mat('#ffffff', P.plaster('#e9dcc6', 'chapw2')), 3.2, 0, -4.7, 0.2, 4.2, 9, 2.5, { cast: false });
// rear wall with double doors (seen in the reverse shot)
box(C, mat('#ffffff', P.plaster('#e9dcc6', 'chapw3')), -3.4, 0, 3.6, 6.8, 4.2, 0.2, 2.5, { cast: false });
box(C, DARK, -3.4, 0, 3.56, 6.8, 1.0, 0.04, 0, { cast: false });
for (const x of [-0.75, 0.02]) box(C, mat('#ffffff', P.cabinet('#7a4524')), x, 0, 3.5, 0.73, 2.2, 0.06);
// two tall soft-glass windows (frames 4 cm proud of the wall, glass 3 cm in front of the frame back)
const glass = ctex('chapGlass', 128, 384, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#cfe6f5'); gr.addColorStop(1, '#f6e7c8'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h * 0.45); g.lineTo(w, h * 0.45); g.stroke(); });
for (const x of [-2.25, 1.65]) { box(C, DARK, x, 1.3, -4.5, 0.6, 1.9, 0.04, 0, { cast: false }); add(C, new THREE.PlaneGeometry(0.5, 1.8), flat('#ffffff', glass), x + 0.3, 2.25, -4.43, { cast: false, recv: false }); }
// banner above the podium: IN LOVING MEMORY (cloth 4 cm off the wall)
const ban = ctex('chapBan', 512, 128, (g, w, h) => { g.fillStyle = '#2a1630'; g.fillRect(0, 0, w, h); g.strokeStyle = '#e9c46a'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#f4ead0'; g.font = 'bold 44px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('IN LOVING MEMORY', w / 2, h / 2 + 3); });
add(C, new THREE.PlaneGeometry(1.7, 0.42), flat('#ffffff', ban), -0.15, 2.95, -4.45, { cast: false, recv: false });
// podium (front face z -2.35, top 1.14) + gooseneck mic on the right side
export const POD = { x: 0, z: -2.55, top: 0.98 };
box(C, WOOD, -0.36, 0, -2.75, 0.72, 0.94, 0.4);
box(C, DARK, -0.4, 0.94, -2.8, 0.8, 0.04, 0.5);
box(C, DARK, -0.26, 0.2, -2.35, 0.52, 0.55, 0.04, 0, { cast: false }); // inset panel 4 cm proud
add(C, new THREE.CylinderGeometry(0.012, 0.012, 0.2, 8), mat('#2b2e36'), 0.33, 1.07, -2.5, { rz: 0.3 });
add(C, new THREE.SphereGeometry(0.03, 12, 10), mat('#1f1f24'), 0.3, 1.17, -2.5);
// easel with the portrait (left)
export const PORTRAIT = [-1.15, 1.55, -3.0];
for (const [dx, rz] of [[-0.25, -0.08], [0.25, 0.08]]) add(C, new THREE.BoxGeometry(0.04, 1.75, 0.04), DARK, PORTRAIT[0] + dx, 0.86, -3.08, { rz, rx: -0.1 });
add(C, new THREE.BoxGeometry(0.04, 1.6, 0.04), DARK, PORTRAIT[0], 0.8, -3.32, { rx: 0.25 });
box(C, DARK, PORTRAIT[0] - 0.33, 1.08, -3.08, 0.66, 0.04, 0.12); // ledge
const port = ctex('chapPortrait', 300, 380, (g, w, h) => { g.fillStyle = '#f4ead0'; g.fillRect(0, 0, w, h);
  const gr = g.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, 200); gr.addColorStop(0, '#fff7e0'); gr.addColorStop(1, '#d9c8a0'); g.fillStyle = gr; g.fillRect(20, 20, w - 40, h - 40);
  g.save(); g.translate(w / 2, h / 2 + 10); g.rotate(-0.08); g.drawImage(packTex.image, -75, -110, 150, 220); g.restore();
  g.fillStyle = '#2a1630'; g.beginPath(); g.moveTo(w - 90, 0); g.lineTo(w, 0); g.lineTo(w, 90); g.closePath(); g.fill(); // mourning ribbon corner
});
box(C, mat('#c9a14a'), PORTRAIT[0] - 0.3, 1.12, -3.12, 0.6, 0.76, 0.05); // gilt frame
add(C, new THREE.PlaneGeometry(0.5, 0.64), flat('#ffffff', port), PORTRAIT[0], 1.5, -3.035, { cast: false, recv: false });
// pedestal + velvet pillow + THE tiny pack (right)
export const PED = [1.1, 0.95, -2.9];
add(C, new THREE.CylinderGeometry(0.16, 0.2, 0.9, 24), mat('#f4ead0'), PED[0], 0.45, PED[2]);
add(C, new THREE.CylinderGeometry(0.22, 0.22, 0.05, 24), mat('#efe3cf'), PED[0], 0.925, PED[2]);
add(C, new THREE.BoxGeometry(0.36, 0.07, 0.28), mat('#8e1f3a'), PED[0], 0.985, PED[2]);
for (const [dx, dz] of [[-0.18, -0.14], [0.18, -0.14], [-0.18, 0.14], [0.18, 0.14]]) add(C, new THREE.SphereGeometry(0.018, 8, 6), mat('#e9c46a'), PED[0] + dx, 1.0, PED[2] + dz);
export const PACK1 = [PED[0], 1.02, PED[2] + 0.02];
packMesh(C, PACK1[0], PACK1[1], PACK1[2], 0, 0);
// lily arrangements either side of the podium
function lilies(x, z) { const g = new THREE.Group(); C.add(g); g.position.set(x, 0, z);
  add(g, new THREE.CylinderGeometry(0.12, 0.09, 0.55, 18), mat('#e9dcc6'), 0, 0.275, 0);
  for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.05 + 0.09 * ((i * 37) % 10) / 10;
    add(g, new THREE.SphereGeometry(0.075, 10, 8), mat('#3f8f4f'), Math.cos(a) * r * 1.3, 0.62 + 0.05 * (i % 3), Math.sin(a) * r);
    add(g, new THREE.SphereGeometry(0.06, 10, 8), mat(i % 3 ? '#ffffff' : '#f8bbd0'), Math.cos(a + 1) * r * 1.2, 0.72 + 0.07 * (i % 4), Math.sin(a + 1) * r + 0.03); }
}
lilies(-0.68, -3.1); lilies(0.7, -3.25);
// candle stands at the back corners
for (const x of [-1.6, 2.55]) { add(C, new THREE.CylinderGeometry(0.03, 0.12, 1.1, 16), mat('#c9a14a'), x, 0.55, -4.1); add(C, new THREE.CylinderGeometry(0.05, 0.05, 0.22, 14), mat('#f7f3ea'), x, 1.21, -4.1); add(C, new THREE.ConeGeometry(0.025, 0.07, 10), flat('#ffcf4a'), x, 1.36, -4.1, { cast: false }); }
// pews: seat top 0.47, front edge at zF, backrest on the +z side; facing the podium
export const SEATH = 0.47, PEW_ROWS = [-1.4, -0.35];
function pew(x0, x1, zF) {
  box(C, WOOD, x0, 0.42, zF, x1 - x0, 0.05, 0.45);
  box(C, WOOD, x0, 0.42, zF + 0.45, x1 - x0, 0.55, 0.05);
  box(C, DARK, x0, 0.97, zF + 0.43, x1 - x0, 0.05, 0.09);
  for (const x of [x0, x1 - 0.06]) box(C, DARK, x, 0, zF - 0.02, 0.06, 0.92, 0.54);
  box(C, DARK, x0 + 0.06, 0.05, zF + 0.4, x1 - x0 - 0.12, 0.37, 0.04);
}
for (const z of PEW_ROWS) { pew(-2.9, -0.55, z); pew(0.55, 2.9, z); }
// tissue box on the front-right pew end seat (bros grab from it)
export const TISSUE = [2.62, 0.47, -1.2];
box(C, mat('#a5d8f0'), TISSUE[0] - 0.1, 0.47, TISSUE[2] - 0.06, 0.2, 0.1, 0.12);
add(C, new THREE.ConeGeometry(0.035, 0.07, 6), mat('#ffffff'), TISSUE[0], 0.6, TISSUE[2]);
const chapel = { group: C, light: { dir: [-0.35, 0.85, 0.55], tgt: [0, 0, -2.3], lit: [1.42, 1.3, 1.16], shade: [0.62, 0.55, 0.68], lift: [0.04, 0.03, 0.04], bg: '#efe3cf', sat: 1.04, tint: '#ffffff' } };

// ---------- pantry (Dante's kitchen corner, x +20) ----------
const K = new THREE.Group(); scene.add(K); K.position.set(20, 0, 0);
box(K, mat('#ffffff', P.wood('#c98f5a', '#a8703e', 'kfloor')), -4, -0.1, -4, 8, 0.1, 7, 1.6, { cast: false });
box(K, mat('#ffffff', P.plaster('#dfe9e3', 'kwall')), -4, 0, -3.6, 8, 4.0, 0.2, 2.5, { cast: false });
// counter + upper cabinet on the left, fridge on the far right
box(K, mat('#ffffff', P.cabinet('#4f7f8f')), -2.6, 0, -3.4, 1.6, 0.88, 0.6, 0);
box(K, mat('#e9e2d4'), -2.65, 0.88, -3.42, 1.7, 0.05, 0.66);
box(K, mat('#ffffff', P.cabinet('#4f7f8f')), -2.6, 1.6, -3.4, 1.6, 0.7, 0.35, 0);
add(K, new THREE.CylinderGeometry(0.16, 0.1, 0.1, 20), mat('#e8833a'), -1.6, 0.98, -3.1);
for (const [dx, c] of [[-0.05, '#e8483f'], [0.05, '#f2c14e'], [0, '#56a85e']]) add(K, new THREE.SphereGeometry(0.055, 12, 10), mat(c), -1.6 + dx, 1.07 + (c === '#56a85e' ? 0.04 : 0), -3.1 + (c === '#56a85e' ? 0 : 0.02));
box(K, mat('#e7ebee'), 1.7, 0, -3.4, 0.8, 1.9, 0.7);
box(K, mat('#a9b2b9'), 1.78, 0.95, -2.68, 0.04, 0.5, 0.04);
add(K, new THREE.CircleGeometry(0.17, 40), flat('#ffffff', clockFace(9, 55)), -1.9, 2.55, -3.36, { cast: false, recv: false });
add(K, new THREE.TorusGeometry(0.17, 0.02, 8, 40), mat('#2a2230'), -1.9, 2.55, -3.36);
// pantry cabinet: x -0.6..0.6, back z -3.4, front z -2.85, height 2.1; shelves
export const PX0 = -0.6, PX1 = 0.6, PZF = -2.85;
const pw = mat('#f4ecd8'), pin = mat('#e2d6bd');
box(K, pw, PX0, 0, -3.4, 0.05, 2.1, 0.55); box(K, pw, PX1 - 0.05, 0, -3.4, 0.05, 2.1, 0.55); box(K, pw, PX0, 2.05, -3.4, PX1 - PX0, 0.05, 0.55); box(K, pw, PX0, 0, -3.4, PX1 - PX0, 0.05, 0.55);
box(K, pin, PX0 + 0.05, 0.05, -3.4, PX1 - PX0 - 0.1, 2.0, 0.03);
export const SHELVES = [0.62, 1.04, 1.46];
for (const y of [0.2, ...SHELVES, 1.88]) box(K, pw, PX0 + 0.05, y - 0.03, -3.37, PX1 - PX0 - 0.1, 0.03, 0.5);
// 42 packs: 14 per shelf, front row, same model as the pillow pack
for (const y of SHELVES) for (let i = 0; i < 14; i++) packMesh(K, PX0 + 0.0925 + i * 0.078, y, -3.0 - 0.01 * (i % 2), 0, 0);
// bottom shelf: a couple of jars and a cereal box so it reads as a real pantry
add(K, new THREE.CylinderGeometry(0.07, 0.07, 0.2, 16), mat('#c98a4a'), -0.35, 0.3, -3.1); add(K, new THREE.CylinderGeometry(0.072, 0.072, 0.03, 16), mat('#e8483f'), -0.35, 0.415, -3.1);
box(K, mat('#4f8fd6'), 0.05, 0.2, -3.2, 0.24, 0.32, 0.08); add(K, new THREE.CylinderGeometry(0.07, 0.07, 0.2, 16), mat('#f4ead0'), 0.42, 0.3, -3.1);
// door: hinge at the RIGHT edge (x PX1, front z), handle near the LEFT edge; rotation.y > 0 swings it toward the camera
export const DOORW = PX1 - PX0;
const hz = new THREE.Group(); K.add(hz); hz.position.set(PX1, 0.02, PZF + 0.01);
box(hz, mat('#ffffff', P.wood('#c9785a', '#a85a3e', 'pdoor')), -DOORW, 0, 0, DOORW, 2.06, 0.04);
box(hz, mat('#a9b2b9'), -DOORW + 0.08, 0.95, 0.04, 0.035, 0.35, 0.035);
/** world position of the door handle at door angle a (metres) */
export const handleAt = (a) => { const r = DOORW - 0.0975; return [20 + PX1 - r * Math.cos(a), 1.12, PZF + 0.01 + r * Math.sin(a) + 0.06 * Math.cos(a)]; };
const pantry = { group: K, light: { dir: [-0.45, 0.8, 0.55], tgt: [20, 0, -2.6], lit: [1.38, 1.32, 1.2], shade: [0.6, 0.6, 0.7], lift: [0.04, 0.04, 0.05], bg: '#dfe9e3', sat: 1.06, tint: '#ffffff' } };

export const SETS = { chapel, pantry };
export function setWorld(st) { hz.rotation.y = st.door || 0; }
