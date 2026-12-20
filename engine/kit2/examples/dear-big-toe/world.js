// Dear Big Toe (Dec 21, gout) — NEW set: Hank's garage at night (x 0). Concrete floor, back wall face z -3.0 with a
// roll-up garage door (left, x -3.3..-0.7, 4 cm proud), a pegboard of tools (right, 4 cm proud) and a shelf of paint cans,
// a free-standing workbench (x -0.85..0.85, z -1.35..-0.75, top 0.92) under a hanging bulb, and a mini beer fridge (x 1.55..2.15).
// Hank stands behind the bench at z -1.6 facing the camera. Bench props toggle per shot: letter, sardine tin + crackers (flashback),
// StarKist-style pouch (present), the toe's tiny reply note.
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
const concrete = ctex('garFloor', 256, 256, (g, w, h) => { g.fillStyle = '#9a9aa2'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.07)'; g.fillRect((i * 97) % w, (i * 57) % h, 3, 3); } g.strokeStyle = 'rgba(40,40,50,0.35)'; g.lineWidth = 3; g.strokeRect(0, 0, w, h); });
box(G, mat('#ffffff', concrete), -5, -0.1, -4, 10, 0.1, 8, 2, { cast: false });
box(G, mat('#ffffff', P.plaster('#c9c2b0', 'garw')), -5, 0, -3.2, 10, 3.2, 0.2, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#bdb5a2', 'garw2')), -5.2, 0, -3.2, 0.2, 3.2, 8, 2.5, { cast: false });
box(G, mat('#ffffff', P.plaster('#bdb5a2', 'garw2')), 5, 0, -3.2, 0.2, 3.2, 8, 2.5, { cast: false });
// roll-up garage door (panels painted, 4 cm proud of the wall face)
const door = ctex('garDoor', 256, 256, (g, w, h) => { g.fillStyle = '#e9e4d6'; g.fillRect(0, 0, w, h); g.strokeStyle = '#a39c88'; g.lineWidth = 5; for (let y = 0; y <= h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let x = 32; x < w; x += 64) for (let y = 12; y < h; y += 64) g.strokeRect(x - 26, y, 52, 40); });
box(G, mat('#ffffff', door), -3.3, 0, -3.0, 2.6, 2.3, 0.04, 0, { cast: false });
box(G, mat('#6b6b75'), -3.38, 0, -2.98, 0.08, 2.4, 0.06); box(G, mat('#6b6b75'), -0.72, 0, -2.98, 0.08, 2.4, 0.06); box(G, mat('#6b6b75'), -3.38, 2.3, -2.98, 2.74, 0.1, 0.06);
// pegboard with tools (4 cm proud)
const peg = ctex('garPeg', 512, 256, (g, w, h) => { g.fillStyle = '#c8a26a'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(60,40,20,0.45)'; for (let x = 8; x < w; x += 16) for (let y = 8; y < h; y += 16) { g.beginPath(); g.arc(x, y, 2.2, 0, 7); g.fill(); }
  g.lineCap = 'round'; const tool = (x, y, l, c, hd) => { g.strokeStyle = '#2a1630'; g.lineWidth = 14; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + l); g.stroke(); g.strokeStyle = c; g.lineWidth = 9; g.stroke(); g.fillStyle = hd; g.fillRect(x - 16, y - 6, 32, 18); };
  tool(60, 40, 120, '#e8483f', '#6b6b75'); tool(120, 50, 110, '#f2c14e', '#6b6b75'); tool(180, 40, 140, '#4f8fd6', '#9fb4c7'); tool(250, 60, 90, '#2a9d8f', '#6b6b75'); tool(320, 40, 150, '#e8833a', '#6b6b75'); tool(390, 50, 100, '#e8483f', '#9fb4c7'); tool(450, 45, 120, '#56a85e', '#6b6b75');
  g.strokeStyle = '#2a1630'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6); });
