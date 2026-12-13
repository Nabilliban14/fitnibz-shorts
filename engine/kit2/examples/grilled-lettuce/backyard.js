// Backyard BBQ set (Dec 14, "Dad Grilled Her Lettuce"): lawn, wooden fence, house wall with door + window, string lights,
// barrel grill (grate top y 0.98) with toggled food (lettuce halves / veggie patties), picnic table. Reusable.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 22), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const sph = (G, r, c, x, y, z) => add(G, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
export const GRILL = [0.55, 0.98, -1.35]; // grate centre (world, set origin x 0)
export function makeBackyard(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  box(G, mat('#ffffff', P.plaster('#7cc36a', 'lawn')), -10, -0.1, -6, 20, 0.1, 14, 3, { cast: false });
  // house wall on the left side of the back, fence on the right
  box(G, mat('#ffffff', P.plaster('#f4dfb4', 'house')), -8, 0, -4.4, 5.6, 3.4, 0.3, 2.5, { cast: false });
  box(G, mat('#7a5532'), -6.3, 0, -4.12, 1.0, 2.1, 0.06, 0, { cast: false });
  box(G, mat('#f4f1ea'), -4.4, 1.1, -4.12, 1.4, 1.0, 0.06, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(1.24, 0.84), flat('#ffffff', ctex('byWin', 128, 96, (g, w, h) => { g.fillStyle = '#9fd0e6'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(255,255,255,0.4)'; g.beginPath(); g.moveTo(20, 0); g.lineTo(50, 0); g.lineTo(20, h); g.lineTo(-10, h); g.fill(); })), -3.7, 1.6, -4.06, { cast: false, recv: false });
  const plank = mat('#ffffff', P.wood('#c98a4a', '#7a4a2f', 'fence'));
  for (let i = 0; i < 32; i++) box(G, plank, -2.4 + i * 0.36, 0, -4.3 + (i % 2) * 0.04, 0.32, 1.9 + 0.08 * (i % 3), 0.05);
  box(G, mat('#7a4a2f'), -2.4, 0.5, -4.36, 11.6, 0.1, 0.05); box(G, mat('#7a4a2f'), -2.4, 1.45, -4.36, 11.6, 0.1, 0.05);
  // trees behind the fence
  for (const [x, s] of [[-1, 1.2], [2.5, 1.4], [5.5, 1.1]]) { cyl(G, 0.14, 0.18, 2.4 * s, '#7a4a2f', x, 0, -6); for (let k = 0; k < 7; k++) sph(G, 0.75 * s, k % 2 ? '#3f8f4f' : '#56a85e', x + 0.6 * s * Math.cos(k * 0.9), 2.6 * s + 0.3 * (k % 3), -6 + 0.5 * Math.sin(k * 0.9)); }
  // string lights between two poles
  for (const x of [-2.2, 4.2]) cyl(G, 0.04, 0.05, 2.8, '#3b3f52', x, 0, -3.6);
  for (let i = 0; i <= 14; i++) { const t = i / 14, x = -2.2 + 6.4 * t, y = 2.75 - 0.45 * Math.sin(t * Math.PI); sph(G, 0.05, ['#ffd84a', '#f06ea9', '#4f8fd6', '#7cc36a'][i % 4], x, y - 0.06, -3.6); }
  // barrel grill on legs: body (half cylinder) + grate + open lid behind + side shelf
  const [gx, gy, gz] = GRILL;
  for (const [dx, dz] of [[-0.42, -0.18], [0.42, -0.18], [-0.42, 0.18], [0.42, 0.18]]) box(G, mat('#2b2e36'), gx + dx - 0.025, 0, gz + dz - 0.025, 0.05, 0.75, 0.05);
  box(G, mat('#2b2e36'), gx - 0.5, 0.72, gz - 0.27, 1.0, 0.24, 0.54); box(G, mat('#3b3f52'), gx - 0.52, 0.94, gz - 0.29, 1.04, 0.03, 0.58);
  box(G, mat('#9aa3ad'), gx - 0.12, 0.8, gz + 0.27, 0.24, 0.05, 0.04);
  for (let i = 0; i < 9; i++) box(G, mat('#9aa3ad'), gx - 0.48, gy - 0.01, gz - 0.24 + i * 0.06, 0.96, 0.015, 0.015, 0, { cast: false });
  box(G, mat('#ffffff', P.wood('#e7c79a', '#7a5532', 'gshelf')), gx + 0.52, gy - 0.06, gz - 0.2, 0.4, 0.04, 0.4);
  // picnic table at the left (top 0.76) with a bowl and plates
  const tw = mat('#ffffff', P.wood('#d9a05a', '#7a4a2f', 'ptab'));
  box(G, tw, -2.6, 0.72, -2.2, 1.8, 0.05, 0.8); for (const dx of [-2.5, -1.0]) box(G, mat('#7a4a2f'), dx, 0, -1.9, 0.08, 0.72, 0.08);
  box(G, tw, -2.6, 0.42, -1.25, 1.8, 0.04, 0.3); box(G, tw, -2.6, 0.42, -2.95, 1.8, 0.04, 0.3);
  add(G, new THREE.SphereGeometry(0.16, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#e8483f', null, { side: THREE.DoubleSide }), -2.1, 0.93, -1.9, { rx: Math.PI });
  for (const x of [-1.6, -1.25]) add(G, new THREE.CylinderGeometry(0.12, 0.1, 0.012, 24), mat('#ffffff'), x, 0.78, -1.95);
  // food on the grate (toggled)
  const lettuce = new THREE.Group(); G.add(lettuce);
  for (const dx of [-0.22, 0.02, 0.26]) { const L2 = new THREE.Group(); lettuce.add(L2); L2.position.set(gx + dx, gy + 0.03, gz); L2.rotation.y = 0.2;
    const leaf = add(L2, new THREE.SphereGeometry(0.1, 16, 10), mat('#7cc36a'), 0, 0, 0); leaf.scale.set(1.0, 0.4, 2.1);
    const core = add(L2, new THREE.SphereGeometry(0.06, 12, 8), mat('#d9efa8'), 0, 0.02, 0.05); core.scale.set(1.0, 0.4, 2.2);
    for (const k of [-0.1, 0, 0.1]) box(L2, mat('#3b2a24'), -0.07, 0.045, k - 0.008, 0.14, 0.006, 0.016, 0, { cast: false }); }
  const patties = new THREE.Group(); G.add(patties);
  for (const [dx, dz] of [[-0.25, -0.08], [0.0, 0.1], [0.25, -0.06]]) { cyl(patties, 0.09, 0.09, 0.035, '#6b3e22', gx + dx, gy, gz + dz); for (const k of [-0.04, 0, 0.04]) box(patties, mat('#3b2418'), gx + dx - 0.06, gy + 0.036, gz + dz + k - 0.006, 0.12, 0.004, 0.012, 0, { cast: false }); }
  const L = { dir: [-0.45, 0.85, 0.55], tgt: [0, 0, -1.5], lit: [1.46, 1.42, 1.32], shade: [0.6, 0.64, 0.84], lift: [0.03, 0.035, 0.06], bg: '#9ed4f2', sat: 1.1, tint: '#ffffff' };
  return { group: G, light: L, lettuce, patties };
}
