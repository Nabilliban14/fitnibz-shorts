// College dorm room (Dec 15, "Loser Cleans the Mini Fridge"). Back wall face z -3.0, side walls x ±2.6, floor y 0.
// Jamal's side (left): desk x -1.6..-0.6 + wall snack shelf above it with rice-cake bags, twin bed along the left wall.
// Chris's side (right): desk x 0.5..1.5, twin bed along the right wall, MINI FRIDGE x 1.72..2.24 on a 0.22 m stand,
// front face z -2.46, door hinged on its right edge (x 2.24), opens toward the camera (st.fridge 0..1).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';
import { panel } from './props.js';

export const FRIDGE = { x0: 1.72, x1: 2.24, y0: 0.22, y1: 1.07, zf: -2.46 };
export const SHELF = { x0: -1.55, x1: -0.65, y: [1.22, 1.58], z: -2.78 };
export const CHAIR = { x: -1.1, z: -1.75, seat: 0.48 };

const pennant = ctex('dormPennant', 512, 200, (g, w, h) => {
  g.fillStyle = '#7a2a3a'; g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h / 2); g.lineTo(0, h); g.closePath(); g.fill();
  g.fillStyle = '#ffd84a'; g.font = 'bold 74px sans-serif'; g.textBaseline = 'middle'; g.fillText('GO OWLS', 30, h / 2 + 2);
});
const scheduleSheet = ctex('dormSched', 256, 340, (g, w, h) => {
  g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1630'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.fillText('FINALS', w / 2, 46);
  g.strokeStyle = '#9fc3e6'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(16, 84 + i * 36); g.lineTo(w - 16, 84 + i * 36); g.stroke(); }
  g.fillStyle = '#e8483f'; for (let i = 0; i < 4; i++) g.fillRect(24 + (i * 47) % 150, 70 + i * 72, 40, 14);
  g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
});
const quilt = (a, b) => ctex('quilt' + a, 256, 256, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(i * 64, j * 64, 64, 64); }, [2, 2]);

