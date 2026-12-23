// Operation: Blue Tin — shot plan (30 fps). Cutting · HEIST. Holiday living room at evening.
// Dana (recurring cutting lead: teal blazer, ponytail) wants to swap her own PROTEIN COOKIES into Grandma's famous blue butter-cookie
// tin. Fitnibz: Goal Presets → Cutting, Sort by Protein → Quest Protein Cookie (210 cal · 15 g protein). Grandpa (new: 70s, brown
// cardigan, grey hair + moustache, glasses) is asleep in his recliner. She tiptoes around the coffee table, lifts the lid:
// sewing supplies. It was always sewing supplies.
import * as THREE from 'three';
import { smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { RECL, STAB, TIN, TIN_H, LID_R, CT, FX } from './world.js';
export const TOTAL = 836;
export const DANA = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
export const GPA = { jacket: '#8a6240', pants: '#4a4a55', boots: '#3b2a24', hat: 'hair', hair: '#c9c9d1', moustache: '#c9c9d1', glasses: true, skin: '#e8b892', collar: '#f4efe4', buttons: '#e9d7b4' };
export const SHOTS = [
  { id: 1, a: 0, b: 58 }, { id: 2, a: 59, b: 128 }, { id: 3, a: 129, b: 195 }, { id: 4, a: 196, b: 330 }, { id: 5, a: 331, b: 590 },
  { id: 6, a: 591, b: 628 }, { id: 7, a: 629, b: 689 }, { id: 8, a: 690, b: 713 }, { id: 9, a: 714, b: 757 }, { id: 10, a: 758, b: 835 },
].map((s) => ({ ...s, set: 'living' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const GX = RECL.x, GZ = RECL.z + 0.05;                    // Grandpa: on the floor just in front of the recliner seat
export const D0 = [-0.95, -0.4], D1 = [-0.97, -1.3], D2 = [-0.24, -1.4]; // Dana: start (left of the coffee table) → around its left end → beside the side table
const WALK = [634, 658, 684];                                      // arrive at D1, then D2
const LIFT = [686, 694, 708];                                      // reach for the lid, lift, lid up
const LID_FLAT = [TIN[0], TIN[1] + TIN_H - 0.026, TIN[2]];         // lid bottom centre when closed (overlaps the body's top by 2.6 cm)
const LID_UP = [TIN[0] - 0.02, 1.02, TIN[2] + 0.12];              // lid raised: bottom centre (it is then tilted up toward the camera)
/** card frame for an actor at (x, z) seen from cam: right + forward unit vectors (cards turn about y to face the camera) */
function frame(x, z, cam) { const th = Math.atan2(cam.x - x, cam.z - z); return { r: [Math.cos(th), -Math.sin(th)], fw: [Math.sin(th), Math.cos(th)], th }; }
/** hand (dx, dy metres on the card) → world point */
function handW(x, z, cam, dx, dy) { const F = frame(x, z, cam); return [x + F.r[0] * dx, dy, z + F.r[1] * dx]; }
/** world point p → hand (dx, dy) on the card plane where it lines up with p from the camera */
function onCard(x, z, cam, p) { const F = frame(x, z, cam), n = [F.fw[0], 0, F.fw[1]], c = [cam.x, cam.y, cam.z], d = [p[0] - c[0], p[1] - c[1], p[2] - c[2]];
  const t = ((x - c[0]) * n[0] + (0 - c[1]) * n[1] + (z - c[2]) * n[2]) / (d[0] * n[0] + d[1] * n[1] + d[2] * n[2]);
  const q = [c[0] + d[0] * t, c[1] + d[1] * t, c[2] + d[2] * t]; return [(q[0] - x) * F.r[0] + (q[2] - z) * F.r[1], q[1]]; }
const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/** Dana's position along the tiptoe path */
function danaPos(f) {
  if (f < WALK[0]) return [...D0, 0, 0];
  if (f < WALK[1]) { const k = (f - WALK[0]) / (WALK[1] - WALK[0]); return [lerp(D0[0], D1[0], smooth(k)), lerp(D0[1], D1[1], k), 1, (f - WALK[0]) / 11]; }
  if (f < WALK[2]) { const k = (f - WALK[1]) / (WALK[2] - WALK[1]); return [lerp(D1[0], D2[0], k), lerp(D1[1], D2[1], smooth(k)), 1, (f - WALK[0]) / 11]; }
  return [...D2, 0, 0];
}
/** lid state: k 0 closed → 1 raised; world bottom-centre + tilt */
function lidAt(f) { const k = smooth((f - LIFT[1]) / (LIFT[2] - LIFT[1])); return { k, p: lerp3(LID_FLAT, LID_UP, k), rx: 1.25 * k }; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 1.0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, lid: null, pbox: null };
  const still = (p0, l0, fov = 46, creep = 0.0006) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, creep);
  const WIDE = [V(-0.15, 1.55, 3.4), V(-0.15, 1.0, -1.3)];
  switch (s.id) {
    case 1: st.cam = camKeys([{ f: 0, pos: V(-0.15, 1.62, 3.9), look: V(-0.15, 1.0, -1.3), fov: 60 }, { f: 58, pos: V(-0.15, 1.55, 3.4), look: V(-0.15, 1.0, -1.3), fov: 60 }], f, 0); break;
    case 2: st.cam = still(V(-0.8, 1.4, 2.5), V(-1.0, 1.1, -0.6), 46); break;
    case 3: st.cam = still(V(TIN[0], 1.02, -0.72), V(TIN[0], 0.7, -1.75), 40, 0.0012); break;
    case 4: st.cam = still(V(-0.55, 1.35, -1.0), V(-0.6, 1.1, -3.0), 50, 0.0008); break;
    case 5: st.cam = still(V(-0.85, 1.35, 2.6), V(-1.3, 1.15, -0.6), 46, 0.0003); break;
    case 6: st.cam = still(V(1.06, 1.38, 0.45), V(1.04, 1.16, -1.5), 46, 0.0008); break;
    case 7: st.cam = still(...WIDE, 60, 0.0004); break;
    case 8: st.cam = still(V(0.28, 1.5, 2.6), V(0.3, 1.0, -1.5), 50, 0.0004); break;
    case 9: st.cam = still(V(TIN[0], 0.98, -1.2), V(TIN[0], 0.61, -1.76), 32, 0.0006); break;
    case 10: st.cam = camKeys([{ f: 758, pos: V(0.05, 1.45, 1.2), look: V(0.04, 1.2, -1.5), fov: 48 }, { f: 835, pos: V(0.04, 1.43, 1.0), look: V(0.04, 1.2, -1.5), fov: 48 }], f, 0); break;
  }
  const cam = st.cam.pos;
  // ---- Grandpa: asleep in the recliner the whole time (eyes closed, slow snore: mouth opens/closes) ----
  const snore = Math.floor((f + 10) / 36) % 2 === 1;
  st.actors.push({ id: 'gpa', o: GPA, view: 'front', x: GX, y: 0, z: GZ, blob: 0.35, op: { mode: 'sit', seat: RECL.seat, seed: 5, blink: true, expr: snore ? 'whistle' : 'neutral',
    headTilt: 9 + 2 * Math.sin(f * 0.09), facing: -0.15, look: 0, hands: [handAt(-0.2, 0.62), handAt(0.2, 0.62)] } });
  // ---- Dana ----
  const [dx, dz, walking, ph] = danaPos(f);
  let expr = 'smile', look = 0.3, facing = 0.2, prop = null, rHand = [0.22, 0.82], lHand = [-0.22, 0.8], lift = 60, tilt = 0;
  if (s.id === 2) { expr = f < 92 ? 'smile' : 'grin'; look = 0.45; facing = 0.3; }
  if (s.id === 5) { const up = smooth((f - 334) / 8); prop = 'phone'; rHand = [lerp(0.22, 0.12, up), lerp(0.82, 1.12, up)]; expr = f > 500 ? 'grin' : 'neutral'; look = -0.05; facing = 0.0; }
  if (s.id >= 6 && s.id <= 8) { expr = 'stern'; look = 0.45; facing = 0.3; }
  if (walking) { lift = 95; tilt = 3 * Math.sin(ph * Math.PI * 2); expr = 'stern'; }
  const L = lidAt(f);
  if (f >= LIFT[0] && s.id >= 7) {             // right hand on the lid's near (left) rim
    const rim = (lp, rx) => [lp[0] - LID_R, lp[1] + 0.016 * Math.cos(rx) + 0.0, lp[2] + 0.016 * Math.sin(rx)];
    const grip = onCard(dx, dz, cam, rim(L.p, L.rx));
    const reach = smooth((f - LIFT[0]) / (LIFT[1] - LIFT[0]));
    rHand = [lerp(0.22, grip[0], reach), lerp(0.82, grip[1], reach)];
  }
  if (s.id === 9 || s.id === 10) { expr = f < 744 ? 'shock' : f < 800 ? 'neutral' : 'nervous'; look = s.id === 10 && f > 770 ? 0 : 0.4; facing = s.id === 10 && f > 770 ? 0 : 0.25; }
  st.actors.push({ id: 'dana', o: DANA, view: 'front', x: dx, y: 0, z: dz, blob: 0.4, op: { mode: walking ? 'march' : 'stand', phase: ph, lift, tilt, seed: 7, blink: blinkAt(f, 4), expr, look, facing, prop,
    overHead: prop ? true : undefined, hands: [handAt(...lHand), handAt(...rHand)] } });
  // PROTEIN COOKIES box held at her left hand (in front of the card plane so the hand is behind its edge)
  { const hw = handW(dx, dz, cam, lHand[0] + 0.05, lHand[1] - 0.02), F = frame(dx, dz, cam); st.pbox = [hw[0] + F.fw[0] * 0.05, hw[1], hw[2] + F.fw[1] * 0.05, 0, F.th]; }
  // lid: on the tin until she lifts it, then it moves with her hand
  st.lid = [...L.p, L.rx, 0];
  if (s.id === 9 || s.id === 4) { st.actors = []; st.pbox = null; }             // both cards are beside/behind this low insert camera (out of view); drop them so they can't project
  st.focus = cam.distanceTo(V(dx, 1.2, dz));
  return st;
}