box(G, mat('#ffffff', peg), -0.2, 1.15, -3.0, 2.6, 1.3, 0.04, 0, { cast: false });
// shelf with paint cans (right)
box(G, mat('#ffffff', P.wood('#a87a52', '#5a3b22', 'garsh')), 2.6, 1.35, -3.0, 1.8, 0.05, 0.35);
for (let i = 0; i < 5; i++) add(G, new THREE.CylinderGeometry(0.11, 0.11, 0.24, 16), mat(['#e8483f', '#4f8fd6', '#f2c14e', '#e9e4d6', '#56a85e'][i]), 2.8 + i * 0.32, 1.52, -2.82);
// a bicycle-ish tire hanging + a broom leaning (simple shapes)
add(G, new THREE.TorusGeometry(0.3, 0.05, 10, 28), mat('#2b2e36'), 3.4, 2.3, -2.9);
// workbench
export const BENCH = { x0: -0.85, x1: 0.85, z0: -1.35, z1: -0.75, top: 0.92 };
const WOOD = mat('#ffffff', P.wood('#c98f5a', '#7a5532', 'garbench'));
box(G, WOOD, BENCH.x0, 0.87, BENCH.z0, 1.7, 0.05, 0.6);
for (const [x, z] of [[-0.8, -1.3], [0.74, -1.3], [-0.8, -0.86], [0.74, -0.86]]) box(G, mat('#5a3b22'), x, 0, z, 0.06, 0.87, 0.06);
box(G, mat('#5a3b22'), -0.8, 0.22, -1.3, 1.6, 0.04, 0.5);                 // lower shelf
box(G, mat('#e8483f'), -0.6, 0.26, -1.25, 0.3, 0.14, 0.2);               // toolbox on the shelf
// hanging bulb over the bench
add(G, new THREE.CylinderGeometry(0.008, 0.008, 1.0, 6), mat('#2b2e36'), 0, 2.7, -1.05);
add(G, new THREE.ConeGeometry(0.22, 0.16, 20, 1, true), mat('#3b5b8a'), 0, 2.15, -1.05);
add(G, new THREE.SphereGeometry(0.06, 12, 10), flat('#fff1b8'), 0, 2.06, -1.05, { cast: false });
// mini beer fridge (right), with a chrome handle and a COLD sticker (4 cm proud of the door)
export const FRIDGE = [1.85, -2.6];
box(G, mat('#3b3f52'), 1.55, 0, -2.9, 0.6, 0.85, 0.6);
box(G, mat('#c9ccd2'), 2.06, 0.35, -2.27, 0.03, 0.35, 0.03);
const cold = ctex('garCold', 192, 96, (g, w, h) => { g.fillStyle = '#f2c14e'; g.fillRect(0, 0, w, h); g.fillStyle = '#2a1630'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('COLD', w / 2, h / 2 + 3); });
add(G, new THREE.PlaneGeometry(0.3, 0.15), flat('#ffffff', cold), 1.8, 0.6, -2.26, { cast: false, recv: false });
// bench props
const T = BENCH.top;
const grp = (name) => { const g = new THREE.Group(); G.add(g); g.visible = false; PROPS[name] = g; return g; };
const PROPS = {};
{ const g = grp('letter'); box(g, mat('#fbf6e8'), -0.06, T, -1.33, 0.24, 0.006, 0.3); for (let i = 0; i < 6; i++) box(g, mat('#7a8aa8'), -0.03, T + 0.006, -1.29 + i * 0.045, 0.18 - (i % 2) * 0.05, 0.002, 0.008); }
{ const g = grp('tin'); add(g, new THREE.CylinderGeometry(0.09, 0.09, 0.03, 24), mat('#c9ccd2'), 0.38, T + 0.015, -1.0); for (let i = 0; i < 3; i++) add(g, new THREE.CapsuleGeometry(0.014, 0.08, 4, 8), mat('#9fb4c7'), 0.34 + i * 0.04, T + 0.032, -1.0, { rx: Math.PI / 2 });
  box(g, mat('#f2a02c'), -0.55, T, -1.15, 0.12, 0.2, 0.06); add(g, new THREE.CylinderGeometry(0.045, 0.045, 0.18, 14), mat('#e9c46a'), -0.36, T + 0.04, -1.0, { rz: Math.PI / 2 }); }
{ const g = grp('pouch'); const tex = ctex('skPouch', 128, 192, (c, w, h) => { c.fillStyle = '#f2a02c'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.fillRect(0, 50, w, 36); c.fillStyle = '#c0392b'; c.beginPath(); c.ellipse(w / 2, 140, 26, 20, 0, 0, 7); c.fill(); c.strokeStyle = '#2a1630'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6); });
  const s = mat('#e08a2a'), fc = mat('#ffffff', tex); add(g, new THREE.BoxGeometry(0.13, 0.19, 0.02), [s, s, s, s, fc, fc], 0.4, T + 0.095, -1.05, { rx: -0.25 });
  add(g, new THREE.CylinderGeometry(0.045, 0.045, 0.18, 14), mat('#e9c46a'), -0.36, T + 0.04, -1.0, { rz: Math.PI / 2 }); }
{ const g = grp('note'); box(g, mat('#ffffff'), 0.1, T, -1.3, 0.1, 0.006, 0.07); add(g, new THREE.BoxGeometry(0.1, 0.004, 0.035), mat('#f4f1ea'), 0.15, T + 0.012, -1.275, { rx: 0.35 }); add(g, new THREE.SphereGeometry(0.009, 8, 6), mat('#d63a3a'), 0.15, T + 0.018, -1.27); }
const garage = { group: G, light: { dir: [-0.25, 0.85, 0.5], tgt: [0, 0, -1.2], lit: [1.32, 1.18, 0.98], shade: [0.42, 0.4, 0.58], lift: [0.03, 0.03, 0.05], bg: '#2b2a3a', sat: 1.04, tint: '#fff2dc' } };
export const SETS = { garage };
export function setWorld(st) { for (const k in PROPS) PROPS[k].visible = (st.props || []).includes(k); }
