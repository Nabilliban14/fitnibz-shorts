// Frank's Pantry Is on the Market — shot plan (30 fps). Cholesterol. A real-estate listing tour of Frank's pantry
// (buttery crackers, extra buttery crackers) → his cardiologist calls it a fixer-upper → Fitnibz: Health → Cholesterol →
// Mary's Gone Crackers Super Seed (150 cal, 3 g fiber) + locator North Hills H-E-B Aisle 9, A21 → renovation (Frank shelves
// the green boxes) → the old crackers: SOLD, to the neighbor (Gloria carries the stack away).
import * as THREE from 'three';
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01 } from './kit.js';
import { SLOTS, STACK0, BH, BD } from './world.js';
export const TOTAL = 960;
export const FRANK = { jacket: '#b5763f', collar: '#8cc0e6', pants: '#3b3f5a', boots: '#4a3322', hat: 'hair', hair: '#c9ccd2', skin: '#e8b48a', glasses: true, build: 'stout', moustache: '#b9bcc4' };
export const GLORIA = { jacket: '#8a5ab8', collar: '#ffffff', pants: '#2f3448', boots: '#e8483f', hat: 'pony', hair: '#dcdce4', skin: '#a06a48', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 115 }, { id: 2, a: 116, b: 149 }, { id: 3, a: 150, b: 183 }, { id: 4, a: 184, b: 229 }, { id: 5, a: 230, b: 344 },
  { id: 6, a: 345, b: 416 }, { id: 7, a: 417, b: 495 }, { id: 8, a: 496, b: 796 }, { id: 9, a: 797, b: 864 }, { id: 10, a: 865, b: 928 }, { id: 11, a: 929, b: 959 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const FX = 1.05, FZ = -2.45, GX = -2.55, GZ = -2.4;
/** hand target on a front card (at x, z, facing the camera) that lines up on screen with the world point p */
export function onCard(cam, cx, cz, p) {
  const n = new THREE.Vector3(cam.pos.x - cx, 0, cam.pos.z - cz).normalize(), A = new THREE.Vector3(cx, 0, cz);
  const d = p.clone().sub(cam.pos), t = n.dot(A.clone().sub(cam.pos)) / n.dot(d), X = cam.pos.clone().add(d.multiplyScalar(t));
  const right = new THREE.Vector3(n.z, 0, -n.x), rel = X.sub(A);
  return handAt(rel.dot(right), rel.y);
}
const IDLE = [[29, 59], [253, 279], [389, 416], [464, 495], [585, 611], [704, 732]];
/** a slow nod inside spans that would otherwise freeze (0 at both ends, so neighbouring frames are unchanged) */
const idle = (f) => { for (const [a, b] of IDLE) if (f > a && f < b) return Math.sin(Math.PI * (f - a) / (b - a)); return 0; };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, reno: false, sold: 0 };
  const put = (id, o, x, z, op) => { const a = { id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } }; const k = idle(f); if (k) { a.op.headTilt = (a.op.headTilt || 0) + 4 * k; a.op.look = (a.op.look || 0) + 0.25 * k; } st.actors.push(a); };
  const still = (p0, p1, l0, fov = 50, l1 = l0) => { if (s.id !== 2) { p1 = p0; l1 = l0; } return camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0); };
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const foc = (x, y, z) => { st.focus = st.cam.pos.distanceTo(V(x, y, z)); };
  const wide = () => still(V(-0.25, 1.6, 3.7), V(-0.25, 1.58, 3.45), V(-0.25, 1.15, -2.8), 56);
  const pantryMed = () => still(V(0.38, 1.5, 1.35), V(0.36, 1.5, 1.2), V(0.32, 1.32, -3.1), 54);
  switch (s.id) {
    case 1: { // Frank has high cholesterol, and his pantry is on the market. (wide: Frank presents the pantry, FOR SALE sign)
      st.cam = wide();
      const pr = smooth((f - 60) / 12);
      put('frank', FRANK, FX, FZ, { expr: f > 25 && f < 60 ? 'nervous' : 'grin', facing: -0.25 * pr, look: -0.3 * pr, hands: [handAt(lerp(-0.2, -0.42, pr), lerp(0.86, 1.22, pr)), rest[1]] });
      foc(FX, 1.3, FZ); st.cInf = 0.6; break;
    }
    case 2: { // Step inside. (push toward the pantry; Frank waves the viewer in)
      st.cam = still(V(0.38, 1.5, 2.4), V(0.36, 1.47, 1.6), V(0.32, 1.25, -3.1), 50);
      const w = Math.sin((f - 116) * 0.35);
      put('frank', FRANK, FX, FZ, { expr: 'grin', facing: -0.2, look: -0.1, hands: [handAt(-0.32 + 0.06 * w, 1.15 + 0.05 * w), rest[1]] });
      foc(FX, 1.3, FZ); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 3: { // Natural light. (window; Frank points at it)
      st.cam = still(V(1.42, 1.55, 1.05), V(1.44, 1.55, 0.95), V(1.62, 1.42, -3.4), 48);
      put('frank', FRANK, FX, FZ, { expr: 'grin', facing: 0.4, look: 0.5, hands: [rest[0], handAt(0.45, 1.45)] });
      foc(FX, 1.3, FZ); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 4: { // Plenty of crumbs. (insert: hero shelf front edge, crumbs)
      st.cam = still(V(-0.2, 1.48, -1.75), V(-0.22, 1.47, -1.85), V(-0.2, 1.27, -3.0), 46);
      foc(-0.2, 1.24, -3.0); st.cInf = 2; st.flash = fin(); break;
    }
    case 5: { // A charming open-concept shelf, featuring buttery crackers. (pantry medium; Frank presents the hero shelf)
      st.cam = pantryMed();
      put('frank', FRANK, FX, FZ, { expr: 'smile', facing: -0.4, look: -0.4, hands: [handAt(-0.45, 1.22), rest[1]] });
      foc(FX, 1.3, FZ); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 6: { // And extra buttery crackers. (tilt up to the gold boxes)
      st.cam = still(V(0.36, 1.56, 1.2), null, V(0.32, 1.5, -3.1), 54);
      put('frank', FRANK, FX, FZ, { expr: 'grin', facing: -0.4, look: -0.5, headTilt: -6, hands: [handAt(-0.42, 1.55), rest[1]] });
      foc(FX, 1.4, FZ); st.cInf = 1.2; break;
    }
    case 7: { // His cardiologist calls it a fixer-upper. (Frank on the phone, nervous)
      st.cam = still(V(0.85, 1.5, 0.8), V(0.85, 1.5, 0.65), V(0.7, 1.3, -2.6), 50);
      put('frank', FRANK, FX, FZ, { prop: 'phone', expr: f > 461 ? 'nervous' : 'smile', facing: -0.15, look: 0.2, headTilt: f > 461 ? 5 : 0, hands: [rest[0], handAt(0.3, 1.36)] });
      foc(FX, 1.4, FZ); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 8: { // So Frank opens Fitnibz … Health, Cholesterol … Mary's Super Seed … aisle nine at North Hills H-E-B (phone overlay)
      st.cam = still(V(0.95, 1.5, 0.95), V(0.95, 1.49, 0.8), V(0.85, 1.3, -2.6), 46);
      put('frank', FRANK, FX, FZ, { prop: 'phone', expr: f > 668 ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [handAt(-0.12, 1.12), handAt(0.16, 1.18)] });
      foc(FX, 1.3, FZ); st.flash = fin(0.3);
      st.cInf = 1.5 + 12 * smooth((f - 522) / 10) * (1 - smooth((f - 784) / 10)); break;
    }
    case 9: { // Full renovation, one afternoon. (green boxes on the shelf; Frank places the last one)
      st.cam = pantryMed(); st.reno = true; st.greens = 3;
      const k = smooth((f - 803) / 26), FX9 = FX - 0.1;
      const from = V(FX9 - 0.32, 1.0, FZ + 0.12), to = V(SLOTS[3], 1.23, -3.1), bp = from.clone().lerp(to, k);
      bp.y += 0.12 * Math.sin(Math.PI * k);
      const placed = f >= 829;
      if (!placed) st.handBox = [bp.x, bp.y, bp.z]; else st.greens = 4;
      const grip = onCard(st.cam, FX9, FZ, V(bp.x + 0.1, bp.y + BH * 0.55, bp.z + 0.035));
      const away = smooth((f - 831) / 10), hand = placed ? [lerp(grip[0], handAt(0.2, 0.86)[0], away), lerp(grip[1], handAt(0.2, 0.86)[1], away)] : grip;
      put('frank', FRANK, FX9, FZ, { expr: f > 838 ? 'grin' : 'smile', facing: -0.45, look: -0.5, hands: [hand, rest[1]] });
      if (placed) st.handBox = null;
      foc(FX, 1.3, FZ); st.cInf = 1.2; st.flash = fin(0.6); break;
    }
    case 10: { // And the buttery crackers? Sold. (stack on the counter from the first frame; Gloria reaches, grips, lifts it; SOLD rider drops onto the sign)
      st.cam = still(V(-2.15, 1.5, 1.6), null, V(-2.15, 1.15, -2.9), 56);
      st.reno = true;
      const k = smooth((f - 878) / 18), sp = V(lerp(STACK0[0], GX - 0.02, k), lerp(STACK0[1], 0.62, k), lerp(STACK0[2], GZ + 0.12, k));
      sp.y += 0.08 * Math.sin(Math.PI * k);
      st.stack = [sp.x, sp.y, sp.z];
      const L = onCard(st.cam, GX, GZ, V(sp.x - 0.14, sp.y + 0.2, sp.z)), R = onCard(st.cam, GX, GZ, V(sp.x + 0.14, sp.y + 0.2, sp.z));
      const reach = smooth((f - 866) / 11), r0 = handAt(-0.2, 0.86), r1 = handAt(0.2, 0.86);
      const hands = [[lerp(r0[0], L[0], reach), lerp(r0[1], L[1], reach)], [lerp(r1[0], R[0], reach), lerp(r1[1], R[1], reach)]];
      put('gloria', GLORIA, GX, GZ, { expr: f > 904 ? 'grin' : 'smile', facing: f < 890 ? -0.35 : 0.15, look: f < 890 ? -0.45 : 0.3, hands });
      st.sold = smooth((f - 902) / 5);
      foc(GX, 1.3, GZ); st.cInf = 1; st.flash = fin(); break;
    }
    case 11: { // To the neighbor. (Gloria carries the stack off to the left, along the counter front, out of frame; SOLD sign stays in view)
      st.cam = still(V(-2.15, 1.5, 1.75), null, V(-2.15, 1.15, -2.9), 58); st.reno = true; st.sold = 1;
      const w = smooth((f - 931) / 34), gx = lerp(GX, -3.9, w), gz = GZ + 0.15 * w;
      const sp = V(gx - 0.02, 0.62, gz + 0.12); st.stack = [sp.x, sp.y, sp.z];
      const L = onCard(st.cam, gx, gz, V(sp.x - 0.14, sp.y + 0.2, sp.z)), R = onCard(st.cam, gx, gz, V(sp.x + 0.14, sp.y + 0.2, sp.z));
      put('gloria', GLORIA, gx, gz, { mode: w > 0.01 ? 'march' : 'stand', phase: f / 8, expr: 'grin', facing: -0.4, look: -0.4, hands: [L, R] });
      foc(-2.5, 1.3, -2.4); st.cInf = 0.8; st.flash = fin(); break;
    }
  }
  return st;
}
