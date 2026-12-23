import * as THREE from 'three';
import { scene, camera, renderer, sun, TONE, GRADE, Card, renderAll, W, H } from './engine.js';
import { bodyFront, bodySide } from './lib/toon.js';
import { SETS, setWorld, TEXTS } from './world.js';
import { frameState } from './story.js';
import { drawOverlay, fontsReady, setWords, BOXES } from './overlay.js';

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
window.checkFrame = (f) => {
  const st = frameState(f); applySet(st.set); setWorld(st, f);
  const c = st.cam; camera.fov = c.fov; camera.position.copy(c.pos); camera.up.set(0, 1, 0); camera.lookAt(c.look);
  if (c.roll) camera.rotateZ(THREE.MathUtils.degToRad(c.roll)); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  scene.updateMatrixWorld(true);
  const vis = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  const texts = [];
  for (const [name, m] of TEXTS) { if (!vis(m)) continue; m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, pts = [];
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) { const v = new THREE.Vector3(x, y, 0).applyMatrix4(m.matrixWorld); const d = v.clone().applyMatrix4(camera.matrixWorldInverse); const p = v.project(camera); pts.push([(p.x * 0.5 + 0.5) * W, (-p.y * 0.5 + 0.5) * H, -d.z]); }
    texts.push({ name, pts }); }
  const heads = st.actors.map((a) => { const top = new THREE.Vector3(a.x, (a.y || 0) + (a.op.mode === 'sit' ? 1.55 : 2.0), a.z).project(camera), bot = new THREE.Vector3(a.x, (a.y || 0) + (a.op.mode === 'sit' ? 1.0 : 1.45), a.z).project(camera), rt = new THREE.Vector3(a.x, 0, a.z).applyMatrix4(camera.matrixWorldInverse);
    const sx = new THREE.Vector3(a.x + 0.26, (a.y || 0) + 1.4, a.z).project(camera), s0 = new THREE.Vector3(a.x, (a.y || 0) + 1.4, a.z).project(camera);
    return { id: a.id, hw: Math.abs(sx.x - s0.x) * 0.5 * W, cx: (top.x * 0.5 + 0.5) * W, y0: (-top.y * 0.5 + 0.5) * H, y1: (-bot.y * 0.5 + 0.5) * H, z: -rt.z }; });
  drawOverlay(g2, f, st, project);
  return { shot: st.shot, texts, boxes: BOXES.map((b) => ({ ...b })), heads };
};
const words = await (await fetch('words.json')).json();
const script = await (await fetch('script.txt')).text();
setWords(words, script);
await fontsReady;
window.ready = true;
