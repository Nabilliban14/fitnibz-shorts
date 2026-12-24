// Step Away From the Cheesecake — shot plan (30 fps), night home set at the origin.
// Dana (recurring cutting lead: teal pajama top, dark bob) at the open fridge with a fork and the leftover cheesecake;
// Omar (new: husband, tall, beard, navy sweater with one plain cream stripe) behind the kitchen island with a red/white megaphone.
// All held 3D props are posed in world space and the hands are aimed at them through the camera (handFor), so the
// drawn hand always lands on the handle / plate rim / door edge on screen.
import * as THREE from 'three';
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp, mouthAt } from './kit.js';
import { ISL, doorEdge } from './world.js';
export const TOTAL = 1050;
export const DANA = { jacket: '#2a9d8f', pants: '#34406b', boots: '#f4f1ea', hat: 'hair', longHair: true, hair: '#231511', skin: '#f1c9a5', collar: '#ffffff', buttons: '#ffffff' };
export const OMAR = { jacket: '#22305a', sash: '#6f8fc4', pants: '#4a3f36', boots: '#3b2a24', hat: 'hair', hair: '#1c120d', beard: '#3a261b', skin: '#c68a5e' };
export const SHOTS = [
  { id: 1, a: 0, b: 231 }, { id: 2, a: 232, b: 289 }, { id: 3, a: 290, b: 434 }, { id: 4, a: 435, b: 545 },
  { id: 5, a: 546, b: 800 }, { id: 6, a: 801, b: 851 }, { id: 7, a: 852, b: 984 }, { id: 8, a: 985, b: 1049 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const DX = 0.66, DZ = -2.4, OX = -1.3, OZ = -2.15, OSC = 1.05, OPEN = 1.0;
export const MEGA_REST = [-0.95, ISL.top + 0.268, -1.42, 0.3, 0, -Math.PI / 2];
export const SHELF_SPOT = [1.35, 0.9, -2.95];
const CAKEYAW = 2.4, PR = 0.245;
const L3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const ang = (a, b, t) => lerp(a, b, t);
/** camera-facing card basis at (x, z) */
function basis(cam, x, z) { const th = Math.atan2(cam.pos.x - x, cam.pos.z - z); return { th, r: [Math.cos(th), 0, -Math.sin(th)], fw: [Math.sin(th), 0, Math.cos(th)] }; }
/** world point on/in front of a card: dx right (screen), dy up, dz toward the camera (metres) */
function wpt(cam, a, dx, dy, dz = 0) { const b = basis(cam, a.x, a.z); return [a.x + b.r[0] * dx + b.fw[0] * dz, dy, a.z + b.r[2] * dx + b.fw[2] * dz]; }
/** hand target (card units) that lands on world point P as seen from the camera */
function handFor(cam, a, P) { const b = basis(cam, a.x, a.z), C = cam.pos, n = b.fw;
  const t = ((a.x - C.x) * n[0] + (a.z - C.z) * n[2]) / ((P[0] - C.x) * n[0] + (P[2] - C.z) * n[2]);
  const Q = [C.x + t * (P[0] - C.x), C.y + t * (P[1] - C.y), C.z + t * (P[2] - C.z)];
  let dx = (Q[0] - a.x) * b.r[0] + (Q[2] - a.z) * b.r[2]; if (a.flip) dx = -dx; const s = a.scale || 1;
  return handAt(dx / s, Q[1] / s); }
const doorAt = (f, keys) => { let a = 0; for (const [f0, f1, from, to] of keys) { if (f >= f0) a = from + (to - from) * smooth((f - f0) / (f1 - f0)); } return a; };

export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, door: OPEN, mega: MEGA_REST, fork: null, cake: null, bell: null };
  const cam = (p0, l0, fov0, p1, l1, fov1) => camKeys([{ f: s.a, pos: V(...p0), look: V(...l0), fov: fov0 }, { f: s.b, pos: V(...p1), look: V(...l1), fov: fov1 }], f, 0);
  const D = { x: DX, z: DZ }, O = { x: OX, z: OZ, scale: OSC };
  const dana = (op) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x: DX, y: 0, z: DZ, blob: 0.45, op: { mode: 'stand', seed: 3, blink: blinkAt(f, 1), overHead: true, ...op } });
  const omar = (op, flip = false) => st.actors.push({ id: 'omar', o: OMAR, view: 'front', x: OX, y: 0, z: OZ, scale: OSC, flip, blob: 0.45, op: { mode: 'stand', seed: 8, blink: blinkAt(f, 4), overHead: true, ...op } });
  // ---- Dana's held props: plate in the screen-left hand, fork raised in the screen-right hand ----
  const danaHold = (c, { forkUp = 1, fork = true } = {}) => {
    const b = basis(c, DX, DZ), plate = wpt(c, D, -0.13, 0.96, 0.28);
    st.cake = [plate[0], plate[1], plate[2], b.th + CAKEYAW];
    const fp = wpt(c, D, 0.25, lerp(0.9, 0.98, forkUp), 0.12);
    if (fork) st.fork = [fp[0], fp[1], fp[2], b.th, 0, 0.5 * forkUp + 0.1];
    return [handFor(c, D, wpt(c, D, -0.13 - PR - 0.025, 0.975, 0.28)), fork ? handFor(c, D, fp) : handAt(0.2, 0.82)];
  };
  // ---- Omar's megaphone at his mouth (screen-right of his face, bell toward Dana) ----
  const megaUp = (c, k, flip = false) => { const m = mouthAt(OMAR, { mode: 'stand', seed: 8 }), up = wpt(c, O, 0.36 * OSC, (m.dy - 0.075) * OSC, 0.1);
    const yaw = Math.atan2(-(DZ - OZ), DX - OX) + 0.05, p = L3(MEGA_REST, up, k);
    st.mega = [p[0], p[1], p[2], ang(MEGA_REST[3], yaw, k), 0, ang(MEGA_REST[5], 0.1, k)];
    if (k > 0.98) { const d = [Math.cos(yaw), -Math.sin(yaw)]; st.bell = { p: [up[0] + d[0] * 0.27, up[1] + 0.09, up[2] + d[1] * 0.27], to: [DX, 1.6, DZ] }; }
    return handFor(c, { ...O, flip }, p); };
  // held lowered at his side, clearly in the hand (bell well above the island top); k = 1 at his mouth
  const megaHeld = (c, k, flip) => { const m = mouthAt(OMAR, { mode: 'stand', seed: 8 }), up = wpt(c, O, 0.36 * OSC, (m.dy - 0.075) * OSC, 0.1), low = wpt(c, O, 0.32 * OSC, 1.42, 0.1);
    const yaw = Math.atan2(-(DZ - OZ), DX - OX) + 0.05, p = L3(low, up, k);
    st.mega = [p[0], p[1], p[2], ang(0.2, yaw, k), 0, ang(-Math.PI / 2, 0.1, k)]; return handFor(c, { ...O, flip }, p); };

  switch (s.id) {
    case 1: { // 10:45 PM Christmas night; Dana alone with the cheesecake at the open fridge (six minutes)
      st.cam = cam([0.45, 1.55, 2.7], [0.95, 1.12, -2.6], 46, [0.5, 1.5, 2.2], [0.95, 1.12, -2.6], 45);
      const h = danaHold(st.cam, { forkUp: 1 });
      dana({ expr: f > 190 ? 'nervous' : 'smile', facing: 0.4, look: f > 190 ? 0 : 0.35, hands: h });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = 3; break;
    }
    case 2: { // Omar grabs the megaphone from the island
      st.cam = cam([-0.95, 1.75, 1.9], [-1.15, 1.3, -2.0], 46, [-0.95, 1.75, 1.65], [-1.15, 1.31, -2.0], 45);
      const reach = smooth((f - 236) / 12), lift = smooth((f - 250) / 22);
      const rest = handAt(0.18, 0.95), grip = handFor(st.cam, O, MEGA_REST);
      let hand;
      if (f < 250) { hand = [lerp(rest[0], grip[0], reach), lerp(rest[1], grip[1], reach)]; st.mega = MEGA_REST; }
      else hand = megaUp(st.cam, lift);
      omar({ expr: f > 268 ? 'stern' : 'neutral', facing: 0.3, look: f > 262 ? 0.6 : 0.3, hands: [handAt(-0.18, 0.95), hand] });
      st.focus = st.cam.pos.distanceTo(V(OX, 1.3, OZ)); st.cInf = 3; st.flash = f < 237 ? 0.4 * (1 - (f - 232) / 5) : 0; break;
    }
    case 3: { // "Dana. Step away from the cheesecake. Nobody has to get hurt." — wide two-shot, sound waves
      st.cam = cam([-0.2, 1.7, 5.0], [-0.25, 1.15, -2.3], 44, [-0.2, 1.68, 4.6], [-0.25, 1.16, -2.3], 43.5);
      omar({ expr: 'stern', facing: 0.5, look: 0.7, hands: [handAt(-0.18, 0.95), megaUp(st.cam, 1)] });
      const h = danaHold(st.cam, { forkUp: 1 });
      dana({ expr: f < 330 ? 'shock' : 'stern', facing: f < 300 ? 0.4 : -0.25, look: -0.7, hands: h });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.2, -2.25)); st.cInf = 2; st.kick = jolt(f, 296, 5); break;
    }
    case 4: { // "She has demands: something cheesecake, with protein."
      st.cam = cam([0.55, 1.5, 1.1], [0.72, 1.32, -2.4], 46, [0.55, 1.5, 0.85], [0.72, 1.33, -2.4], 45);
      const h = danaHold(st.cam, { forkUp: 1 });
      dana({ expr: f > 515 ? 'grin' : 'stern', facing: -0.2, look: -0.5, headTilt: f > 470 ? 3 : 0, hands: h });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.4, DZ)); st.cInf = 3; st.flash = f < 440 ? 0.4 * (1 - (f - 435) / 5) : 0; break;
    }
    case 5: { // Omar asks Nibz (phone overlay docked right); megaphone lowered in his other hand
      st.cam = cam([-0.75, 1.5, 1.6], [-0.95, 1.22, -2.0], 46, [-0.75, 1.5, 1.4], [-0.95, 1.23, -2.0], 45.5);
      const mh = megaHeld(st.cam, 1 - smooth((f - 548) / 16), true);
      omar({ prop: 'phone', expr: f > 720 ? 'grin' : f > 640 ? 'smile' : 'neutral', facing: -0.1, look: 0.1, hands: [mh, handAt(0.08, 0.98)] }, true);
      st.focus = st.cam.pos.distanceTo(V(OX, 1.3, OZ)); st.cInf = f < 556 ? 3 : 3 + 10 * smooth((f - 556) / 12); st.flash = f < 551 ? 0.4 * (1 - (f - 546) / 5) : 0;
      if (f > 780) st.cInf = 13 - 10 * smooth((f - 780) / 10); break;
    }
    case 6: { // "H-E-B, nine A.M." — he holds the phone out toward Dana, megaphone up
      st.cam = cam([-0.2, 1.68, 4.6], [-0.25, 1.16, -2.3], 43.5, [-0.2, 1.66, 4.3], [-0.25, 1.17, -2.3], 43);
      const out = smooth((f - 803) / 12), ph = [lerp(0.08, -0.3, out), lerp(0.98, 1.08, out)];
      omar({ prop: 'phone', expr: 'grin', facing: -0.4, look: -0.6, hands: [megaHeld(st.cam, smooth((f - 801) / 14), true), handAt(ph[0], ph[1])] }, true);
      st.bell = null;
      const h = danaHold(st.cam, { forkUp: 1 });
      dana({ expr: f > 822 ? 'smile' : 'neutral', facing: -0.25, look: -0.7, hands: h });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.2, -2.25)); st.cInf = 2; break;
    }
    case 7: { // lowers the fork, lays it on the plate, both hands put the plate back on the shelf, closes the door
      st.cam = cam([0.35, 1.5, 1.35], [0.95, 1.08, -2.6], 46, [0.38, 1.48, 1.15], [0.95, 1.08, -2.6], 45.5);
      const c = st.cam, b = basis(c, DX, DZ);
      const held = wpt(c, D, -0.13, 0.96, 0.28), lifted = [held[0] + 0.15, 1.0, held[2] - 0.08], pre = [SHELF_SPOT[0] - 0.02, 0.96, -2.62];
      const kMove = smooth((f - 905) / 14), kIn = smooth((f - 919) / 16), kDown = smooth((f - 935) / 6);
      let plate = held; if (f >= 905) plate = L3(held, lifted, kMove); if (f >= 919) plate = L3(lifted, pre, kIn); if (f >= 935) plate = L3(pre, [SHELF_SPOT[0], 0.96, SHELF_SPOT[2]], kDown);
      if (f >= 941) plate = [SHELF_SPOT[0], lerp(0.96, SHELF_SPOT[1], smooth((f - 941) / 5)), SHELF_SPOT[2]];
      const yaw = lerp(b.th, b.th + 0.15, kIn);
      st.cake = [plate[0], plate[1], plate[2], yaw + CAKEYAW];
      // fork: raised → lowered (852-884) → laid on the plate's front rim (886-898)
      const low = smooth((f - 856) / 24), fpUp = wpt(c, D, lerp(0.25, 0.27, low), lerp(0.98, 0.86, low), 0.12);
      const rim = (p, y0 = 0) => { const dxr = -0.1, dz = 0.222; return [p[0] + Math.cos(yaw) * dxr + Math.sin(yaw) * dz, p[1] + 0.04 + y0, p[2] - Math.sin(yaw) * dxr + Math.cos(yaw) * dz]; };
      const kLay = smooth((f - 886) / 12);
      let forkHand;
      if (f < 886) { st.fork = [fpUp[0], fpUp[1], fpUp[2], b.th, 0, 0.6 * (1 - low) + 0.1 * low]; forkHand = handFor(c, D, fpUp); }
      else { const r = rim(plate), p = L3(fpUp, r, kLay); st.fork = [p[0], p[1], p[2], lerp(b.th, yaw, kLay), lerp(0, -Math.PI / 2, kLay), lerp(0.1, -Math.PI / 2, kLay)]; forkHand = handFor(c, D, kLay < 1 ? p : r); }
      const rimL = (p) => [p[0] - Math.cos(yaw) * (PR + 0.025), p[1] + 0.015, p[2] + Math.sin(yaw) * (PR + 0.025)], rimR = (p) => [p[0] + Math.cos(yaw) * (PR + 0.025), p[1] + 0.015, p[2] - Math.sin(yaw) * (PR + 0.025)];
      const under = (p) => [p[0] - Math.cos(yaw) * 0.04, p[1] - 0.005, p[2] + Math.sin(yaw) * 0.04];
      let hL = handFor(c, D, rimL(plate)), hR = forkHand;
      if (f >= 898 && f < 905) { const k = smooth((f - 898) / 6); const a0 = handFor(c, D, rim(plate)), a1 = handFor(c, D, rimR(plate)); hR = [lerp(a0[0], a1[0], k), lerp(a0[1], a1[1], k)]; }
      if (f >= 905) hR = handFor(c, D, rimR(plate));
      // let go of the plate, then the right hand takes the door edge and swings it shut
      const restL = handAt(-0.2, 0.84), restR = handAt(0.2, 0.84);
      if (f >= 948) { const k = smooth((f - 948) / 7); const a0 = handFor(c, D, rimL(SHELF_SPOT)); hL = [lerp(a0[0], restL[0], k), lerp(a0[1], restL[1], k)]; }
      st.door = doorAt(f, [[0, 1, OPEN, OPEN], [960, 978, OPEN, 0]]);
      if (f >= 948) { const e = doorEdge(st.door, 0.93), P = [e[0], 1.05, e[1]], g0 = doorEdge(OPEN, 0.93), grab = handFor(c, D, [g0[0], 1.05, g0[1]]);
        const a0 = handFor(c, D, rimR(SHELF_SPOT));
        if (f < 960) { const k = smooth((f - 948) / 11); hR = [lerp(a0[0], grab[0], k), lerp(a0[1], grab[1], k)]; }
        else if (f < 979) hR = handFor(c, D, P);
        else { const k = smooth((f - 979) / 5), a1 = handFor(c, D, P); hR = [lerp(a1[0], restR[0], k), lerp(a1[1], restR[1], k)]; } }
      dana({ expr: f > 955 ? 'grin' : f > 870 ? 'smile' : 'neutral', facing: 0.5, look: f > 950 ? 0.2 : 0.5, hands: [hL, hR] });
      st.focus = st.cam.pos.distanceTo(V(0.95, 1.1, -2.45)); st.cInf = 3; st.flash = f < 857 ? 0.4 * (1 - (f - 852) / 5) : 0; break;
    }
    case 8: { // "Negotiations resume tomorrow." — Omar sets the megaphone down; Dana glances back at the fridge
      st.cam = cam([-0.2, 1.7, 5.0], [-0.25, 1.15, -2.3], 44, [-0.2, 1.72, 5.4], [-0.25, 1.15, -2.3], 44);
      st.door = 0; st.cake = [SHELF_SPOT[0], SHELF_SPOT[1], SHELF_SPOT[2], 0];
      const down = smooth((f - 992) / 22), rel = smooth((f - 1016) / 8);
      let mh = megaUp(st.cam, 1 - down, true); st.bell = null;
      if (f >= 1016) { const a0 = handFor(st.cam, { ...O, flip: true }, MEGA_REST), r = handAt(-0.2, 0.95); mh = [lerp(a0[0], r[0], rel), lerp(a0[1], r[1], rel)]; st.mega = MEGA_REST; }
      omar({ prop: 'phone', expr: f > 1010 ? 'relief' : 'grin', facing: -0.3, look: -0.5, hands: [mh, handAt(0.1, 0.95)] }, true);
      const glance = f > 1012 && f < 1040;
      dana({ expr: glance ? 'nervous' : 'smile', facing: glance ? 0.6 : -0.2, look: glance ? 0.9 : -0.6, hands: [handAt(-0.18, 0.86), handAt(0.18, 0.86)] });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.2, -2.25)); st.cInf = 2; break;
    }
  }
  return st;
}
