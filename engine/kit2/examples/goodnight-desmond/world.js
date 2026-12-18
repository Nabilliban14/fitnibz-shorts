// Goodnight, Desmond — bedroom at night (bedroom.js from Four Pillows, x 0) + an analog clock on the nightstand (11:00 / 2:00),
// a switchable lamp, and two pints (coffee → vanilla protein) held in Desmond's hand. Bed top 0.55, foot edge z -0.95.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import { ctex, clockFace } from './paint.js';
import { makeBedroom, BED, NIGHT } from './bedroom.js';
const room = makeBedroom(0);
const G = room.group;
room.setPillows(2, 2);
export { BED };
// alarm clock (face 3 cm in front of its body)
box(G, mat('#e8483f'), 1.33, 0.6, -2.7, 0.18, 0.18, 0.08);
const faceMat = flat('#ffffff', clockFace(11, 0));
add(G, new THREE.PlaneGeometry(0.15, 0.15), faceMat, 1.42, 0.69, -2.59, { cast: false });
const pintMesh = (key, c1, c2, word, small) => { const g = new THREE.Group(); scene.add(g);
  const tex = ctex('dpint' + key, 512, 128, (q, w, h) => { q.fillStyle = c1; q.fillRect(0, 0, w, h); q.fillStyle = c2; q.fillRect(0, h * 0.28, w, h * 0.44); q.fillStyle = c1; q.font = 'bold 44px sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle';
    for (const x of [w * 0.25, w * 0.75]) q.fillText(word, x, h / 2 + 2); if (small) { q.fillStyle = c2; q.font = 'bold 22px sans-serif'; for (const x of [w * 0.25, w * 0.75]) q.fillText(small, x, h * 0.86); } });
  add(g, new THREE.CylinderGeometry(0.052, 0.045, 0.11, 24), [flat('#ffffff', tex), mat(c1), mat(c1)], 0, 0.055, 0);
  add(g, new THREE.CylinderGeometry(0.055, 0.055, 0.018, 24), mat(c2), 0, 0.118, 0); return g; };
const coffee = pintMesh('coffee', '#6b3e22', '#f4ecd8', 'COFFEE');
const vanilla = pintMesh('vanilla', '#ffffff', '#4f8fd6', 'VANILLA', '10g PROTEIN');
export const SETS = { room };
export function setWorld(st) {
  faceMat.map = clockFace(st.clock ?? 11, 0); faceMat.needsUpdate = true;
  room.lamp.material.color.set(st.dark ? '#3a3a52' : '#ffd98a');
  for (const [m, p] of [[coffee, st.coffee], [vanilla, st.vanilla]]) { m.visible = !!p; if (p) { m.position.set(p[0], p[1], p[2]); m.rotation.set(0, 0, p[3] || 0); } }
}
