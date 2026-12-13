import * as THREE from 'three';
import { scene, camera, renderer, sun, TONE, GRADE, Card, renderAll, W, H } from './engine.js';
import { bodyFront, bodySide } from './lib/toon.js';
import { SETS, setWorld } from './world.js';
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
window.renderFrame = (fNew) => {
  // Dec 13 v2: shots were planned on the first voice take; map the new take's frame onto that plan (word-anchored warp)
  const f = warpF(fNew); globalThis.CAPF = fNew;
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
const WARP = await (await fetch('warp.json')).json();
function warpF(fn) { const A = WARP.anch; for (let i = 0; i < A.length - 1; i++) if (fn >= A[i][0] && fn <= A[i + 1][0]) { const k = (fn - A[i][0]) / Math.max(1, A[i + 1][0] - A[i][0]); return Math.round(A[i][1] + (A[i + 1][1] - A[i][1]) * k); } return fn; }
const words = await (await fetch('words.json')).json();
const script = await (await fetch('script.txt')).text();
setWords(words, script);
await fontsReady;
window.ready = true;
