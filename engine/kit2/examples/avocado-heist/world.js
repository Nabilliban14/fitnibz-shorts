// Operation: Avocado Oil (Dec 15) — Marisol's kitchen AT NIGHT (makeHome night, x 0) with a tall pantry (hinged door, from
// examples/pantry), a warm under-cabinet light strip, a wall clock at 12:00 above the fridge, Rob's chair at the table (x -0.55).
// Hero props: ONE chip-bag model (chipBag) in two prints — red "game night" bags and avocado-green kettle bags — used on the
// shelf, in Marisol's hand and in the paper sack, always the same size.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { ctex, clockFace } from './paint.js';
const home = makeHome(0, true), G = home.group;
// clear the wall shelf / books / poster / plant where the pantry stands
for (const m of G.children) { const p = m.position; if (p.x > 2.0 && p.x < 4.2 && p.z < -2.6) m.visible = false; }
const X0 = 2.1, X1 = 3.5, ZB = -3.4, ZF = -2.85, HT = 2.1;
const wood = mat('#e9e2d4'), inner = mat('#d9ccb4');
box(G, wood, X0, 0, ZB, 0.05, HT, ZF - ZB); box(G, wood, X1 - 0.05, 0, ZB, 0.05, HT, ZF - ZB); box(G, wood, X0, HT - 0.05, ZB, X1 - X0, 0.05, ZF - ZB);
box(G, inner, X0 + 0.05, 0, ZB + 0.03, X1 - X0 - 0.1, HT, 0.03);
export const SHELVES = [0.05, 0.55, 1.05, 1.55];
for (const y of SHELVES) box(G, wood, X0 + 0.05, y - 0.03, ZB + 0.06, X1 - X0 - 0.1, 0.03, ZF - ZB - 0.08);
// door (hinge at x 3.5, front face)
export const HINGE = [X1, ZF];
const hz = new THREE.Group(); G.add(hz); hz.position.set(X1, 0.02, ZF);
const door = new THREE.Group(); hz.add(door);
box(door, mat('#5f8fae'), -(X1 - X0), 0, 0, X1 - X0, HT - 0.04, 0.04);
box(door, mat('#a9b2b9'), -(X1 - X0) + 0.08, 0.85, 0.04, 0.035, 0.4, 0.035);
// warm under-cabinet light strip (on the underside of the upper cabinets) + its glow on the backsplash
box(G, flat('#ffd98a'), -3.55, 1.585, -3.3, 1.7, 0.03, 0.06, 0, { cast: false });
// wall clock at 12:00 above the fridge (≥3 cm in front of the wall face z -3.4)
const CLK = new THREE.Group(); G.add(CLK);
add(CLK, new THREE.CircleGeometry(0.2, 40), flat('#ffffff', clockFace(12, 0)), 1.35, 2.45, -3.355, { cast: false, recv: false });
add(CLK, new THREE.TorusGeometry(0.2, 0.025, 8, 40), mat('#2a2230'), 1.35, 2.45, -3.355);
export const CLOCK = [1.35, 2.45, -3.35];

