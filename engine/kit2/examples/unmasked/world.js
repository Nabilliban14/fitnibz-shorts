// Unmasked: The Smoothie — bright morning kitchen (home, day). Ava sits at the dining table; the food characters are cards on the table.
// Extra: a pyramid of 12 sugar cubes that builds up on the table during "forty-nine grams of sugar".
import * as THREE from 'three';
import { mat, add } from './engine.js';
import { makeHome } from './sets.js';
const home = makeHome(0, false);
const G = home.group, T = 0.77, S = 0.05, GAP = 0.006;
const cubeMat = mat('#ffffff');
export const CUBES = [];
// 5 + 4 + 3 = 12 cubes, small gaps so no faces touch (no coplanar ink flicker)
[[5, 0], [4, 1], [3, 2]].forEach(([n, row]) => {
  for (let i = 0; i < n; i++) {
    const x = -0.1 + (i - (n - 1) / 2) * (S + GAP), y = T + 0.002 + row * (S + GAP) + S / 2;
    const m = add(G, new THREE.BoxGeometry(S, S, S), cubeMat, x, y, -0.3, { ry: 0.03 * ((i * 7 + row * 3) % 5 - 2) });
    m.userData.y = y; CUBES.push(m);
  }
});
export const SETS = { home };
export function setWorld(st) {
  home.update(st);
  const n = st.cubes ?? 0;
  CUBES.forEach((c, i) => {
    const k = Math.max(0, Math.min(1, n - i)); // fractional count -> the newest cube is still dropping
    c.visible = k > 0;
    const e = 1 - (1 - k) * (1 - k);
    c.position.y = c.userData.y + (1 - e) * 0.25;
  });
}
