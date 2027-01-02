// The Pouch Has Two (Jan 3, cutting, Type B) — NEW set: school crosswalk on a bright weekday morning.
// A two-lane street runs away from the camera (x -3..3, asphalt top y -0.12) and ends at a cross sidewalk in front of a low brick school
// (front face z -19.6, "OAK STREET ELEMENTARY" letters on a plaque over the doors). Zebra crosswalk across the street at z -0.9..0.9
// (stripes 3 cm proud of the asphalt), sidewalks both sides (top y 0) with 12 cm curbs at x ±3. Right sidewalk: yellow school-crossing sign
// (pictogram only) on a pole, Sofia's folding stool. The STOP paddle is a 3D prop posed per frame (held or leaning on the sign pole).
// Decals/signs sit >= 3 cm proud of whatever is behind them (no coplanar faces).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
export const TEXTPROPS = [];
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 18) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);

const S = new THREE.Group(); scene.add(S);
export const ROAD = { y: -0.12, x: 3.0, cz0: -0.9, cz1: 0.9 };
// ground: grass far out, asphalt street, sidewalks + curbs
box(S, mat('#ffffff', P.plaster('#8fcf6a', 'cwgrass')), -60, -0.3, -70, 120, 0.1, 110, 4, { cast: false });
const asphalt = ctex('cwasph', 256, 256, (g, w, h) => { g.fillStyle = '#4e525c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)'; g.fillRect((i * 97) % w, (i * 57) % h, 3, 3); } });
box(S, mat('#ffffff', asphalt), -3.0, -0.2, -12.2, 6.0, 0.08, 30, 2, { cast: false });
box(S, mat('#ffffff', asphalt), -30, -0.2, -14.2, 60, 0.08, 2.0, 2, { cast: false }); // cross street in front of the school
const walk = mat('#ffffff', P.tiles('#dcd6c8', '#bdb5a3', 4));
box(S, walk, 3.0, -0.1, -12.2, 12, 0.1, 30, 1.4, { cast: false });
box(S, walk, -15, -0.1, -12.2, 12, 0.1, 30, 1.4, { cast: false });
box(S, walk, -30, -0.1, -16.6, 60, 0.1, 2.4, 1.4, { cast: false }); // sidewalk in front of the school
const curbM = mat('#cfc9bb');
box(S, curbM, 3.0, -0.12, -12.2, 0.14, 0.155, 30, 0, { cast: false }); box(S, curbM, -3.14, -0.12, -12.2, 0.14, 0.155, 30, 0, { cast: false }); // curb top 3.5 cm above the walk
// centre line (dashed, yellow) stops short of the crosswalk; zebra stripes 3 cm proud
for (let i = 0; i < 7; i++) { const z = -11.6 + i * 1.5; if (z > -2.6) break; box(S, mat('#f2c14e'), -0.06, -0.12, z, 0.12, 0.03, 0.8, 0, { cast: false }); }
for (let i = 0; i < 6; i++) { const z = 3.0 + i * 1.6; box(S, mat('#f2c14e'), -0.06, -0.12, z, 0.12, 0.03, 0.8, 0, { cast: false }); }
const zebra = mat('#f7f5ee');
for (let i = 0; i < 6; i++) box(S, zebra, -2.75 + i * 1.0, -0.12, ROAD.cz0, 0.5, 0.03, ROAD.cz1 - ROAD.cz0, 0, { cast: false });
box(S, zebra, -2.9, -0.12, ROAD.cz0 - 0.32, 5.8, 0.03, 0.14, 0, { cast: false }); // stop line before the crossing
// ---- the school: low brick front, white trim, windows, double doors, letters on a plaque over the doors ----
const brick = ctex('cwbrick', 512, 512, (g, w, h) => { g.fillStyle = '#b5553f'; g.fillRect(0, 0, w, h); const bh = 32, bw = 96;
  for (let r = 0; r < h / bh; r++) for (let c = -1; c < w / bw + 1; c++) { const x = c * bw + (r % 2) * bw / 2; g.fillStyle = ['#b5553f', '#a94c39', '#bf5f47', '#ad5642'][(r * 3 + c * 7 + 40) % 4]; g.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6); }
  g.fillStyle = 'rgba(0,0,0,0.0)'; });