const lab = (key, bg, band, fg, t1, t2) => ctex(key, 128, 192, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = band; g.fillRect(8, 56, w - 16, 72); g.fillStyle = fg; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText(t1, w / 2, 88); g.font = 'bold 17px sans-serif'; g.fillText(t2, w / 2, 114); g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
const RED = { tex: lab('gnT', '#e8483f', '#ffd24a', '#c2281f', 'CHIPS', 'GAME NIGHT'), side: '#e8483f', seam: '#b8322b' };
const GREEN = { tex: lab('avT', '#7cb342', '#f4ead0', '#3f6b1f', 'KETTLE', 'AVOCADO OIL'), side: '#7cb342', seam: '#557f2c' };
/** one chip-bag model: 0.26 x 0.38 x 0.09, origin at the bottom centre */
function chipBag(parent, kind, x, y, z, ry = 0) {
  const g = new THREE.Group(); parent.add(g); g.position.set(x, y, z); g.rotation.y = ry;
  const m = flat('#ffffff', kind.tex), s = mat(kind.side);
  add(g, new THREE.BoxGeometry(0.26, 0.38, 0.09), [s, s, s, s, m, m], 0, 0.19, 0);
  for (const yy of [0.005, 0.375]) add(g, new THREE.BoxGeometry(0.27, 0.02, 0.05), mat(kind.seam), 0, yy, 0);
  return g;
}
/** a pair of bags (the "bags" that get swapped): fanned, origin at the bottom centre */
function pair(kind) { const g = new THREE.Group(); G.add(g); chipBag(g, kind, -0.08, 0, -0.03, 0.12); chipBag(g, kind, 0.08, 0.01, 0.01, -0.1); return g; }
export const PAIR_RED = pair(RED), PAIR_GREEN = pair(GREEN);
export const SPOT = [2.42, SHELVES[2], -3.06]; // shelf spot of the hero pair
// the rest of the pantry: cookie boxes, cereal boxes, jars, a party tub
const stuff = new THREE.Group(); G.add(stuff);
chipBag(stuff, RED, 3.05, SHELVES[2], -3.12, -0.05);
for (let i = 0; i < 4; i++) { const m = flat('#ffffff', lab('ckT', '#7a3b1f', '#f4ead0', '#7a3b1f', 'COOKIES', 'FAMILY SIZE')), s = mat('#7a3b1f'); add(stuff, new THREE.BoxGeometry(0.24, 0.38, 0.1), [s, s, s, s, m, m], X0 + 0.22 + i * 0.32, SHELVES[1] + 0.19, -3.12); }
for (let i = 0; i < 5; i++) add(stuff, new THREE.BoxGeometry(0.22, 0.3, 0.2), mat(['#e8483f', '#f2c14e', '#4f8fd6', '#c39be0', '#56a85e'][i]), X0 + 0.18 + i * 0.25, SHELVES[3] + 0.15, -3.18);
for (const [x, c] of [[2.3, '#e9c46a'], [3.25, '#c98a4a']]) add(stuff, new THREE.BoxGeometry(0.26, 0.3, 0.26), mat(c), x, SHELVES[0] + 0.15, -3.12);
for (let i = 0; i < 2; i++) { add(stuff, new THREE.CylinderGeometry(0.06, 0.06, 0.16, 18), mat('#f4ead0'), 2.7 + i * 0.15, SHELVES[2] + 0.08, -3.2); add(stuff, new THREE.CylinderGeometry(0.062, 0.062, 0.03, 18), mat('#e8483f'), 2.7 + i * 0.15, SHELVES[2] + 0.175, -3.2); }
// paper grocery sack on the floor right of Marisol (in front of the pantry)
export const SACK = [2.62, 0, -2.6];
const sack = new THREE.Group(); G.add(sack); sack.position.set(...SACK);
const kraft = mat('#c9a36a');
box(sack, kraft, -0.2, 0, -0.13, 0.4, 0.42, 0.04); box(sack, kraft, -0.2, 0, 0.09, 0.4, 0.42, 0.04); box(sack, kraft, -0.2, 0, -0.13, 0.04, 0.42, 0.26); box(sack, kraft, 0.16, 0, -0.13, 0.04, 0.42, 0.26);
box(sack, mat('#b08a52'), -0.2, 0.0, -0.13, 0.4, 0.02, 0.26);
export const SACK_TOP = 0.42;
// Rob's phone glow is an overlay; nothing else per frame
export const SETS = { home };
/** st.door (rad), st.red / st.green = { at: [x, y, z], ry } (null = hidden) */
export function setWorld(st) {
  home.update(st);
  door.rotation.y = st.door || 0; sack.visible = !!st.sack; CLK.visible = !st.noClock;
  for (const [P, s] of [[PAIR_RED, st.red], [PAIR_GREEN, st.green]]) {
    P.visible = !!s; if (s) { P.position.set(...s.at); P.rotation.set(s.rx || 0, s.ry || 0, 0); }
  }
}
