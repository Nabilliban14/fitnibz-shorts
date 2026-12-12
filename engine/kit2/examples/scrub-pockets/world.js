// Bulking on a Twelve-Hour Shift — clinic / nurses' station at x 0 (wall clock with live hands, IV pole, pillow),
// hospital cafeteria at x 100 (counter of empty steam trays, SOLD OUT tags, one last banana, CAFETERIA sign).
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import { makeClinic, label } from './sets.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const clinic = makeClinic(0);
const C = clinic.group;
// wall clock (face 4 cm off the wall, hands 3 / 4.5 cm in front of the face)
const faceTex = ctex('clkface', 256, 256, (g) => {
  g.fillStyle = '#fffdf6'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#2a2230'; g.lineWidth = 14; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.lineWidth = i % 3 ? 4 : 9; g.beginPath(); g.moveTo(128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); g.lineTo(128 + Math.sin(a) * 108, 128 - Math.cos(a) * 108); g.stroke(); }
});
const CK = [1.45, 2.25, -3.36];
add(C, new THREE.CircleGeometry(0.24, 40), flat('#ffffff', faceTex), CK[0], CK[1], CK[2], { cast: false, recv: false });
const hourH = new THREE.Group(), minH = new THREE.Group(); hourH.position.set(CK[0], CK[1], CK[2] + 0.03); minH.position.set(CK[0], CK[1], CK[2] + 0.045); C.add(hourH); C.add(minH);
add(hourH, new THREE.BoxGeometry(0.028, 0.12, 0.008), mat('#2a2230'), 0, 0.05, 0, { cast: false });
add(minH, new THREE.BoxGeometry(0.018, 0.18, 0.008), mat('#2a2230'), 0, 0.08, 0, { cast: false });
add(C, new THREE.CylinderGeometry(0.018, 0.018, 0.02, 12), mat('#d64545'), CK[0], CK[1], CK[2] + 0.06, { rx: Math.PI / 2, cast: false });
// IV pole beside the exam table
add(C, new THREE.CylinderGeometry(0.015, 0.015, 1.9, 10), mat('#c9ccd2'), -2.75, 0.95, -2.55);
add(C, new THREE.CylinderGeometry(0.2, 0.2, 0.03, 16), mat('#8d949c'), -2.75, 0.015, -2.55);
add(C, new THREE.BoxGeometry(0.14, 0.22, 0.05), mat('#dff3f7'), -2.75, 1.72, -2.55);
// second patient chair in front of the desk (same build as the set's chair)
box(C, mat('#e08a4f'), 1.18, 0.45, -1.0, 0.44, 0.06, 0.44); box(C, mat('#e08a4f'), 1.18, 0.45, -1.04, 0.44, 0.5, 0.05);
// pillow on the exam table
box(C, mat('#ffffff'), -2.35, 0.82, -2.95, 0.4, 0.09, 0.55);

// ---------------- CAFETERIA (x 100) ----------------
const F = new THREE.Group(); F.position.set(100, 0, 0); scene.add(F);
box(F, mat('#ffffff', P.tiles('#f4ecd8', '#d9c9a8', 4)), -6, -0.1, -3.4, 12, 0.1, 9, 2.4, { cast: false });
box(F, mat('#ffffff', P.plaster('#f6d8a8', 'cafw')), -6, 0, -3.6, 12, 3, 0.2, 2.5, { cast: false });
box(F, mat('#ffffff', P.plaster('#efc98f', 'cafw2')), -6.2, 0, -3.6, 0.2, 3, 9, 2.5, { cast: false });
box(F, mat('#ffffff', P.plaster('#efc98f', 'cafw2')), 6, 0, -3.6, 0.2, 3, 9, 2.5, { cast: false });
box(F, mat('#e08a4f'), -6, 0, -3.4, 12, 0.9, 0.04, 0, { cast: false });
// serving counter + sneeze-guard frame
box(F, mat('#ffffff', P.cabinet('#4f8fd6')), -2.2, 0, -2.7, 3.6, 0.88, 0.62);
box(F, mat('#c9ccd2'), -2.25, 0.88, -2.74, 3.7, 0.04, 0.7);
for (const x of [-2.15, -0.7, 0.75]) box(F, mat('#c9ccd2'), x, 0.92, -2.66, 0.03, 0.5, 0.03);
box(F, mat('#c9ccd2'), -2.15, 1.42, -2.66, 2.93, 0.03, 0.03);
// four empty steam trays; SOLD OUT tags on the counter front lip (4 cm in front of it)
const sold = flat('#ffffff', label('SOLD OUT', '#e8483f', '#ffffff', 256, 96, 44));
for (let i = 0; i < 4; i++) { const x = -2.0 + i * 0.7;
  box(F, mat('#8d949c'), x, 0.92, -2.62, 0.6, 0.04, 0.46);
  box(F, mat('#5b616b'), x + 0.04, 0.96, -2.58, 0.52, 0.03, 0.38);
  if (i < 2) add(F, new THREE.PlaneGeometry(0.34, 0.13), sold, x + 0.3, 0.8, -2.04, { cast: false, recv: false }); }
