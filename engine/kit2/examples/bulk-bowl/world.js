// The Bulk Bowl — school/work cafeteria at x 0 (serving counter, menu board, bunting, long table with Deon's tray + side salad,
// background table), broadcast booth at x 100 (desk with THE BULK BOWL panel, two mics, window onto the cafeteria).
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import { label } from './sets.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 20), mat(c), x, y + h / 2, z, o);
const sph = (G, r, c, x, y, z) => add(G, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);

// ---------------- CAFETERIA (x 0) ----------------
const F = new THREE.Group(); scene.add(F);
box(F, mat('#ffffff', P.tiles('#f4ecd8', '#d9c9a8', 4)), -6, -0.1, -3.4, 12, 0.1, 10, 2.4, { cast: false });
box(F, mat('#ffffff', P.plaster('#f6d8a8', 'cafw')), -6, 0, -3.6, 12, 3, 0.2, 2.5, { cast: false });
box(F, mat('#ffffff', P.plaster('#efc98f', 'cafw2')), -6.2, 0, -3.6, 0.2, 3, 10, 2.5, { cast: false });
box(F, mat('#ffffff', P.plaster('#efc98f', 'cafw2')), 6, 0, -3.6, 0.2, 3, 10, 2.5, { cast: false });
box(F, mat('#2a9d8f'), -6, 0, -3.4, 12, 0.9, 0.04, 0, { cast: false }); // wainscot band, 4 cm proud of the wall
// serving counter + sneeze guard, trays of food
box(F, mat('#ffffff', P.cabinet('#4f8fd6')), -2.2, 0, -2.7, 3.6, 0.88, 0.62);
box(F, mat('#c9ccd2'), -2.25, 0.88, -2.74, 3.7, 0.04, 0.7);
for (const x of [-2.15, -0.7, 0.75]) box(F, mat('#c9ccd2'), x, 0.92, -2.66, 0.03, 0.5, 0.03);
box(F, mat('#c9ccd2'), -2.15, 1.42, -2.66, 2.93, 0.03, 0.03);
const FOOD = ['#e9a23b', '#d64545', '#7cc36a', '#f2c14e'];
for (let i = 0; i < 4; i++) { const x = -2.0 + i * 0.7;
  box(F, mat('#8d949c'), x, 0.92, -2.62, 0.6, 0.04, 0.46);
  for (let j = 0; j < 7; j++) sph(F, 0.05, FOOD[i], x + 0.1 + (j % 4) * 0.13, 0.98, -2.5 + Math.floor(j / 4) * 0.18); }
for (let i = 0; i < 5; i++) box(F, mat(i % 2 ? '#c4673f' : '#d9824f'), 0.85, 0.92 + i * 0.025, -2.6, 0.4, 0.02, 0.3);
// CAFETERIA sign + menu board (planes 4 cm off the wall)
add(F, new THREE.PlaneGeometry(1.2, 0.3), flat('#ffffff', label('CAFETERIA', '#e8833a', '#ffffff', 512, 128, 72)), 0.6, 2.25, -3.36, { cast: false, recv: false });
const menu = ctex('cafmenu2', 256, 340, (g, w, h) => { g.fillStyle = '#2b2e36'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('TODAY', w / 2, 46);
  g.font = 'bold 26px sans-serif'; g.fillStyle = '#ffffff'; ['PASTA', 'TACOS', 'SOUP', 'SALAD', 'FRUIT'].forEach((t, i) => g.fillText(t, w / 2, 100 + i * 50));
  g.strokeStyle = '#c9ccd2'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); });
