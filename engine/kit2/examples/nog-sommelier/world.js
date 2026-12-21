// Notes of Nutmeg and Regret — holiday living room at night (new set).
// Back wall face z -3.2 (deep burgundy wallpaper), window with snowy night view (x 0.9..1.9), string lights along the top,
// Christmas tree at x -1.75 z -2.6 with presents, couch on the right back wall, drinks table (white cloth, top 0.92,
// x -0.35..0.95, z -2.1..-1.55) with eggnog carton, punch bowl, glasses and a silver spit bucket on a stand at its right end.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const G = new THREE.Group(); scene.add(G);
const cyl = (r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 24), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
export const TABLE = { x0: -0.35, x1: 0.95, z0: -2.1, z1: -1.55, top: 0.92 };
export const BUCKET = [1.22, 0.98, -1.86]; // rim centre (on its own stand right of the table)
export const CARTON = [0.5, TABLE.top, -2.0];
export const CALIFIA = [0.3, TABLE.top, -1.95]; // right of the hand-off point, clear of Celeste in every shot from the hand-off on
// floor + walls
box(G, mat('#ffffff', P.wood('#8a5a3a', '#4a2e1c', 'nsfloor')), -4, -0.1, -6, 8, 0.1, 9, 1.2, { cast: false });
const paper = ctex('nspaper', 512, 512, (g, w, h) => {
  g.fillStyle = '#7a2632'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#86303c'; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 30, h); // soft stripes
  g.fillStyle = 'rgba(242,209,107,0.35)'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.beginPath(); g.arc(i * 64 + 47, j * 64 + 32, 4, 0, 7); g.fill(); }
});
box(G, mat('#ffffff', paper), -4, 0, -3.4, 4.9, 3, 0.2, 1.0, { cast: false }); // left of window x -4..0.9
box(G, mat('#ffffff', paper), 1.9, 0, -3.4, 2.5, 3, 0.2, 1.0, { cast: false });
box(G, mat('#ffffff', paper), 0.9, 0, -3.4, 1.0, 0.95, 0.2, 1.0, { cast: false });
box(G, mat('#ffffff', paper), 0.9, 2.25, -3.4, 1.0, 0.75, 0.2, 1.0, { cast: false });
box(G, mat('#6e2230'), -4.2, 0, -6, 0.2, 3, 9, 0, { cast: false }); box(G, mat('#6e2230'), 4.4, 0, -6, 0.2, 3, 9, 0, { cast: false });
box(G, mat('#3a2228'), -4, 2.95, -6, 8.4, 0.1, 9, 0, { cast: false });
// wainscot / baseboard (3 cm proud)
box(G, mat('#f4ecd8'), -4, 0, -3.2, 8.4, 0.12, 0.03, 0, { cast: false });
// window: night sky with snow, white frame 4 cm proud of the wall face
const night = ctex('nsnight', 256, 320, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#13183a'); gr.addColorStop(1, '#2c3a6e'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = '#e8eef9'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 16) g.lineTo(x, h - 50 - 18 * Math.sin(x * 0.03)); g.lineTo(w, h); g.fill();
  g.fillStyle = '#ffffff'; for (let i = 0; i < 60; i++) { g.beginPath(); g.arc((i * 73) % w, (i * 131) % (h - 60), 2 + (i % 3), 0, 7); g.fill(); }
  g.fillStyle = '#f6f1c9'; g.beginPath(); g.arc(200, 60, 22, 0, 7); g.fill();
});
add(G, new THREE.PlaneGeometry(1.0, 1.3), flat('#ffffff', night), 1.4, 1.6, -3.32, { cast: false, recv: false });
for (const [x, y, w, h] of [[0.86, 0.91, 1.08, 0.06], [0.86, 2.23, 1.08, 0.06], [0.86, 0.91, 0.06, 1.38], [1.88, 0.91, 0.06, 1.38], [1.37, 0.91, 0.04, 1.38], [0.86, 1.55, 1.08, 0.04]]) box(G, mat('#f4f1ea'), x, y, -3.24, w, h, 0.08, 0, { cast: false });
box(G, mat('#f4f1ea'), 0.82, 0.86, -3.2, 1.16, 0.05, 0.16, 0, { cast: false }); // sill
// garland + string lights along the top of the back wall (bulbs 6 cm in front of the wall)
const garl = mat('#2f6b45');
for (let i = 0; i < 26; i++) { const x = -3.2 + i * 0.26; add(G, new THREE.SphereGeometry(0.07, 10, 8), garl, x, 2.62 - 0.08 * Math.sin((i % 6) / 6 * Math.PI), -3.11, { cast: false }); }
const BULB = ['#ffd84a', '#e8483f', '#5fd0e8', '#7cc36a', '#f06ea9'];
for (let i = 0; i < 25; i++) { const x = -3.07 + i * 0.26; add(G, new THREE.SphereGeometry(0.03, 8, 6), flat(BULB[i % 5]), x, 2.52 - 0.08 * Math.sin((i % 6) / 6 * Math.PI), -3.04, { cast: false, recv: false }); }
// Christmas tree: stacked cones, ornaments, star, presents
const TX = -1.75, TZ = -2.6;
cyl(0.07, 0.08, 0.25, '#5a3b22', TX, 0, TZ);
for (const [y, r, h] of [[0.2, 0.75, 0.75], [0.7, 0.6, 0.7], [1.15, 0.45, 0.6], [1.55, 0.3, 0.5]]) add(G, new THREE.ConeGeometry(r, h, 20), mat('#2f7a4a'), TX, y + h / 2, TZ);
const ORN = ['#e8483f', '#f2c14e', '#4f8fd6', '#f06ea9', '#ffffff'];
for (let i = 0; i < 18; i++) { const t = i / 18, y = 0.35 + t * 1.45, r = 0.68 * (1 - t * 0.82) + 0.02, a = i * 2.4; add(G, new THREE.SphereGeometry(0.045, 10, 8), mat(ORN[i % 5]), TX + r * Math.sin(a), y, TZ + r * Math.cos(a), { cast: false }); }
const starS = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? 0.05 : 0.12; i ? starS.lineTo(r * Math.cos(a), r * Math.sin(a)) : starS.moveTo(r * Math.cos(a), r * Math.sin(a)); }
add(G, new THREE.ExtrudeGeometry(starS, { depth: 0.03, bevelEnabled: false }), flat('#ffd84a'), TX, 2.1, TZ, { cast: false });
for (const [x, z, s, c, rb] of [[-2.25, -2.3, 0.3, '#e8483f', '#f2c14e'], [-1.4, -2.15, 0.26, '#4f8fd6', '#ffffff'], [-1.85, -2.05, 0.22, '#f2c14e', '#e8483f']]) {
  box(G, mat(c), x - s / 2, 0, z - s / 2, s, s * 0.8, s); box(G, mat(rb), x - 0.025, 0, z - s / 2 - 0.005, 0.05, s * 0.8 + 0.006, s + 0.01, 0, { cast: false }); }
