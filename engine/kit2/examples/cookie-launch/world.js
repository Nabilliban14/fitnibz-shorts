// Houston, We Have a Cookie Tin (Dec 22, cutting) — office on cookie-exchange day (reuses the Dec 13/14 break-room shell).
// Island = cookie-exchange table (red cloth top) with four Quest-style cookie boxes at the far end; two facing desks on the
// window side (Nadia x 2.6, Dev x 4.2), cards sit behind the desks facing the camera. Holiday tree, string lights, banner.
// Clock at 2:00 (exchange at 3 PM). Plain fictional packaging: "FROSTED COOKIES / 5g PROTEIN", no logos.
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

export const office = new THREE.Group();
scene.add(office);

const banner = ctex('xchBanner', 1024, 256, (g, w, h) => {
  g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 16; i++) { g.fillStyle = ['#ffffff', '#2f8f4f'][i % 2]; g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 64, 0); g.lineTo(i * 64 + 32, 42); g.closePath(); g.fill(); }
  g.fillStyle = '#ffffff'; g.font = 'bold 104px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COOKIE EXCHANGE', w / 2, h / 2 + 32);
  g.strokeStyle = '#2a1630'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
});
const sign3 = ctex('xchSign', 256, 160, (g, w, h) => {
  g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c0392b'; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
  g.fillStyle = '#2a1630'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TODAY', w / 2, 52); g.fillStyle = '#c0392b'; g.font = 'bold 64px sans-serif'; g.fillText('3 PM', w / 2, 112);
});
/** fictional protein frosted cookie box (front face): pink, frosted cookie drawing, plain text */
export const boxFront = ctex('qfBox', 256, 192, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#f48fb1'; g.fillRect(0, 0, w, 54);
  g.fillStyle = '#ffffff'; g.font = 'bold 23px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FROSTED COOKIES', w / 2, 29);
  g.fillStyle = '#c98a4a'; g.beginPath(); g.ellipse(84, 120, 52, 40, 0, 0, 7); g.fill(); g.fillStyle = '#fff1f6'; g.beginPath(); g.ellipse(84, 112, 44, 30, 0, 0, 7); g.fill();
  for (let i = 0; i < 9; i++) { g.fillStyle = ['#e8483f', '#4f8fd6', '#f2c14e', '#56a85e'][i % 4]; g.fillRect(56 + (i * 23) % 56, 96 + (i * 13) % 30, 9, 4); }
  g.fillStyle = '#2a1630'; g.font = 'bold 40px sans-serif'; g.fillText('5g', 192, 104); g.font = 'bold 26px sans-serif'; g.fillText('PROTEIN', 192, 140);
  g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
});
const boxSide = flat('#f48fb1');
export const BOXW = 0.2, BOXH = 0.15, BOXD = 0.06;
/** a cookie box group, origin at the bottom centre */
export function cookieBox() {
  const G = new THREE.Group();
  const mats = [mat('#f48fb1'), mat('#f48fb1'), mat('#ffffff'), mat('#f2f2f2'), mat('#ffffff', boxFront), mat('#ffffff')];
  const m = new THREE.Mesh(new THREE.BoxGeometry(BOXW, BOXH, BOXD), mats.map((x) => x));
  m.position.y = BOXH / 2; m.castShadow = true; m.receiveShadow = true; G.add(m);
  return G;
}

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
  // kitchenette (back wall, left)
  const cab = mat('#ffffff', P.cabinet('#f3efe6'));
  for (let i = 0; i < 6; i++) box(G, cab, -3.8 + i * 0.6, 0.08, -3.2, 0.6, 0.8, 0.6);
  box(G, mat('#3b3540'), -3.8, 0, -3.15, 3.6, 0.08, 0.55);
  box(G, mat('#ffffff', P.wood('#c99868', '#6a4326', 'top')), -3.85, 0.88, -3.22, 3.7, 0.05, 0.66, 0.6);
  for (let i = 0; i < 4; i++) box(G, cab, -3.8 + i * 0.6, 1.62, -3.2, 0.6, 0.72, 0.36);
  box(G, mat('#d8e3e8'), -3.8, 0.93, -3.16, 3.6, 0.69, 0.04, 0, { cast: false });
  box(G, mat('#2f2b33'), -3.35, 0.93, -3.1, 0.42, 0.52, 0.38);
  add(G, new THREE.CylinderGeometry(0.11, 0.1, 0.18, 18), mat('#e9eef2'), -3.14, 1.02, -2.93);
  // fridge
  box(G, mat('#dfe4e8'), 0.2, 0, -3.2, 0.85, 1.95, 0.72);
  box(G, mat('#a9b2b9'), 0.95, 0.95, -2.48, 0.04, 0.6, 0.04);
  box(G, mat('#a9b2b9'), 0.95, 1.6, -2.48, 0.04, 0.3, 0.04);
  add(G, new THREE.PlaneGeometry(0.34, 0.22), mat('#ffffff', sign3), 0.42, 1.45, -2.44, { cast: false });
  // plant left
  add(G, new THREE.CylinderGeometry(0.22, 0.18, 0.4, 16), mat('#c4673f'), -6.4, 0.2, -2.6);
  for (let i = 0; i < 7; i++) add(G, new THREE.SphereGeometry(0.2, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -6.4 + 0.18 * Math.cos(i * 0.9), 0.6 + 0.12 * (i % 3), -2.6 + 0.18 * Math.sin(i * 0.9));
  // window, clock 2:00, banner (all ≥3 cm in front of the wall face at z -3.2)
  box(G, mat('#f4f1ea'), 2.0, 0.9, -3.24, 2.6, 1.6, 0.08, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(2.4, 1.4), flat('#ffffff', P.cityDay()), 3.3, 1.7, -3.12, { cast: false, recv: false });
  box(G, mat('#f4f1ea'), 3.27, 0.9, -3.16, 0.06, 1.6, 0.06, 0, { cast: false });
  box(G, mat('#f4f1ea'), 2.0, 1.67, -3.16, 2.6, 0.06, 0.06, 0, { cast: false });
  add(G, new THREE.CircleGeometry(0.21, 40), flat('#ffffff', P.clockFace(2, 0)), 1.45, 2.3, -3.15, { cast: false, recv: false });
  add(G, new THREE.TorusGeometry(0.21, 0.025, 8, 40), mat('#2a2230'), 1.45, 2.3, -3.15);
  add(G, new THREE.PlaneGeometry(1.5, 0.375), flat('#ffffff', banner), -0.25, 2.45, -3.15, { cast: false, recv: false });
  // string lights along the back wall (bulbs 8 cm off the wall, wire 6 cm off)
  for (let i = 0; i <= 40; i++) { const x = -3.9 + i * 0.25, y = 2.78 - 0.07 * Math.abs(Math.sin(i * Math.PI / 4));
    add(G, new THREE.SphereGeometry(0.035, 10, 8), flat(['#ff5a4f', '#ffd84a', '#59c36a', '#5aa9ff'][i % 4]), x, y - 0.04, -3.12, { cast: false }); }
  // holiday tree between the fridge and the window
  add(G, new THREE.CylinderGeometry(0.2, 0.17, 0.32, 14), mat('#c0392b'), 1.55, 0.16, -2.65);
  for (const [y, r, h] of [[0.62, 0.55, 0.7], [1.0, 0.43, 0.6], [1.35, 0.3, 0.5]]) add(G, new THREE.ConeGeometry(r, h, 18), mat('#2f8f4f'), 1.55, y, -2.65);
  add(G, new THREE.OctahedronGeometry(0.08), flat('#ffd84a'), 1.55, 1.66, -2.65);
  for (let i = 0; i < 12; i++) { const a = i * 2.3, yy = 0.45 + (i % 4) * 0.25, r = 0.5 - (yy - 0.4) * 0.33;
    add(G, new THREE.SphereGeometry(0.035, 10, 8), mat(['#e8483f', '#f2c14e', '#4f8fd6'][i % 3]), 1.55 + r * Math.cos(a) * 1.0, yy, -2.65 + r * Math.sin(a) * 0.4 + 0.12); }
  // island = cookie-exchange table (red cloth top)
  box(G, mat('#ffffff', P.cabinet('#4f8fd6')), -0.85, 0.05, -0.38, 1.7, 0.83, 0.76);
  box(G, mat('#2f3448'), -0.8, 0, -0.33, 1.6, 0.06, 0.66);
  box(G, mat('#c0392b'), -0.97, 0.87, -0.48, 1.94, 0.05, 0.96);
  box(G, mat('#a93226'), -0.97, 0.72, 0.48, 1.94, 0.15, 0.02); // cloth drape on the front edge
  // desks on the window side: top y 0.76, front (camera side) panel at z -1.05
  const deskTop = mat('#ffffff', P.wood('#f0dcc0', '#8a6a45', 'desk')), leg = mat('#4a4f5c'), panel = mat('#e9e4d8');
  for (const dx of [2.6, 4.2]) {
    box(G, deskTop, dx - 0.65, 0.72, -1.75, 1.3, 0.04, 0.7);
    for (const sx of [-0.62, 0.58]) box(G, leg, dx + sx, 0, -1.72, 0.04, 0.72, 0.64);
    box(G, panel, dx - 0.62, 0.25, -1.08, 1.24, 0.47, 0.02);
    // monitor at the outer end, back to the camera, screen facing the sitter (kept off the face line)
    const mx = dx + (dx < 3 ? -0.42 : 0.42);
    box(G, mat('#2b2e36'), mx - 0.04, 0.76, -1.58, 0.08, 0.12, 0.08);
    box(G, mat('#2b2e36'), mx - 0.2, 0.86, -1.6, 0.4, 0.26, 0.03);
    // chair behind the desk: seat top 0.51, front edge z -2.0
    box(G, mat('#2f3448'), dx - 0.24, 0.43, -2.45, 0.48, 0.08, 0.45);
    box(G, mat('#2f3448'), dx - 0.24, 0.51, -2.52, 0.48, 0.6, 0.07);
    box(G, leg, dx - 0.03, 0, -2.25, 0.06, 0.43, 0.06);
  }
  box(G, mat('#ffffff', P.carpet('#9fb4c7')), 1.8, 0, -2.9, 3.6, 0.006, 2.3, 2, { cast: false });
  // mug + pencil cup on Dev's desk
  add(G, new THREE.CylinderGeometry(0.045, 0.04, 0.1, 16), mat('#4f8fd6'), 4.55, 0.81, -1.3);
  add(G, new THREE.CylinderGeometry(0.04, 0.04, 0.11, 14), mat('#56a85e'), 3.75, 0.815, -1.62);
}

