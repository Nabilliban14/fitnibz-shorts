// He Planned the Whole Menu — candlelit anniversary dinner at home (makeHome night, x 0).
// Table dishes: garlic bread basket, French onion soup, creamy garlic pasta (later: red Fody pasta x2 + the Fody jar),
// two candles, a small vase. Garlic bread board on the kitchen counter for the last shot; one slice is the held hero.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { ctex } from './paint.js';
const home = makeHome(0, true), G = home.group, T = 0.77;
const cyl = (g, r0, r1, h, c, x, y, z, o = {}) => add(g, new THREE.CylinderGeometry(r0, r1, h, 22), mat(c), x, y + h / 2, z, o);
const sph = (g, r, c, x, y, z) => add(g, new THREE.SphereGeometry(r, 12, 8), mat(c), x, y, z);
const plate = (g, x, z, r = 0.17) => add(g, new THREE.CylinderGeometry(r, r * 0.85, 0.02, 28), mat('#ffffff'), x, T + 0.01, z);
// candles + vase (always on)
export const CANDLES = [[-0.32, -0.32], [0.32, -0.32]];
export const FLAMES = [];
for (const [x, z] of CANDLES) { cyl(G, 0.05, 0.06, 0.03, '#d9b45a', x, T, z); cyl(G, 0.022, 0.022, 0.2, '#fbf3e2', x, T + 0.03, z);
  const fl = add(G, new THREE.ConeGeometry(0.018, 0.06, 12), flat('#ffd24a'), x, T + 0.265, z, { cast: false }); FLAMES.push(fl); }
cyl(G, 0.04, 0.05, 0.16, '#6fb3d9', 0, T, -0.38); for (let i = 0; i < 3; i++) sph(G, 0.035, ['#e8483f', '#f06ea9', '#ffd24a'][i], -0.04 + 0.04 * i, T + 0.2 + 0.02 * (i % 2), -0.38);
// napkins (3 cm proud of the table top)
for (const x of [-0.55, 0.55]) box(G, mat('#e8483f'), x + 0.2, T, -0.25, 0.08, 0.012, 0.16, 0, { cast: false });
// --- menu A: the surprise (garlic bread, onion soup, garlic pasta)
export const MENU = new THREE.Group(); G.add(MENU);
export const BREAD = [-0.62, T + 0.05, -0.05], SOUP = [0.62, T, -0.05], PASTA = [0, T, 0.05];
const loafM = mat('#e0a24a'), crumbM = mat('#f6e7b0');
const basket = new THREE.Group(); MENU.add(basket); basket.position.set(BREAD[0], T, BREAD[2]);
add(basket, new THREE.CylinderGeometry(0.15, 0.12, 0.06, 20), mat('#a8743f'), 0, 0.03, 0);
for (let i = 0; i < 4; i++) { const s = add(basket, new THREE.BoxGeometry(0.11, 0.03, 0.07), loafM, -0.08 + i * 0.055, 0.07 + (i % 2) * 0.01, 0, { rz: 0.6 }); add(basket, new THREE.BoxGeometry(0.1, 0.005, 0.06), crumbM, -0.075 + i * 0.055, 0.088 + (i % 2) * 0.01, 0, { rz: 0.6 });
  for (let k = 0; k < 3; k++) sph(basket, 0.007, '#56a85e', -0.09 + i * 0.055 + k * 0.012, 0.095 + (i % 2) * 0.01 + k * 0.008, -0.015 + k * 0.015); }
