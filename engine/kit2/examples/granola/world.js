// Healthy-ish — day kitchen; hero granola box (front: HEALTHY, back: ingredients), breakfast bowl on the table.
import * as THREE from 'three';
import { mat, flat, add, box } from './engine.js';
import { makeHome } from './sets.js';
import { ctex } from './paint.js';
const home = makeHome(0, false), G = home.group, T = 0.77;
export const BW = 0.2, BH = 0.3, BD = 0.07;
const front = ctex('granolaF', 256, 384, (g, w, h) => {
  g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#7a4a2f'; g.fillRect(0, 0, w, 54); g.fillStyle = '#fff6e0'; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText('CRUNCH CO.', w / 2, 38);
  g.fillStyle = '#ffffff'; g.fillRect(10, 70, w - 20, 110); g.strokeStyle = '#2a1630'; g.lineWidth = 5; g.strokeRect(10, 70, w - 20, 110);
  g.fillStyle = '#2a9d8f'; g.font = 'bold 52px sans-serif'; g.fillText('HEALTHY', w / 2, 145);
  g.fillStyle = '#7a4a2f'; g.font = 'bold 26px sans-serif'; g.fillText('honey granola', w / 2, 220);
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(w / 2, 300, 90, 52, 0, 0, 7); g.fill();
  for (let i = 0; i < 40; i++) { g.fillStyle = i % 3 ? '#c98a4a' : '#e3b778'; g.beginPath(); g.arc(w / 2 - 70 + (i * 37) % 140, 280 + (i * 13) % 40, 9, 0, 7); g.fill(); }
  g.strokeStyle = '#2a1630'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
});
export const LINES = ['SUGAR', 'HONEY', 'BROWN RICE SYRUP', 'OATS', 'MORE SUGAR'];
const back = ctex('granolaB', 256, 384, (g, w, h) => {
  g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(14, 20, w - 28, h - 40);
  g.strokeStyle = '#2a1630'; g.lineWidth = 4; g.strokeRect(14, 20, w - 28, h - 40);
  g.fillStyle = '#2a1630'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText('INGREDIENTS', w / 2, 62);
  g.fillRect(30, 76, w - 60, 4);
  LINES.forEach((l, i) => { let fs = 30; do { g.font = `bold ${fs}px sans-serif`; fs--; } while (g.measureText(l).width > w - 50); g.fillText(l, w / 2, 125 + i * 52); });
  g.strokeStyle = '#8a7a6a'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
});
const side = mat('#e0a93e');
export const gbox = new THREE.Group(); G.add(gbox);
const bx = new THREE.Mesh(new THREE.BoxGeometry(BW, BH, BD), [side, side, mat('#e9b84a'), side, flat('#ffffff', front), flat('#ffffff', back)]);
bx.position.y = BH / 2; bx.castShadow = true; gbox.add(bx);
// label row centres in box-local coords (back face, viewed from -z; x mirrored when the box is turned)
export const lineY = (i) => BH * (1 - (125 + i * 52 - 9) / 384);
// breakfast bowl on the dining table in front of the middle chair
const bowl = new THREE.Group(); G.add(bowl); bowl.position.set(0, T, -0.22); bowl.visible = false;
add(bowl, new THREE.SphereGeometry(0.11, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat('#4f8fd6'), 0, 0.11, 0);
const oats = add(bowl, new THREE.CylinderGeometry(0.098, 0.098, 0.012, 24), mat('#d9b98a'), 0, 0.1, 0);
const yog = add(bowl, new THREE.SphereGeometry(0.05, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#fbfaf4'), -0.02, 0.105, 0.01);
const chia = new THREE.Group(); bowl.add(chia);
for (let i = 0; i < 14; i++) add(chia, new THREE.SphereGeometry(0.008, 6, 4), mat('#3b3f52'), -0.02 + 0.035 * Math.cos(i * 2.4) * (i % 2 ? 1 : 0.5), 0.135 + 0.004 * (i % 3), 0.01 + 0.035 * Math.sin(i * 2.4) * (i % 2 ? 1 : 0.5));
const berries = new THREE.Group(); bowl.add(berries);
for (let i = 0; i < 6; i++) add(berries, new THREE.SphereGeometry(0.016, 10, 8), mat(i % 2 ? '#4f5fd6' : '#d64566'), 0.05 + 0.025 * Math.cos(i), 0.112, -0.03 + 0.03 * Math.sin(i * 1.7));
export const SETS = { home };
export function setWorld(st) {
  home.update(st);
  const b = st.box; gbox.position.set(b[0], b[1], b[2]); gbox.rotation.set(b[4] || 0, b[3] || 0, b[5] || 0);
  bowl.visible = !!st.bowl; if (st.bowl) { yog.visible = st.bowl >= 2; chia.visible = st.bowl >= 3; berries.visible = st.bowl >= 3; }
}