// the last banana (curved, tapered, brown tips) on tray 3
const bc = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.1, 0.035, 0), new THREE.Vector3(-0.04, 0.0, 0.01), new THREE.Vector3(0.04, 0.0, 0), new THREE.Vector3(0.1, 0.035, -0.01)]);
add(F, new THREE.TubeGeometry(bc, 16, 0.024, 8), mat('#ffd84a'), -0.3, 1.02, -2.38);
for (const t of [0, 1]) { const p = bc.getPoint(t); add(F, new THREE.SphereGeometry(0.016, 8, 6), mat('#6b4a24'), -0.3 + p.x, 1.02 + p.y, -2.38 + p.z); }
export const BANANA = [99.7, 1.04, -2.38];
// CAFETERIA sign (4 cm off the wall) + menu board with crossed-out lines
add(F, new THREE.PlaneGeometry(1.2, 0.3), flat('#ffffff', label('CAFETERIA', '#2a9d8f', '#ffffff', 512, 128, 72)), 0.6, 2.25, -3.36, { cast: false, recv: false });
const menu = ctex('cafmenu', 256, 340, (g, w, h) => { g.fillStyle = '#2b2e36'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('TODAY', w / 2, 46);
  g.font = 'bold 26px sans-serif'; ['SOUP', 'PASTA', 'SALAD', 'WRAPS', 'FRUIT'].forEach((t, i) => { const y = 100 + i * 50; g.fillStyle = '#ffffff'; g.fillText(t, w / 2, y); if (i !== 4) { g.strokeStyle = '#e8483f'; g.lineWidth = 6; g.beginPath(); g.moveTo(50, y - 9); g.lineTo(w - 50, y - 9); g.stroke(); } });
  g.strokeStyle = '#c9ccd2'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); });
add(F, new THREE.PlaneGeometry(0.62, 0.82), flat('#ffffff', menu), -2.7, 1.9, -3.36, { cast: false, recv: false });
// tray stack on the counter end
for (let i = 0; i < 5; i++) box(F, mat(i % 2 ? '#c4673f' : '#d9824f'), 0.85, 0.92 + i * 0.025, -2.6, 0.4, 0.02, 0.3);
const cafL = { dir: [-0.4, 0.85, 0.55], tgt: [0, 0, -1.5], lit: [1.42, 1.38, 1.32], shade: [0.64, 0.62, 0.8], lift: [0.035, 0.03, 0.05], bg: '#f6d8a8', sat: 1.06, tint: '#ffffff' };
const cafe = { group: F, light: cafL };
export const SETS = { clinic, cafe };
const plateP = C.children.find((m) => Math.abs(m.position.x + 0.15) < 0.01 && Math.abs(m.position.y - 1.95) < 0.01);
export function setWorld(st) {
  if (plateP) plateP.visible = !st.hidePoster;
  const hrs = st.clock ?? 3.08;
  hourH.rotation.z = -(hrs % 12) / 12 * Math.PI * 2; minH.rotation.z = -(hrs % 1) * Math.PI * 2;
}
