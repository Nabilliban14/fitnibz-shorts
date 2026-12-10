// Andre's Roommate Stress-Bakes — night kitchen at x 0: brownie tray on the counter, mixing bowl (held), stack of textbooks.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { ctex } from './paint.js';
const night = makeHome(0, true);
const G = night.group;
// brownie tray: 3x4 squares on a metal pan; squares disappear by count (st.eaten)
export const TRAY = [-1.55, 0.93, -3.0];
const tray = new THREE.Group(); G.add(tray); tray.position.set(...TRAY);
box(tray, mat('#b9c2c9'), -0.22, 0, -0.16, 0.44, 0.03, 0.32);
const sq = [];
const top = ctex('brtop', 64, 64, (q, w, h) => { q.fillStyle = '#5a3420'; q.fillRect(0, 0, w, h); q.fillStyle = '#3a1e10'; for (const [a, b] of [[12, 14], [40, 22], [22, 44], [50, 50], [30, 30]]) { q.beginPath(); q.arc(a, b, 5, 0, 7); q.fill(); } q.strokeStyle = '#2a1630'; q.lineWidth = 6; q.strokeRect(0, 0, w, h); });
for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) sq.push(add(tray, new THREE.BoxGeometry(0.095, 0.045, 0.09), [mat('#4a2a18'), mat('#4a2a18'), flat('#ffffff', top), mat('#4a2a18'), mat('#4a2a18'), mat('#4a2a18')], -0.15 + c * 0.1, 0.05, -0.1 + r * 0.1));
// steam wisps (toggled)
const steam = new THREE.Group(); tray.add(steam);
for (const dx of [-0.1, 0.03, 0.14]) add(steam, new THREE.TorusGeometry(0.03, 0.006, 6, 16, Math.PI * 1.2), mat('#ffffff'), dx, 0.16, 0, { rz: 0.4 });
// textbooks on the counter (finals)
const books = new THREE.Group(); G.add(books); books.position.set(-2.95, 0.93, -3.05);
[['#e8483f', 0.06], ['#4f8fd6', 0.05], ['#f2c14e', 0.07], ['#56a85e', 0.05]].reduce((y, [c, h], i) => { box(books, mat(c), -0.14 + (i % 2) * 0.02, y, -0.1, 0.28, h, 0.2); return y + h; }, 0);
// mixing bowl, held by the roommate (world position from story)
const bowl = new THREE.Group(); scene.add(bowl);
add(bowl, new THREE.CylinderGeometry(0.13, 0.08, 0.11, 24), mat('#4f8fd6'), 0, 0.055, 0);
add(bowl, new THREE.CylinderGeometry(0.12, 0.12, 0.01, 24), mat('#4a2a18'), 0, 0.105, 0);
// wooden spoon standing in the batter (3D, so it can never poke out of the bowl); turned by st.stirA (Nabil, Dec 10: spoon poking out from under the bowl)
const spoonPivot = new THREE.Group(); bowl.add(spoonPivot);
add(spoonPivot, new THREE.CylinderGeometry(0.008, 0.008, 0.2, 8), mat('#c98a4a'), 0.04, 0.17, 0, { rz: -0.3 });
add(spoonPivot, new THREE.SphereGeometry(0.014, 10, 8), mat('#c98a4a'), 0.0696, 0.2655, 0);
export const SETS = { night };
export function setWorld(st) {
  night.update(st);
  sq.forEach((m, i) => { m.visible = i >= (st.eaten || 0); });
  tray.visible = st.tray !== false; steam.visible = !!st.steam; steam.position.y = 0.02 * Math.sin((st.f || 0) * 0.2);
  bowl.visible = !!st.bowl; if (st.bowl) bowl.position.set(...st.bowl); spoonPivot.rotation.y = st.stirA || 0;
}