// ---------------- props ----------------
// Nadia's sugar-cookie tin (round, red with a white band), open, lid leaning on its side; frosted cookies on top
export const TIN = [2.45, 0.76, -1.3];
const TING = new THREE.Group(); office.add(TING); TING.position.set(...TIN);
add(TING, new THREE.CylinderGeometry(0.15, 0.15, 0.09, 28), mat('#c0392b'), 0, 0.045, 0);
add(TING, new THREE.CylinderGeometry(0.152, 0.152, 0.03, 28), mat('#ffffff'), 0, 0.05, 0);
for (let k = 0; k < 7; k++) { const a = k * 0.9, r = k ? 0.085 : 0;
  add(TING, new THREE.CylinderGeometry(0.045, 0.045, 0.014, 18), mat('#e3b77a'), r * Math.cos(a), 0.098 + (k ? 0 : 0.012), r * Math.sin(a), { rx: k ? 0.12 * Math.sin(a) : 0, rz: k ? 0.12 * Math.cos(a) : 0 });
  add(TING, new THREE.CylinderGeometry(0.039, 0.039, 0.012, 18), mat(k % 2 ? '#ffffff' : '#f8bbd0'), r * Math.cos(a), 0.108 + (k ? 0 : 0.012), r * Math.sin(a), { rx: k ? 0.12 * Math.sin(a) : 0, rz: k ? 0.12 * Math.cos(a) : 0 }); }
