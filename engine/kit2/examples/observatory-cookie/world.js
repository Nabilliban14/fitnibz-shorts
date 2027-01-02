// Faint Stars, Faint Snack (Jan 3, 10 PM, bulking, Type B) — a small PUBLIC OBSERVATORY at night (new set).
// Dome centre (0, 0, 0), wall radius R = 4.5 m, wall height 2.4 m, hemispherical dome on top with a 1.0 m wide slit running from the
// back wall (−z) over the zenith, open to a starry sky (stars are NOINK points at 60 m: steady, no twinkle). Camera mostly looks −z.
// Big white telescope on a grey pier at (1.15, −1.15) aimed up through the slit, low ring railing around it, a short 3-step ladder,
// a visitor info stand (painted planet diagram, no text) at the left, dim red floor lights along the wall base.
// Staff desk against the back wall under the slit (x −0.6..0.6, z −3.9..−3.3, top 0.75) with a red desk lamp, logbook, star chart,
// and the Oreo-Thins-style sleeve (blue, no logo; 4 thin cookies stand on edge inside; the top film peels open) or, the next night,
// the opened big-cookie wrapper. Office chair behind the desk (seat 0.48, front edge z −3.72).
import * as THREE from 'three';
import { scene, mat, flat, add, box, NOINK } from './engine.js';
import { ctex } from './paint.js';

export const TEXTPROPS = [];
const G = new THREE.Group(); scene.add(G);
const R = 4.5, WALLH = 2.4, SLIT = 0.5;   // slit half-width
const cyl = (g, r0, r1, h, c, x, y, z, o = {}, seg = 24) => add(g, new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === 'string' ? mat(c) : c, x, y + h / 2, z, o);
const inward = (geo) => { geo.scale(-1, 1, 1); const n = geo.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i)); return geo; };

