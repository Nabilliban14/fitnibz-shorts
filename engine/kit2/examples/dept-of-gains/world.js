// Department of Gains (Dec 23, bulking) — NEW set: a DMV-style government office (x 0).
// Customer side z > -1.75 (tile floor, waiting chairs on the left facing the camera, take-a-number dispenser, flag);
// service counter x -2.2..2.2, z -2.35..-1.75, top 0.95; partition plane at z -2.0 (posts + header band, 4 cm thick) with three
// open service windows (centres x -1.25, 0, 1.25; 0.85 wide, y 0.95..1.85; windows 1 and 3 CLOSED); header band y 1.85..2.6
// with DEPARTMENT OF GAINS and a NOW SERVING display (all text planes >= 3 cm proud). Clerk's side: back wall z -3.6, filing
// cabinets, clock. Hero props: the form (flat on the counter at window 2, or held up by the clerk), the rubber stamp (held),
// the receipt printer at window 2 (receipt slides out toward the customer).
import * as THREE from 'three';
import { scene, mat, flat, add, box } from './engine.js';
import * as P from './paint.js';
import { ctex } from './paint.js';

const G = new THREE.Group(); scene.add(G);
export const TOP = 0.95;
box(G, mat('#ffffff', P.tiles('#e9e4d6', '#c8bfa8', 4)), -6, -0.1, -4, 12, 0.1, 10, 2.4, { cast: false });
const beige = mat('#ffffff', P.plaster('#e8dcc0', 'dmvwall'));
box(G, beige, -6, 0, -3.8, 12, 3.4, 0.2, 2, { cast: false });          // back wall (clerk side), face z -3.6
box(G, beige, -3.4, 0, -3.8, 0.2, 3.4, 9, 2, { cast: false });         // left wall, face x -3.2
box(G, beige, 3.2, 0, -3.8, 0.2, 3.4, 9, 2, { cast: false });          // right wall, face x 3.2
box(G, mat('#8a7f6a'), -3.2, 0, -3.6, 6.4, 0.12, 0.04, 0, { cast: false }); // baseboard
// ---- clerk side: filing cabinets + clock (seen through the windows)
for (const x of [-1.7, -0.55, 0.6, 1.75]) { box(G, mat('#9aa3ad'), x, 0, -3.58, 0.5, 1.3, 0.55);
  for (let d = 0; d < 3; d++) { box(G, mat('#b7bfc8'), x + 0.04, 0.12 + d * 0.4, -3.02, 0.42, 0.32, 0.03); box(G, mat('#4a4f5c'), x + 0.18, 0.36 + d * 0.4, -2.98, 0.14, 0.03, 0.03); } }
add(G, new THREE.CylinderGeometry(0.2, 0.2, 0.04, 28), mat('#ffffff', P.clockFace(9, 42)), 0.0, 2.25, -3.57, { rx: Math.PI / 2 });
// ---- counter
box(G, mat('#b9a98a'), -2.2, 0, -2.35, 4.4, TOP - 0.03, 0.6);
box(G, mat('#efe9dc'), -2.25, TOP - 0.03, -2.4, 4.5, 0.03, 0.7);                 // counter top slab
box(G, mat('#8e7f63'), -2.2, 0, -1.74, 4.4, 0.1, 0.02, 0, { cast: false });      // kick plate
// window numbers on the counter front (discs 3 cm proud)
const numTex = (n) => ctex('dmvnum' + n, 128, 128, (g, w, h) => { g.fillStyle = '#2f4f7a'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n), 64, 70); });
const DISC = add(G, new THREE.CircleGeometry(0.11, 28), flat('#ffffff', numTex(2)), 0, 0.62, -1.70, { cast: false, recv: false });
// ---- partition (z -2.02..-1.98): posts between windows + header band
export const WIN = [-1.25, 0, 1.25], WW = 0.85, WTOP = 1.85;
const pm = mat('#c9d3dc');
const posts = [[-2.2, WIN[0] - WW / 2], [WIN[0] + WW / 2, WIN[1] - WW / 2], [WIN[1] + WW / 2, WIN[2] - WW / 2], [WIN[2] + WW / 2, 2.2]];
for (const [a, b] of posts) box(G, pm, a, TOP, -2.02, b - a, WTOP - TOP, 0.04);
box(G, pm, -2.2, WTOP, -2.02, 4.4, 1.15, 0.04);                                  // header band y 1.85..3.0
for (const x of WIN) { box(G, mat('#7f8b96'), x - WW / 2, WTOP - 0.04, -2.0, WW, 0.04, 0.06); }   // window lintels (trim)
// title sign (4 cm proud)
const titleT = ctex('dmvTitle', 1024, 200, (g, w, h) => { g.fillStyle = '#1f3a5f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2c14e'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
  g.fillStyle = '#f2c14e'; g.font = 'bold 44px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STATE OF TEXAS', w / 2, 52); g.fillStyle = '#ffffff'; g.font = 'bold 74px sans-serif'; g.fillText('DEPARTMENT OF GAINS', w / 2, 128); });
