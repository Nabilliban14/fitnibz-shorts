// Now Hiring: Breakfast (Dec 24, bulking) — NEW set: a small office interview room.
// Back wall face z -2.0 (window with a city view on the left, NOW HIRING: BREAKFAST banner, wall clock), filing cabinet right,
// potted plant left. Desk (top 0.75) x -0.75..0.45, z -0.55..0.15 with a front modesty panel and a nameplate. Kwame sits behind it
// on a rolling office chair (seat 0.47, front edge z -0.85, the chair rolls with him in x). Applicant chair (seat 0.47) beside the
// desk at x 0.85, z -0.75, facing the camera. Hero props: the rice cake (same model + scale everywhere: upright on the chair,
// carried, then flat on the desk corner), the POWER CAKES box, the résumé clipboard, the coffee mug.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const TEXTPROPS = [];
const reg = (name, set, obj, opt = {}) => { TEXTPROPS.push({ name, set, obj, ...opt }); return obj; };
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z, o = {}) => add(g, new THREE.SphereGeometry(r, 16, 12), typeof c === 'string' ? mat(c) : c, x, y, z, o);
const txt = (key, w, h, bg, draw) => ctex(key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; draw(g, w, h); });

// ---- room
box(G, mat('#ffffff', P.carpet('#8d97a6')), -6, -0.1, -2.2, 12, 0.1, 9, 2, { cast: false });
const wallM = mat('#e4ecf1');
box(G, wallM, -6, 0, -2.2, 12, 3.4, 0.2, 2, { cast: false });                 // back wall, face z -2.0
box(G, mat('#5b6b7d'), -6, 0, -2.0, 12, 0.12, 0.03, 0, { cast: false });      // baseboard (3 cm proud)
// window (left): city view plane 3 cm in front of the wall face, frame bars proud of it
add(G, new THREE.PlaneGeometry(1.0, 1.0), flat('#ffffff', P.cityDay()), -1.35, 1.55, -1.97, { cast: false, recv: false });
const fr = mat('#f4f6f8');
box(G, fr, -1.9, 1.0, -1.97, 1.1, 0.06, 0.06); box(G, fr, -1.9, 2.04, -1.97, 1.1, 0.06, 0.06);
box(G, fr, -1.9, 1.0, -1.97, 0.06, 1.1, 0.06); box(G, fr, -0.86, 1.0, -1.97, 0.06, 1.1, 0.06);
box(G, fr, -1.38, 1.0, -1.965, 0.04, 1.1, 0.04); box(G, fr, -1.9, 1.53, -1.965, 1.1, 0.04, 0.04);
box(G, fr, -1.96, 0.94, -1.98, 1.22, 0.05, 0.14);                              // sill
// banner NOW HIRING: BREAKFAST (box 2 cm thick, front 4 cm proud of the wall)
const banT = txt('hireBan', 1024, 230, '#ffd84a', (g, w, h) => { g.strokeStyle = '#2a1630'; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  g.fillStyle = '#e8483f'; g.font = 'bold 84px sans-serif'; g.fillText('NOW HIRING:', w / 2, 72); g.fillStyle = '#2a1630'; g.font = 'bold 104px sans-serif'; g.fillText('BREAKFAST', w / 2, 162); });
const banM = mat('#ffd84a');
export const BANNER = reg('banner', 'office', add(G, new THREE.BoxGeometry(1.1, 0.25, 0.02), [banM, banM, banM, banM, flat('#ffffff', banT), banM], -0.2, 2.2, -1.96, { cast: false }));
for (const x of [-0.7, 0.3]) sph(G, 0.022, '#d64545', x, 2.3, -1.94);           // pins
// wall clock (right), 4 cm proud
add(G, new THREE.CylinderGeometry(0.17, 0.17, 0.04, 28), mat('#ffffff', P.clockFace(7, 5)), 1.45, 2.15, -1.97, { rx: Math.PI / 2 });
// filing cabinet (right, against the wall)
box(G, mat('#8f9aa6'), 1.25, 0, -1.98, 0.55, 1.25, 0.5);
for (let d = 0; d < 3; d++) { box(G, mat('#aab4bf'), 1.29, 0.08 + d * 0.39, -1.48, 0.47, 0.33, 0.03); box(G, mat('#3b3f52'), 1.45, 0.3 + d * 0.39, -1.45, 0.15, 0.03, 0.03); }
cyl(G, 0.12, 0.1, 0.06, '#d8dde3', 1.5, 1.25, -1.75);                           // paper tray on top
box(G, mat('#ffffff'), 1.41, 1.31, -1.83, 0.18, 0.02, 0.16);
// potted plant (left corner)
cyl(G, 0.2, 0.15, 0.4, '#c4673f', -1.75, 0, -1.55);
for (let i = 0; i < 7; i++) sph(G, 0.17, i % 2 ? '#3f8f4f' : '#56a85e', -1.75 + 0.15 * Math.cos(i * 0.9), 0.62 + 0.11 * (i % 3), -1.55 + 0.13 * Math.sin(i * 0.9));
// small bookshelf under the window
box(G, mat('#a7774f'), -1.95, 0, -1.95, 1.0, 0.7, 0.32);
for (let i = 0; i < 6; i++) box(G, mat(['#d64545', '#4f8fd6', '#f2c14e', '#56a85e', '#7b5ea7', '#e8833a'][i]), -1.88 + i * 0.14, 0.7, -1.85, 0.1, 0.22 + (i % 3) * 0.04, 0.16);

