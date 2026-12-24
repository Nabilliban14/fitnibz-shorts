// Reusable sets: home (day kitchen + dining table), gym, clinic, grocery aisle. Each set lives in its own group.
import * as THREE from 'three';
import { scene, mat, flat, box, add } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const cyl = (G, r0, r1, h, c, x, y, z, o = {}) => add(G, new THREE.CylinderGeometry(r0, r1, h, 20), mat(c), x, y + h / 2, z, o);
const sph = (G, r, c, x, y, z) => add(G, new THREE.SphereGeometry(r, 14, 10), mat(c), x, y, z);
function plant(G, x, z, s = 1) { cyl(G, 0.2 * s, 0.16 * s, 0.38 * s, '#c4673f', x, 0, z); for (let i = 0; i < 7; i++) sph(G, 0.19 * s, i % 2 ? '#3f8f4f' : '#56a85e', x + 0.17 * s * Math.cos(i * 0.9), (0.55 + 0.12 * (i % 3)) * s, z + 0.17 * s * Math.sin(i * 0.9)); }
export const label = (text, bg, fg = '#ffffff', w = 256, h = 128, size = 56) => ctex('lb' + text + bg, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `bold ${size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 3);
});
const product = (base, accent, seed) => ctex('pr' + base + accent + seed, 128, 192, (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  g.fillStyle = accent; g.fillRect(0, h * 0.32, w, h * 0.22);
  g.fillStyle = 'rgba(255,255,255,0.9)'; g.beginPath(); g.ellipse(w / 2, h * 0.72, w * 0.26, h * 0.12, 0, 0, 7); g.fill();
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(w * 0.15, h * 0.1, w * 0.7, h * 0.08);
  g.strokeStyle = 'rgba(20,12,24,0.8)'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
});

// ---------------- HOME: kitchen along the back wall, dining table in the middle ----------------
export function makeHome(ox = 0, night = false) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  const wall = mat('#ffffff', P.plaster(night ? '#3d4a7a' : '#f4dfb4', night ? 'hn' : 'hd'));
  const side = mat('#ffffff', P.plaster(night ? '#34406b' : '#e9c98f', night ? 'hn2' : 'hd2'));
  box(G, mat('#ffffff', P.wood('#b9875a', '#5a3b22', 'hfloor')), -6, -0.1, -3.4, 12, 0.1, 9, 1.2, { cast: false });
  box(G, wall, -6, 0, -3.6, 12, 3, 0.2, 2.5, { cast: false });
  box(G, side, -6.2, 0, -3.6, 0.2, 3, 9, 2.5, { cast: false });
  box(G, side, 6, 0, -3.6, 0.2, 3, 9, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -6, 3.0, -3.6, 12, 0.1, 9, 0, { cast: false });
  // counter + cabinets
  const cab = mat('#ffffff', P.cabinet('#7fb7a4')), top = mat('#ffffff', P.wood('#e9dcc6', '#9c8a70', 'htop'));
  for (let i = 0; i < 7; i++) box(G, cab, -3.6 + i * 0.6, 0.08, -3.4, 0.6, 0.8, 0.6);
  box(G, top, -3.65, 0.88, -3.42, 4.3, 0.05, 0.66, 0.6);
  for (let i = 0; i < 3; i++) box(G, cab, -3.6 + i * 0.6, 1.62, -3.4, 0.6, 0.72, 0.36);
  box(G, mat('#ffffff', P.tiles('#ffffff', '#c9d3d8', 6)), -3.6, 0.93, -3.4, 4.2, 0.2, 0.04, 0.6, { cast: false });
  // window over the sink
  box(G, mat('#ffffff'), -1.6, 1.15, -3.4, 1.6, 1.2, 0.03, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(1.45, 1.05), flat('#ffffff', night ? P.cityNight() : P.cityDay()), -0.8, 1.75, -3.34, { cast: false, recv: false });
  box(G, mat('#ffffff'), -0.83, 1.15, -3.31, 0.06, 1.2, 0.04, 0, { cast: false });
  box(G, mat('#b9c2c9'), -1.2, 0.89, -3.3, 0.7, 0.05, 0.45);
  cyl(G, 0.02, 0.02, 0.32, '#aeb6bd', -0.85, 0.91, -3.35);
  // fridge
  box(G, mat('#eef2f4'), 0.9, 0, -3.4, 0.9, 2.0, 0.75);
  box(G, mat('#a9b2b9'), 1.68, 0.95, -2.64, 0.04, 0.55, 0.04); box(G, mat('#a9b2b9'), 1.68, 1.45, -2.64, 0.04, 0.4, 0.04);
  for (const [x, y, c] of [[1.1, 1.62, '#f2c14e'], [1.35, 1.5, '#4f8fd6'], [1.2, 1.25, '#e8483f'], [1.45, 1.75, '#7cc36a']]) box(G, mat(c), x, y, -2.65, 0.12, 0.1, 0.045, 0, { cast: false });
  // counter props
  cyl(G, 0.12, 0.1, 0.22, '#e8483f', -3.2, 0.93, -3.15); // kettle-ish canister
  cyl(G, 0.07, 0.07, 0.25, '#f2c14e', -2.85, 0.93, -3.2); cyl(G, 0.07, 0.07, 0.2, '#56a85e', -2.65, 0.93, -3.2);
  add(G, new THREE.SphereGeometry(0.17, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#4f8fd6'), -2.0, 1.1, -3.1);
  for (const [dx, c] of [[-0.07, '#e8483f'], [0.07, '#f2c14e'], [0, '#7cc36a']]) sph(G, 0.065, c, -2.0 + dx, 1.0 + (dx ? 0 : 0.06), -3.1);
  // shelf + pictures on the right wall area of the back wall
  box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'hshelf')), 2.3, 1.5, -3.5, 1.6, 0.05, 0.3);
  for (let i = 0; i < 5; i++) box(G, mat(['#e8483f', '#4f8fd6', '#f2c14e', '#2a9d8f', '#c39be0'][i]), 2.4 + i * 0.12, 1.55, -3.45, 0.09, 0.3 + (i % 2) * 0.05, 0.2);
  plant(G, 5.5, -3.2, 0.6);   // choose-amara: plant + poster moved right to make room for the couch + wall clock
  add(G, new THREE.PlaneGeometry(0.6, 0.45), mat('#ffffff', P.poster('#f2c14e', '#2a9d8f', '#ffffff')), 4.95, 2.05, -3.365, { cast: false });
  add(G, new THREE.PlaneGeometry(0.55, 0.72), mat('#ffffff', P.poster('#e8833a', '#4f8fd6', '#fff7e0')), -5.0, 1.75, -3.365, { cast: false });
  plant(G, -5.4, -2.9, 1);
  // rug + dining table + chairs
  box(G, mat('#ffffff', P.carpet(night ? '#8a4a6a' : '#d98a6a')), -1.6, 0, -1.3, 3.2, 0.008, 2.6, 1.5, { cast: false });
  const tw = mat('#ffffff', P.wood('#d9b28a', '#7a5532', 'htable'));
  box(G, tw, -0.85, 0.72, -0.5, 1.7, 0.05, 1.0, 0.8);
  for (const [x, z] of [[-0.78, -0.43], [0.72, -0.43], [-0.78, 0.37], [0.72, 0.37]]) box(G, mat('#7a5532'), x, 0, z, 0.06, 0.72, 0.06);
  for (const x of [-0.55, 0, 0.55]) { box(G, mat('#e08a4f'), x - 0.22, 0.45, -1.1, 0.44, 0.06, 0.44); box(G, mat('#e08a4f'), x - 0.22, 0.45, -1.14, 0.44, 0.55, 0.05); for (const [a, b] of [[-0.2, -1.08], [0.16, -1.08], [-0.2, -0.72], [0.16, -0.72]]) box(G, mat('#7a5532'), x + a, 0, b, 0.04, 0.45, 0.04); }
  // pendant lamp
  add(G, new THREE.CylinderGeometry(0.01, 0.01, 0.9, 6), mat('#2b2e36'), 0, 2.55, -0.1);
  add(G, new THREE.CylinderGeometry(0.12, 0.32, 0.25, 20, 1, true), flat(night ? '#ffd98a' : '#f2c14e'), 0, 2.0, -0.1);
  // food on the table (toggled per frame by name)
  const F = {}; const T = 0.77;
  const plate = (g2, x, z, r = 0.17) => add(g2, new THREE.CylinderGeometry(r, r * 0.85, 0.02, 28), mat('#ffffff'), x, T + 0.01, z);
  const grp = (name) => { const g2 = new THREE.Group(); G.add(g2); F[name] = g2; g2.visible = false; return g2; };
  { const g2 = grp('ricecakes'); plate(g2, 0, -0.1); for (const dx of [-0.05, 0.06]) add(g2, new THREE.CylinderGeometry(0.07, 0.07, 0.025, 20), mat('#f3e3c3'), dx, T + 0.035 + (dx > 0 ? 0.025 : 0), -0.1); }
  const salad = (name, s, x = 0, z = -0.1) => { const g2 = grp(name); add(g2, new THREE.SphereGeometry(0.15 * s, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#ffffff'), x, T + 0.15 * s, z); for (let i = 0; i < 12; i++) sph(g2, 0.05 * s, ['#56a85e', '#7cc36a', '#3f8f4f', '#e8483f'][i % 4], x + 0.09 * s * Math.cos(i * 1.7) * (i % 3 ? 1 : 0.4), T + 0.15 * s + 0.02 * s * (i % 3), z + 0.09 * s * Math.sin(i * 1.7) * (i % 3 ? 1 : 0.4)); };
  salad('saladS', 1); salad('saladL', 1.45); salad('saladTiny', 0.55, 0.42, 0.05);
  { const g2 = grp('feast'); plate(g2, -0.15, -0.05, 0.2);
    for (const [dx, dz] of [[-0.22, -0.05], [-0.06, 0.0]]) { const b = add(g2, new THREE.TorusGeometry(0.06, 0.03, 10, 24), mat('#d9a05a'), dx, T + 0.05, dz, { rx: -Math.PI / 2 }); }
    cyl(g2, 0.07, 0.07, 0.14, '#c98a4a', 0.22, T, -0.15); cyl(g2, 0.072, 0.072, 0.04, '#e8483f', 0.22, T + 0.14, -0.15);
    cyl(g2, 0.06, 0.06, 0.18, '#c9a36a', -0.45, T, -0.25); }
  { const g2 = grp('meal'); plate(g2, 0, -0.05, 0.2); add(g2, new THREE.SphereGeometry(0.08, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f6f1e4'), -0.06, T + 0.02, -0.08);
    add(g2, new THREE.BoxGeometry(0.11, 0.035, 0.07), mat('#c98a4a'), 0.07, T + 0.04, -0.02, { ry: 0.4 });
    for (let i = 0; i < 4; i++) sph(g2, 0.03, '#3f8f4f', -0.02 + 0.035 * i, T + 0.04, 0.07); }
  { const g2 = grp('protein'); for (const [x, z, c, h] of [[-0.3, -0.05, '#ffffff', 0.09], [-0.1, 0.05, '#ffffff', 0.07], [0.1, -0.05, '#9fb4c7', 0.03]]) cyl(g2, 0.055, 0.045, h, c, x, T, z);
    plate(g2, 0.32, 0.0, 0.11); for (let i = 0; i < 6; i++) add(g2, new THREE.CapsuleGeometry(0.012, 0.05, 4, 8), mat('#7cc36a'), 0.29 + 0.03 * (i % 3), T + 0.04, -0.03 + 0.03 * Math.floor(i / 3), { rz: Math.PI / 2 }); }
  { const g2 = grp('protein3'); for (let k = 0; k < 3; k++) for (const [x, z, c, h] of [[-0.3, -0.05, '#ffffff', 0.09], [-0.1, 0.05, '#ffffff', 0.07]]) cyl(g2, 0.055, 0.045, h, c, x + 0.5 + k * 0.03, T + 0, z - 0.15 + k * 0.18); }
  const L = night
    ? { dir: [-0.6, 0.55, 0.45], tgt: [0, 0, -1.0], lit: [1.12, 0.86, 0.66], shade: [0.26, 0.29, 0.52], lift: [0.02, 0.02, 0.07], bg: '#1b2148', sat: 1.0, tint: '#d6cbe6' }
    : { dir: [-0.5, 0.8, 0.5], tgt: [0, 0, -1.0], lit: [1.46, 1.36, 1.22], shade: [0.66, 0.6, 0.8], lift: [0.03, 0.03, 0.05], bg: '#f3dcb5', sat: 1.06, tint: '#ffffff' };
  return { group: G, light: L, food: F, update(st) { for (const k in F) F[k].visible = (st.food || []).includes(k); } };
}

// ---------------- GYM ----------------
export function makeGym(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  const rubber = ctex('rubber', 256, 256, (g, w, h) => { g.fillStyle = '#3b3f4a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 600; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)'; g.fillRect(Math.random() * w, Math.random() * h, 3, 3); } g.strokeStyle = '#2b2e36'; g.lineWidth = 4; g.strokeRect(0, 0, w, h); });
  box(G, mat('#ffffff', rubber), -7, -0.1, -3.4, 14, 0.1, 9, 1.2, { cast: false });
  box(G, mat('#ffffff', P.plaster('#9fb4c7', 'gw')), -7, 0, -3.6, 14, 3.2, 0.2, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#8aa1b6', 'gw2')), -7.2, 0, -3.6, 0.2, 3.2, 9, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#8aa1b6', 'gw2')), 7, 0, -3.6, 0.2, 3.2, 9, 2.5, { cast: false });
  box(G, mat('#e8833a'), -7, 0.9, -3.4, 14, 0.12, 0.05, 0, { cast: false });
  // mirror strip
  box(G, mat('#cfe3ef'), -3.2, 0.5, -3.38, 4.4, 1.9, 0.05, 0, { cast: false });
  box(G, mat('#ffffff'), -3.25, 0.45, -3.4, 4.5, 2.0, 0.02, 0, { cast: false });
  for (let i = 0; i < 5; i++) box(G, mat('#e6f2f8'), -3.0 + i * 0.9, 0.6, -3.33, 0.08, 1.7, 0.012, 0, { cast: false });
  // poster
  add(G, new THREE.PlaneGeometry(1.2, 0.6), flat('#ffffff', label('LIFT. EAT. GROW.', '#2b2e36', '#f2a02c', 512, 256, 52)), 2.6, 2.1, -3.365, { cast: false, recv: false });
  // squat rack with barbell
  const steel = mat('#4a4f5c'), red = mat('#d64545'), blk = mat('#22252b');
  for (const x of [1.4, 2.6]) for (const z of [-2.9, -2.1]) box(G, steel, x - 0.04, 0, z - 0.04, 0.08, 2.3, 0.08);
  for (const x of [1.4, 2.6]) box(G, steel, x - 0.04, 2.26, -2.94, 0.08, 0.08, 0.88);
  const rackBar = new THREE.Group(); G.add(rackBar);
  add(rackBar, new THREE.CylinderGeometry(0.018, 0.018, 1.9, 10), mat('#c9ccd2'), 2.0, 1.45, -2.5, { rz: Math.PI / 2 });
  for (const x of [1.2, 2.8]) add(rackBar, new THREE.CylinderGeometry(0.22, 0.22, 0.06, 24), red, x, 1.45, -2.5, { rz: Math.PI / 2 });
  for (const x of [1.13, 2.87]) add(rackBar, new THREE.CylinderGeometry(0.16, 0.16, 0.05, 24), blk, x, 1.45, -2.5, { rz: Math.PI / 2 });
  // dumbbell rack
  box(G, steel, -5.6, 0, -3.2, 2.2, 0.5, 0.5);
  for (let i = 0; i < 6; i++) { const x = -5.4 + i * 0.36, s = 0.08 + i * 0.012; add(G, new THREE.CylinderGeometry(0.02, 0.02, 0.32, 8), mat('#c9ccd2'), x, 0.6, -2.95, { rx: Math.PI / 2 }); for (const z of [-3.1, -2.8]) add(G, new THREE.CylinderGeometry(s, s, 0.07, 6), blk, x, 0.6, z, { rx: Math.PI / 2 }); }
  // bench
  box(G, blk, -1.2, 0.38, -1.6, 1.3, 0.1, 0.32); box(G, steel, -1.1, 0, -1.5, 0.06, 0.38, 0.12); box(G, steel, -0.05, 0, -1.5, 0.06, 0.38, 0.12);
  // shaker bottles on a ledge + water cooler + plant
  box(G, mat('#ffffff', P.wood('#a87a52', '#4a3020', 'gled')), 3.6, 0.9, -3.4, 1.6, 0.05, 0.35);
  for (let i = 0; i < 4; i++) cyl(G, 0.05, 0.05, 0.2, ['#f2a02c', '#2a9d8f', '#e8483f', '#4f8fd6'][i], 3.8 + i * 0.35, 0.95, -3.25);
  for (const x of [3.65, 5.1]) box(G, steel, x, 0, -3.35, 0.05, 0.9, 0.3);
  plant(G, 6.3, -3.0, 1);
  // kettlebells
  for (let i = 0; i < 3; i++) { sph(G, 0.12, '#22252b', 0.2 + i * 0.35, 0.12, -2.8); add(G, new THREE.TorusGeometry(0.07, 0.02, 8, 16, Math.PI), mat('#22252b'), 0.2 + i * 0.35, 0.22, -2.8); }
  const L = { dir: [-0.45, 0.85, 0.5], tgt: [0, 0, -1.0], lit: [1.4, 1.4, 1.42], shade: [0.55, 0.6, 0.82], lift: [0.03, 0.035, 0.06], bg: '#b9c7d6', sat: 1.08, tint: '#ffffff' };
  return { group: G, light: L, rackBar, update() {} };
}

// ---------------- CLINIC ----------------
export function makeClinic(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  box(G, mat('#ffffff', P.tiles('#e3eef0', '#b8c9cc', 4)), -6, -0.1, -3.4, 12, 0.1, 9, 2.4, { cast: false });
  box(G, mat('#ffffff', P.plaster('#cfe8ee', 'cw')), -6, 0, -3.6, 12, 3, 0.2, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#bfe0e6', 'cw2')), -6.2, 0, -3.6, 0.2, 3, 9, 2.5, { cast: false });
  box(G, mat('#ffffff', P.plaster('#bfe0e6', 'cw2')), 6, 0, -3.6, 0.2, 3, 9, 2.5, { cast: false });
  box(G, mat('#7fb7c4'), -6, 0, -3.4, 12, 0.9, 0.04, 0, { cast: false });
  // exam table
  box(G, mat('#e9eef2'), -2.4, 0, -3.0, 1.8, 0.7, 0.7); box(G, mat('#4f8fd6'), -2.45, 0.7, -3.05, 1.9, 0.12, 0.8);
  box(G, mat('#f6f3ec'), -2.3, 0.82, -2.95, 1.2, 0.01, 0.6, 0, { cast: false });
  // desk with monitor
  box(G, mat('#ffffff', P.wood('#f0dcc0', '#8a6a45', 'cdesk')), 0.6, 0.72, -2.2, 1.6, 0.05, 0.8);
  for (const x of [0.65, 2.1]) box(G, mat('#4a4f5c'), x, 0, -2.15, 0.05, 0.72, 0.7);
  box(G, mat('#2b2e36'), 1.0, 0.92, -2.05, 0.6, 0.38, 0.03); box(G, mat('#2b2e36'), 1.27, 0.77, -2.05, 0.06, 0.16, 0.06);
  // posters: food plate + heart + eye chart
  const plateTex = ctex('plateP', 256, 340, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a9d8f'; g.fillRect(0, 0, w, 60); g.fillStyle = '#fff'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('MY PLATE', w / 2, 42); g.beginPath(); g.arc(w / 2, 200, 100, 0, 7); g.fillStyle = '#f4f1ea'; g.fill(); const cs = ['#7cc36a', '#e8833a', '#f2c14e', '#e8483f']; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(w / 2, 200); g.arc(w / 2, 200, 92, i * Math.PI / 2, (i + 1) * Math.PI / 2); g.closePath(); g.fillStyle = cs[i]; g.fill(); } g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
  add(G, new THREE.PlaneGeometry(0.7, 0.93), flat('#ffffff', plateTex), -0.15, 1.95, -3.365, { cast: false, recv: false });
  const chart = ctex('eyeC', 200, 300, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#111'; g.textAlign = 'center'; ['E', 'F P', 'T O Z', 'L P E D', 'P E C F D'].forEach((t, i) => { g.font = `bold ${70 - i * 13}px sans-serif`; g.fillText(t, w / 2, 70 + i * 52); }); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
  add(G, new THREE.PlaneGeometry(0.5, 0.75), flat('#ffffff', chart), 3.3, 1.9, -3.365, { cast: false, recv: false });
  add(G, new THREE.PlaneGeometry(0.55, 0.72), mat('#ffffff', P.poster('#e8483f', '#f4f1ea', '#ffffff')), -3.6, 1.95, -3.365, { cast: false });
  // cabinet + jar + sink
  box(G, mat('#ffffff', P.cabinet('#e9eef2')), 3.0, 0, -3.4, 1.6, 0.9, 0.55); box(G, mat('#cfd8dc'), 2.98, 0.9, -3.42, 1.64, 0.04, 0.6);
  cyl(G, 0.08, 0.08, 0.2, '#cfe8ee', 3.4, 0.94, -3.2); cyl(G, 0.05, 0.05, 0.16, '#e8483f', 3.8, 0.94, -3.2);
  plant(G, 5.2, -3.0, 0.9);
  // chairs for the patient
  for (const x of [-0.4]) { box(G, mat('#e08a4f'), x - 0.22, 0.45, -1.0, 0.44, 0.06, 0.44); box(G, mat('#e08a4f'), x - 0.22, 0.45, -1.04, 0.44, 0.5, 0.05); }
  const L = { dir: [-0.4, 0.85, 0.55], tgt: [0, 0, -1.5], lit: [1.42, 1.42, 1.4], shade: [0.6, 0.66, 0.84], lift: [0.03, 0.035, 0.06], bg: '#cfe8ee', sat: 1.04, tint: '#ffffff' };
  return { group: G, light: L, update() {} };
}

// ---------------- GROCERY AISLE (runs along z; shelves on both sides at x = ±1.1) ----------------
export function makeAisle(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  box(G, mat('#ffffff', P.tiles('#ece7dc', '#c9c0ae', 4)), -6, -0.1, -12, 12, 0.1, 20, 2.4, { cast: false });
  box(G, mat('#f6f3ec'), -6, 3.4, -12, 12, 0.1, 20, 0, { cast: false });
  box(G, mat('#ffffff', P.plaster('#dfe9e2', 'aw')), -6, 0, -12.2, 12, 3.4, 0.2, 2.5, { cast: false });
  for (const z of [-9, -5, -1, 3]) box(G, flat('#fffbea'), -0.5, 3.36, z, 1.0, 0.03, 1.6, 0, { cast: false });
  const cols = [['#e8483f', '#ffd24a'], ['#4f8fd6', '#ffffff'], ['#f2a02c', '#7a3b1f'], ['#56a85e', '#ffffff'], ['#f06ea9', '#ffd24a'], ['#c39be0', '#2a1630'], ['#f2c14e', '#d17a22'], ['#2a9d8f', '#f2c14e'], ['#7a3b1f', '#f2c14e'], ['#ffffff', '#e8483f']];
  for (const sd of [-1, 1]) {
    const x0 = sd * 1.1;
    const back = sd < 0 ? -1.78 : 1.72;
    box(G, mat('#dfe4e8'), back, 0, -11, 0.06, 2.25, 16);
    box(G, mat('#c9d1d6'), sd < 0 ? -1.75 : 1.1, 0, -11, 0.65, 0.12, 16);
    for (let r = 0; r < 4; r++) {
      const y = 0.15 + r * 0.52;
      box(G, mat('#b9c2c9'), sd < 0 ? -1.75 : 1.1, y, -11, 0.65, 0.04, 16);
      box(G, mat('#ffffff'), sd < 0 ? -1.1 : 1.08, y - 0.05, -11, 0.02, 0.06, 16, 0, { cast: false });
      for (let i = 0; i < 40; i++) {
        const z = -10.8 + i * 0.4, [c1, c2] = cols[(i * 3 + r * 7 + (sd > 0 ? 5 : 0)) % cols.length], hh = 0.26 + ((i + r) % 3) * 0.05;
        const m = mat('#ffffff', product(c1, c2, (i + r) % 3));
        box(G, m, sd < 0 ? -1.42 : 1.14, y + 0.04, z - 0.15, 0.28, hh, 0.3);
      }
    }
    // aisle sign hanging
  }
  const sign = ctex('aisleSign', 512, 160, (g, w, h) => { g.fillStyle = '#2a9d8f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillText('SNACKS  ·  7', w / 2, 102); });
  add(G, new THREE.PlaneGeometry(1.4, 0.44), flat('#ffffff', sign), 0, 2.85, -6, { cast: false, recv: false });
  add(G, new THREE.CylinderGeometry(0.008, 0.008, 0.4, 6), mat('#4a4f5c'), -0.5, 3.17, -6); add(G, new THREE.CylinderGeometry(0.008, 0.008, 0.4, 6), mat('#4a4f5c'), 0.5, 3.17, -6);
  // shopping cart
  const cart = new THREE.Group(); G.add(cart); cart.position.set(0.45, 0, 1.2); cart.rotation.y = Math.PI;
  const wire = mat('#c9ccd2');
  box(cart, wire, -0.28, 0.45, -0.4, 0.56, 0.04, 0.8); box(cart, wire, -0.28, 0.45, -0.4, 0.04, 0.4, 0.8); box(cart, wire, 0.24, 0.45, -0.4, 0.04, 0.4, 0.8); box(cart, wire, -0.28, 0.45, -0.42, 0.56, 0.4, 0.04); box(cart, wire, -0.28, 0.45, 0.38, 0.56, 0.4, 0.04);
  box(cart, mat('#e8483f'), -0.3, 0.95, 0.45, 0.6, 0.05, 0.05);
  // handle rails: join the handle to the basket's rear top corners (Nabil, Dec 10: "cart handles should be connected to cart")
  for (const x of [-0.27, 0.27]) { add(cart, new THREE.BoxGeometry(0.03, 0.03, 0.16), wire, x, 0.9, 0.42, { rx: -0.6 }); add(cart, new THREE.BoxGeometry(0.03, 0.12, 0.03), wire, x, 0.91, 0.47); }
  for (const [x, z] of [[-0.24, -0.35], [0.24, -0.35], [-0.24, 0.35], [0.24, 0.35]]) { box(cart, mat('#4a4f5c'), x - 0.015, 0.08, z - 0.015, 0.03, 0.37, 0.03); add(cart, new THREE.CylinderGeometry(0.05, 0.05, 0.03, 12), mat('#22252b'), x, 0.05, z, { rz: Math.PI / 2 }); }
  const L = { dir: [-0.35, 0.9, 0.4], tgt: [0, 0, -2], lit: [1.44, 1.42, 1.36], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#dfe9e2', sat: 1.08, tint: '#ffffff' };
  return { group: G, light: L, cart, update() {} };
}