add(F, new THREE.PlaneGeometry(0.62, 0.82), flat('#ffffff', menu), -2.7, 1.9, -3.36, { cast: false, recv: false });
// pennant bunting across the back wall (6+ cm off the wall)
for (let i = 0; i < 10; i++) { const x = -4.95 + i * 1.1; add(F, new THREE.ConeGeometry(0.12, 0.26, 3), mat(['#e8483f', '#f2c14e', '#4f8fd6'][i % 3]), x, 2.6, -3.18, { rz: Math.PI, cast: false }); }
add(F, new THREE.CylinderGeometry(0.008, 0.008, 11.6, 6), mat('#2b2e36'), 0, 2.74, -3.18, { rz: Math.PI / 2, cast: false });
// long tables (top 0.77) with three chairs behind (seat 0.51, front edge cz - 0.66)
const tw = mat('#ffffff', P.wood('#d9b28a', '#7a5532', 'ctable'));
function longTable(G, cx, cz) {
  box(G, tw, cx - 1.2, 0.72, cz - 0.5, 2.4, 0.05, 1.0, 0.8);
  for (const [x, z] of [[-1.12, -0.43], [1.06, -0.43], [-1.12, 0.37], [1.06, 0.37]]) box(G, mat('#5b616b'), cx + x, 0, cz + z, 0.06, 0.72, 0.06);
  for (const x of [-0.7, 0, 0.7]) { box(G, mat('#4f8fd6'), cx + x - 0.22, 0.45, cz - 1.1, 0.44, 0.06, 0.44); box(G, mat('#4f8fd6'), cx + x - 0.22, 0.45, cz - 1.14, 0.44, 0.55, 0.05);
    for (const [a, b] of [[-0.2, -1.08], [0.16, -1.08], [-0.2, -0.72], [0.16, -0.72]]) box(G, mat('#5b616b'), cx + x + a, 0, cz + b, 0.04, 0.45, 0.04); }
}
longTable(F, 0, 0);
longTable(F, -2.6, -0.9);
// background table: two lunch trays
for (const x of [-2.6, -1.9]) { box(F, mat('#4f8fd6'), x - 0.2, 0.77, -1.2, 0.4, 0.02, 0.3); sph(F, 0.06, '#e9a23b', x, 0.83, -1.05); }
// Deon's tray: orange tray, sad side salad (small bowl, three bits), water cup
const TRAY = new THREE.Group(); F.add(TRAY); TRAY.position.set(0, 0.77, -0.15);
box(TRAY, mat('#e8833a'), -0.26, 0, -0.17, 0.52, 0.02, 0.34);
const salad = new THREE.Group(); TRAY.add(salad); salad.position.set(-0.08, 0.02, 0);
add(salad, new THREE.SphereGeometry(0.075, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#ffffff'), 0, 0.075, 0);
for (const [a, b, c] of [[-0.025, 0.01, '#7cc36a'], [0.025, -0.01, '#56a85e'], [0.0, 0.02, '#e8483f']]) sph(salad, 0.026, c, a, 0.08, b);
cyl(TRAY, 0.035, 0.03, 0.1, '#dff3f7', 0.17, 0.02, 0.05);
// wrappers on the tray after the touchdown
const WR = new THREE.Group(); TRAY.add(WR);
box(WR, mat('#3b3f52'), 0.0, 0.02, -0.12, 0.16, 0.012, 0.06, 0, { ry: 0.3 });
box(WR, mat('#d9a05a'), 0.04, 0.02, 0.0, 0.12, 0.012, 0.1, 0, { ry: -0.4 });
export const SALAD = [-0.08, 0.86, -0.15];
const cafL = { dir: [-0.4, 0.85, 0.55], tgt: [0, 0, -1.5], lit: [1.42, 1.38, 1.32], shade: [0.64, 0.62, 0.8], lift: [0.035, 0.03, 0.05], bg: '#f6d8a8', sat: 1.08, tint: '#ffffff' };
const cafe = { group: F, light: cafL };

// ---------------- BROADCAST BOOTH (x 100) ----------------
const B = new THREE.Group(); B.position.set(100, 0, 0); scene.add(B);
box(B, mat('#ffffff', P.carpet('#3b3f52')), -4, -0.1, -3.4, 8, 0.1, 7, 1.5, { cast: false });
box(B, mat('#ffffff', P.plaster('#2f3f6b', 'boothw')), -4, 0, -3.6, 8, 3, 0.2, 2.5, { cast: false });
box(B, mat('#ffffff', P.plaster('#283660', 'boothw2')), -4.2, 0, -3.6, 0.2, 3, 7, 2.5, { cast: false });
box(B, mat('#ffffff', P.plaster('#283660', 'boothw2')), 4, 0, -3.6, 0.2, 3, 7, 2.5, { cast: false });
// window onto the cafeteria: painted view plane 6 cm in front of the wall, frame bars 4 cm in front of the view
const view = ctex('boothview', 512, 256, (g, w, h) => { g.fillStyle = '#f6d8a8'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a9d8f'; g.fillRect(0, h * 0.62, w, h * 0.08);
  g.fillStyle = '#f4ecd8'; g.fillRect(0, h * 0.7, w, h * 0.3); g.fillStyle = '#e8833a'; g.fillRect(w * 0.38, h * 0.2, w * 0.24, h * 0.1);
  for (let i = 0; i < 4; i++) { g.fillStyle = '#d9b28a'; g.fillRect(40 + i * 120, h * 0.74, 90, 14); g.fillStyle = ['#4f8fd6', '#e8483f', '#7cc36a', '#f2c14e'][i]; g.beginPath(); g.arc(85 + i * 120, h * 0.66, 13, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, 0, w, h); });
add(B, new THREE.PlaneGeometry(3.4, 1.4), flat('#ffffff', view), 0, 1.85, -3.34, { cast: false, recv: false });
for (const [x, y, w, h] of [[-1.75, 1.1, 0.08, 1.5], [1.67, 1.1, 0.08, 1.5], [-1.75, 1.1, 3.5, 0.08], [-1.75, 2.52, 3.5, 0.08], [-0.04, 1.1, 0.08, 1.5]]) box(B, mat('#c9ccd2'), x, y, -3.3, w, h, 0.06, 0, { cast: false });
// desk (top 0.81) with THE BULK BOWL panel 4 cm in front of its face; chairs behind (seat 0.51, front edge z -0.96)
box(B, mat('#ffffff', P.wood('#3b3f52', '#22252b', 'bdesk')), -1.3, 0, -0.6, 2.6, 0.77, 0.6);
box(B, mat('#e8833a'), -1.32, 0.77, -0.62, 2.64, 0.04, 0.64);
box(B, mat('#e8483f'), -1.3, 0.3, 0.0, 2.6, 0.08, 0.04, 0, { cast: false }); // accent stripe 4 cm proud of the desk front
for (const x of [-0.42, 0.42]) { box(B, mat('#2b2e36'), x - 0.22, 0.45, -1.4, 0.44, 0.06, 0.44); box(B, mat('#2b2e36'), x - 0.22, 0.45, -1.44, 0.44, 0.7, 0.05);
  cyl(B, 0.03, 0.03, 0.45, '#5b616b', x, 0, -1.18);
  const mx = x + (x < 0 ? 0.2 : -0.2);
  cyl(B, 0.05, 0.06, 0.02, '#2b2e36', mx, 0.81, -0.2); cyl(B, 0.008, 0.008, 0.22, '#5b616b', mx, 0.83, -0.2); sph(B, 0.04, '#3b3f52', mx, 1.08, -0.2); }
box(B, mat('#ffffff'), -0.15, 0.81, -0.35, 0.3, 0.008, 0.2, 0, { ry: 0.2 });
cyl(B, 0.04, 0.04, 0.09, '#f2c14e', 0.12, 0.81, -0.45);
box(B, mat('#c9ccd2'), -1.6, 2.85, -1.2, 3.2, 0.06, 0.2);
const boothL = { dir: [-0.3, 0.85, 0.6], tgt: [0, 0, -1.2], lit: [1.36, 1.3, 1.24], shade: [0.5, 0.52, 0.76], lift: [0.03, 0.03, 0.06], bg: '#2f3f6b', sat: 1.06, tint: '#ffffff' };
const booth = { group: B, light: boothL };
export const SETS = { cafe, booth };
export function setWorld(st) {
  salad.visible = !st.noSalad;
  WR.visible = !!st.wrappers;
}
