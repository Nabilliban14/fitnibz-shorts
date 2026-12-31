// Teacher Uncrustables (Jan 1, bulking, Type B) — second-grade classroom at lunch (daylight). Adapted from the grandpa-secret
// classroom (walls, chalkboard with doodles, bulletin board), rebuilt for lunchtime:
// back wall face z -3.4, side walls x -4.2 / 4.2. Kids' desk pod (two desks pushed together) x -1.25..0.6, z -2.05..-1.45, top 0.58,
// three 14-inch (0.36 m) chairs behind it (front edges z -2.1) at x -0.9, -0.3, 0.3 (kids face +z); Caleb's chair at the pod's
// right end (x 1.05, front edge z -1.78, faces +z). Growth chart on the back wall (x 2.3..2.62, bands every 0.25 m, ticks, no digits),
// window far right, teacher's desk back left, wall clock (11:50). Lunch boxes + juice boxes on the pod. No lettering anywhere.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 20), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
// shell
box(G, mat('#ffffff', P.wood('#c9955f', '#6b4423', 'clfloor')), -4.4, -0.1, -3.4, 8.8, 0.1, 9, 1.2, { cast: false });
box(G, mat('#ffffff', P.plaster('#cfe6d2', 'clwall')), -4.4, 0, -3.6, 8.8, 3.2, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#bcd9c1', 'clwall2')), -4.4, 0, -3.6, 0.2, 3.2, 9, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#bcd9c1', 'clwall2')), 4.2, 0, -3.6, 0.2, 3.2, 9, 2.5, { cast: false });
box(G, mat('#f6f3ec'), -4.4, 3.2, -3.6, 8.8, 0.1, 9, 0, { cast: false });
box(G, mat('#7a5532'), -4.2, 0, -3.4, 8.4, 0.12, 0.04, 0, { cast: false }); // baseboard (4 cm proud)
// chalkboard (no lettering): an apple, a smiley sun, a star, lines
const chalk = ctex('ucChalk', 1024, 512, (g, w, h) => {
  g.fillStyle = '#2f5d4a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,255,255,${0.02 + 0.03 * ((i * 37) % 7) / 7})`; g.beginPath(); g.ellipse((i * 173) % w, (i * 97) % h, 80, 30, 0.3, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(245,245,235,0.85)'; g.lineWidth = 9; g.lineCap = 'round';
  g.beginPath(); g.arc(250, 230, 80, 0.15, Math.PI * 2 - 0.15); g.stroke(); g.beginPath(); g.moveTo(250, 150); g.lineTo(262, 100); g.stroke(); g.beginPath(); g.ellipse(295, 118, 30, 14, -0.4, 0, 7); g.stroke();
  g.beginPath(); g.arc(560, 200, 60, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(560 + Math.cos(a) * 80, 200 + Math.sin(a) * 80); g.lineTo(560 + Math.cos(a) * 110, 200 + Math.sin(a) * 110); g.stroke(); }
  g.beginPath(); g.arc(540, 190, 6, 0, 7); g.arc(580, 190, 6, 0, 7); g.stroke(); g.beginPath(); g.arc(560, 205, 26, 0.3, Math.PI - 0.3); g.stroke();
  g.beginPath(); for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 34 : 80; const x = 840 + r * Math.cos(a), y = 220 + r * Math.sin(a); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.lineWidth = 6; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(140, 380 + i * 40); g.lineTo(560 - i * 90, 380 + i * 40); g.stroke(); }
  g.fillStyle = 'rgba(245,245,235,0.6)'; g.fillRect(860, 470, 70, 16);
});
box(G, mat('#8a5a32'), -1.7, 0.95, -3.4, 3.4, 1.5, 0.04, 0, { cast: false });
add(G, new THREE.PlaneGeometry(3.2, 1.3), flat('#ffffff', chalk), 0, 1.7, -3.32, { cast: false, recv: false });
box(G, mat('#8a5a32'), -1.7, 0.95, -3.36, 3.4, 0.05, 0.12, 0, {}); // chalk tray
// bulletin board with coloured papers (left)
box(G, mat('#c98a4a'), -3.9, 1.0, -3.4, 1.8, 1.2, 0.04, 0, { cast: false });
for (let i = 0; i < 6; i++) box(G, mat(['#ffd84a', '#f06ea9', '#4f8fd6', '#ffffff', '#7cc36a', '#f2a02c'][i]), -3.75 + (i % 3) * 0.55, 1.15 + Math.floor(i / 3) * 0.5, -3.32, 0.4, 0.38, 0.02, 0, { cast: false });
// growth chart (no digits): white strip with rainbow bands every 0.25 m and tick marks, 4 cm proud of the wall
export const CHART = { x0: 2.3, x1: 2.62, top: 2.1 };
const chartT = ctex('ucChart', 128, 1024, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  const cols = ['#e8483f', '#f2a02c', '#f2c14e', '#7cc36a', '#4f8fd6', '#8a4fd6', '#f06ea9', '#2bb3a3'];
  for (let i = 0; i < 8; i++) { g.fillStyle = cols[i]; g.fillRect(0, h - (i + 1) * h / 8, 22, h / 8); }
  g.fillStyle = '#2a1630'; for (let i = 0; i <= 16; i++) { const y = h - i * h / 16; g.fillRect(22, y - 4, i % 2 === 0 ? 74 : 44, 8); }
  g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
});
box(G, mat('#e7dcc6'), CHART.x0 - 0.02, 0.06, -3.4, CHART.x1 - CHART.x0 + 0.04, CHART.top + 0.02, 0.03, 0, { cast: false });
add(G, new THREE.PlaneGeometry(CHART.x1 - CHART.x0, CHART.top - 0.08), flat('#ffffff', chartT), (CHART.x0 + CHART.x1) / 2, 0.08 + (CHART.top - 0.08) / 2, -3.33, { cast: false, recv: false });
// window (far right)
box(G, mat('#ffffff'), 3.0, 1.0, -3.4, 1.0, 1.4, 0.04, 0, { cast: false });
add(G, new THREE.PlaneGeometry(0.9, 1.3), flat('#ffffff', P.cityDay()), 3.5, 1.7, -3.32, { cast: false, recv: false });
box(G, mat('#ffffff'), 3.47, 1.0, -3.29, 0.06, 1.4, 0.04, 0, { cast: false });
// wall clock (above the bulletin board)
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.04, 32), mat('#2a1630'), -3.0, 2.55, -3.38, { rx: Math.PI / 2 });
add(G, new THREE.CircleGeometry(0.18, 32), flat('#ffffff', P.clockFace(11, 50)), -3.0, 2.55, -3.33, { cast: false, recv: false });
// teacher's desk (back left)
const dw = mat('#ffffff', P.wood('#b07a4a', '#5a3b22', 'ucdesk'));
box(G, dw, -3.4, 0.71, -2.95, 1.3, 0.05, 0.65, 0.8);
box(G, mat('#8a5a32'), -3.37, 0, -2.36, 1.24, 0.71, 0.04);
add(G, new THREE.SphereGeometry(0.05, 16, 10), mat('#e8483f'), -2.4, 0.76 + 0.045, -2.6);
for (let i = 0; i < 4; i++) box(G, mat(['#ffffff', '#fff6dc', '#ffffff', '#f4f1ea'][i]), -3.1 + 0.01 * (i % 2), 0.76 + i * 0.012, -2.8, 0.24, 0.012, 0.3, 0, {});
// cubbies along the left wall-front (low shelf with backpacks)
for (let i = 0; i < 4; i++) { const x = -4.15, z = -2.6 + i * 0.5; box(G, mat('#d9b28a'), x, 0, z, 0.4, 0.9, 0.46); sph(['#e8483f', '#4f8fd6', '#7cc36a', '#f2c14e'][i], x + 0.2, 0.62, z + 0.23); }
function sph(c, x, y, z) { add(G, new THREE.SphereGeometry(0.15, 14, 10), mat(c), x, y, z); }
// ---- kids' desk pod + 14-inch chairs ----
export const POD = { x0: -1.25, x1: 0.6, z0: -2.05, z1: -1.45, top: 0.58 };
{ const tw = mat('#ffffff', P.wood('#e9cfa2', '#b8915a', 'ucpod'));
  box(G, tw, POD.x0, POD.top - 0.035, POD.z0, POD.x1 - POD.x0, 0.035, POD.z1 - POD.z0, 0.8);
  box(G, mat('#d9c08e'), (POD.x0 + POD.x1) / 2 - 0.005, POD.top, POD.z0, 0.01, 0.002, POD.z1 - POD.z0, 0, { cast: false }); // seam between the two desks (2 mm proud)
  for (const [x, z] of [[POD.x0 + 0.03, POD.z0 + 0.03], [POD.x1 - 0.07, POD.z0 + 0.03], [POD.x0 + 0.03, POD.z1 - 0.07], [POD.x1 - 0.07, POD.z1 - 0.07], [(POD.x0 + POD.x1) / 2 - 0.02, POD.z0 + 0.03], [(POD.x0 + POD.x1) / 2 - 0.02, POD.z1 - 0.07]])
    box(G, mat('#5b6270'), x, 0, z, 0.04, POD.top - 0.035, 0.04);
  box(G, mat('#5b6270'), POD.x0 + 0.05, POD.top - 0.2, POD.z0 + 0.05, POD.x1 - POD.x0 - 0.1, 0.02, POD.z1 - POD.z0 - 0.1, 0, { cast: false }); // book shelf under the top
}
export const SEAT = 0.36;
export const KIDX = [-0.9, -0.3, 0.3], KZ = -2.08;
const CHC = ['#e8483f', '#56a85e', '#4f8fd6'];
function chair(x, zFront, col, seat = SEAT) {
  const m = mat(col), w = 0.32, d = 0.3, zMin = zFront - d;
  box(G, m, x - w / 2, seat - 0.03, zMin, w, 0.03, d);
  for (const sx of [-1, 1]) for (const sz of [0, 1]) box(G, mat('#5b6270'), x + sx * (w / 2 - 0.02) - 0.0125, 0, zMin + 0.01 + sz * (d - 0.045), 0.025, seat - 0.03, 0.025);
  box(G, mat('#5b6270'), x - w / 2, seat, zMin, 0.025, 0.28, 0.025); box(G, mat('#5b6270'), x + w / 2 - 0.025, seat, zMin, 0.025, 0.28, 0.025);
  box(G, m, x - w / 2, seat + 0.16, zMin, w, 0.13, 0.03);
}
KIDX.forEach((x, i) => chair(x, -2.1, CHC[i]));
export const CCH = { x: 0.92, front: -1.78 };
chair(CCH.x, CCH.front, '#f2a02c');
// lunch boxes (lying flat, front of the pod between the kids' places) + juice boxes; nothing tall in front of a face
{ for (const [c, x] of [['#e8483f', -0.62], ['#7cc36a', -0.02], ['#8a4fd6', 0.48]]) box(G, mat(c), x - 0.1, POD.top, -1.62, 0.2, 0.05, 0.13);
  for (const [c, x] of [['#f2c14e', -1.15], ['#4f8fd6', -0.6 + 0.0], ['#f06ea9', 0.05]]) { box(G, mat(c), x + 0.13, POD.top, -1.53, 0.05, 0.08, 0.035); add(G, new THREE.CylinderGeometry(0.004, 0.004, 0.05, 6), mat('#ffffff'), x + 0.165, POD.top + 0.1, -1.515, { rz: 0.3 }); }
}
// Caleb's lunch box on the floor beside his chair (his chair is at the pod's end; the pod top is taken by the kids)
box(G, mat('#2f6fb3'), 1.2, 0, -1.95, 0.24, 0.16, 0.15); box(G, mat('#2a1630'), 1.28, 0.16, -1.9, 0.08, 0.03, 0.02);
export const SETS = { room: { group: G, light: { dir: [-0.45, 0.8, 0.55], tgt: [0, 0, -1.6], lit: [1.4, 1.36, 1.24], shade: [0.64, 0.64, 0.78], lift: [0.03, 0.03, 0.05], bg: '#cfe6d2', sat: 1.05, tint: '#ffffff' } } };
export function setWorld(st, f) {}