const SCH = { z: -19.6, x0: -9, x1: 9, h: 4.0 };
box(S, mat('#ffffff', P.plaster('#7cc36a', 'cwlawn')), -30, -0.2, -26, 60, 0.12, 9.4, 4, { cast: false }); // lawn
box(S, mat('#ffffff', brick), SCH.x0, -0.1, SCH.z - 3, SCH.x1 - SCH.x0, SCH.h, 3, 1.2, { cast: false });
box(S, mat('#f4f1ea'), SCH.x0 - 0.1, SCH.h - 0.1, SCH.z - 3.05, SCH.x1 - SCH.x0 + 0.2, 0.32, 3.2, 0, { cast: false }); // roof trim
const winGlass = ctex('cwwin', 140, 160, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#8fc4e8'; g.fillRect(10, 10, w - 20, h - 20); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fillRect(22, 18, 10, h - 36); g.fillStyle = '#f4f1ea'; g.fillRect(w / 2 - 4, 10, 8, h - 20); });
for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const x = sx * (2.6 + i * 2.0) - 0.7; // windows: white frame box + glass box 4 cm in front of the brick
  box(S, mat('#ffffff', winGlass), x, 1.0, SCH.z - 0.02, 1.4, 1.6, 0.27, 0, { cast: false }); // one deep box (25 cm proud): frame, glass and mullion painted on
} // the mullion is painted into the glass texture: a thin box there made its ink edge blink (flicker audit)
box(S, mat('#f4f1ea'), -1.3, -0.1, SCH.z - 0.02, 2.6, 2.6, 0.1, 0, { cast: false }); // door frame
box(S, mat('#2f6fb3'), -1.15, -0.1, SCH.z + 0.05, 1.12, 2.45, 0.06, 0, { cast: false }); box(S, mat('#2f6fb3'), 0.03, -0.1, SCH.z + 0.05, 1.12, 2.45, 0.06, 0, { cast: false });
for (const x of [-0.5, 0.6]) box(S, mat('#a9d8f5'), x - 0.25, 1.3, SCH.z + 0.11, 0.4, 0.7, 0.03, 0, { cast: false }); // door glass 3 cm proud of the door
box(S, mat('#cfc9bb'), -2.0, -0.1, SCH.z, 4.0, 0.14, 1.0, 0, { cast: false }); // front step
// letters plaque: cream board on a 6 cm frame, text texture drawn once the fonts are ready
const SC = document.createElement('canvas'); SC.width = 1024; SC.height = 160; const signTex = new THREE.CanvasTexture(SC); signTex.colorSpace = THREE.SRGBColorSpace; signTex.anisotropy = 8;
let signDrawn = false;
const drawSign = () => { const g = SC.getContext('2d'); g.fillStyle = '#fbf6e6'; g.fillRect(0, 0, 1024, 160); g.strokeStyle = '#2f6fb3'; g.lineWidth = 14; g.strokeRect(7, 7, 1010, 146);
  g.fillStyle = '#2a1630'; g.font = '86px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; const t = 'OAK STREET ELEMENTARY', tw = g.measureText(t).width; g.save(); g.translate(512, 84); if (tw > 940) g.scale(940 / tw, 1); g.fillText(t, 0, 0); g.restore();
  signTex.needsUpdate = true; signDrawn = true; };