// ---- floor: dark blue-grey concrete with painted seams ----
const floorT = ctex('obFloor', 512, 512, (g, w, h) => { g.fillStyle = '#3d4254'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${i % 2 ? '255,255,255' : '0,0,0'},0.035)`; g.beginPath(); g.arc((i * 97) % w, (i * 53) % h, 30 + (i % 5) * 12, 0, 7); g.fill(); }
  g.fillStyle = 'rgba(15,12,25,0.45)'; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h); }, [5, 5]);
add(G, new THREE.CircleGeometry(R + 0.05, 72), mat('#ffffff', floorT), 0, 0, 0, { rx: -Math.PI / 2, cast: false });

// ---- round wall (inside faces), painted panels with a darker dado band ----
const wallT = ctex('obWall', 1024, 256, (g, w, h) => { g.fillStyle = '#5b6286'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#434866'; g.fillRect(0, h * 0.72, w, h * 0.28);
  for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(20,18,40,0.55)'; g.fillRect(i * 128, 0, 4, h); }
  g.fillStyle = 'rgba(20,18,40,0.6)'; g.fillRect(0, h * 0.72, w, 4); }, [6, 1]);
add(G, inward(new THREE.CylinderGeometry(R, R, WALLH, 96, 1, true)), mat('#ffffff', wallT), 0, WALLH / 2, 0, { cast: false });
// ring beam where the dome sits
add(G, new THREE.TorusGeometry(R - 0.06, 0.07, 8, 96), mat('#2f3450'), 0, WALLH, 0, { rx: Math.PI / 2, cast: false });

// ---- dome: hemisphere (inside faces) with the slit cut out of the back half (|x| < SLIT, z < 0.3); ribs along the slit edges ----
const domeT = ctex('obDome', 1024, 512, (g, w, h) => { g.fillStyle = '#9aa0c0'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 24; i++) { g.fillStyle = 'rgba(30,28,60,0.35)'; g.fillRect(i * w / 24, 0, 3, h); }
  for (let j = 1; j < 6; j++) { g.fillStyle = 'rgba(30,28,60,0.25)'; g.fillRect(0, j * h / 6, w, 3); } });
{ const sg = inward(new THREE.SphereGeometry(R, 160, 64, 0, Math.PI * 2, 0, Math.PI / 2)).toNonIndexed();
  const P = sg.attributes.position, keep = [];
  for (let t = 0; t < P.count; t += 3) { let cx = 0, cz = 0, cy = 0; for (let k = 0; k < 3; k++) { cx += P.getX(t + k) / 3; cy += P.getY(t + k) / 3; cz += P.getZ(t + k) / 3; }
    if (!(Math.abs(cx) < SLIT && cz < 0.6)) keep.push(t); }
  const out = new THREE.BufferGeometry();
  for (const name of ['position', 'normal', 'uv']) { const A = sg.attributes[name], n = A.itemSize, arr = new Float32Array(keep.length * 3 * n);
    keep.forEach((t, i) => { for (let k = 0; k < 3; k++) for (let c = 0; c < n; c++) arr[(i * 3 + k) * n + c] = A.array[(t + k) * n + c]; });
    out.setAttribute(name, new THREE.BufferAttribute(arr, n)); }
  add(G, out, mat('#ffffff', domeT), 0, WALLH, 0, { cast: false });
  for (const sd of [-1, 1]) { const pts = []; for (let i = 0; i <= 40; i++) { const a = -Math.PI / 2 + (i / 40) * (Math.PI / 2 + 0.16); // from the back wall top over the zenith
      const rr = R - 0.04, ry = Math.sqrt(rr * rr - SLIT * SLIT); pts.push(new THREE.Vector3(sd * (SLIT + 0.02), WALLH + ry * Math.cos(a), ry * Math.sin(a))); }
    add(G, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.07, 8, false), mat('#2f3450'), 0, 0, 0, { cast: false }); }
  // slit sill at the wall top
  box(G, mat('#2f3450'), -SLIT - 0.08, WALLH - 0.06, -R + 0.02, 2 * SLIT + 0.16, 0.12, 0.16, 0, { cast: false });
}

// ---- starry sky beyond the slit: steady points (NOINK so the ink pass ignores them) + a soft milky band ----
const dotT = ctex('obDot', 64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,250,235,0.9)'); gr.addColorStop(1, 'rgba(255,250,235,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
const rnd = (s) => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
function stars(n, size, opacity, seed, col) {
  const pos = [];
  for (let i = 0; i < n; i++) { const az = (rnd(seed + i) - 0.5) * 0.9, el = 0.02 + rnd(seed + i * 3.3) * 1.55; // a wedge behind/above the slit
    const d = 60; pos.push(d * Math.sin(az) * Math.cos(el), WALLH + d * Math.sin(el), -d * Math.cos(az) * Math.cos(el)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ size, sizeAttenuation: false, map: dotT, color: col, transparent: true, opacity, depthWrite: false, fog: false });
  const pt = new THREE.Points(g, m); pt.layers.set(NOINK); pt.renderOrder = -1; G.add(pt); return pt;
}
stars(140, 9, 1.0, 1, '#fff7e0'); stars(220, 6, 0.55, 500, '#dfe6ff'); stars(40, 13, 1.0, 900, '#fffbe8');

// ---- red floor lights along the wall base (small boxes 5 cm off the wall) ----
for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2 + 0.17, rr = R - 0.09;
  add(G, new THREE.BoxGeometry(0.16, 0.06, 0.05), flat('#ff3b3b'), rr * Math.sin(a), 0.05, rr * Math.cos(a), { ry: a, cast: false, recv: false }); }

// ---- telescope: pier, fork mount, long white tube aimed up through the slit ----
export const TEL = { x: 1.15, z: -1.15 };
cyl(G, 0.26, 0.32, 1.15, '#6d7288', TEL.x, 0, TEL.z);
cyl(G, 0.36, 0.36, 0.06, '#4d5268', TEL.x, 0, TEL.z);
box(G, mat('#3a3f55'), TEL.x - 0.22, 1.15, TEL.z - 0.18, 0.44, 0.12, 0.36);
for (const sd of [-1, 1]) box(G, mat('#3a3f55'), TEL.x + sd * 0.24 - 0.04, 1.2, TEL.z - 0.08, 0.08, 0.5, 0.16);
{ const tube = new THREE.Group(); G.add(tube); tube.position.set(TEL.x, 1.62, TEL.z);
  const aim = new THREE.Vector3(0 - TEL.x, 6.2 - 1.62, -2.6 - TEL.z).normalize();
  tube.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), aim);
  add(tube, new THREE.CylinderGeometry(0.2, 0.2, 2.2, 32), mat('#f4f4f6'), 0, 0.35, 0);
  add(tube, new THREE.CylinderGeometry(0.215, 0.215, 0.14, 32), mat('#1f2233'), 0, 1.4, 0);
  add(tube, new THREE.CylinderGeometry(0.215, 0.215, 0.1, 32), mat('#1f2233'), 0, -0.72, 0);
  add(tube, new THREE.CylinderGeometry(0.05, 0.05, 0.5, 16), mat('#1f2233'), 0.26, 0.5, 0);   // finder scope
  add(tube, new THREE.CylinderGeometry(0.03, 0.03, 0.18, 12), mat('#1f2233'), 0, -0.86, 0.12, { rx: 0.9 }); }  // eyepiece
// low ring railing round the pier
add(G, new THREE.TorusGeometry(0.95, 0.025, 8, 64), mat('#c9ccd8'), TEL.x, 0.9, TEL.z, { rx: Math.PI / 2 });
for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.2; cyl(G, 0.02, 0.02, 0.9, '#c9ccd8', TEL.x + 0.95 * Math.cos(a), 0, TEL.z + 0.95 * Math.sin(a), {}, 8); }
// short step ladder (right, outside the railing)
{ const L = new THREE.Group(); G.add(L); L.position.set(2.55, 0, 0.0); L.rotation.y = -0.5;
  for (const sd of [-1, 1]) { add(L, new THREE.BoxGeometry(0.04, 0.95, 0.04), mat('#9aa0ad'), sd * 0.22, 0.46, 0.12, { rx: -0.22 }); add(L, new THREE.BoxGeometry(0.04, 0.95, 0.04), mat('#9aa0ad'), sd * 0.22, 0.46, -0.2, { rx: 0.22 }); }
  for (const [y, z] of [[0.25, 0.18], [0.5, 0.12], [0.75, 0.05]]) add(L, new THREE.BoxGeometry(0.46, 0.03, 0.14), mat('#c9ccd8'), 0, y, z - 0.03);
  add(L, new THREE.BoxGeometry(0.48, 0.04, 0.2), mat('#c9ccd8'), 0, 0.92, -0.04); }

// ---- visitor info stand (left): post + angled panel with a painted sun-and-planets diagram (no text) ----
const planetsT = ctex('obPlanets', 320, 220, (g, w, h) => { g.fillStyle = '#16204a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f2c14e'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  g.strokeStyle = 'rgba(200,210,255,0.5)'; g.lineWidth = 2; for (const r of [60, 95, 130, 170]) { g.beginPath(); g.ellipse(30, h / 2, r, r * 0.55, 0, -1.1, 1.1); g.stroke(); }
  g.fillStyle = '#ffcf4a'; g.beginPath(); g.arc(30, h / 2, 34, 0, 7); g.fill();
  for (const [x, r, c] of [[90, 8, '#c9a0ff'], [124, 11, '#6fb6ff'], [160, 10, '#ff7a5a'], [205, 20, '#f2b27a'], [262, 16, '#e9d38a']]) { g.fillStyle = c; g.beginPath(); g.arc(x, h / 2 + (x % 3 - 1) * 14, r, 0, 7); g.fill(); }
  g.strokeStyle = '#e9d38a'; g.lineWidth = 3; g.beginPath(); g.ellipse(262, h / 2 + 14, 26, 6, -0.2, 0, 7); g.stroke(); });
{ const S = new THREE.Group(); G.add(S); S.position.set(-2.35, 0, -0.9); S.rotation.y = 0.55;
  add(S, new THREE.CylinderGeometry(0.2, 0.24, 0.04, 20), mat('#2f3450'), 0, 0.02, 0);
  add(S, new THREE.CylinderGeometry(0.03, 0.03, 0.95, 10), mat('#2f3450'), 0, 0.5, 0);
  const pn = new THREE.Group(); S.add(pn); pn.position.set(0, 1.02, 0); pn.rotation.x = -0.55;
  box(pn, mat('#2f3450'), -0.34, -0.24, -0.03, 0.68, 0.48, 0.03);
  add(pn, new THREE.PlaneGeometry(0.62, 0.42), flat('#ffffff', planetsT), 0, 0, 0.035, { cast: false, recv: false }); }

// ---- staff desk under the slit (back wall) ----
export const DESK = { x0: -0.6, x1: 0.6, z0: -3.9, z1: -3.3, top: 0.75 };
const deskT = ctex('obDesk', 256, 256, (g, w, h) => { g.fillStyle = '#6b4a35'; g.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,0.07)' : 'rgba(255,220,180,0.05)'; g.fillRect(0, i * 19, w, 19); } });
box(G, mat('#ffffff', deskT), DESK.x0, DESK.top - 0.04, DESK.z0, DESK.x1 - DESK.x0, 0.04, DESK.z1 - DESK.z0, 0.6);
for (const x of [DESK.x0 + 0.03, DESK.x1 - 0.07]) for (const z of [DESK.z0 + 0.03, DESK.z1 - 0.07]) box(G, mat('#4a3426'), x, 0, z, 0.04, DESK.top - 0.04, 0.04);
box(G, mat('#5a3e2d'), DESK.x0 + 0.07, 0.3, DESK.z1 - 0.06, DESK.x1 - DESK.x0 - 0.14, 0.4, 0.02);   // modesty panel (front)
// desk lamp (left) with a red-light shade
{ const x = -0.45, z = -3.72; cyl(G, 0.08, 0.09, 0.025, '#2b2e3a', x, DESK.top, z); cyl(G, 0.012, 0.012, 0.32, '#2b2e3a', x, DESK.top, z, {}, 8);
  const sh = add(G, new THREE.ConeGeometry(0.09, 0.12, 20, 1, true), mat('#2b2e3a', null, { side: THREE.DoubleSide }), x + 0.06, DESK.top + 0.34, z + 0.03, { rz: -0.6 });
  add(G, new THREE.SphereGeometry(0.04, 12, 8), flat('#ff5a4a'), x + 0.09, DESK.top + 0.3, z + 0.05, { cast: false, recv: false }); }
// logbook (right) + rolled star chart
box(G, mat('#2f6fb3'), 0.22, DESK.top, -3.72, 0.26, 0.035, 0.2);
box(G, mat('#f4f1ea'), 0.235, DESK.top + 0.035, -3.71, 0.23, 0.006, 0.18, 0, { cast: false });
add(G, new THREE.CylinderGeometry(0.03, 0.03, 0.5, 16), mat('#e9dcb8'), 0.12, DESK.top + 0.03, -3.84, { rz: Math.PI / 2 });
// office chair behind the desk (seat top 0.48, front edge z −3.72)
export const CHAIR = { x: 0, zf: -3.72, h: 0.48 };
{ const C = new THREE.Group(); G.add(C); C.position.set(CHAIR.x, 0, CHAIR.zf - 0.22);
  box(C, mat('#23263a'), -0.23, CHAIR.h - 0.07, -0.22, 0.46, 0.07, 0.44);
  box(C, mat('#23263a'), -0.22, CHAIR.h + 0.05, -0.26, 0.44, 0.5, 0.06);
  add(C, new THREE.CylinderGeometry(0.03, 0.03, CHAIR.h - 0.1, 10), mat('#8a8fa0'), 0, (CHAIR.h - 0.1) / 2 + 0.05, 0);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; add(C, new THREE.BoxGeometry(0.3, 0.03, 0.04), mat('#8a8fa0'), 0.14 * Math.cos(a), 0.06, 0.14 * Math.sin(a), { ry: -a }); } }

// ---- the thin-cookie sleeve (blue, no logo): body, peel-back top film, 4 thin cookies standing on edge ----
export const SLV = { x: -0.14, z: -3.6, L: 0.19, Wd: 0.065, Ht: 0.048 };
export const SLEEVE = new THREE.Group(); G.add(SLEEVE); SLEEVE.position.set(SLV.x, DESK.top, SLV.z); SLEEVE.rotation.y = 0.12;
{ const L = SLV.L, w = SLV.Wd, h = SLV.Ht, t = 0.004, blue = mat('#2f4fb3'), blue2 = mat('#27439a');
  box(SLEEVE, blue, -L / 2, 0, -w / 2, L, t, w); box(SLEEVE, blue2, -L / 2, 0, -w / 2, t, h, w); box(SLEEVE, blue2, L / 2 - t, 0, -w / 2, t, h, w);
  box(SLEEVE, blue, -L / 2, 0, -w / 2, L, h, t); box(SLEEVE, blue, -L / 2, 0, w / 2 - t, L, h, t);
  box(SLEEVE, mat('#f4f1ea'), -L / 2 + 0.03, h * 0.3, w / 2 - 0.001, 0.05, 0.012, 0.006, 0, { cast: false });   // white band on the front (printed, proud)
  for (const sd of [-1, 1]) box(SLEEVE, mat('#2a4aa8'), sd > 0 ? L / 2 - 0.002 : -L / 2 - 0.016, 0.004, -w / 2 + 0.006, 0.018, h * 0.55, w - 0.012);   // crimped end seals
}
export const FILM = new THREE.Group(); SLEEVE.add(FILM); FILM.position.set(0, SLV.Ht, -SLV.Wd / 2);   // hinge on the back long edge
box(FILM, mat('#3d5fc9'), -SLV.L / 2, 0, 0, SLV.L, 0.004, SLV.Wd, 0, { cast: false });
export const CK = [];
for (let i = 0; i < 4; i++) { const c = new THREE.Group(); SLEEVE.add(c); c.position.set(-0.06 + i * 0.04, 0.026, 0); c.rotation.z = Math.PI / 2;
  add(c, new THREE.CylinderGeometry(0.022, 0.022, 0.0035, 24), mat('#2b1a14'), 0, -0.004, 0, { cast: false });
  add(c, new THREE.CylinderGeometry(0.02, 0.02, 0.0025, 24), mat('#f6f1e4'), 0, 0, 0, { cast: false });
  add(c, new THREE.CylinderGeometry(0.022, 0.022, 0.0035, 24), mat('#2b1a14'), 0, 0.004, 0, { cast: false }); CK.push(c); }
// crumbs (after the snack): little dark bits inside and beside the sleeve
export const CRUMBS = new THREE.Group(); G.add(CRUMBS);
for (let i = 0; i < 16; i++) { const s = 0.003 + rnd(i * 2.1) * 0.005; add(CRUMBS, new THREE.DodecahedronGeometry(s, 0), mat('#2b1a14'), SLV.x - 0.08 + rnd(i) * 0.22, DESK.top + s * 0.5, SLV.z + 0.045 + rnd(i * 5.7) * 0.08, { ry: i, rx: i * 0.7, cast: false }); }
// the opened big-cookie wrapper (next night): a flat cream-and-orange pouch, torn end open
export const WRAP = new THREE.Group(); G.add(WRAP); WRAP.position.set(-0.2, DESK.top, -3.42); WRAP.rotation.y = -0.25;   // front-left of the desk, in view
box(WRAP, mat('#f6ead2'), -0.09, 0, -0.075, 0.18, 0.014, 0.15);
box(WRAP, mat('#e8833a'), -0.09, 0.014, -0.025, 0.18, 0.004, 0.05, 0, { cast: false });
add(WRAP, new THREE.BoxGeometry(0.06, 0.004, 0.15), mat('#f6ead2'), 0.115, 0.02, 0, { rz: 0.4, cast: false });   // torn end flap, lifted

export const SETS = { obs: { group: G, light: { dir: [0.35, 0.85, 0.55], tgt: [0, 0, -1.5], lit: [1.38, 1.3, 1.45], shade: [0.5, 0.48, 0.74], lift: [0.04, 0.04, 0.08], bg: '#0b1233', sat: 1.05, tint: '#fbf8ff' } } };

/** st.film 0..1 (sleeve film peeled open), st.ck = number of cookies left in the sleeve, st.sleeve / st.crumbs / st.wrap visibility */
export function setWorld(st) {
  FILM.rotation.x = -(st.film ?? 0) * 2.3;
  CK.forEach((c, i) => { c.visible = i >= 4 - (st.ck ?? 4); });
  SLEEVE.visible = st.sleeve !== false; CRUMBS.visible = !!st.crumbs; WRAP.visible = !!st.wrap;
}
