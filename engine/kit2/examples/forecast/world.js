// Tonight's Forecast: Hot Flashes — TV weather studio (new set): big weather map wall (generic land/sea, no real place names),
// a sliding hot-front line (3D, 4 cm in front of the map), tomorrow's map (6 PM heat + salmon icon), ON AIR light, studio
// lights on stands, a camera on a tripod and the anchor desk at the side.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
box(G, mat('#ffffff', P.tiles('#3b4a6b', '#2f3b57', 3)), -7, -0.1, -5, 14, 0.1, 10, 2.4, { cast: false });
box(G, mat('#ffffff', P.plaster('#2f3b57', 'studio')), -7, 0, -3.0, 14, 4.0, 0.2, 2.5, { cast: false });
// map wall frame (x -1.3..2.3, y 0.55..2.45), map planes 3 cm in front of the frame face
export const MAP = { x0: -1.3, x1: 2.3, y0: 0.55, y1: 2.45, z: -2.72 };
box(G, mat('#1f2433'), -1.4, 0.45, -2.85, 3.8, 2.1, 0.1);
function mapTex(key, extra) { return ctex(key, 1024, 540, (g, w, h) => {
  g.fillStyle = '#7cc3e8'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#9fd47a'; g.beginPath(); g.moveTo(0, 60); g.bezierCurveTo(300, 20, 520, 90, 760, 40); g.lineTo(1024, 70); g.lineTo(1024, 540); g.lineTo(560, 540); g.bezierCurveTo(500, 430, 380, 470, 300, 400); g.bezierCurveTo(200, 330, 90, 390, 0, 360); g.closePath(); g.fill();
  g.strokeStyle = '#5f9a4a'; g.lineWidth = 6; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 3; for (const y of [150, 260]) { g.beginPath(); g.moveTo(80, y); g.lineTo(980, y + 20); g.stroke(); }
  const sun = (x, y, r) => { g.fillStyle = '#ffd84a'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2); g.lineTo(x + Math.cos(a + 0.2) * r * 1.6, y + Math.sin(a + 0.2) * r * 1.6); g.lineTo(x + Math.cos(a - 0.2) * r * 1.6, y + Math.sin(a - 0.2) * r * 1.6); g.fill(); } g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.stroke(); };
  const cloud = (x, y, s) => { g.fillStyle = '#ffffff'; g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 34 * s, Math.PI * 0.5, Math.PI * 1.5); g.arc(x + 40 * s, y - 26 * s, 40 * s, Math.PI, 0); g.arc(x + 86 * s, y, 32 * s, Math.PI * 1.5, Math.PI * 0.5); g.closePath(); g.fill(); g.stroke(); };
  const temp = (x, y, t, c = '#ffffff') => { g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#2a1630'; g.strokeText(t, x, y); g.fillStyle = c; g.fillText(t, x, y); };
  extra(g, w, h, { sun, cloud, temp }); }); }
const M0 = mapTex('map0', (g, w, h, { sun, cloud, temp }) => { sun(760, 170, 44); cloud(380, 150, 1); cloud(820, 360, 0.8); temp(560, 300, '72°'); temp(250, 280, '68°'); });
const M2 = mapTex('map2', (g, w, h, { sun, cloud, temp }) => { cloud(300, 150, 0.9);
  g.fillStyle = '#e8483f'; g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.beginPath(); g.roundRect(500, 80, 280, 110, 30); g.fill(); g.stroke(); temp(640, 136, '6 PM');
  // salmon icon (fillet) + 90%
  g.save(); g.translate(-100, 0);
  g.fillStyle = '#f28c6a'; g.beginPath(); g.moveTo(520, 360); g.bezierCurveTo(600, 280, 760, 290, 820, 350); g.lineTo(880, 310); g.lineTo(870, 400); g.lineTo(820, 370); g.bezierCurveTo(760, 430, 600, 440, 520, 360); g.closePath(); g.fill(); g.lineWidth = 7; g.stroke();
  g.strokeStyle = '#ffffff'; g.lineWidth = 5; for (const x of [600, 650, 700, 750]) { g.beginPath(); g.moveTo(x, 320); g.quadraticCurveTo(x + 20, 360, x, 400); g.stroke(); }
  g.restore(); temp(640, 480, '90%', '#ffd84a'); });
const mapM0 = add(G, new THREE.PlaneGeometry(3.6, 1.9), flat('#ffffff', M0), 0.5, 1.5, MAP.z, { cast: false, recv: false });
const mapM2 = add(G, new THREE.PlaneGeometry(3.6, 1.9), flat('#ffffff', M2), 0.5, 1.5, MAP.z, { cast: false, recv: false });
// sliding hot front: red line with triangles + 'H', 4 cm in front of the map (clipped visually by riding inside the map area)
const frontT = ctex('hotfront', 256, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#e8483f'; g.strokeStyle = '#2a1630'; g.lineWidth = 6;
  g.fillRect(118, 0, 20, h); for (let y = 30; y < h; y += 90) { g.beginPath(); g.moveTo(138, y); g.lineTo(200, y + 30); g.lineTo(138, y + 60); g.closePath(); g.fill(); g.stroke(); }
  g.font = 'bold 120px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeText('H', 64, 250); g.fillText('H', 64, 250); });
const fm = flat('#ffffff', frontT); fm.transparent = true; fm.alphaTest = 0.4;
export const FRONT = add(G, new THREE.PlaneGeometry(0.6, 1.8), fm, 2.0, 1.5, MAP.z + 0.04, { cast: false, recv: false });
// ON AIR light box (above the map)
export const ONAIR = { on: mat('#e8483f'), off: mat('#5a5f6b') };
const oaT = ctex('onair', 256, 96, (g, w, h) => { g.fillStyle = '#ffffff'; g.font = 'bold 60px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ON AIR', w / 2, h / 2 + 3); });
const oaBox = { material: null };

// studio lights on stands (left + right), camera on a tripod (right, near), anchor desk (far right)
for (const [x, z] of [[-2.2, -1.6], [3.0, -1.7]]) { box(G, mat('#2b2e36'), x - 0.02, 0, z - 0.02, 0.04, 2.1, 0.04); add(G, new THREE.CylinderGeometry(0.22, 0.16, 0.3, 16), mat('#2b2e36'), x, 2.2, z, { rx: 0.6 }); add(G, new THREE.CircleGeometry(0.18, 16), mat('#fff6d6'), x, 2.25, z + 0.13, { rx: 0.6 - Math.PI / 2 + Math.PI / 2, cast: false }); }
box(G, mat('#3b4a6b'), 2.6, 0, -2.6, 1.4, 0.78, 0.6); box(G, mat('#e9eef2'), 2.58, 0.78, -2.62, 1.44, 0.04, 0.64);
export const SETS = { studio: { group: G, light: { dir: [-0.3, 0.8, 0.6], tgt: [0, 0, -2], lit: [1.48, 1.42, 1.36], shade: [0.6, 0.6, 0.82], lift: [0.04, 0.04, 0.07], bg: '#2f3b57', sat: 1.08, tint: '#ffffff' } } };
export function setWorld(st) {
  mapM0.visible = !st.tomorrow; mapM2.visible = !!st.tomorrow;
  FRONT.visible = st.front != null; if (st.front != null) FRONT.position.x = st.front;
  oaBox.material = st.onair === false ? ONAIR.off : ONAIR.on;
}