export const TEXTS = [];
export const TITLE = add(G, new THREE.PlaneGeometry(1.3, 0.254), flat('#ffffff', titleT), 0, 2.08, -1.955, { cast: false, recv: false });
// NOW SERVING display (box 6 cm deep, face 3 cm proud of the box)
box(G, mat('#2b2e36'), -0.5, 2.36, -1.98, 1.0, 0.48, 0.06);
const serveT = (n) => ctex('dmvServe' + n, 512, 240, (g, w, h) => { g.fillStyle = '#111317'; g.fillRect(0, 0, w, h); g.fillStyle = '#ff5a4a'; g.font = 'bold 50px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('NOW SERVING', w / 2, 52);
  g.font = 'bold 132px monospace'; g.fillStyle = '#ff3b2f'; g.fillText(String(n), w / 2, 160); });
const serveM = flat('#ffffff', serveT(47));
const SERVE = add(G, new THREE.PlaneGeometry(0.92, 0.42), serveM, 0, 2.6, -1.89, { cast: false, recv: false }); TEXTS.push(['title', TITLE], ['serve', SERVE]);
const serveTex = { 47: serveT(47), 48: serveT(48) };
// windows 1 and 3 are closed: roller shutters pulled down (slatted, no text), 3 cm in front of the partition
const shutT = ctex('dmvShut', 256, 256, (g, w, h) => { g.fillStyle = '#c3c9d1'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(80,90,105,0.55)'; g.lineWidth = 4; for (let y = 8; y < h; y += 18) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } });
for (const x of [WIN[0], WIN[2]]) { add(G, new THREE.PlaneGeometry(WW, WTOP - TOP - 0.02), mat('#ffffff', shutT), x, (TOP + WTOP) / 2 + 0.01, -1.95, { cast: false, recv: false });
  box(G, mat('#4a4f5c'), x - 0.05, TOP + 0.03, -1.955, 0.1, 0.03, 0.03); }
// posters on the posts (3 cm proud)
const posterT = (key, top, l1, l2, col) => ctex(key, 256, 340, (g, w, h) => { g.fillStyle = '#fbf6e9'; g.fillRect(0, 0, w, h); g.fillStyle = col; g.fillRect(0, 0, w, 90); g.fillStyle = '#ffffff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(top, w / 2, 48);
  g.fillStyle = '#1f2937'; g.font = 'bold 44px sans-serif'; g.fillText(l1, w / 2, 170); g.font = 'bold 36px sans-serif'; g.fillText(l2, w / 2, 240); g.strokeStyle = col; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); });
if (false) add(G, new THREE.PlaneGeometry(0.3, 0.4), flat('#ffffff', posterT('dmvP2', 'NOTICE', 'HAVE YOUR', 'MACROS READY', '#2f4f7a')), (posts[2][0] + posts[2][1]) / 2, 1.42, -1.95, { cast: false, recv: false });
// ---- the form (paper): one texture, states 0 blank, 1 breakfast DENIED, 2 both DENIED, 3 + APPROVED
const formT = (s) => ctex('dmvForm' + s, 256, 340, (g, w, h) => { g.fillStyle = '#fdfcf7'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f3a5f'; g.fillRect(0, 0, w, 44);
  g.fillStyle = '#ffffff'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FORM 27-B', w / 2, 23);
  g.textAlign = 'left'; g.fillStyle = '#1f2937'; g.font = 'bold 22px sans-serif'; g.fillText('BREAKFAST:', 18, 82); g.fillText('LUNCH:', 18, 170);
  g.font = 'italic 24px sans-serif'; g.fillStyle = '#2f4f7a'; g.fillText('1 rice cake', 26, 114); g.fillText('35 cal', 26, 140); g.fillText('1 rice cake', 26, 202); g.fillText('35 cal', 26, 228);
  g.strokeStyle = '#c9c1ad'; g.lineWidth = 2; for (const y of [126, 152, 214, 240, 290, 316]) { g.beginPath(); g.moveTo(18, y); g.lineTo(w - 18, y); g.stroke(); }
  const st = (txt, y, col, rot) => { g.save(); g.translate(176, y); g.rotate(rot); g.strokeStyle = col; g.lineWidth = 5; g.strokeRect(-64, -20, 128, 40); g.fillStyle = col; g.font = 'bold 30px sans-serif'; g.textAlign = 'center'; g.fillText(txt, 0, 2); g.restore(); };
  if (s >= 1) st('DENIED', 112, '#d0302a', -0.18); if (s >= 2) st('DENIED', 200, '#d0302a', 0.12); if (s >= 3) { g.save(); g.translate(128, 292); g.rotate(-0.1); g.strokeStyle = '#2e9a4a'; g.lineWidth = 6; g.strokeRect(-104, -28, 208, 56); g.fillStyle = '#2e9a4a'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('APPROVED', 0, 3); g.restore(); } });
const formTex = [0, 1, 2, 3].map(formT);
const formM = flat('#ffffff', formTex[0]);
export const FORM = { x: -0.05, z: -2.12, w: 0.21, h: 0.28 };
const formFlat = add(G, new THREE.PlaneGeometry(FORM.w, FORM.h), formM, FORM.x, TOP + 0.003, FORM.z, { rx: -Math.PI / 2, cast: false });
DISC.visible = false;
const formHeld = add(G, new THREE.PlaneGeometry(FORM.w, FORM.h), formM, 0, 1.3, -2.3, { cast: false, recv: false });
formHeld.material.side = THREE.DoubleSide; TEXTS.push(['formFlat', formFlat], ['formHeld', formHeld]);
// ---- rubber stamp: wooden knob + handle + dark base (origin = bottom of the rubber)
const STAMP = new THREE.Group(); G.add(STAMP);
add(STAMP, new THREE.BoxGeometry(0.11, 0.035, 0.08), mat('#3b3f52'), 0, 0.0175, 0);
add(STAMP, new THREE.BoxGeometry(0.115, 0.006, 0.085), mat('#d0302a'), 0, 0.003, 0);
add(STAMP, new THREE.CylinderGeometry(0.016, 0.02, 0.09, 14), mat('#b5651d'), 0, 0.08, 0);
add(STAMP, new THREE.SphereGeometry(0.035, 16, 12), mat('#8a4a22'), 0, 0.14, 0);
export const STAMP_GRIP = 0.10;  // the hand grips the knob from above  // knob centre above the rubber
// ---- receipt printer at window 2 (on the counter, clerk's right of the form) + receipt that slides out toward +z
export const PRINTER = { x: 0.2, z: -2.2 };
box(G, mat('#b9c0c9'), PRINTER.x - 0.13, TOP, PRINTER.z - 0.11, 0.26, 0.14, 0.22);
box(G, mat('#3d7cc9'), PRINTER.x - 0.13, TOP + 0.1, PRINTER.z + 0.111, 0.26, 0.02, 0.003, 0, { cast: false });  // blue stripe
box(G, mat('#8f97a2'), PRINTER.x - 0.125, TOP + 0.14, PRINTER.z - 0.02, 0.25, 0.006, 0.012, 0, { cast: false });   // lid seam
box(G, mat('#3b3f52'), PRINTER.x + 0.06, TOP + 0.14, PRINTER.z - 0.09, 0.05, 0.008, 0.04, 0, { cast: false });    // feed button
add(G, new THREE.SphereGeometry(0.008, 10, 8), mat('#4cd964'), PRINTER.x - 0.08, TOP + 0.145, PRINTER.z - 0.08, { cast: false });  // power LED
box(G, mat('#d7dce2'), PRINTER.x - 0.11, TOP + 0.14, PRINTER.z + 0.0, 0.22, 0.004, 0.09, 0, { cast: false });    // paper-roll lid
box(G, mat('#2b2e36'), PRINTER.x - 0.1, TOP + 0.012, PRINTER.z + 0.11, 0.2, 0.012, 0.012);      // slot (at the bottom)
const rcptT = ctex('dmvRcpt', 256, 512, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#1f2937'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = 'bold 30px monospace'; g.fillText('DEPT. OF GAINS', w / 2, 40); g.font = 'bold 26px monospace'; g.fillText('TICKET #48', w / 2, 84); g.fillText('STATUS:', w / 2, 170);
  g.font = 'bold 34px monospace'; g.fillStyle = '#c0392b'; g.fillText('PROCESSING', w / 2, 214); g.fillStyle = '#1f2937'; g.font = 'bold 26px monospace'; g.fillText('PLEASE ALLOW', w / 2, 320); g.font = 'bold 44px monospace'; g.fillText('6-8 WEEKS', w / 2, 370);
  g.setLineDash([8, 8]); g.strokeStyle = '#9aa3ad'; g.lineWidth = 3; g.beginPath(); g.moveTo(10, 120); g.lineTo(w - 10, 120); g.moveTo(10, 270); g.lineTo(w - 10, 270); g.stroke(); });