// ---- desk
export const DTOP = 0.75, DESK = { x0: -0.75, x1: 0.45, z0: -0.55, z1: 0.15 };
const wood = mat('#ffffff', P.wood('#b9875a', '#9a6b42', 'hireDesk'));
box(G, wood, DESK.x0, DTOP - 0.04, DESK.z0, DESK.x1 - DESK.x0, 0.04, DESK.z1 - DESK.z0);
box(G, mat('#9a6b42'), DESK.x0 + 0.03, 0.1, DESK.z1 - 0.06, DESK.x1 - DESK.x0 - 0.06, DTOP - 0.14, 0.03);   // modesty panel
for (const x of [DESK.x0 + 0.03, DESK.x1 - 0.07]) box(G, mat('#7a5233'), x, 0, DESK.z0 + 0.03, 0.04, DTOP - 0.04, DESK.z1 - DESK.z0 - 0.06);
// nameplate on the desk front edge (wedge block, text face toward the camera)
const npT = txt('hireNP', 512, 128, '#2a1630', (g, w, h) => { g.fillStyle = '#ffd84a'; g.font = 'bold 50px sans-serif'; g.fillText('KWAME', w / 2, 46); g.fillStyle = '#ffffff'; g.font = 'bold 30px sans-serif'; g.fillText('HIRING MANAGER', w / 2, 96); });
const npM = mat('#2a1630');
export const NAMEPLATE = reg('nameplate', 'office', add(G, new THREE.BoxGeometry(0.3, 0.075, 0.03), [npM, npM, npM, npM, flat('#ffffff', npT), npM], -0.15, 0.42, DESK.z1 - 0.005, {}));
// pen cup + laptop-free desk; a little stack of folders at the left end
cyl(G, 0.035, 0.035, 0.1, '#4f8fd6', -0.65, DTOP, -0.4); for (const [dx, c] of [[-0.01, '#d64545'], [0.012, '#2a1630']]) add(G, new THREE.CylinderGeometry(0.005, 0.005, 0.14, 6), mat(c), -0.65 + dx, DTOP + 0.12, -0.4, { rz: dx * 8 });
for (let i = 0; i < 3; i++) box(G, mat(['#f2c14e', '#e8833a', '#56a85e'][i]), -0.7, DTOP + i * 0.012, -0.25, 0.24, 0.012, 0.18);