box(S, mat('#2f6fb3'), -7.0, 2.75, SCH.z - 0.02, 4.7, 0.86, 0.08, 0, { cast: false }); // plaque over the left wing's windows
export const SIGN = box(S, flat('#ffffff', signTex), -6.9, 2.83, SCH.z + 0.06, 4.5, 0.7, 0.03, 0, { cast: false });
TEXTPROPS.push({ name: 'school-sign', set: 'cross', obj: SIGN });
// school bell on the facade, right of the plaque (rings in shot 4)
export const BELL = new THREE.Group(); S.add(BELL); BELL.position.set(-7.6, 3.15, SCH.z + 0.04); // left of the plaque
box(BELL, mat('#3b3f52'), -0.12, -0.12, 0, 0.24, 0.24, 0.05, 0, { cast: false });
add(BELL, new THREE.SphereGeometry(0.2, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#d63a3a'), 0, -0.08, 0.2, { rx: Math.PI / 2 });
add(BELL, new THREE.SphereGeometry(0.04, 10, 8), mat('#3b3f52'), 0, -0.08, 0.42);
// school-yard bits: hedges, trees, a bike rack, hills + distant trees
for (const x of [-8.2, -5.5, 4.8, 7.6]) { box(S, mat('#4f9a55'), x - 1.0, -0.1, SCH.z + 0.3, 2.0, 0.7, 0.8, 0, { cast: true }); }
for (const [x, z] of [[-11.5, -18], [11.5, -18], [-14, -9], [14, -9], [-9, -4], [9.5, -3], [-12, 3], [12, 4]]) { cyl(S, 0.14, 0.2, 2.1, '#7a4a2f', x, -0.1, z); for (let k = 0; k < 6; k++) sph(S, 0.85 + 0.12 * (k % 2), k % 2 ? '#3f8f4f' : '#56a85e', x + 0.65 * Math.cos(k * 1.1), 2.5 + 0.35 * (k % 3), z + 0.55 * Math.sin(k * 1.1)); }
for (let i = 0; i < 9; i++) add(S, new THREE.SphereGeometry(16 + (i % 3) * 5, 20, 12), mat(i % 2 ? '#86c872' : '#72b862'), -70 + i * 17, -9, -62, { cast: false });
// left sidewalk: low white picket fence + lamp post (away from the crossing)
for (let i = 0; i < 18; i++) box(S, mat('#f4f1ea'), -6.2, 0, -11.5 + i * 0.9, 0.06, 0.75, 0.08, 0, { cast: false });
box(S, mat('#f4f1ea'), -6.2, 0.55, -11.6, 0.05, 0.07, 16.5, 0, { cast: false });
cyl(S, 0.06, 0.08, 4.2, '#3b3f52', -3.6, 0, -6.5); add(S, new THREE.BoxGeometry(0.9, 0.1, 0.2), mat('#3b3f52'), -3.2, 4.2, -6.5);
cyl(S, 0.06, 0.08, 4.2, '#3b3f52', 3.6, 0, -8.5); add(S, new THREE.BoxGeometry(0.9, 0.1, 0.2), mat('#3b3f52'), 3.2, 4.2, -8.5);
// right sidewalk: school-crossing sign (yellow pentagon, two-walkers pictogram, no text) on a pole; folding stool; a planter further back
export const SP = { x: 4.3, z: 0.95, r: 0.035 };
cyl(S, SP.r, SP.r, 2.3, '#8a8f98', SP.x, 0, SP.z);
const xsign = ctex('cwxsign', 256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const pent = [[128, 8], [248, 100], [248, 248], [8, 248], [8, 100]];
  g.beginPath(); pent.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = '#2a1630'; g.fill();
  g.beginPath(); [[128, 22], [236, 104], [236, 236], [20, 236], [20, 104]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = '#d7f23a'; g.fill();
  g.fillStyle = '#2a1630'; g.strokeStyle = '#2a1630'; g.lineCap = 'round';
  const walker = (x, s) => { g.beginPath(); g.arc(x, 112 - 20 * s, 15 * s, 0, 7); g.fill(); g.lineWidth = 16 * s; g.beginPath(); g.moveTo(x, 132 - 20 * s); g.lineTo(x - 4 * s, 178); g.stroke();
    g.lineWidth = 12 * s; g.beginPath(); g.moveTo(x - 4 * s, 178); g.lineTo(x - 22 * s, 218); g.moveTo(x - 4 * s, 178); g.lineTo(x + 16 * s, 218); g.moveTo(x - 20 * s, 158); g.lineTo(x + 18 * s, 146); g.stroke(); };
  walker(98, 1.0); walker(160, 0.82); g.fillRect(40, 226, 176, 8); });
const xm = flat('#ffffff', xsign); xm.alphaTest = 0.5;
add(S, new THREE.PlaneGeometry(0.62, 0.62), xm, SP.x, 1.96, SP.z + 0.045, { cast: false, recv: false });
const xmb = new THREE.MeshBasicMaterial({ color: '#c9ccd2', map: xsign, alphaTest: 0.5 }); add(S, new THREE.PlaneGeometry(0.62, 0.62), xmb, SP.x, 1.96, SP.z + 0.015, { ry: Math.PI, cast: false, recv: false });
for (const y of [1.79, 2.11]) box(S, mat('#8a8f98'), SP.x - 0.05, y, SP.z + 0.005, 0.1, 0.04, 0.03, 0, { cast: false }); // clamps
export const STOOL = { x: 6.0, z: 0.6, seat: 0.46, front: 0.78 };
{ const leg = mat('#3b3f52'); const x = STOOL.x, z = STOOL.z;
  for (const s of [-1, 1]) { add(S, new THREE.BoxGeometry(0.03, 0.5, 0.03), leg, x + s * 0.14, 0.23, z, { rz: s * 0.3 }); add(S, new THREE.BoxGeometry(0.03, 0.5, 0.03), leg, x + s * 0.14, 0.23, z + 0.0, { rx: s * 0.35 }); }
  box(S, mat('#2f6fb3'), x - 0.2, 0.43, z - 0.17, 0.4, 0.03, 0.34); }
box(S, mat('#c4673f'), 7.2, 0, -3.2, 1.0, 0.45, 1.0); for (let i = 0; i < 6; i++) sph(S, 0.28, i % 2 ? '#3f8f4f' : '#56a85e', 7.7 + 0.25 * Math.cos(i), 0.65 + 0.1 * (i % 2), -2.7 + 0.25 * Math.sin(i));
box(S, mat('#3b3f52'), 8.6, 0, -1.6, 0.06, 0.9, 0.06); box(S, mat('#3b3f52'), 8.6, 0, -0.6, 0.06, 0.9, 0.06); box(S, mat('#3b3f52'), 8.6, 0.84, -1.6, 0.06, 0.06, 1.06); // bike rack hoop

// ---- STOP paddle: pole + octagon face (one texture per side, 1 cm apart, no coplanar faces) ----
const stopTex = (key) => ctex(key, 256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); const oct = (r) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g[i ? 'lineTo' : 'moveTo'](128 + r * Math.cos(a), 128 + r * Math.sin(a)); } g.closePath(); };
  oct(126); g.fillStyle = '#2a1630'; g.fill(); oct(118); g.fillStyle = '#ffffff'; g.fill(); oct(104); g.fillStyle = '#d63a3a'; g.fill(); });
