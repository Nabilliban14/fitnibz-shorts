// Bedroom at night (Dec 14, "Four Pillows"): bed (top 0.55, head at the back wall, foot edge z -0.95), toggled pillow stacks,
// nightstand + lamp + cookie box, window with night city, dresser, rug, poster. Decals ≥3 cm off the wall face (z -3.2).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 22), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
export const BED = { top: 0.55, foot: -0.95, head: -3.0 }, NIGHT = [1.3, 0.62, -2.65];
export function cookieBox(parent) { const G = new THREE.Group(); parent.add(G);
  const lab = mat('#ffffff', ctex('mintBox', 256, 192, (g, w, h) => { g.fillStyle = '#56a85e'; g.fillRect(0, 0, w, h); g.fillStyle = '#6b3e22'; g.fillRect(0, h * 0.3, w, h * 0.42);
    g.fillStyle = '#ffffff'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MINT', w / 2, h * 0.42); g.fillText('CHOC', w / 2, h * 0.62); g.strokeStyle = '#2a1630'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10); }));
  add(G, new THREE.BoxGeometry(0.26, 0.2, 0.08), [mat('#56a85e'), mat('#56a85e'), mat('#56a85e'), mat('#56a85e'), lab, mat('#56a85e')], 0, 0.1, 0); return G; }
export function makeBedroom(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  const wall = mat('#ffffff', P.plaster('#3d4a7a', 'brw')), side = mat('#ffffff', P.plaster('#34406b', 'brw2'));
  box(G, mat('#ffffff', P.wood('#8a6a4a', '#4a3322', 'brfloor')), -5, -0.1, -3.4, 10, 0.1, 8, 1.2, { cast: false });
  box(G, wall, -5, 0, -3.4, 10, 3, 0.2, 2.5, { cast: false });
  box(G, side, -5.2, 0, -3.4, 0.2, 3, 8, 2.5, { cast: false }); box(G, side, 5, 0, -3.4, 0.2, 3, 8, 2.5, { cast: false });
  box(G, mat('#2f3a63'), -5, 2.95, -3.4, 10, 0.1, 8, 0, { cast: false });
  // window (frame box + night view plane 4 cm in front of the wall face z -3.2)
  box(G, mat('#f4f1ea'), -3.3, 1.0, -3.24, 1.5, 1.3, 0.08, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(1.3, 1.1), flat('#ffffff', P.cityNight()), -2.55, 1.65, -3.12, { cast: false, recv: false });
  box(G, mat('#f4f1ea'), -2.58, 1.0, -3.09, 0.06, 1.3, 0.05, 0, { cast: false });
  // poster above the bed (plane 4 cm off the wall)
  add(G, new THREE.PlaneGeometry(0.9, 0.6), mat('#ffffff', P.poster('#f2a02c', '#c39be0', '#2a9d8f')), 0, 2.25, -3.16, { cast: false });
  // bed: frame, mattress, duvet, headboard
  box(G, mat('#7a5532'), -0.85, 0.12, BED.head, 1.7, 0.2, 2.05);
  box(G, mat('#f4f1ea'), -0.8, 0.32, BED.head + 0.02, 1.6, 0.16, 2.0);
  box(G, mat('#ffffff', P.plaster('#e8833a', 'duvet')), -0.82, 0.47, BED.head + 0.6, 1.64, 0.08, 1.45);
  box(G, mat('#ffffff', P.wood('#9a6a42', '#5a3b22', 'hb')), -0.9, 0.12, BED.head - 0.12, 1.8, 1.25, 0.1);
  for (const x of [-0.85, 0.79]) box(G, mat('#7a5532'), x, 0, BED.foot - 0.06, 0.06, 0.32, 0.06);
  // nightstand + lamp + cookie box spot
  box(G, mat('#ffffff', P.cabinet('#c98a4a')), 1.05, 0, -2.95, 0.5, 0.6, 0.45);
  cyl(G, 0.06, 0.08, 0.3, '#3b3f52', 1.2, 0.6, -2.85); const lamp = add(G, new THREE.CylinderGeometry(0.1, 0.18, 0.2, 20, 1, true), flat('#ffd98a'), 1.2, 1.0, -2.85);
  // dresser on the right with a plant, rug
  box(G, mat('#ffffff', P.cabinet('#a77b52')), 2.2, 0, -3.15, 1.2, 0.9, 0.5);
  cyl(G, 0.12, 0.1, 0.22, '#c4673f', 2.5, 0.9, -2.9); for (let i = 0; i < 5; i++) add(G, new THREE.SphereGeometry(0.11, 10, 8), mat(i % 2 ? '#3f8f4f' : '#56a85e'), 2.5 + 0.09 * Math.cos(i * 1.3), 1.2 + 0.06 * (i % 2), -2.9 + 0.09 * Math.sin(i * 1.3));
  box(G, mat('#ffffff', P.carpet('#8a4a6a')), -1.4, 0, -1.2, 2.8, 0.008, 1.6, 1.5, { cast: false });
  // pillows: her stack (x -0.42) and his side (x +0.42): count 1..4 each, toggled
  const pil = (x, i, c) => { const m = add(G, new THREE.BoxGeometry(0.62, 0.13, 0.42), mat(c), x, BED.top + 0.065 + i * 0.135, BED.head + 0.32); m.scale.set(1, 1, 1); return m; };
  const hers = [0, 1, 2, 3].map((i) => pil(-0.4, i, ['#ffffff', '#f8bbd0', '#ffffff', '#c39be0'][i]));
  const his = [0, 1, 2, 3].map((i) => pil(0.4, i, ['#ffffff', '#9fd0e6', '#ffffff', '#7cc36a'][i]));
  const L = { dir: [-0.35, 0.9, 0.5], tgt: [0, 0, -1.8], lit: [1.25, 1.2, 1.3], shade: [0.5, 0.52, 0.78], lift: [0.03, 0.03, 0.07], bg: '#2f3a63', sat: 1.05, tint: '#f4f1ff' };
  return { group: G, light: L, lamp, hers, his, setPillows(a, b) { hers.forEach((m, i) => { m.visible = i < a; }); his.forEach((m, i) => { m.visible = i < b; }); } };
}