// ---- Kwame's rolling office chair (group; x set per frame) — seat 0.47, front edge z -0.85
export const SEATH = 0.47, KZ = -0.6;
export const OCHAIR = new THREE.Group(); G.add(OCHAIR); OCHAIR.position.z = 0.22;   // chair pulled up to the desk (seat front edge z -0.63)
const blk = mat('#2b2e36');
box(OCHAIR, blk, -0.23, 0.43, -1.3, 0.46, 0.06, 0.45);
box(OCHAIR, blk, -0.22, 0.55, -1.33, 0.44, 0.6, 0.06);
add(OCHAIR, new THREE.CylinderGeometry(0.03, 0.03, 0.33, 10), mat('#8f9aa6'), 0, 0.26, -1.08);
for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; add(OCHAIR, new THREE.BoxGeometry(0.3, 0.03, 0.04), mat('#3b3f52'), Math.cos(a) * 0.14, 0.07, -1.08 + Math.sin(a) * 0.14, { ry: -a });
  sph(OCHAIR, 0.03, '#1b1b22', Math.cos(a) * 0.27, 0.03, -1.08 + Math.sin(a) * 0.27); }

// ---- applicant chair (seat 0.47, facing the camera, turned a little toward Kwame)
export const ACH = { x: 0.85, z: -0.78, ry: -0.25 };
const AC = new THREE.Group(); G.add(AC); AC.position.set(ACH.x, 0, ACH.z); AC.rotation.y = ACH.ry;
const red = mat('#c94f3d');
box(AC, red, -0.22, 0.43, -0.22, 0.44, 0.05, 0.44);
box(AC, red, -0.22, 0.48, -0.24, 0.44, 0.5, 0.05);
for (const [dx, dz] of [[-0.2, -0.2], [0.17, -0.2], [-0.2, 0.17], [0.17, 0.17]]) box(AC, mat('#3b3f52'), dx, 0, dz, 0.03, 0.43, 0.03);

