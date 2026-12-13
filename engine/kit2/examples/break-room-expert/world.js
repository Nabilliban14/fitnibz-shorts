// The Break Room Expert (Dec 14) — reuses the Dec 13 office break room; potluck food/banner hidden; Phil's green smoothie bottle on the island.
// Something Fermented — office break room (potluck day). Island = potluck table: six chip bowls + one kimchi bowl and jar.
// Sign-up sheet on the fridge door, POTLUCK banner on the back wall, clock at 11:40, paper plates for Dale.
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

export const office = new THREE.Group();
scene.add(office);
const FOOD = new THREE.Group(), STACK = [], HELD = new THREE.Group();
let BANNER = null;

const banner = ctex('potluckBanner', 1024, 256, (g, w, h) => {
  g.fillStyle = '#ffd84a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) { g.fillStyle = ['#e8483f', '#4f8fd6', '#56a85e', '#f06ea9'][i % 4]; g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 64, 0); g.lineTo(i * 64 + 32, 46); g.closePath(); g.fill(); }
  g.fillStyle = '#2a1630'; g.font = 'bold 120px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('POTLUCK TODAY', w / 2, h / 2 + 34);
  g.strokeStyle = '#2a1630'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
});
const sheet = ctex('signupSheet', 256, 340, (g, w, h) => {
  g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2a1630'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText('LUNCH CLUB', w / 2, 44);
  g.strokeStyle = '#9fc3e6'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(16, 80 + i * 36); g.lineTo(w - 16, 80 + i * 36); g.stroke(); }
  g.strokeStyle = '#3b3f52'; g.lineWidth = 4; g.lineCap = 'round';
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(24, 72 + i * 36); g.lineTo(80 + (i * 37) % 40, 70 + i * 36); g.moveTo(110, 72 + i * 36); g.lineTo(170 + (i * 53) % 50, 70 + i * 36); g.stroke(); }
  g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
});

