// Breathe In. Smell That? — city park plaza at lunch (new set).
// Paved plaza; Keisha's park bench (seat top 0.45 m, x 0.4..2.0, seat front edge z 0.2) facing +z; a donut food truck across the
// plaza (body x -4.2..-0.2, z -6.6..-4.6, floor y 0.8, serving window x -3.0..-1.2, y 1.7..2.65 on its +z face, counter y 1.72)
// with a box of glazed donuts and a flip sign ($3 EACH -> HALF OFF); an H-E-B storefront at the back right (door x 3.3..4.3, z -9.0);
// trees, lamp posts, planters, a fountain (x 5.5, z -2.5), office towers behind.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 22), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
// text texture with the words auto-fitted inside the card (>= 12 % padding each side)
const txt = (key, w, h, bg, fg, text, size, font = 'bold') => ctex(key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `${font} ${size}px sans-serif`;
  const tw = g.measureText(text).width, sc = Math.min(1, (w * 0.76) / tw); g.save(); g.translate(w / 2, h / 2 + 3); g.scale(sc, sc); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 0); g.restore(); });
export const TEXTS = []; // every text-bearing mesh, for the frame-edge checker
const T = (m, name) => { TEXTS.push({ name, mesh: m }); return m; };
const loadImg = (src) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = src; });
const HEB = await loadImg('assets/heb.png');

// ground: grass far, paving plaza
box(G, mat('#ffffff', P.plaster('#86c96a', 'pgrass')), -40, -0.12, -60, 80, 0.1, 90, 4, { cast: false });
box(G, mat('#ffffff', P.tiles('#d8cdb8', '#b9ab92', 4)), -12, -0.07, -12, 24, 0.06, 22, 2.0, { cast: false });
// grass beds behind the bench
box(G, mat('#ffffff', P.plaster('#7cc36a', 'pbed')), -0.2, -0.04, -2.2, 3.0, 0.06, 1.6, 2, { cast: false });
box(G, mat('#b9ab92'), -0.26, -0.04, -2.26, 3.12, 0.1, 0.06, 0); box(G, mat('#b9ab92'), -0.26, -0.04, -0.66, 3.12, 0.1, 0.06, 0);

// office towers + street behind
box(G, mat('#5b6270'), -30, -0.06, -15.5, 60, 0.04, 3, 0, { cast: false });
const win = ctex('officewin', 256, 512, (g, w, h) => { g.fillStyle = '#9fb4c7'; g.fillRect(0, 0, w, h); for (let y = 12; y < h; y += 34) for (let x = 10; x < w; x += 40) { g.fillStyle = (x * 7 + y) % 5 ? '#d6e6f5' : '#7f97b0'; g.fillRect(x, y, 28, 22); } });
const win2 = ctex('officewin2', 256, 512, (g, w, h) => { g.fillStyle = '#c9b48f'; g.fillRect(0, 0, w, h); for (let y = 14; y < h; y += 38) for (let x = 12; x < w; x += 44) { g.fillStyle = (x + y * 3) % 7 ? '#e8eef5' : '#8aa0b8'; g.fillRect(x, y, 26, 26); } });
[[-14, 6, 16, win], [-7.5, 5, 22, win2], [-2, 6, 14, win], [4.5, 5, 26, win2], [10, 6, 18, win]].forEach(([x, w, h, t], i) => box(G, mat('#ffffff', t), x, 0, -24 - (i % 2) * 2, w, h, 5, 6, { cast: false }));
// H-E-B storefront (back right)
box(G, mat('#ffffff', P.plaster('#efe6d6', 'hebwall')), 3.6, 0, -9.6, 5.6, 3.6, 0.6, 2.5);
box(G, mat('#8fb7d4'), 4.0, 0.0, -9.02, 1.0, 2.3, 0.08, 0); box(G, mat('#8fb7d4'), 7.2, 0.0, -9.02, 1.4, 2.3, 0.08, 0); // windows (6 cm proud)
box(G, mat('#3b3f52'), 5.25, 0.0, -9.02, 1.1, 2.4, 0.08, 0); box(G, mat('#a9d1ea'), 5.32, 0.05, -8.98, 0.96, 2.25, 0.08, 0); // door frame + glass (each >= 4 cm proud)
// real H-E-B logo (Nabil, Dec 22: "use the actual HEB logo and not just the text"): white sign board + logo plane 4 cm proud
box(G, mat('#ffffff'), 4.75, 2.58, -8.99, 2.3, 0.86, 0.06, 0);
const hebT = ctex('heblogo', 500, 174, (g) => g.drawImage(HEB, 0, 0, 500, 174)); hebT.repeat.set(1, 1);
T(add(G, new THREE.PlaneGeometry(2.0, 2.0 * 174 / 500), new THREE.MeshBasicMaterial({ map: hebT, transparent: true, alphaTest: 0.1 }), 5.9, 3.01, -8.89, { cast: false }), 'H-E-B logo');
box(G, mat('#d8d2c4'), 3.5, 3.6, -9.7, 5.8, 0.18, 0.8, 0);
// trees + lamp posts + planters
const tree = (x, z, s = 1) => { cyl(G, 0.13 * s, 0.18 * s, 2.0 * s, '#7a4a2f', x, 0, z); for (let k = 0; k < 8; k++) sph(G, 0.62 * s, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.55 * s * Math.cos(k * 0.8), 2.25 * s + 0.3 * s * (k % 3), z + 0.45 * s * Math.sin(k * 0.8)); };
tree(6.9, -0.4, 1.05); tree(-7.5, -3.0, 1.2); tree(7.8, -6.5, 1.2); tree(-6.5, -10, 1.1); tree(8.5, -11, 1.2);
const lamp = (x, z) => { cyl(G, 0.05, 0.07, 3.4, '#2f3440', x, 0, z); sph(G, 0.17, '#fff6d6', x, 3.5, z); cyl(G, 0.2, 0.2, 0.06, '#2f3440', x, 3.6, z); };
lamp(8.3, -4.2); lamp(-5.0, -3.0);
const planter = (x, z) => { box(G, mat('#c9b48f'), x - 0.45, 0, z - 0.45, 0.9, 0.55, 0.9, 0); for (let k = 0; k < 6; k++) sph(G, 0.24, k % 2 ? '#3f8f4f' : '#7cc36a', x + 0.22 * Math.cos(k), 0.68 + 0.08 * (k % 2), z + 0.22 * Math.sin(k)); };
planter(1.2, -4.6); planter(6.6, -8.0); planter(-0.2, -8.0);
// fountain (right)
cyl(G, 1.0, 1.05, 0.45, '#cfc6b4', 5.5, 0, -2.5); cyl(G, 0.88, 0.88, 0.02, '#6fb8e0', 5.5, 0.4, -2.5, { cast: false }); cyl(G, 0.12, 0.16, 1.0, '#cfc6b4', 5.5, 0.4, -2.5); cyl(G, 0.42, 0.3, 0.12, '#cfc6b4', 5.5, 1.4, -2.5);