// French onion soup: crock + melted cheese cap + crouton
const soup = new THREE.Group(); MENU.add(soup); soup.position.set(SOUP[0], T, SOUP[2]);
add(soup, new THREE.CylinderGeometry(0.1, 0.08, 0.1, 24), mat('#7a4a2f'), 0, 0.05, 0);
add(soup, new THREE.CylinderGeometry(0.105, 0.105, 0.025, 24), mat('#f2c14e'), 0, 0.105, 0);
for (let i = 0; i < 6; i++) sph(soup, 0.018, '#d98a3a', 0.06 * Math.cos(i), 0.12, 0.06 * Math.sin(i));
// creamy garlic pasta
const pasta = new THREE.Group(); MENU.add(pasta); pasta.position.set(PASTA[0], T, PASTA[2]);
add(pasta, new THREE.CylinderGeometry(0.17, 0.145, 0.02, 28), mat('#ffffff'), 0, 0.01, 0);
add(pasta, new THREE.SphereGeometry(0.11, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f6ecc8'), 0, 0.02, 0).scale.set(1, 0.45, 1);
for (let i = 0; i < 12; i++) add(pasta, new THREE.TorusGeometry(0.025, 0.006, 6, 14), mat('#f2d27a'), 0.07 * Math.cos(i * 1.3) * ((i % 3) / 2 + 0.3), 0.045, 0.07 * Math.sin(i * 1.3) * ((i % 3) / 2 + 0.3), { rx: Math.PI / 2 - 0.3 });
for (let i = 0; i < 9; i++) add(pasta, new THREE.BoxGeometry(0.018, 0.012, 0.014), mat('#ffffff'), 0.06 * Math.cos(i * 2.1), 0.06, 0.06 * Math.sin(i * 2.1), { ry: i });
// --- menu B: the save (two plates of red-sauce pasta + the Fody jar)
export const SAVE = new THREE.Group(); G.add(SAVE);
export const PLATES = [[-0.55, -0.22], [0.55, -0.22]];
export const PLATEBITS = [[], []]; // pasta pieces leave each plate as it is eaten (st.pastaEaten)
for (const [pi, [x, z]] of PLATES.entries()) { const g = new THREE.Group(); SAVE.add(g); g.position.set(x, T, z);
  add(g, new THREE.CylinderGeometry(0.15, 0.13, 0.02, 28), mat('#ffffff'), 0, 0.01, 0);
  for (let i = 0; i < 10; i++) PLATEBITS[pi][i] = add(g, new THREE.TorusGeometry(0.022, 0.006, 6, 14), mat('#f2d27a'), 0.06 * Math.cos(i * 1.3) * ((i % 3) / 2 + 0.3), 0.035, 0.06 * Math.sin(i * 1.3) * ((i % 3) / 2 + 0.3), { rx: Math.PI / 2 - 0.3 });
  PLATEBITS[pi].sauce = add(g, new THREE.SphereGeometry(0.07, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#d64534'), 0, 0.03, 0); PLATEBITS[pi].sauce.scale.set(1, 0.4, 1);
  for (let i = 0; i < 3; i++) sph(g, 0.012, '#3f8f4f', 0.03 * Math.cos(i * 2), 0.06, 0.03 * Math.sin(i * 2)); }
export const JAR = [0.22, T, 0.12];
const jarT = ctex('fodyjar', 256, 192, (g, w, h) => { g.fillStyle = '#fff7e6'; g.fillRect(0, 0, w, h); g.fillStyle = '#d64534'; g.fillRect(0, 0, w, 46); g.fillStyle = '#ffffff'; g.font = 'bold 27px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TOMATO BASIL', w / 2, 25);
  g.fillStyle = '#2a9d8f'; g.font = 'bold 36px sans-serif'; g.fillText('LOW', w / 2, 92); g.fillText('FODMAP', w / 2, 136); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
{ const j = new THREE.Group(); SAVE.add(j); j.position.set(JAR[0], T, JAR[2]);
  add(j, new THREE.CylinderGeometry(0.065, 0.065, 0.17, 24), mat('#c23a2c'), 0, 0.085, 0);
  add(j, new THREE.CylinderGeometry(0.058, 0.058, 0.03, 24), mat('#2f6f5a'), 0, 0.185, 0);
  add(j, new THREE.PlaneGeometry(0.11, 0.085), flat('#ffffff', jarT), 0, 0.09, 0.068, { cast: false, recv: false }); }
// --- kitchen counter: garlic bread board (last shot) + the held slice
export const BOARD = [-2.95, 0.93, -3.05];
const board = new THREE.Group(); G.add(board); board.position.set(...BOARD);
add(board, new THREE.BoxGeometry(0.42, 0.025, 0.24), mat('#b9875a'), 0, 0.012, 0);
export const BOARD_SLICES = [];
for (let i = 0; i < 3; i++) { const s = new THREE.Group(); board.add(s); BOARD_SLICES.push(s); add(s, new THREE.BoxGeometry(0.1, 0.035, 0.08), loafM, -0.12 + i * 0.11, 0.045, 0, { rz: 0.25 }); add(s, new THREE.BoxGeometry(0.09, 0.006, 0.07), crumbM, -0.12 + i * 0.11, 0.064, 0, { rz: 0.25 }); }
export const SLICE = new THREE.Group(); G.add(SLICE);
add(SLICE, new THREE.BoxGeometry(0.1, 0.03, 0.065), loafM, 0, 0, 0); add(SLICE, new THREE.BoxGeometry(0.092, 0.006, 0.058), crumbM, 0, 0.017, 0);
for (let k = 0; k < 3; k++) sph(SLICE, 0.007, '#56a85e', -0.025 + k * 0.025, 0.022, -0.01 + k * 0.01);

export const SETS = { home: home };
export function setWorld(st, f) {
  MENU.visible = !st.save; SAVE.visible = !!st.save;
  board.visible = !!st.board; BOARD_SLICES.forEach((s, i) => { s.visible = i < (st.boardN ?? 3); });
  if (st.slice) { SLICE.visible = true; SLICE.position.set(st.slice[0], st.slice[1], st.slice[2]); SLICE.rotation.set(0, 0, st.slice[3] || 0); SLICE.scale.set(st.slice[4] ?? 1, 1, 1); } else SLICE.visible = false;
  PLATEBITS.forEach((bits, pi) => { const n = (st.pastaEaten || [0, 0])[pi]; bits.forEach((m, i) => { m.visible = i >= n * 3; }); bits.sauce.scale.set(1 - 0.2 * n, 0.4 * (1 - 0.2 * n), 1 - 0.2 * n); });
  FLAMES.forEach((fl, i) => { const s = 1 + 0.06 * Math.sin(f * 0.21 + i * 2); fl.scale.set(1, s, 1); });
}