export function makeDorm(ox = 0) {
  const G = new THREE.Group(); G.position.set(ox, 0, 0); scene.add(G);
  const wall = mat('#ffffff', P.plaster('#cfe0f2', 'dormw')), side = mat('#ffffff', P.plaster('#bfd3ea', 'dorms'));
  box(G, mat('#ffffff', P.tiles('#cbb99a', '#9c8a6e', 3)), -2.6, -0.1, -3.0, 5.2, 0.1, 7.5, 1.0, { cast: false });
  box(G, wall, -2.8, 0, -3.2, 5.6, 2.8, 0.2, 2.5, { cast: false });
  box(G, side, -2.8, 0, -3.2, 0.2, 2.8, 7.7, 2.5, { cast: false });
  box(G, side, 2.6, 0, -3.2, 0.2, 2.8, 7.7, 2.5, { cast: false });
  box(G, mat('#f6f3ec'), -2.8, 2.8, -3.2, 5.6, 0.1, 7.7, 0, { cast: false });
  box(G, mat('#8c7d6c'), -2.6, 0, -3.0, 5.2, 0.1, 0.04, 0, { cast: false });
  // window (frame 4 cm proud, view 6 cm proud of the wall face z -3.0)
  box(G, mat('#f4f1ea'), -0.5, 1.05, -3.04, 1.0, 1.2, 0.08, 0, { cast: false });
  add(G, new THREE.PlaneGeometry(0.86, 1.06), flat('#ffffff', P.cityNight()), 0, 1.65, -2.95, { cast: false, recv: false });
  box(G, mat('#f4f1ea'), -0.03, 1.05, -2.96, 0.06, 1.2, 0.05, 0, { cast: false });
  // string lights along the top of the back wall (bulbs 8 cm off the wall)
  for (let i = 0; i < 15; i++) add(G, new THREE.SphereGeometry(0.035, 10, 8), flat(['#ffd84a', '#ff9a5a', '#fff3b0'][i % 3]), -2.2 + i * 0.31, 2.45 - 0.08 * Math.sin((i % 5) / 4 * Math.PI), -2.92, { cast: false });
  // posters + finals schedule (≥4 cm off the wall)
  add(G, new THREE.PlaneGeometry(0.5, 0.66), mat('#ffffff', P.poster('#4f8fd6', '#2a9d8f', '#f2c14e')), -1.9, 1.75, -2.95, { cast: false });
  add(G, new THREE.PlaneGeometry(0.5, 0.66), mat('#ffffff', P.poster('#e8483f', '#7a2a3a', '#ffd84a')), 1.1, 1.8, -2.95, { cast: false });
  add(G, new THREE.PlaneGeometry(0.3, 0.4), mat('#ffffff', scheduleSheet), 0.62, 1.6, -2.95, { cast: false });
  // pennant on the left wall above the bed (5 cm off the wall)
  add(G, new THREE.PlaneGeometry(1.0, 0.39), mat('#ffffff', pennant, { side: THREE.DoubleSide }), -2.55, 1.85, -1.3, { ry: Math.PI / 2, cast: false });
  // rug
  box(G, mat('#ffffff', P.carpet('#e9a23b')), -1.0, 0, -1.9, 2.0, 0.008, 2.6, 1.0, { cast: false });
  // desks
  const top = mat('#ffffff', P.wood('#e9cfa6', '#8a6a45', 'dormdesk')), leg = mat('#4a4f5c');
  for (const [x0, lamp] of [[-1.6, '#56a85e'], [0.5, '#4f8fd6']]) {
    box(G, top, x0, 0.72, -2.95, 1.0, 0.04, 0.58);
    box(G, mat('#ffffff', P.cabinet('#d9cbb2')), x0 + 0.62, 0, -2.92, 0.36, 0.72, 0.54);
    box(G, leg, x0 + 0.03, 0, -2.9, 0.04, 0.72, 0.04); box(G, leg, x0 + 0.03, 0, -2.44, 0.04, 0.72, 0.04);
    // lamp
    add(G, new THREE.CylinderGeometry(0.07, 0.08, 0.02, 16), mat('#2f3448'), x0 + 0.15, 0.77, -2.78);
    add(G, new THREE.CylinderGeometry(0.01, 0.01, 0.3, 8), mat('#2f3448'), x0 + 0.15, 0.92, -2.78);
    add(G, new THREE.ConeGeometry(0.1, 0.12, 18, 1, true), mat(lamp, null, { side: THREE.DoubleSide }), x0 + 0.15, 1.1, -2.74);
  }
  // Chris's laptop (open) + a stack of books on his desk
  box(G, mat('#c0c4cc'), 0.75, 0.76, -2.7, 0.34, 0.015, 0.24);
  box(G, mat('#c0c4cc'), 0.75, 0.76, -2.82, 0.34, 0.22, 0.015);
  add(G, new THREE.PlaneGeometry(0.3, 0.18), flat('#ffffff', P.monitorScreen()), 0.92, 0.88, -2.8, { cast: false, recv: false });
  for (let i = 0; i < 3; i++) box(G, mat(['#e8483f', '#4f8fd6', '#f2c14e'][i]), -1.35 + 0.01 * i, 0.76 + i * 0.045, -2.75, 0.26, 0.045, 0.18);
  // twin beds along the side walls (mattress top y 0.55)
  for (const [x0, z0, a, b] of [[-2.58, -2.3, '#4f8fd6', '#9fc3e6'], [1.68, -1.4, '#56a85e', '#b9e0a5']]) {
    box(G, mat('#6b4a2f'), x0, 0, z0, 0.9, 0.35, 2.0);
    box(G, mat('#ffffff', quilt(a, b)), x0 + 0.02, 0.35, z0 + 0.02, 0.86, 0.2, 1.96, 0.6);
    box(G, mat('#ffffff'), x0 + 0.12, 0.55, z0 + 0.08, 0.62, 0.12, 0.34);
    box(G, mat('#6b4a2f'), x0, 0, z0 - 0.06, 0.9, 0.85, 0.06);
  }
  // Jamal's desk chair (seat top 0.48)
  box(G, mat('#2f3448'), CHAIR.x - 0.23, 0.42, CHAIR.z - 0.46, 0.46, 0.06, 0.44);
  box(G, mat('#2f3448'), CHAIR.x - 0.23, 0.48, CHAIR.z - 0.5, 0.46, 0.5, 0.05);
  add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.42, 10), mat('#6b7280'), CHAIR.x, 0.21, CHAIR.z - 0.24);
  add(G, new THREE.CylinderGeometry(0.22, 0.22, 0.03, 5), mat('#6b7280'), CHAIR.x, 0.03, CHAIR.z - 0.24);
  // snack shelf (two boards on brackets, 3 cm off the wall) with rice-cake bags
  for (const y of SHELF.y) { box(G, mat('#ffffff', P.wood('#d9b98a', '#7a5532', 'shelf')), SHELF.x0, y, -2.97, SHELF.x1 - SHELF.x0, 0.03, 0.26);
    for (const x of [SHELF.x0 + 0.08, SHELF.x1 - 0.1]) box(G, mat('#3b3f52'), x, y - 0.1, -2.97, 0.02, 0.1, 0.18); }
  const rc = ricePack();
  for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { const p = rc.clone(); p.position.set(SHELF.x0 + 0.13 + i * 0.22, SHELF.y[r] + 0.03, -2.84); G.add(p); }
  return G;
}