// park bench (seat top 0.45; backrest behind)
const slat = mat('#ffffff', P.wood('#b97a4a', '#6a4528', 'bench'));
for (let i = 0; i < 3; i++) box(G, slat, 0.4, 0.41, -0.2 + i * 0.135, 1.6, 0.04, 0.12);
for (let i = 0; i < 2; i++) box(G, slat, 0.4, 0.58 + i * 0.16, -0.27, 1.6, 0.11, 0.04);
for (const x of [0.48, 1.92]) { box(G, mat('#2f3440'), x - 0.03, 0, 0.08, 0.06, 0.41, 0.06); box(G, mat('#2f3440'), x - 0.03, 0, -0.26, 0.06, 0.9, 0.06); box(G, mat('#2f3440'), x - 0.03, 0.41, -0.26, 0.06, 0.04, 0.4); }
export const BENCH = { x: 1.2, seat: 0.45, front: 0.2 };
// trash can next to bench
cyl(G, 0.22, 0.22, 0.75, '#3f6f5a', 2.35, 0, -0.1); cyl(G, 0.24, 0.24, 0.05, '#2f3440', 2.35, 0.75, -0.1);

// ---------------- donut food truck ----------------
const TRK = new THREE.Group(); G.add(TRK);
const body = mat('#ffffff', P.plaster('#f7b6c9', 'truckpink'));
const trim = mat('#ffffff', P.plaster('#fbe6ee', 'trucktrim'));
const X0 = -4.2, X1 = -0.2, Z0 = -6.6, Z1 = -4.6, Y0 = 0.55, Y1 = 3.0;
box(TRK, body, X0, Y0, Z0, X1 - X0, 0.25, Z1 - Z0);                 // floor slab (top 0.8)
box(TRK, body, X0, Y0, Z0, X1 - X0, Y1 - Y0, 0.08);                 // back wall
box(TRK, body, X0, Y1 - 0.1, Z0, X1 - X0, 0.12, Z1 - Z0);           // roof
box(TRK, body, X0, Y0, Z0, 0.08, Y1 - Y0, Z1 - Z0); box(TRK, body, X1 - 0.08, Y0, Z0, 0.08, Y1 - Y0, Z1 - Z0); // ends
box(TRK, body, X0, Y0, Z1 - 0.08, X1 - X0, 1.15, 0.08);             // front below counter (to 1.7)
box(TRK, body, X0, 2.65, Z1 - 0.08, X1 - X0, Y1 - 2.65, 0.08);      // above window
box(TRK, body, X0, 1.7, Z1 - 0.08, -3.0 - X0, 0.95, 0.08); box(TRK, body, -1.2, 1.7, Z1 - 0.08, X1 + 1.2, 0.95, 0.08); // window sides
box(TRK, trim, X0, 1.05, Z1, X1 - X0, 0.12, 0.04, 0);                // stripe (4 cm proud)
box(TRK, mat('#5a3b4a'), X0 + 0.1, 0.8, Z0 + 0.1, X1 - X0 - 0.2, 1.9, 0.02, 0, { cast: false }); // dark interior back
box(TRK, mat('#d9d2c8'), -3.0, 1.0, -6.4, 1.8, 0.7, 0.5);            // back counter inside
box(TRK, mat('#ffffff'), -3.1, 1.68, Z1 - 0.1, 2.0, 0.05, 0.42);     // serving counter (top 1.73, sticks out to z -4.28)
// cab at the +x end
box(TRK, body, -0.2, Y0, -6.5, 1.2, 1.7, 1.8); box(TRK, mat('#a9d1ea'), 0.9, 1.4, -6.3, 0.12, 0.7, 1.4, 0);
for (const [x, z] of [[-3.5, -6.62], [-3.5, -4.58], [0.3, -6.52], [0.3, -4.58]]) add(TRK, new THREE.CylinderGeometry(0.33, 0.33, 0.22, 20), mat('#22232a'), x, 0.33, z, { rx: Math.PI / 2 });
// awning (striped) over the window
const stripe = ctex('awning', 256, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#e0457b'; g.fillRect(i * 32, 0, 32, h); } });
const aw = add(TRK, new THREE.BoxGeometry(2.2, 0.03, 0.7), mat('#ffffff', stripe), -2.1, 2.78, Z1 + 0.3, { rx: 0.35 });
// roof sign DONUTS
T(box(TRK, mat('#ffffff', txt('donutsign', 512, 128, '#fff1d6', '#c2185b', 'DONUTS', 96)), -3.1, 3.02, -5.3, 2.2, 0.55, 0.08, 0), 'DONUTS roof sign');
// menu board on the left window panel (4 cm proud)
T(box(TRK, mat('#ffffff', ctex('menuboard', 256, 320, (g, w, h) => { g.fillStyle = '#2a1630'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd84a'; g.font = 'bold 38px sans-serif'; g.textAlign = 'center'; g.fillText('MENU', w / 2, 50);
  g.fillStyle = '#ffffff'; g.font = 'bold 28px sans-serif'; ['GLAZED', 'CHOCOLATE', 'SPRINKLE', 'JELLY'].forEach((t, i) => g.fillText(t, w / 2, 110 + i * 52)); })), -3.85, 1.75, Z1 + 0.0, 0.75, 0.85, 0.04, 0), 'menu board');
// truck front below the counter (Dec 23 fix: no empty pink half in the reveal): painted donut mural (no text) 4 cm proud,
// a fold-down shelf with a row of closed donut boxes, and a tip jar on the counter
const mural = ctex('donutmural', 1024, 320, (g, w, h) => { g.fillStyle = '#f7b6c9'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e0457b'; for (let i = 0; i < 16; i++) g.fillRect(i * 64, 0, 32, 18);
  const cols = ['#f2c98a', '#7a4a2f', '#f8bbd0', '#f2c98a', '#ffd84a', '#7a4a2f'], icing = ['#fff4dc', '#5a3424', '#e0457b', '#ffffff', '#fff4dc', '#f8bbd0'];
  for (let i = 0; i < 6; i++) { const x = 90 + i * 170, y = 175, r = 72; g.lineWidth = 10; g.strokeStyle = '#2a1630';
    g.fillStyle = cols[i]; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = icing[i]; g.beginPath(); g.arc(x, y - 6, r * 0.78, 0, 7); g.fill();
    for (let k = 0; k < 9; k++) { g.fillStyle = ['#56a85e', '#4f8fd6', '#ffd84a', '#ffffff'][k % 4]; g.save(); g.translate(x + 40 * Math.cos(k * 0.7 + i), y - 6 + 34 * Math.sin(k * 0.7 + i)); g.rotate(k); g.fillRect(-9, -3, 18, 6); g.restore(); }
    g.fillStyle = '#f7b6c9'; g.beginPath(); g.arc(x, y - 4, r * 0.25, 0, 7); g.fill(); g.stroke(); } });
add(TRK, new THREE.PlaneGeometry(3.4, 1.0625), mat('#ffffff', mural), -2.2, 1.12, Z1 + 0.075, { cast: false });
box(TRK, mat('#ffffff'), -3.6, 0.62, Z1 + 0.035, 2.6, 0.04, 0.26);          // fold-down shelf (top 0.66)
for (const x of [-3.6, -3.2, -2.8]) box(TRK, mat('#2f3440'), x + 0.1, 0.5, Z1 + 0.035, 0.03, 0.12, 0.2); // brackets
for (let i = 0; i < 5; i++) { const x = -3.45 + i * 0.5; box(TRK, mat('#fbe3ec'), x - 0.18, 0.66, Z1 + 0.08, 0.36, 0.12, 0.2);
  box(TRK, mat('#e0457b'), x - 0.18, 0.78, Z1 + 0.08, 0.36, 0.015, 0.2); }  // closed donut boxes with pink lids
// tip jar on the counter (glass + coins)
add(TRK, new THREE.CylinderGeometry(0.07, 0.07, 0.17, 18), mat('#cfe8f5'), -2.95, 1.73 + 0.085, -4.4, { cast: false });
for (let i = 0; i < 5; i++) add(TRK, new THREE.CylinderGeometry(0.025, 0.025, 0.008, 12), mat('#e9c46a'), -2.95 + 0.03 * Math.cos(i * 2), 1.74 + i * 0.012, -4.4 + 0.03 * Math.sin(i * 2), { cast: false });
// box of glazed donuts on the counter
export const DBOX = [-2.45, 1.73, -4.45];
box(TRK, mat('#fbe3ec'), DBOX[0] - 0.3, DBOX[1], DBOX[2] - 0.2, 0.6, 0.05, 0.4);
add(TRK, new THREE.BoxGeometry(0.6, 0.02, 0.36), mat('#fbe3ec'), DBOX[0], DBOX[1] + 0.08, DBOX[2] - 0.38, { rx: -1.4 }); // open lid leaning back
for (let i = 0; i < 6; i++) { const x = DBOX[0] - 0.18 + (i % 3) * 0.18, z = DBOX[2] - 0.08 + Math.floor(i / 3) * 0.17;
  const d = add(TRK, new THREE.TorusGeometry(0.06, 0.032, 10, 18), mat(i === 4 ? '#7a4a2f' : '#f2c98a'), x, DBOX[1] + 0.085, z, { rx: Math.PI / 2 });
  add(TRK, new THREE.TorusGeometry(0.06, 0.02, 8, 18), mat(i === 4 ? '#5a3424' : '#fff4dc'), x, DBOX[1] + 0.105, z, { rx: Math.PI / 2, cast: false }); }
// flip sign on the counter (pivot at its top bar): face A "$3 EACH", face B "HALF OFF"
export const SIGN = [-1.72, 1.73, -4.4];
const sgn = new THREE.Group(); sgn.position.set(SIGN[0], SIGN[1] + 0.42, SIGN[2]); TRK.add(sgn);
box(TRK, mat('#2f3440'), SIGN[0] - 0.2, SIGN[1], SIGN[2] - 0.02, 0.03, 0.46, 0.04); box(TRK, mat('#2f3440'), SIGN[0] + 0.17, SIGN[1], SIGN[2] - 0.02, 0.03, 0.46, 0.04);
box(TRK, mat('#2f3440'), SIGN[0] - 0.2, SIGN[1] + 0.42, SIGN[2] - 0.02, 0.4, 0.03, 0.04);
const signA = txt('sign3', 256, 192, '#ffffff', '#2a1630', '$3 EACH', 56), signB = txt('signhalf', 256, 192, '#ffd84a', '#c2185b', 'HALF OFF', 50);
const pA = T(add(sgn, new THREE.PlaneGeometry(0.3, 0.36), flat('#ffffff', signA), 0, -0.2, 0.012, { cast: false }), 'flip sign A');
const pB = T(add(sgn, new THREE.PlaneGeometry(0.3, 0.36), flat('#ffffff', signB), 0, -0.2, -0.012, { ry: Math.PI, cast: false }), 'flip sign B');
add(sgn, new THREE.BoxGeometry(0.31, 0.37, 0.012), mat('#f4f1ea'), 0, -0.2, 0, { cast: false });

const L = { dir: [0.4, 0.85, 0.5], tgt: [0, 0, -2], lit: [1.44, 1.42, 1.36], shade: [0.6, 0.63, 0.84], lift: [0.03, 0.035, 0.06], bg: '#9ed4f2', sat: 1.08, tint: '#ffffff' };
export const SETS = { plaza: { group: G, light: L } };
export function setWorld(st) {
  sgn.rotation.y = Math.PI * (st.signFlip || 0); // spins on its vertical axis (hung from the top bar): $3 EACH -> HALF OFF
}