const STOPC = document.createElement('canvas'); STOPC.width = 256; STOPC.height = 256; const stopFace = new THREE.CanvasTexture(STOPC); stopFace.colorSpace = THREE.SRGBColorSpace;
const drawStop = () => { const g = STOPC.getContext('2d'); g.drawImage(stopTex('cwstop').image, 0, 0); g.fillStyle = '#ffffff'; g.font = '72px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', 128, 132); stopFace.needsUpdate = true; };
export const PADDLE = new THREE.Group(); S.add(PADDLE);
{ cyl(PADDLE, 0.016, 0.016, 1.25, '#e9e5da', 0, -0.9, 0); // pole from 0.9 below the grip (the ground when held at hip height) to 0.35 above
  const fm = new THREE.MeshBasicMaterial({ map: stopFace, alphaTest: 0.5 }); add(PADDLE, new THREE.PlaneGeometry(0.44, 0.44), fm, 0, 0.5, 0.012, { cast: true, recv: false });
  const bm = new THREE.MeshBasicMaterial({ map: stopFace, alphaTest: 0.5 }); add(PADDLE, new THREE.PlaneGeometry(0.44, 0.44), bm, 0, 0.5, -0.002, { ry: Math.PI, cast: false, recv: false }); }
export const STOPFACE = PADDLE.children[1];
TEXTPROPS.push({ name: 'stop-paddle', set: 'cross', obj: STOPFACE, noCover: true });
// paddle pose when leaning on the sign pole (grip point, lean angle about z)
export const PAD_LEAN = { p: [SP.x - 0.09, 0.9, SP.z + 0.05], rz: -0.06 };

export const SETS = {
  cross: { group: S, light: { dir: [-0.6, 0.62, 0.55], tgt: [2, 0, -1], lit: [1.5, 1.4, 1.24], shade: [0.6, 0.64, 0.84], lift: [0.04, 0.035, 0.05], bg: '#a9d8f5', sat: 1.08, tint: '#ffffff' } },
};
export function setWorld(st) {
  if (!signDrawn) { drawSign(); drawStop(); }
  BELL.rotation.z = st.bell ? 0.06 * Math.sin((st.f || 0) * 2.4) : 0;
  const q = st.paddle; PADDLE.visible = !!q;
  if (q) { PADDLE.position.set(q[0], q[1], q[2]); PADDLE.rotation.set(0, q[4] || 0, q[3] || 0); }
}