// couch on the right back wall (background guests stand in front of it)
const cf = mat('#ffffff', P.plaster('#2f5f6e', 'nscouch'));
box(G, cf, 2.0, 0.12, -3.15, 2.0, 0.32, 0.75); box(G, cf, 2.0, 0.12, -3.2, 2.0, 0.85, 0.2); box(G, cf, 1.9, 0.12, -3.15, 0.15, 0.55, 0.75); box(G, cf, 3.95, 0.12, -3.15, 0.15, 0.55, 0.75);
box(G, mat('#f2c14e'), 2.3, 0.44, -2.95, 0.36, 0.3, 0.1, 0, { rz: 0.15 });
// rug
box(G, mat('#ffffff', P.carpet('#c9a36a')), -1.2, 0, -2.6, 3.0, 0.008, 1.8, 1.5, { cast: false });
// drinks table: white tablecloth box (cloth drapes to 0.12), red runner on top (3 mm proud), legs hidden by cloth
const T = TABLE;
box(G, mat('#f7f3ea'), T.x0, 0.1, T.z0, T.x1 - T.x0, T.top - 0.1, T.z1 - T.z0);
box(G, mat('#b3263f'), T.x0 + 0.1, T.top, T.z0 - 0.005, T.x1 - T.x0 - 0.2, 0.006, T.z1 - T.z0 + 0.01, 0, { cast: false });
box(G, mat('#b3263f'), T.x0 + 0.1, T.top - 0.25, T.z1 - 0.002, T.x1 - T.x0 - 0.2, 0.25, 0.006, 0, { cast: false }); // runner hangs over the front
// punch bowl with eggnog + ladle
cyl(0.05, 0.07, 0.04, '#d9e6ee', 0.8, T.top + 0.006, -1.95);
add(G, new THREE.SphereGeometry(0.17, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#d9e6ee'), 0.8, T.top + 0.21, -1.95);
add(G, new THREE.CircleGeometry(0.155, 24), mat('#f3e3b8'), 0.8, T.top + 0.18, -1.95, { rx: -Math.PI / 2, cast: false });
// glasses on the table: stemmed tasting glasses (eggnog filled)
const glass = (x, z, fill) => { cyl(0.035, 0.035, 0.006, '#dfe8ee', x, T.top + 0.006, z); cyl(0.006, 0.006, 0.08, '#dfe8ee', x, T.top + 0.012, z);
  cyl(0.045, 0.03, 0.08, '#e7eef3', x, T.top + 0.09, z); if (fill) cyl(0.04, 0.03, 0.05, fill, x, T.top + 0.093, z); };
glass(0.56, -1.68, '#f3e3b8'); glass(0.7, -1.64, '#f3e3b8'); glass(0.36, -1.7, null);
// his own tasting glass set down at x 0.36 (from the hand-off on): eggnog, then (spit shot) her dairy-free nog after the swap
const tgFill = add(G, new THREE.CylinderGeometry(0.04, 0.03, 0.035, 24), mat('#f3e3b8'), 0.36, T.top + 0.093 + 0.0175, -1.7);
// eggnog carton (plain neutral label)
const nogT = ctex('nsnog', 256, 384, (g, w, h) => { g.fillStyle = '#fff6dc'; g.fillRect(0, 0, w, h); g.fillStyle = '#b3263f'; g.fillRect(0, 70, w, 120);
  g.fillStyle = '#ffffff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillText('EGG', w / 2, 125); g.fillText('NOG', w / 2, 180);
  g.fillStyle = '#2f6b45'; g.font = 'bold 34px sans-serif'; g.fillText('HOLIDAY', w / 2, 260); g.fillStyle = '#c9a36a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(50 + i * 40, 320, 8, 0, 7); g.fill(); } });
const nog = new THREE.Group(); G.add(nog); nog.position.set(...CARTON);
add(nog, new THREE.BoxGeometry(0.14, 0.26, 0.14), [mat('#fff6dc'), mat('#fff6dc'), mat('#fff6dc'), mat('#fff6dc'), mat('#ffffff', nogT), mat('#fff6dc')], 0, 0.13, 0);
add(nog, new THREE.BoxGeometry(0.14, 0.06, 0.1), mat('#fff6dc'), 0, 0.29, 0, { rx: 0 });
// Califia-style carton (only after the phone moment; plain label, no logo)
const calT = ctex('nscal2', 512, 384, (g, w, h) => { g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a9d8f'; g.fillRect(0, 60, w, 140);
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.font = 'bold 40px sans-serif'; g.fillText('HOLIDAY', w / 2, 118); g.font = 'bold 56px sans-serif'; g.fillText('NOG', w / 2, 178);
  g.fillStyle = '#7a4a2f'; g.font = 'bold 30px sans-serif'; g.fillText('DAIRY-FREE', w / 2, 256); g.fillStyle = '#56a85e'; g.beginPath(); g.ellipse(w / 2, 320, 34, 20, 0.4, 0, 7); g.fill(); }); // text kept in the front third of the wrap
const cal = new THREE.Group(); G.add(cal); cal.position.set(...CALIFIA);
add(cal, new THREE.CylinderGeometry(0.065, 0.065, 0.28, 20), [mat('#ffffff', calT), mat('#f4f1ea'), mat('#f4f1ea')], 0, 0.14, 0, { ry: Math.PI });
add(cal, new THREE.CylinderGeometry(0.03, 0.05, 0.05, 16), mat('#f4f1ea'), 0, 0.305, 0); add(cal, new THREE.CylinderGeometry(0.025, 0.025, 0.03, 12), mat('#2a9d8f'), 0, 0.34, 0);
// spit bucket: silver ice bucket on a dark wood stand (rim at 0.98)
const B = BUCKET;
for (const [dx, dz] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) cyl(0.015, 0.015, 0.72, '#3a2418', B[0] + dx, 0, B[2] + dz);
box(G, mat('#3a2418'), B[0] - 0.16, 0.72, B[2] - 0.16, 0.32, 0.04, 0.32);
cyl(0.13, 0.1, 0.22, '#c9ccd2', B[0], 0.76, B[2]); cyl(0.135, 0.135, 0.02, '#e3e6ea', B[0], 0.97, B[2]);
add(G, new THREE.TorusGeometry(0.06, 0.008, 6, 16, Math.PI), mat('#e3e6ea'), B[0] - 0.13, 0.9, B[2], { ry: Math.PI / 2 });
add(G, new THREE.CircleGeometry(0.11, 20), mat('#8f949c'), B[0], 0.96, B[2], { rx: -Math.PI / 2, cast: false });
// floor lamp left of the window for warm light
cyl(0.012, 0.012, 1.55, '#2a2230', 0.55, 0, -3.0); cyl(0.16, 0.18, 0.03, '#2a2230', 0.55, 0, -3.0);
add(G, new THREE.CylinderGeometry(0.14, 0.24, 0.3, 20, 1, true), flat('#ffe1a3'), 0.55, 1.62, -3.0);
const L = { dir: [0.35, 0.9, 0.6], tgt: [0, 0, -2.0], lit: [1.32, 1.18, 1.02], shade: [0.6, 0.48, 0.62], lift: [0.05, 0.03, 0.05], bg: '#1a1428', sat: 1.08, tint: '#fff1e2' };
export const SETS = { party: { group: G, light: L } };
export function setWorld(st) {
  cal.visible = !!st.califia;
  tgFill.visible = !!st.tableGlass; if (st.tableGlass) tgFill.material = mat(st.tableGlass);
}