// lid leaning against the tin's back
add(TING, new THREE.CylinderGeometry(0.155, 0.155, 0.02, 28), mat('#c0392b'), -0.33, 0.01, 0.08);
// phone lying on Nadia's desk (picked up in shot 5)
export const DPHONE = [2.92, 0.76, -1.3];
const DPH = new THREE.Group(); office.add(DPH); DPH.position.set(...DPHONE);
add(DPH, new THREE.BoxGeometry(0.075, 0.012, 0.15), mat('#2b2e36'), 0, 0.006, 0);
add(DPH, new THREE.BoxGeometry(0.065, 0.004, 0.138), flat('#3d4560'), 0, 0.014, 0);
// four other cookie boxes on the exchange table (top y 0.92), standing upright, fronts to the camera
export const OTHERS = [[0.24, 0.05], [0.47, -0.4], [0.68, 0.08], [0.88, -0.1]];
export const NADBOX = [-0.5, 0.06];
const OTHG = OTHERS.map(([x, z]) => { const b = cookieBox(); office.add(b); b.position.set(x, 0.92, z); b.rotation.y = 0.05 * Math.sin(x * 9); return b; });
// Nadia's box (held / on the table), Dev's box (one of the four, lifted in the last shot)
const NB = cookieBox(); office.add(NB);
export const SETS = {
  office: { group: office, light: { dir: [-0.45, 0.85, 0.5], tgt: [1, 0, -0.8], lit: [1.42, 1.38, 1.3], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#cfe6d6', sat: 1.06, tint: '#ffffff' } },
};
/** st.tin (bool), st.dphone (bool), st.nbox: null | [x, y, z, ry] (bottom centre), st.devBox: null | [x, y, z] (lifts OTHERS[2]) */
export function setWorld(st) {
  TING.visible = st.tin !== false; DPH.visible = !!st.dphone;
  NB.visible = !!st.nbox; if (st.nbox) { NB.position.set(st.nbox[0], st.nbox[1], st.nbox[2]); NB.rotation.y = st.nbox[3] || 0; }
  const d = OTHG[1]; if (st.devBox) d.position.set(...st.devBox); else d.position.set(OTHERS[1][0], 0.92, OTHERS[1][1]);
}
