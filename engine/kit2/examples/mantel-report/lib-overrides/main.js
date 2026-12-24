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
    const op = Object.fromEntries(Object.entries(a.op).map(([k, v]) => [k, q(v)]));
    cd.update(a.view + JSON.stringify(a.o) + JSON.stringify(op), (p) => (a.view === 'side' ? bodySide(p, a.o, op) : bodyFront(p, a.o, op)));
    let flip = !!a.flip;
    if (a.view === 'side') flip = a.dir ? a.dir[0] * right.x + a.dir[1] * right.z < 0 : a.vx * right.x < 0;
    cd.place(a.x, a.y, a.z, camera, { flip, scale: a.scale ?? 1, tint: a.tint ?? SETS[st.set].light.tint, blob: a.blob ?? 0.55, blobY: a.blobY ?? null });
    if (a.rz) cd.mesh.rotation.z = a.rz; else cd.mesh.rotation.z = 0;
  }
  for (const [id, cd] of cards) if (!used.has(id)) cd.hide();
  GRADE.flash = Math.max(0, st.flash || 0);
  GRADE.tint.set(0.55 * (st.tint || 0), 0, 0);
  renderAll({ focus: st.focus, cInf: st.cInf });
  g2.drawImage(renderer.domElement, 0, 0);
  drawOverlay(g2, f, st, project);
  return out.toDataURL('image/jpeg', 0.93);
};
// ---- framing checker: every registered text/wall prop fully inside [40,1040]x[40,1880] or fully out; overlays never within 40 px of the edge; props never half-covered by an overlay
const ck = document.createElement('canvas'); ck.width = W; ck.height = H; const cg = ck.getContext('2d', { willReadFrequently: true });
window.checkFrame = (f) => {
  const st = frameState(f); applySet(st.set); setWorld(st, f);
  const c = st.cam; camera.fov = c.fov; camera.position.copy(c.pos); camera.up.set(0, 1, 0); camera.lookAt(c.look); if (c.roll) camera.rotateZ(THREE.MathUtils.degToRad(c.roll));
  camera.updateProjectionMatrix(); camera.updateMatrixWorld(); scene.updateMatrixWorld(true);
  cg.clearRect(0, 0, W, H); globalThis.__noCaptions = true; drawOverlay(cg, f, st, project); globalThis.__noCaptions = false;
  const A = cg.getImageData(0, 0, W, H).data, al = (x, y) => A[(y * W + x) * 4 + 3];
  const bad = [];
  let edge = 0; for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) { if ((x < 40 || x >= 1040 || y < 40 || y >= 1880) && al(x, y) > 80) edge++; }
  if (edge > 4) bad.push('overlay@edge(' + edge + ')');
  for (const t of TEXTPROPS) {
    if (t.set !== st.set || !t.obj.visible) continue;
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
    if (fullyIn) { let n = 0, on = 0; for (let y = Math.round(y0); y < y1; y += 6) for (let x = Math.round(x0); x < x1; x += 6) { n++; if (al(x, y) > 120) on++; } const k = on / Math.max(1, n); if (k > 0.04 && k < 0.96) bad.push(t.name + ':covered' + Math.round(k * 100) + '%'); }
  }
  // faces (cards): fully in with 40 px margin or fully out; never covered by an overlay
  for (const fc of st.faces || []) {
    const [a, b] = fc.pts, P = [[a[0], a[1], a[2]], [b[0], a[1], b[2]], [a[0], b[1], a[2]], [b[0], b[1], b[2]]].map((q) => project(...q));
    const cv = [a, b].map((q) => new THREE.Vector3(...q).applyMatrix4(camera.matrixWorldInverse)); if (cv.every((v) => v.z > -0.05)) continue;
    const x0 = Math.min(...P.map((q) => q.x)), x1 = Math.max(...P.map((q) => q.x)), y0 = Math.min(...P.map((q) => q.y)), y1 = Math.max(...P.map((q) => q.y));
    const fullyOut = x1 < 0 || x0 > W || y1 < 0 || y0 > H, fullyIn = x0 >= 40 && x1 <= W - 40 && y0 >= 40 && y1 <= H - 40;
    if (!fullyIn && !fullyOut) { bad.push(fc.name + '[' + [x0, y0, x1, y1].map(Math.round).join(',') + ']'); continue; }
    if (fullyIn) { let n = 0, on = 0; for (let y = Math.round(y0); y < y1; y += 6) for (let x = Math.round(x0); x < x1; x += 6) { n++; if (al(x, y) > 120) on++; } if (on / Math.max(1, n) > 0.04) bad.push(fc.name + ':covered' + Math.round(on / n * 100) + '%'); }
  }
  return bad;
};
const words = await (await fetch('words.json')).json();
const script = await (await fetch('script.txt')).text();
setWords(words, script);
await fontsReady;
window.ready = true;
