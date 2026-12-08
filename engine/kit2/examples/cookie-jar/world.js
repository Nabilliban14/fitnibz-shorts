// Dana and the Cookie Jar — night kitchen at x 0: cookie jar (with face) on the counter, a cookie sleeve, a Quest box.
import * as THREE from 'three';
import { mat, flat, add } from './engine.js';
import { makeHome } from './sets.js';
import { panel } from './props.js';
import { ctex } from './paint.js';
const night = makeHome(0, true);
const G = night.group;
export const JAR = [-2.5, 0.93, -2.98];
{ const g = new THREE.Group(); G.add(g); g.position.set(...JAR);
  const tex = ctex('cjar', 512, 256, (q, w, h) => { q.fillStyle = '#cfe8ee'; q.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { const x = 30 + i * 58, y = 190 + (i % 2) * 22; q.fillStyle = '#d9a05a'; q.strokeStyle = '#2a1630'; q.lineWidth = 5; q.beginPath(); q.ellipse(x, y, 30, 24, 0, 0, 7); q.fill(); q.stroke(); q.fillStyle = '#4a2a18'; for (const [a, b] of [[-8, -6], [8, -2], [-2, 8]]) { q.beginPath(); q.arc(x + a, y + b, 4, 0, 7); q.fill(); } } });
  add(g, new THREE.CylinderGeometry(0.15, 0.15, 0.3, 28), [flat('#ffffff', tex), mat('#cfe8ee'), mat('#cfe8ee')], 0, 0.15, 0);
  add(g, new THREE.CylinderGeometry(0.16, 0.16, 0.04, 28), mat('#e8483f'), 0, 0.32, 0);
  add(g, new THREE.SphereGeometry(0.035, 12, 8), mat('#e8483f'), 0, 0.36, 0); }
// cookie sleeve (blue) and the Quest box (dark), each only when the story wants it
const sleeve = new THREE.Group(); G.add(sleeve); sleeve.position.set(-1.6, 0.93, -2.95);
{ const fr = flat('#ffffff', panel('ahoy', '#2f6fb3', '#d9a05a', '#f4ecd8', 'CHIPS', '#ffffff', 384, 192));
  const m = add(sleeve, new THREE.BoxGeometry(0.28, 0.08, 0.09), [mat('#2f6fb3'), mat('#2f6fb3'), mat('#d9a05a'), mat('#2f6fb3'), fr, fr], 0, 0.04, 0); }
const qbox = new THREE.Group(); G.add(qbox); qbox.position.set(-1.6, 0.93, -2.95);
{ const fr = flat('#ffffff', panel('qck', '#3b3f52', '#7a4a2f', '#f4ecd8', '15g', '#ffffff', 256, 256));
  add(qbox, new THREE.BoxGeometry(0.2, 0.2, 0.06), [mat('#3b3f52'), mat('#3b3f52'), mat('#7a4a2f'), mat('#3b3f52'), fr, fr], 0, 0.1, 0); }
export const SETS = { night };
export function setWorld(st) { night.update(st); sleeve.visible = !!st.sleeve; qbox.visible = !!st.qbox; }
