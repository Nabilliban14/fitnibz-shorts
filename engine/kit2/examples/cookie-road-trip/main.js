import * as THREE from 'three';
import { scene, camera, renderer, sun, TONE, GRADE, Card, renderAll, W, H } from './engine.js';
import { bodyFront, bodySide } from './lib/toon.js';
import { SETS, setWorld, TEXT } from './world.js';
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
// ---- text checker: every text-bearing mesh fully inside [40,1040]x[40,1880] or fully outside, never behind a nearer character ----
function visibleDeep(o) { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; }
function rectOf(pts) { const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y); return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; }
const proj = (v) => { const q = v.clone().project(camera); return { x: (q.x * 0.5 + 0.5) * W, y: (-q.y * 0.5 + 0.5) * H, z: q.z }; };
window.checkFrame = (f) => {
  const st = frameState(f); applySet(st.set); setWorld(st, f);
  const c = st.cam; camera.fov = c.fov; camera.position.copy(c.pos); camera.up.set(0, 1, 0); camera.lookAt(c.look);
  if (c.roll) camera.rotateZ(THREE.MathUtils.degToRad(c.roll)); camera.updateProjectionMatrix(); camera.updateMatrixWorld(); scene.updateMatrixWorld(true);
  const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  const people = st.actors.map((a) => { const kid = a.o.build === 'kid', sit = a.op.mode === 'sit', w = kid ? 0.24 : 0.3, h = sit ? (kid ? 0.95 : 1.15) + (a.op.seat || 0) : kid ? 1.25 : 1.66; // calibrated on rendered frames (head top)
    const base = new THREE.Vector3(a.x, a.y, a.z), pts = [];
    for (const sx of [-w, w]) for (const sy of [0, h]) pts.push(proj(base.clone().addScaledVector(right, sx).add(new THREE.Vector3(0, sy, 0))));
    return { id: a.id, r: rectOf(pts), d: camera.position.distanceTo(base) }; });
  const out = [];
  for (const t of TEXT) {
    if (!visibleDeep(t.m)) continue;
    const g = t.m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const b = g.boundingBox, pts = [];
    for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) pts.push(proj(new THREE.Vector3(x, y, z).applyMatrix4(t.m.matrixWorld)));
    if (pts.some((p) => p.z > 1)) { out.push({ f, name: t.name, issue: 'behind camera' }); continue; }
    const r = rectOf(pts);
    const outside = r.x1 < 0 || r.x0 > W || r.y1 < 0 || r.y0 > H;
    if (outside) continue;
    if (r.x0 < 40 || r.x1 > W - 40 || r.y0 < 40 || r.y1 > H - 40) out.push({ f, name: t.name, issue: 'cut/edge', r: [r.x0, r.y0, r.x1, r.y1].map(Math.round) });
    const tc = new THREE.Vector3(); t.m.getWorldPosition(tc); const td = camera.position.distanceTo(tc);
    for (const p of people) if (p.d < td && p.r.x0 < r.x1 && p.r.x1 > r.x0 && p.r.y0 < r.y1 && p.r.y1 > r.y0) out.push({ f, name: t.name, issue: 'behind ' + p.id, r: [r.x0, r.y0, r.x1, r.y1].map(Math.round), p: [p.r.x0, p.r.y0, p.r.x1, p.r.y1].map(Math.round) });
  }
  // overlay text: record every fillText/strokeText box drawn this frame (alpha > 0.05)
  const rec = document.createElement('canvas'); rec.width = W; rec.height = H; const g2r = rec.getContext('2d'), boxes = [];
  const hook = (fn) => function (txt, x, y) { if (this.globalAlpha > 0.05 && String(txt).trim()) { const m = this.measureText(txt), sz = parseFloat(/(\d+(?:\.\d+)?)px/.exec(this.font)?.[1] || 20), w = m.width;
      const ax = this.textAlign === 'center' ? -w / 2 : this.textAlign === 'right' || this.textAlign === 'end' ? -w : 0, ay = this.textBaseline === 'middle' ? -sz / 2 : this.textBaseline === 'top' ? 0 : -sz * 0.8;
      const T = this.getTransform(), cs = [[x + ax, y + ay], [x + ax + w, y + ay], [x + ax, y + ay + sz], [x + ax + w, y + ay + sz]].map(([px, py]) => ({ x: T.a * px + T.c * py + T.e, y: T.b * px + T.d * py + T.f }));
      boxes.push({ txt: String(txt), r: rectOf(cs) }); } return fn.call(this, txt, x, y); };
  g2r.fillText = hook(CanvasRenderingContext2D.prototype.fillText); g2r.strokeText = hook(CanvasRenderingContext2D.prototype.strokeText);
  globalThis.__OV = []; drawOverlay(g2r, f, st, project); const panels = globalThis.__OV; globalThis.__OV = null;
  const seen = new Set();
  for (const bx of boxes) { const r = bx.r, k = bx.txt + Math.round(r.x0); if (seen.has(k)) continue; seen.add(k);
    if (bx.inPanel) continue;
    if (r.x0 < 40 || r.x1 > W - 40 || r.y0 < 40 || r.y1 > H - 40) out.push({ f, name: 'overlay "' + bx.txt + '"', issue: 'cut/edge', r: [r.x0, r.y0, r.x1, r.y1].map(Math.round) }); }
  for (const pn of panels) { const r = pn.r; if (r.x0 < 40 || r.x1 > W - 40 || r.y0 < 40 || r.y1 > H - 40) out.push({ f, name: 'panel ' + pn.name, issue: 'cut/edge', r: [r.x0, r.y0, r.x1, r.y1].map(Math.round) }); }
  return out;
};
const words = await (await fetch('words.json')).json();
const script = await (await fetch('script.txt')).text();
setWords(words, script);
await fontsReady;
window.ready = true;