{
  const G = office;
  const wallMint = mat('#ffffff', P.plaster('#cfe6d6', 'mint'));
  const wallCream = mat('#ffffff', P.plaster('#f1e4cc', 'cream'));
  box(G, mat('#ffffff', P.tiles('#d8cfc0', '#9c8f7e', 4)), -7, -0.1, -3.2, 14, 0.1, 9.2, 2.4, { cast: false });
  box(G, wallMint, -7, 0, -3.4, 14, 3.1, 0.2, 2.5, { cast: false });
  box(G, wallCream, -7.2, 0, -3.4, 0.2, 3.1, 9.4, 2.5, { cast: false });
  box(G, wallCream, 6.8, 0, -3.4, 0.2, 3.1, 9.4, 2.5, { cast: false });
  box(G, wallCream, -7, 0, 5.8, 14, 3.1, 0.2, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -7, 3.0, -3.4, 14, 0.12, 9.4, 0, { cast: false });
  for (const x of [-3, 0.5, 4]) for (const z of [-1, 2.5]) box(G, flat('#fffbea'), x - 0.6, 2.97, z - 0.3, 1.2, 0.03, 0.6, 0, { cast: false });
  box(G, mat('#8c7d6c'), -7, 0, -3.17, 14, 0.1, 0.04, 0, { cast: false });
  // kitchenette
  const cab = mat('#ffffff', P.cabinet('#f3efe6'));
  for (let i = 0; i < 6; i++) box(G, cab, -3.8 + i * 0.6, 0.08, -3.2, 0.6, 0.8, 0.6);
  box(G, mat('#3b3540'), -3.8, 0, -3.15, 3.6, 0.08, 0.55);
  box(G, mat('#ffffff', P.wood('#c99868', '#6a4326', 'top')), -3.85, 0.88, -3.22, 3.7, 0.05, 0.66, 0.6);
  for (let i = 0; i < 4; i++) box(G, cab, -3.8 + i * 0.6, 1.62, -3.2, 0.6, 0.72, 0.36);
  box(G, mat('#d8e3e8'), -3.8, 0.93, -3.16, 3.6, 0.69, 0.04, 0, { cast: false });
  box(G, mat('#b9c2c9'), -1.55, 0.89, -3.05, 0.6, 0.05, 0.42);
  add(G, new THREE.CylinderGeometry(0.02, 0.02, 0.32, 10), mat('#aeb6bd'), -1.25, 1.07, -3.06);
  add(G, new THREE.CylinderGeometry(0.02, 0.02, 0.18, 10), mat('#aeb6bd'), -1.25, 1.22, -2.98, { rx: Math.PI / 2 });
  box(G, mat('#2f2b33'), -3.35, 0.93, -3.1, 0.42, 0.52, 0.38);
  box(G, mat('#d64545'), -3.33, 1.33, -2.68, 0.38, 0.08, 0.04, 0, { cast: false });
  add(G, new THREE.CylinderGeometry(0.11, 0.1, 0.18, 18), mat('#e9eef2'), -3.14, 1.54, -2.93);
  add(G, new THREE.SphereGeometry(0.16, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#4f8fd6'), -2.35, 1.09, -2.95, { rx: Math.PI });
  for (const [dx, c] of [[-0.06, '#e8483f'], [0.06, '#f2c14e'], [0, '#7cc36a']]) add(G, new THREE.SphereGeometry(0.06, 14, 10), mat(c), -2.35 + dx, 1.0 + (dx ? 0 : 0.06), -2.95);
  // fridge + sign-up sheet (4 cm off the door) + two magnets (4 cm off the sheet)
  box(G, mat('#dfe4e8'), 0.2, 0, -3.2, 0.85, 1.95, 0.72);
  box(G, mat('#a9b2b9'), 0.95, 0.95, -2.48, 0.04, 0.6, 0.04);
  box(G, mat('#a9b2b9'), 0.95, 1.6, -2.48, 0.04, 0.3, 0.04);
  add(G, new THREE.PlaneGeometry(0.36, 0.48), mat('#ffffff', sheet), 0.55, 1.38, -2.44, { cast: false });
  for (const x of [0.43, 0.67]) box(G, mat(x < 0.5 ? '#e8483f' : '#4f8fd6'), x - 0.03, 1.56, -2.44, 0.06, 0.06, 0.04, 0, { cast: false });
  box(G, mat('#e8ecef'), -5.1, 0, -3.05, 0.42, 1.0, 0.42);
  add(G, new THREE.CylinderGeometry(0.17, 0.17, 0.42, 20), mat('#8fd0f2', null, { transparent: true, opacity: 0.85 }), -4.89, 1.24, -2.84);
  add(G, new THREE.CylinderGeometry(0.22, 0.18, 0.4, 16), mat('#c4673f'), -6.4, 0.2, -2.6);
  for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.2, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -6.4 + 0.18 * Math.cos(i * 0.9), 0.6 + 0.12 * (i % 3), -2.6 + 0.18 * Math.sin(i * 0.9));
  // window, clock, banner, posters (all ≥3 cm in front of the wall face at z -3.2)
  box(G, mat('#f4f1ea'), 2.0, 0.9, -3.24, 2.6, 1.6, 0.08, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(2.4, 1.4), flat('#ffffff', P.cityDay()), 3.3, 1.7, -3.12, { cast: false, recv: false });
  box(G, mat('#f4f1ea'), 3.27, 0.9, -3.16, 0.06, 1.6, 0.06, 0, { cast: false });
  box(G, mat('#f4f1ea'), 2.0, 1.67, -3.16, 2.6, 0.06, 0.06, 0, { cast: false });
  add(G, new THREE.CircleGeometry(0.21, 40), flat('#ffffff', P.clockFace(11, 40)), 1.45, 2.3, -3.15, { cast: false, recv: false });
  add(G, new THREE.TorusGeometry(0.21, 0.025, 8, 40), mat('#2a2230'), 1.45, 2.3, -3.15);
  BANNER = add(G, new THREE.PlaneGeometry(1.3, 0.325), flat('#ffffff', banner), -0.25, 2.48, -3.15, { cast: false, recv: false });
  add(G, new THREE.PlaneGeometry(0.55, 0.73), mat('#ffffff', P.poster('#4f8fd6', '#2a9d8f', '#f2c14e')), -5.6, 1.75, -3.15, { cast: false });
  // island = potluck table
  box(G, mat('#ffffff', P.cabinet('#4f8fd6')), -0.85, 0.05, -0.38, 1.7, 0.83, 0.76);
  box(G, mat('#2f3448'), -0.8, 0, -0.33, 1.6, 0.06, 0.66);
  box(G, mat('#ffffff', P.wood('#e7c79a', '#7a5532', 'island')), -0.95, 0.87, -0.46, 1.9, 0.05, 0.92, 0.8);
  // desks on the camera side
  const deskTop = mat('#ffffff', P.wood('#f0dcc0', '#8a6a45', 'desk')), leg = mat('#4a4f5c');
  for (const [dx, dz] of [[-3.6, 2.6], [3.6, 2.6]]) {
    box(G, deskTop, dx - 0.75, 0.72, dz - 0.38, 1.5, 0.04, 0.76);
    for (const sx of [-0.7, 0.66]) box(G, leg, dx + sx, 0, dz - 0.33, 0.04, 0.72, 0.66);
    box(G, mat('#e9e4d8'), dx - 0.72, 0.3, dz - 0.36, 1.44, 0.42, 0.02);
    box(G, mat('#2b2e36'), dx + 0.23, 0.92, dz + 0.02, 0.54, 0.34, 0.03);
    box(G, mat('#2b2e36'), dx + 0.47, 0.76, dz, 0.06, 0.18, 0.06);
    add(G, new THREE.PlaneGeometry(0.5, 0.3), flat('#ffffff', P.monitorScreen()), dx + 0.5, 1.09, dz + 0.07, { cast: false, recv: false });
    box(G, mat('#2f3448'), dx - 0.25, 0.45, dz + 0.42, 0.5, 0.08, 0.48);
    box(G, mat('#2f3448'), dx - 0.25, 0.53, dz + 0.86, 0.5, 0.55, 0.06);
  }
  box(G, mat('#ffffff', P.carpet('#9fb4c7')), -4, 0, 1.9, 8, 0.006, 3.6, 2, { cast: false });
}

// ---------------- potluck food on the island (top y 0.92) ----------------
office.add(FOOD);
const bowlGeo = new THREE.SphereGeometry(0.12, 22, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
const chipCols = ['#f2c14e', '#f7d36a', '#e9a23b'];
const bowlCols = ['#e8483f', '#4f8fd6', '#56a85e', '#f06ea9', '#f2a02c', '#c39be0'];
export const CHIPB = [[-0.72, 0.22], [-0.42, 0.22], [-0.12, 0.22], [-0.72, -0.2], [-0.42, -0.2], [-0.12, -0.2]];
CHIPB.forEach(([x, z], i) => {
  add(FOOD, bowlGeo, mat(bowlCols[i], null, { side: THREE.DoubleSide }), x, 1.04, z);
  for (let k = 0; k < 9; k++) { const a = k * 2.4 + i, r = 0.02 + 0.03 * (k % 3);
    const c = add(FOOD, new THREE.SphereGeometry(0.045, 10, 6), mat(chipCols[(k + i) % 3]), x + r * Math.cos(a), 1.035 + 0.015 * (k % 3), z + r * Math.sin(a), { rx: 0.5 * Math.sin(k), rz: 0.6 * Math.cos(k) });
    c.scale.set(1, 0.28, 0.8); }
});
export const KIMB = [0.36, 0.06], JAR = [0.68, -0.2];
add(FOOD, bowlGeo, mat('#ffffff', null, { side: THREE.DoubleSide }), KIMB[0], 1.04, KIMB[1]);
function kimchiMound(G, x, y, z, s = 1) {
  for (let k = 0; k < 11; k++) { const a = k * 2.1, r = (0.015 + 0.03 * (k % 3)) * s;
    const c = add(G, new THREE.SphereGeometry(0.04 * s, 10, 6), mat(k % 4 === 0 ? '#7cc36a' : k % 2 ? '#e2553a' : '#f07a4a'), x + r * Math.cos(a), y + 0.012 * s * (k % 3), z + r * Math.sin(a), { rx: 0.4 * k, rz: 0.3 * k });
    c.scale.set(1.2, 0.45, 0.7); }
}
kimchiMound(FOOD, KIMB[0], 1.035, KIMB[1], 1.2);
add(FOOD, new THREE.CylinderGeometry(0.075, 0.075, 0.2, 20), mat('#e2553a'), JAR[0], 1.02, JAR[1]);
add(FOOD, new THREE.CylinderGeometry(0.078, 0.078, 0.07, 20), mat('#fff1d6'), JAR[0], 1.02, JAR[1]);
add(FOOD, new THREE.CylinderGeometry(0.08, 0.08, 0.035, 20), mat('#f4f1ea'), JAR[0], 1.135, JAR[1]);
add(FOOD, new THREE.CylinderGeometry(0.008, 0.008, 0.2, 8), mat('#c0c4cc'), KIMB[0] + 0.08, 1.1, KIMB[1] - 0.02, { rz: -0.9 });
// Dale's two empty paper plates
export const STACKP = [0.12, -0.28];
for (let i = 0; i < 2; i++) STACK.push(add(office, new THREE.CylinderGeometry(0.12, 0.1, 0.012, 24), mat('#ffffff'), STACKP[0], 0.928 + i * 0.016, STACKP[1]));
// Dale's held plate (positioned per frame at his hand) with a kimchi heap
office.add(HELD);
add(HELD, new THREE.CylinderGeometry(0.13, 0.11, 0.014, 24), mat('#ffffff'), 0, 0, 0);
kimchiMound(HELD, 0, 0.014, 0, 1.0);

// Phil's lunch: a green smoothie bottle standing on the island (top y 0.92)
export const JUICE = [0.62, 0.92, -0.05];
const JUICEG = new THREE.Group(); office.add(JUICEG); JUICEG.position.set(...JUICE); JUICEG.rotation.y = Math.PI / 2;
add(JUICEG, new THREE.CylinderGeometry(0.055, 0.055, 0.2, 20), mat('#5fb84a'), 0, 0.1, 0);
add(JUICEG, new THREE.CylinderGeometry(0.057, 0.057, 0.08, 20), mat('#ffffff', ctex('greenLabel', 256, 64, (g, w, h) => { g.fillStyle = '#fff6d6'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f7a3a'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('GREEN', w / 4, h / 2); g.fillText('GREEN', w * 3 / 4, h / 2); })), 0, 0.11, 0);
add(JUICEG, new THREE.CylinderGeometry(0.03, 0.05, 0.05, 20), mat('#5fb84a'), 0, 0.225, 0);
add(JUICEG, new THREE.CylinderGeometry(0.032, 0.032, 0.035, 16), mat('#f4f1ea'), 0, 0.265, 0);
export const SETS = {
  office: { group: office, light: { dir: [-0.45, 0.85, 0.5], tgt: [0, 0, -0.5], lit: [1.42, 1.38, 1.3], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#cfe6d6', sat: 1.06, tint: '#ffffff' } },
};
export function setWorld(st) {
  FOOD.visible = !!st.food; BANNER.visible = !st.noBanner;
  STACK.forEach((m) => { m.visible = !!st.stack; });
  HELD.visible = !!st.plate; JUICEG.visible = !!st.juice;
  if (st.plate) { HELD.position.set(...st.plate); HELD.rotation.set(0.35, 0, 0); }
}