const RCPT = new THREE.Group(); G.add(RCPT);
const rcptMesh = add(RCPT, new THREE.PlaneGeometry(0.18, 0.36), flat('#ffffff', rcptT), 0, 0, 0, { cast: false, recv: false }); rcptMesh.material.side = THREE.DoubleSide; TEXTS.push(['receipt', rcptMesh]);
// ---- customer side: waiting chairs (plastic, seat 0.45, front edge at z CZ facing +z, backrest on -z)
export const SEATH = 0.45, CZ = -0.05;
export const CHAIRS = [-1.55, -1.0, -0.45];
for (const [i, x] of CHAIRS.entries()) { const c = mat(['#e8833a', '#3d7cc9', '#e8833a'][i]);
  box(G, c, x - 0.22, 0.41, CZ - 0.44, 0.44, 0.04, 0.44); box(G, c, x - 0.22, 0.48, CZ - 0.48, 0.44, 0.42, 0.04);
  for (const dx of [-0.2, 0.18]) for (const dz of [-0.43, -0.05]) box(G, mat('#4a4f5c'), x + dx, 0, CZ + dz, 0.025, 0.41, 0.025); }
box(G, mat('#4a4f5c'), CHAIRS[0] - 0.22, 0.2, CZ - 0.28, CHAIRS[2] - CHAIRS[0] + 0.44, 0.03, 0.03);   // tie bar
// take-a-number dispenser (red head on a post) left of the chairs
box(G, mat('#4a4f5c'), 2.87, 0, -0.32, 0.06, 1.1, 0.06); box(G, mat('#3b3f52'), 2.74, 0, -0.45, 0.32, 0.03, 0.32);
box(G, mat('#d63a3a'), 2.77, 1.1, -0.4, 0.26, 0.22, 0.22);
box(G, mat('#ffffff'), 2.86, 1.12, -0.17, 0.08, 0.06, 0.01, 0, { cast: false });   // ticket tongue
// flag on a pole (right corner, customer side)
add(G, new THREE.CylinderGeometry(0.022, 0.022, 2.3, 10), mat('#c9b27a'), 2.75, 1.15, -1.3);
add(G, new THREE.SphereGeometry(0.045, 12, 10), mat('#d9b44a'), 2.75, 2.33, -1.3);
const flagT = ctex('dmvFlag', 384, 256, (g, w, h) => { for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#c0392b'; g.fillRect(0, i * h / 7, w, h / 7 + 1); } g.fillStyle = '#1f3a5f'; g.fillRect(0, 0, w * 0.42, h * 0.57); g.fillStyle = '#ffffff'; g.font = 'bold 110px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('★', w * 0.21, h * 0.3); });
const flag = add(G, new THREE.PlaneGeometry(0.62, 0.42, 8, 1), mat('#ffffff', flagT), 2.75 - 0.33, 1.95, -1.3, { cast: false }); flag.material.side = THREE.DoubleSide;
const flagPos = flag.geometry.attributes.position.array.slice();
// potted plant (left corner by the dispenser)
add(G, new THREE.CylinderGeometry(0.17, 0.13, 0.32, 16), mat('#c4673f'), -2.85, 0.16, -1.3);
for (let i = 0; i < 6; i++) add(G, new THREE.SphereGeometry(0.15, 12, 10), mat(i % 2 ? '#3f8f4f' : '#56a85e'), -2.85 + 0.13 * Math.cos(i), 0.45 + 0.09 * (i % 3), -1.3 + 0.13 * Math.sin(i));

const office = { group: G, light: { dir: [-0.3, 0.85, 0.55], tgt: [0, 0, -1.4], lit: [1.42, 1.38, 1.3], shade: [0.62, 0.62, 0.8], lift: [0.03, 0.035, 0.05], bg: '#e8dcc0', sat: 1.06, tint: '#ffffff' } };
export const SETS = { office };
export function setWorld(st, f) {
  serveM.map = serveTex[st.serve ?? 48]; serveM.needsUpdate = true; SERVE.position.y = 2.6 + (st.serveBump || 0);
  formM.map = formTex[st.formState ?? 0]; formM.needsUpdate = true;
  formFlat.visible = !st.formHeld; formHeld.visible = !!st.formHeld;
  if (st.formHeld) { const h = st.formHeld; formHeld.position.set(h[0], h[1], h[2]); formHeld.rotation.set(h[4] ?? -0.25, 0, h[3] || 0); }
  STAMP.visible = !!st.stamp; if (st.stamp) { STAMP.position.set(st.stamp[0], st.stamp[1], st.stamp[2]); STAMP.rotation.set(0, 0, st.stamp[3] || 0); }
  // receipt: grows out of the slot toward the customer, curling down over the counter edge region (flat on the counter)
  const r = st.rcpt ?? 0; RCPT.visible = r > 0.01;
  if (RCPT.visible) { rcptT.repeat.set(1, r); rcptT.offset.set(0, 1 - r); rcptMesh.scale.set(1, r, 1); RCPT.position.set(PRINTER.x, TOP + 0.004, PRINTER.z + 0.11 + 0.18 * r); RCPT.rotation.set(-Math.PI / 2, 0, Math.PI); }
  // flag ripple (slow)
  const a = flag.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const x = flagPos[i * 3]; a.array[i * 3 + 2] = 0.03 * Math.sin(f * 0.12 + x * 7) * (x + 0.31); } a.needsUpdate = true;
  TITLE.visible = !st.hideTitle;
}