// ---- the rice cake (hero): puffed disc, face along local +z, grain texture, little eyes, clip-on name badge
export const RC_R = 0.15, RC_T = 0.055;
const grainT = ctex('rcGrain', 256, 256, (g, w, h) => { g.fillStyle = '#efdcb0'; g.fillRect(0, 0, w, h);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) { const x = r() * w, y = r() * h, a = r() * 3; g.fillStyle = r() > 0.5 ? '#fbf0d2' : '#e3c891'; g.beginPath(); g.ellipse(x, y, 9, 5.5, a, 0, 7); g.fill(); g.strokeStyle = 'rgba(150,110,60,0.45)'; g.lineWidth = 1.5; g.stroke(); } });
export const RICE = new THREE.Group(); G.add(RICE);
const rcM = mat('#ffffff', grainT);
add(RICE, new THREE.CylinderGeometry(RC_R, RC_R, RC_T, 40), rcM, 0, 0, 0, { rx: Math.PI / 2 });
add(RICE, new THREE.TorusGeometry(RC_R - 0.005, RC_T / 2 + 0.004, 10, 40), mat('#e9d29f'), 0, 0, 0);
for (const sx of [-1, 1]) { sph(RICE, 0.022, '#ffffff', sx * 0.045, 0.045, RC_T / 2 + 0.008); sph(RICE, 0.011, '#1b1b22', sx * 0.045, 0.043, RC_T / 2 + 0.026); }
const badgeT = txt('rcBadge', 256, 96, '#ffffff', (g, w, h) => { g.fillStyle = '#4f8fd6'; g.fillRect(0, 0, w, 22); g.fillStyle = '#1f2937'; g.font = 'bold 44px sans-serif'; g.fillText('RICE CAKE', w / 2, 60); g.strokeStyle = '#1f2937'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
const bM = mat('#ffffff');
export const BADGE = reg('rice cake badge', 'office', add(RICE, new THREE.BoxGeometry(0.13, 0.049, 0.008), [bM, bM, bM, bM, flat('#ffffff', badgeT), bM], 0, -0.055, RC_T / 2 + 0.03, { cast: false }));
box(RICE, mat('#9aa3ad'), -0.012, -0.034, RC_T / 2 + 0.005, 0.024, 0.02, 0.022);   // clip joining badge to the cake

// ---- POWER CAKES box (applicant #2), origin bottom centre
const pcT = txt('pcBox', 256, 360, '#7a4a2f', (g, w, h) => { g.fillStyle = '#f4ecd8'; g.font = 'bold 40px sans-serif'; g.fillText('KODIAK', w / 2, 44);
  g.fillStyle = '#ffd84a'; g.font = 'bold 50px sans-serif'; g.fillText('POWER', w / 2, 104); g.fillText('CAKES', w / 2, 156);
  for (let i = 0; i < 3; i++) { g.fillStyle = '#e3a05a'; g.beginPath(); g.ellipse(w / 2, 280 - i * 22, 78, 20, 0, 0, 7); g.fill(); g.strokeStyle = '#5a3420'; g.lineWidth = 4; g.stroke(); }
  g.fillStyle = '#f2c14e'; g.fillRect(w / 2 - 16, 206, 32, 20); g.fillStyle = '#f4ecd8'; g.font = 'bold 28px sans-serif'; g.fillText('15g PROTEIN', w / 2, 332);
  g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); });
export const PBOX = new THREE.Group(); G.add(PBOX);
const pbS = mat('#7a4a2f');
reg('power cakes box', 'office', add(PBOX, new THREE.BoxGeometry(0.22, 0.31, 0.08), [pbS, pbS, pbS, pbS, flat('#ffffff', pcT), pbS], 0, 0.155, 0));

// ---- résumé clipboard: origin = centre, face +z
const resT = txt('resume', 256, 340, '#fdfcf7', (g, w, h) => { g.fillStyle = '#1f3a5f'; g.font = 'bold 40px sans-serif'; g.fillText('RÉSUMÉ', w / 2, 60);
  g.fillStyle = '#1f2937'; g.font = 'bold 30px sans-serif'; g.fillText('RICE CAKE', w / 2, 120);
  g.font = 'bold 34px sans-serif'; g.fillStyle = '#c0392b'; g.fillText('35 CAL', w / 2, 190); g.fillText('1 G PROTEIN', w / 2, 240);
  g.strokeStyle = '#c9c1ad'; g.lineWidth = 3; for (const y of [150, 280, 305]) { g.beginPath(); g.moveTo(30, y); g.lineTo(w - 30, y); g.stroke(); } });
export const CLIP = new THREE.Group(); G.add(CLIP);
add(CLIP, new THREE.BoxGeometry(0.24, 0.32, 0.012), mat('#a7774f'), 0, 0, 0);
reg('resume', 'office', add(CLIP, new THREE.PlaneGeometry(0.2, 0.265), flat('#ffffff', resT), 0, -0.015, 0.009, { cast: false, recv: false }));
box(CLIP, mat('#9aa3ad'), -0.05, 0.13, 0.004, 0.1, 0.035, 0.02);

// ---- coffee mug: origin bottom centre
export const MUG = new THREE.Group(); G.add(MUG);
cyl(MUG, 0.045, 0.042, 0.1, '#4f8fd6', 0, 0, 0);
add(MUG, new THREE.CircleGeometry(0.04, 20), mat('#5a3420'), 0, 0.092, 0, { rx: -Math.PI / 2, cast: false });
add(MUG, new THREE.TorusGeometry(0.03, 0.009, 8, 16, Math.PI), mat('#4f8fd6'), 0.045, 0.05, 0, { rz: -Math.PI / 2 });

export const SETS = { office: { group: G, light: { dir: [-0.35, 0.85, 0.6], tgt: [0, 0, -0.8], lit: [1.42, 1.36, 1.26], shade: [0.6, 0.6, 0.78], lift: [0.03, 0.035, 0.05], bg: '#dfe8ee', sat: 1.06, tint: '#ffffff' } } };
const pose = (o, p) => { o.visible = !!p; if (p) { o.position.set(p[0], p[1], p[2]); o.rotation.set(p[3] || 0, p[4] || 0, p[5] || 0); } };
export function setWorld(st) {
  OCHAIR.position.x = st.chairX ?? -0.1;
  pose(RICE, st.rice); pose(PBOX, st.pbox); pose(CLIP, st.clip); pose(MUG, st.mug);
}
