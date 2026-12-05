import * as THREE from 'three';
import { scene, camera, renderer, sun, TONE, GRADE, Card, renderAll, W, H } from './engine.js';
import { bodyFront, bodySide } from './lib/toon.js';
import { office, night, setWorld } from './world.js';
import { frameState } from './story.js';
import { drawOverlay, fontsReady, setWords } from './overlay.js';

const out = document.getElementById('out'), g2 = out.getContext('2d');
const cards = new Map();
const card = (id) => { if (!cards.has(id)) cards.set(id, new Card(scene)); return cards.get(id); };
const q = (v) => (typeof v === 'number' ? Math.round(v * 50) / 50 : v);

const LIGHT = {
  office: { dir: [-0.45, 0.85, 0.5], tgt: [0, 0, 0.8], lit: [1.42, 1.38, 1.3], shade: [0.62, 0.62, 0.82], lift: [0.03, 0.035, 0.06], bg: '#cfe6d6', sat: 1.06, tint: '#ffffff' },
  night: { dir: [-0.6, 0.55, 0.45], tgt: [100, 0, -1.8], lit: [1.12, 0.84, 0.62], shade: [0.26, 0.29, 0.52], lift: [0.02, 0.02, 0.07], bg: '#1b2148', sat: 1.0, tint: '#cbbfe0' },
};
let curSet = null;
function applySet(set) {
  if (set === curSet) return; curSet = set;
  const L = LIGHT[set];
  office.visible = set === 'office'; night.visible = set === 'night';
  sun.target.position.set(...L.tgt);
  sun.position.set(L.tgt[0] + L.dir[0] * 20, L.tgt[1] + L.dir[1] * 20, L.tgt[2] + L.dir[2] * 20);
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
  setWorld({ lid: st.lid, clock: st.clock });
  // camera
  const c = st.cam;
  camera.fov = c.fov; camera.position.copy(c.pos); camera.up.set(0, 1, 0); camera.lookAt(c.look);
  if (c.roll) camera.rotateZ(THREE.MathUtils.degToRad(c.roll));
  if (st.kick) { const k = st.kick, a = 0.025 * (1 - k / 7) * (k % 2 ? -1 : 1); camera.translateX(a); camera.translateY(-a * 0.6); }
  camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  // actors
  const used = new Set();
  for (const a of st.actors) {
    const cd = card(a.id); used.add(a.id);
    const op = Object.fromEntries(Object.entries(a.op).map(([k, v]) => [k, q(v)]));
    cd.update(a.view + JSON.stringify(a.o) + JSON.stringify(op), (p) => (a.view === 'side' ? bodySide(p, a.o, op) : bodyFront(p, a.o, op)));
    let flip = !!a.flip;
    if (a.view === 'side') flip = a.vx * right.x < 0;
    cd.place(a.x, a.y, a.z, camera, { flip, tint: a.tint ?? LIGHT[st.set].tint, blob: a.blob ?? 0.55, blobY: a.blobY ?? null });
  }
  for (const [id, cd] of cards) if (!used.has(id)) cd.hide();
  GRADE.flash = Math.max(0, st.flash || 0);
  GRADE.tint.set(0.55 * (st.tint || 0), 0, 0);
  renderAll({ focus: st.focus, cInf: st.cInf });
  g2.drawImage(renderer.domElement, 0, 0);
  drawOverlay(g2, f, st, project);
  return out.toDataURL('image/jpeg', 0.93);
};

const words = await (await fetch('words.json')).json();
setWords(words);
await fontsReady;
window.ready = true;
