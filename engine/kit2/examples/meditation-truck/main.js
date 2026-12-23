import * as THREE from 'three';
import { scene, camera, renderer, sun, TONE, GRADE, Card, renderAll, W, H } from './engine.js';
import { bodyFront, bodySide } from './lib/toon.js';
import { SETS, setWorld, TEXTS } from './world.js';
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
// frame-edge checker: every text mesh must be fully inside [40,1040]x[40,1880] or fully out of frame
window.checkFrame = (f) => {
  const st = frameState(f); applySet(st.set); setWorld(st, f);
  const c = st.cam; camera.fov = c.fov; camera.position.copy(c.pos); camera.up.set(0, 1, 0); camera.lookAt(c.look);
  if (c.roll) camera.rotateZ(THREE.MathUtils.degToRad(c.roll)); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  scene.updateMatrixWorld(true);
  const bad = [];
  for (const t of TEXTS) {
    if (!t.mesh.visible || !SETS[st.set].group.visible) continue;
    t.mesh.geometry.computeBoundingBox(); const b = t.mesh.geometry.boundingBox; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, behind = 0;
    for (const X of [b.min.x, b.max.x]) for (const Y of [b.min.y, b.max.y]) for (const Z of [b.min.z, b.max.z]) {
      const v = new THREE.Vector3(X, Y, Z).applyMatrix4(t.mesh.matrixWorld), cv = v.clone().applyMatrix4(camera.matrixWorldInverse);
      if (cv.z > -0.05) behind++;
      v.project(camera); const px = (v.x * 0.5 + 0.5) * W, py = (-v.y * 0.5 + 0.5) * H;
      x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py);
    }
    if (behind === 8) continue;
    const inside = behind === 0 && x0 >= 40 && x1 <= 1040 && y0 >= 40 && y1 <= 1880, out = behind === 0 && (x1 < 0 || x0 > W || y1 < 0 || y0 > H);
    if (!inside && !out) { // occluded by the set (not by a character card)? sample 15 points on the text face and raycast
      const rc = new THREE.Raycaster(), occ = [], wm = t.mesh.matrixWorld; let vis = 0;
      SETS[st.set].group.traverse((o) => { if (o.isMesh && o !== t.mesh && o.visible) occ.push(o); });
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
        const P = new THREE.Vector3(b.min.x + (b.max.x - b.min.x) * (i + 0.5) / 5, b.min.y + (b.max.y - b.min.y) * (j + 0.5) / 3, b.max.z).applyMatrix4(wm);
        const v = P.clone().project(camera); if (Math.abs(v.x) > 1 || Math.abs(v.y) > 1) continue;
        const dir = P.clone().sub(camera.position), d = dir.length(); rc.set(camera.position, dir.normalize()); rc.far = d - 0.02;
        if (!rc.intersectObjects(occ, false).length) vis++;
      }
      if (vis === 0) continue;
    }
    if (!inside && !out) bad.push(`${t.name} [${x0.toFixed(0)},${y0.toFixed(0)}]-[${x1.toFixed(0)},${y1.toFixed(0)}]${behind ? ' behind:' + behind : ''}`);
  }
  return bad;
};
const words = await (await fetch('words.json')).json();
const script = await (await fetch('script.txt')).text();
setWords(words, script);
await fontsReady;
window.ready = true;