/** rice-cake bag: pale tan tube pack standing up (origin at base) */
export function ricePack() {
  const g = new THREE.Group(); const fr = flat('#ffffff', panel('ricecake', '#f3e3c3', '#d9b98a', '#ffffff', '35', '#7a5532', 256, 384));
  add(g, new THREE.BoxGeometry(0.15, 0.24, 0.1), [mat('#f3e3c3'), mat('#f3e3c3'), mat('#d9b98a'), mat('#f3e3c3'), fr, fr], 0, 0.12, 0);
  add(g, new THREE.BoxGeometry(0.15, 0.02, 0.05), mat('#d9b98a'), 0, 0.25, 0);
  return g;
}

/** mini fridge on its stand; door group rotates about the hinge (x1, zf). Returns { door, inside } */
export function makeFridge(G) {
  const F = FRIDGE, w = F.x1 - F.x0, h = F.y1 - F.y0;
  box(G, mat('#3b3f52'), F.x0 - 0.02, 0, F.zf - 0.5, w + 0.04, F.y0, 0.5);
  // body shell: back, top, bottom, sides (open front)
  const body = mat('#e6eaee');
  box(G, body, F.x0, F.y0, F.zf - 0.5, w, h, 0.04);
  box(G, body, F.x0, F.y1 - 0.04, F.zf - 0.5, w, 0.04, 0.5);
  box(G, body, F.x0, F.y0, F.zf - 0.5, w, 0.04, 0.5);
  box(G, body, F.x0, F.y0, F.zf - 0.5, 0.04, h, 0.5);
  box(G, body, F.x1 - 0.04, F.y0, F.zf - 0.5, 0.04, h, 0.5);
  // magnets on the top (a small speaker box) and a sticker 3 cm off the side
  box(G, mat('#2a1630'), F.x0 + 0.08, F.y1, F.zf - 0.3, 0.16, 0.1, 0.1);
  // inside: dim lit back, shelf, the mess
  const inside = new THREE.Group(); G.add(inside);
  box(inside, flat('#f3f0c8'), F.x0 + 0.05, F.y0 + 0.05, F.zf - 0.45, w - 0.1, h - 0.1, 0.01, 0, { cast: false, recv: false });
  box(inside, mat('#dfe6ea'), F.x0 + 0.04, F.y0 + 0.42, F.zf - 0.45, w - 0.08, 0.02, 0.42);
  // takeout box (white, wire handle), sad half lemon, fuzzy green container, old soda can
  const tk = new THREE.Group(); inside.add(tk); tk.position.set(F.x0 + 0.17, F.y0 + 0.44, F.zf - 0.2);
  add(tk, new THREE.CylinderGeometry(0.08, 0.06, 0.12, 4), mat('#ffffff'), 0, 0.06, 0, { ry: Math.PI / 4 });
  add(tk, new THREE.TorusGeometry(0.05, 0.004, 6, 16, Math.PI), mat('#9aa0a8'), 0, 0.12, 0);
  add(inside, new THREE.SphereGeometry(0.045, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#e8d24a'), F.x0 + 0.37, F.y0 + 0.44, F.zf - 0.16, { rx: -0.3 });
  add(inside, new THREE.CylinderGeometry(0.043, 0.043, 0.004, 14), mat('#f7ef9a'), F.x0 + 0.37, F.y0 + 0.44, F.zf - 0.16, { rx: -0.3 });
  add(inside, new THREE.CylinderGeometry(0.09, 0.09, 0.09, 18), mat('#9fd0b6'), F.x0 + 0.2, F.y0 + 0.09, F.zf - 0.2);
  for (let i = 0; i < 9; i++) add(inside, new THREE.SphereGeometry(0.03, 8, 6), mat(i % 2 ? '#6fbf4a' : '#8ad35a'), F.x0 + 0.2 + 0.06 * Math.cos(i * 0.8), F.y0 + 0.185 + 0.01 * (i % 3), F.zf - 0.2 + 0.06 * Math.sin(i * 0.8));
  add(inside, new THREE.CylinderGeometry(0.03, 0.03, 0.12, 14), mat('#d63a3a'), F.x0 + 0.38, F.y0 + 0.1, F.zf - 0.18, { rz: 1.2 });
  // door: hinge group at (x1, zf); door spans x -w..0 locally
  const hinge = new THREE.Group(); G.add(hinge); hinge.position.set(F.x1, F.y0, F.zf);
  const door = new THREE.Group(); hinge.add(door);
  box(door, mat('#eef2f4'), -w, 0, 0, w, h, 0.045);
  box(door, mat('#a9b2b9'), -w + 0.04, h * 0.45, 0.045, 0.03, 0.22, 0.03);
  box(door, mat('#dfe6ea'), -w + 0.05, h * 0.25, -0.03, w - 0.1, 0.03, 0.03);
  return { door, inside };
}
