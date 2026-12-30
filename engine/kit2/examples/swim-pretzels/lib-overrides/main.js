import * as THREE from 'three';
import { scene, camera, renderer, sun, TONE, GRADE, Card, renderAll, W, H } from './engine.js';
import { bodyFront, bodySide } from './lib/toon.js';
import { SETS, setWorld, TEXTPROPS } from './world.js';
import { frameState } from './story.js';
import { drawOverlay, fontsReady, setWords } from './overlay.js';

const out = document.getElementById('out'), g2 = out.getContext('2d');
const cards = new Map();
const card = (id) => { if (!cards.has(id)) cards.set(id, new Card(scene)); return cards.get(id); };
const q = (v) => (typeof v === 'number' ? Math.round(v * 50) / 50 : v);
let curSet = null;
function applySet(set) {
  if (set === curSet) return; curSet = set;
  const S = SETS[set], L = S.light, o = S.group.position;
  for (const k in SETS) SETS[k].group.visible = k === set;
  const tg = [L.tgt[0] + o.x, L.tgt[1] + o.y, L.tgt[2] + o.z];
  sun.target.position.set(...tg);
  sun.position.set(tg[0] + L.dir[0] * 20, tg[1] + L.dir[1] * 20, tg[2] + L.dir[2] * 20);
  sun.target.updateMatrixWorld();
  TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
  scene.background = new THREE.Color(L.bg); GRADE.sat = L.sat;
}
function project(x, y, z) {
  const v = new THREE.Vector3(x, y, z).project(camera);
  return { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H };
}
// ---- idle life (Dec 26, Nabil: "more subtle movement in the clips to make it seem more natural"). Every standing or sitting actor
// breathes (chest rises ~3 px, feet planted), sways its head a couple of degrees, glances now and then and blinks every 3-4 s.
// Seeded per actor id so a crowd never moves in sync. Values the story sets win (blink/look); headTilt gets the sway added on top.
// Opt out per actor with op.still = true (frozen gag beats, a stamp landing), or globally with IDLE = false.
const IDLE = true;
const idHash = (s) => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 9973; return h / 9973; };
const smooth = (x) => x * x * (3 - 2 * x);
const idle = (a, f) => {
  const o = a.op; if (!IDLE || o.still) return;
  const m = o.mode ?? 'march'; if (m !== 'stand' && m !== 'sit') return;
  const s = idHash(a.id), t = f / 30, TAU = Math.PI * 2;
  if (o.breath === undefined) o.breath = Math.sin(TAU * (t / (3.2 + s) + s));
  if (a.view !== 'side') o.headTilt = (o.headTilt || 0) + 1.8 * Math.sin(TAU * (t / (5.5 + 2 * s) + 3 * s)) + 0.7 * Math.sin(TAU * (t / 2.3 + 7 * s));
  if (o.look === undefined && a.view !== 'side') { // a glance: hold, flick (4 frames), hold
    const P = 2.6 + 1.4 * s, k = Math.floor(t / P + s), at = (n) => (idHash(a.id + n) - 0.5) * 0.5, x = (t / P + s) - k;
    o.look = at(k - 1) + (at(k) - at(k - 1)) * smooth(Math.min(1, x * P * 30 / 4)); }
  if (o.blink === undefined) { const per = 96 + Math.round(40 * s), ph = (f + Math.round(s * 211)) % per; o.blink = ph < 2 ? 1 : ph < 4 ? 0.6 : 0; }
};
window.renderFrame = (f) => {
  const st = frameState(f);
  applySet(st.set);
  setWorld(st, f);
  const c = st.cam;
  camera.fov = c.fov; camera.position.copy(c.pos); camera.up.set(0, 1, 0); camera.lookAt(c.look);
  if (c.roll) camera.rotateZ(THREE.MathUtils.degToRad(c.roll));
  if (st.kick) { const k = st.kick, a = 0.025 * (1 - k / 7) * (k % 2 ? -1 : 1); camera.translateX(a); camera.translateY(-a * 0.6); }
  camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const used = new Set();
  for (const a of st.actors) {
    const cd = card(a.id); used.add(a.id);
    // held props are always drawn in front of the face (Nabil, Dec 16: "When ppl hold stuff it should go in front of face")
    if (a.op.prop && a.op.overHead === undefined) a.op.overHead = true;
    a.op = { ...a.op }; idle(a, f);
    const op = Object.fromEntries(Object.entries(a.op).map(([k, v]) => [k, q(v)]));
    cd.update(a.view + JSON.stringify(a.o) + JSON.stringify(op), (p) => (a.view === 'side' ? bodySide(p, a.o, op) : bodyFront(p, a.o, op)));
    let flip = !!a.flip;
    if (a.view === 'side') flip = a.dir ? a.dir[0] * right.x + a.dir[1] * right.z < 0 : a.vx * right.x < 0;
    cd.place(a.x, a.y, a.z, camera, { flip, scale: a.scale ?? 1, tint: a.tint ?? SETS[st.set].light.tint, blob: a.blob ?? 0.55, blobY: a.blobY ?? null });
    if (a.rz) cd.mesh.rotation.z = a.rz; else cd.mesh.rotation.z = 0;
    cd.mesh.rotation.x = a.rx || 0; // tilted cards (Dec 31, swim-pretzels: a swimmer floating on her back)
  }
  for (const [id, cd] of cards) if (!used.has(id)) cd.hide();
  GRADE.flash = Math.max(0, st.flash || 0);
  GRADE.tint.set(0.55 * (st.tint || 0), 0, 0);
  renderAll({ focus: st.focus, cInf: st.cInf });
  g2.drawImage(renderer.domElement, 0, 0);
  drawOverlay(g2, f, st, project);
  return out.toDataURL('image/jpeg', 0.93);
};
// ---- text checker (Dec 23, after Nabil: "text must never be cut"): every registered text prop fully inside [40,1040]x[40,1880] or fully
// out; overlays never within 40 px of the edge; props never partly covered by an overlay or by a nearer character
const ck = document.createElement('canvas'); ck.width = W; ck.height = H; const cg = ck.getContext('2d', { willReadFrequently: true });
window.checkFrame = (f) => {
  const st = frameState(f); applySet(st.set); setWorld(st, f);
  const c = st.cam; camera.fov = c.fov; camera.position.copy(c.pos); camera.up.set(0, 1, 0); camera.lookAt(c.look); if (c.roll) camera.rotateZ(THREE.MathUtils.degToRad(c.roll));
  camera.updateProjectionMatrix(); camera.updateMatrixWorld(); scene.updateMatrixWorld(true);
  cg.clearRect(0, 0, W, H); globalThis.__noCaptions = true; drawOverlay(cg, f, st, project); globalThis.__noCaptions = false;
  const A = cg.getImageData(0, 0, W, H).data, al = (x, y) => A[(Math.round(y) * W + Math.round(x)) * 4 + 3];
  const bad = [];
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0); right.y = 0; right.normalize();
  let edge = 0; for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) { if ((x < 40 || x >= 1040 || y < 40 || y >= 1880) && al(x, y) > 80) edge++; }
  if (edge > 4) bad.push('overlay@edge(' + edge + ')');
  const rects = st.actors.map((a) => { const sc = a.scale ?? 1, h = (a.op.mode === 'sit' ? (a.op.seat ?? 0.51) + 1.12 : 1.85) * sc, w = 0.3 * sc; const pts = [];
    for (const sx of [-w, w]) for (const y of [0, h]) pts.push(project(a.x + right.x * sx, a.y + y, a.z + right.z * sx));
    return { id: a.id, d: camera.position.distanceTo(new THREE.Vector3(a.x, a.y + 1, a.z)), x0: Math.min(...pts.map((q) => q.x)), x1: Math.max(...pts.map((q) => q.x)), y0: Math.min(...pts.map((q) => q.y)), y1: Math.max(...pts.map((q) => q.y)) }; });
  // faces are protected: no overlay pixels on any character's head
  for (const a of st.actors) { const sc = a.scale ?? 1, top = (a.op.mode === 'sit' ? (a.op.seat ?? 0.51) + 1.06 : 1.86) * sc, bot = top - 0.48 * sc, w = 0.27 * sc, pts = []; // Dana's ponytail-and-hair head is ~0.5 m wide on the card (review, Dec 30) // scaled cards (kids) have scaled heads
    if (a.rx || a.rz) { const o3 = new THREE.Object3D(); o3.position.set(a.x, a.y, a.z); o3.rotation.set(a.rx || 0, Math.atan2(camera.position.x - a.x, camera.position.z - a.z), a.rz || 0); o3.updateMatrixWorld(true); // tilted card: head box through the card's own transform
      for (const sx of [-w, w]) for (const y of [bot, top]) { const v = new THREE.Vector3(sx, y, 0).applyMatrix4(o3.matrixWorld); pts.push(project(v.x, v.y, v.z)); } }
    else for (const sx of [-w, w]) for (const y of [bot, top]) pts.push(project(a.x + right.x * sx, a.y + y, a.z + right.z * sx));
    const fx0 = Math.max(0, Math.min(...pts.map((q) => q.x))), fx1 = Math.min(W - 1, Math.max(...pts.map((q) => q.x))), fy0 = Math.max(0, Math.min(...pts.map((q) => q.y))), fy1 = Math.min(H - 1, Math.max(...pts.map((q) => q.y)));
    let n = 0, on = 0; for (let y = fy0; y < fy1; y += 4) for (let x = fx0; x < fx1; x += 4) { n++; if (al(x, y) > 60) on++; }
    if (n && on / n > 0.02) bad.push('face-covered:' + a.id + Math.round(on / n * 100) + '%');
    const inH = pts.every((q) => q.x >= 40 && q.x <= W - 40 && q.y >= 40 && q.y <= H - 40), outH = pts.every((q) => q.x < 0) || pts.every((q) => q.x > W) || pts.every((q) => q.y < 0) || pts.every((q) => q.y > H);
    if (!inH && !outH) bad.push('head-cut:' + a.id); }
  for (const t of TEXTPROPS) {
    if (t.set !== st.set || !t.obj.visible || !(t.obj.parent?.visible ?? true)) continue;
    if (t.shots && !t.shots.includes(st.shot)) continue;
    const g = t.obj.geometry; g.computeBoundingBox(); const b = g.boundingBox, pts = [];
    for (const X of [b.min.x, b.max.x]) for (const Y of [b.min.y, b.max.y]) for (const Z of [b.min.z, b.max.z]) pts.push(new THREE.Vector3(X, Y, Z).applyMatrix4(t.obj.matrixWorld));
    const cv = pts.map((p) => p.clone().applyMatrix4(camera.matrixWorldInverse));
    const P = pts.map((p) => project(p.x, p.y, p.z)), behind = cv.map((v) => v.z > -0.05);
    const inside = (q, m) => q.x >= m && q.x <= W - m && q.y >= m && q.y <= H - m;
    if (behind.every(Boolean)) continue;
    const x0 = Math.min(...P.map((q) => q.x)), x1 = Math.max(...P.map((q) => q.x)), y0 = Math.min(...P.map((q) => q.y)), y1 = Math.max(...P.map((q) => q.y));
    const fullyOut = !behind.some(Boolean) && (x1 < 0 || x0 > W || y1 < 0 || y0 > H);
    const fullyIn = !behind.some(Boolean) && P.every((q) => inside(q, 40));
    if (!fullyIn && !fullyOut) { bad.push(t.name + '[' + [x0, y0, x1, y1].map(Math.round).join(',') + ']'); continue; }
    if (!fullyIn) continue;
    for (const u of TEXTPROPS) { if (u === t || u.set !== st.set || !u.obj.visible || !(u.obj.parent?.visible ?? true) || (u.shots && !u.shots.includes(st.shot))) continue;
      const g2 = u.obj.geometry; g2.computeBoundingBox(); const b2 = g2.boundingBox, q = [];
      for (const X of [b2.min.x, b2.max.x]) for (const Y of [b2.min.y, b2.max.y]) for (const Z of [b2.min.z, b2.max.z]) q.push(new THREE.Vector3(X, Y, Z).applyMatrix4(u.obj.matrixWorld));
      const dU = Math.min(...q.map((p) => camera.position.distanceTo(p))), dTt = Math.min(...pts.map((p) => camera.position.distanceTo(p)));
      if (dU >= dTt) continue; const Q = q.map((p) => project(p.x, p.y, p.z));
      const ox = Math.max(0, Math.min(x1, Math.max(...Q.map((v) => v.x))) - Math.max(x0, Math.min(...Q.map((v) => v.x)))), oy = Math.max(0, Math.min(y1, Math.max(...Q.map((v) => v.y))) - Math.max(y0, Math.min(...Q.map((v) => v.y))));
      if (ox * oy > 0.02 * (x1 - x0) * (y1 - y0)) bad.push(t.name + ':behind-' + u.name); }
    if (t.noCover) continue;
    let n = 0, on = 0; for (let y = y0; y < y1; y += 6) for (let x = x0; x < x1; x += 6) { n++; if (al(x, y) > 120) on++; }
    const k = on / Math.max(1, n); if (k > 0.04 && k < 0.96) bad.push(t.name + ':covered' + Math.round(k * 100) + '%');
    const dT = Math.min(...pts.map((p) => camera.position.distanceTo(p)));
    for (const r of rects) { if (r.d >= dT) continue; const ox = Math.max(0, Math.min(x1, r.x1) - Math.max(x0, r.x0)), oy = Math.max(0, Math.min(y1, r.y1) - Math.max(y0, r.y0)), fr = (ox * oy) / ((x1 - x0) * (y1 - y0));
      if (fr > 0.03 && fr < 0.97) bad.push(t.name + ':behind-' + r.id + Math.round(fr * 100) + '%'); }
  }
  return bad;
};
const words = await (await fetch('words.json')).json();
const script = await (await fetch('script.txt')).text();
setWords(words, script);
await fontsReady;
window.ready = true;
