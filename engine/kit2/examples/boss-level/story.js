// Twelve-Hour Shift: Boss Level — shot plan (30 fps). Cutting. Bree (new, nurse in teal scrubs) plays her shift like a retro
// video game: HOUR 9 → the vending machine (enemy) attacks with a candy bar that slides out onto the tray → CRITICAL HIT
// (her HP drops) → Fitnibz: Goal Presets → Cutting, Sort by Protein → David Bar (150 cal, 28 g protein) → she stocks a
// 4-pack in her locker → VENDING MACHINE DEFEATED → boss music: a patient's family walks up and sets a dozen donuts on the counter.
import { smooth, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { CTR, VEND, LOCK, LOCKX } from './world.js';
export const TOTAL = 844;
export const BREE = { jacket: '#2a9d8f', pants: '#2a9d8f', boots: '#f4f1ea', hat: 'pony', hair: '#c0582a', skin: '#a8714a', collar: '#f4f1ea' };
export const DAD = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#1a1a1a', skin: '#d9a07a', collar: '#ffffff', moustache: true };
export const MOM = { jacket: '#f2a02c', pants: '#2f3448', boots: '#7a3b1f', hat: 'pony', hair: '#3a1f14', skin: '#d9a07a', collar: '#fff1d6' };
export const KID = { jacket: '#e8483f', pants: '#2f6fb3', boots: '#f4f1ea', hat: 'hair', hair: '#3a1f14', skin: '#d9a07a', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 151 }, { id: 2, a: 152, b: 183 }, { id: 3, a: 184, b: 345 }, { id: 5, a: 346, b: 612 },
  { id: 6, a: 613, b: 656 }, { id: 7, a: 657, b: 714 }, { id: 8, a: 715, b: 843 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BX = -1.55, BZ = -0.55;          // Bree at the station (in front of the counter)
export const VX = -0.45, VZ = -0.75;          // Bree facing the vending machine
export const LX = LOCKX + 0.5, LZ = -1.5;     // Bree beside the open locker
export const CBX = -1.45, CBZ = -1.8;         // Bree behind the counter (boss shot)
export const DADX = -2.48, DADZ = -0.75, MOMX = -3.3, MOMZ = -0.4, KIDX = -2.95, KIDZ = -0.1;
export const CANDY_REST = [-0.12, 0.205, 0.5];  // on the tray ledge, vending-machine local coords
/** hand target (card units) so the hand, drawn on the card plane z = cz, sits over world point P as seen from the camera */
function planeHand(cam, cx, cz, px, py, pz, scale = 1) {
  const c = cam.pos, t = (cz - c.z) / (pz - c.z);
  const ix = c.x + (px - c.x) * t, iy = c.y + (py - c.y) * t;
  return handAt((ix - cx) / scale, iy / scale);
}
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'hosp', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, candy: null, david: null, dbox: null, vshake: 0, vdim: false };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const vendCam = () => still(V(0.05, 1.5, 3.4), V(0.05, 1.49, 3.15), V(0.1, 0.85, -1.6), 54);
  // candy bar: inside the machine until it slides out of the flap (286–292), then rests on the tray for the rest of the video
  const candyAt = () => { if (f < 286) return null; const k = smooth((f - 286) / 6); return [CANDY_REST[0], CANDY_REST[1], lerp(0.3, CANDY_REST[2], k)]; };
  switch (s.id) {
    case 1: { // Bree is a nurse on a cut, and her twelve-hour shift plays like a video game.
      st.cam = still(V(-1.95, 1.6, 3.3), V(-1.95, 1.58, 3.0), V(-2.05, 1.32, -1.2), 50);
      const hip = f > 40 ? handAt(0.3, 1.0) : rest[1];
      put('bree', BREE, BX, BZ, { expr: f > 122 ? 'grin' : 'smile', facing: -0.05, look: 0, hands: [rest[0], hip], headTilt: f > 122 && f < 140 ? 6 * Math.sin((f - 122) * 0.4) : 0 });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.3, BZ)); st.cInf = 1.2; st.flash = f >= 122 && f < 130 ? 0.5 * (1 - (f - 122) / 8) : 0; break;
    }
    case 2: { // Hour nine. (the clock at 4:00 — hour nine of a 7 AM shift; Bree glances up at it)
      st.cam = still(V(-1.85, 1.66, 2.7), V(-1.88, 1.67, 2.45), V(-1.95, 1.6, -2.4), 46);
      put('bree', BREE, BX, BZ, { expr: 'nervous', facing: -0.2, look: -0.5, headTilt: -8, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(-2.15, 1.95, -2.36)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 3: { // An enemy appears: the vending machine. It uses Candy Bar. Critical hit.
      st.cam = vendCam();
      const crit = f >= 313;
      st.vshake = f >= 268 && f < 286 ? 0.022 * Math.sin((f - 268) * Math.PI / 3) : 0; // 6-frame period
      st.candy = candyAt();
      const sway = crit ? 4 * Math.sin((f - 313) * 0.25) : 0;
      put('bree', BREE, VX, VZ, { expr: crit ? 'dazed' : f > 282 ? 'shock' : 'stern', facing: 0.35, look: 0.7, headTilt: sway, hands: crit ? [handAt(-0.22, 0.9), handAt(0.16, 1.3)] : [handAt(-0.25, 1.0), handAt(0.25, 1.0)] });
      st.kick = jolt(f, 313, 7); st.focus = st.cam.pos.distanceTo(V(0.1, 1.1, -1.4)); st.cInf = 1.0; st.flash = fin();
      st.tint = f >= 313 && f < 325 ? 0.5 * (1 - (f - 313) / 12) : 0; break;
    }
    case 5: { // Bree uses Fitnibz. Goal Presets, Cutting. Sort by protein. David Bar… (phone overlay 357–600)
      st.cam = still(V(0.6, 1.5, 2.6), V(0.58, 1.5, 2.45), V(-1.1, 1.2, -1.2), 52);
      st.candy = candyAt();
      put('bree', BREE, VX, VZ, { prop: 'phone', expr: f > 560 ? 'grin' : 'smile', facing: 0, look: 0.05 });
      st.focus = st.cam.pos.distanceTo(V(VX, 1.3, VZ)); st.flash = fin(0.3);
      st.cInf = f < 362 ? 1.5 : 1.5 + 12 * smooth((f - 362) / 12) * (1 - smooth((f - 576) / 12)); break;
    }
    case 6: { // She stocks her locker. (hand carries the David 4-pack onto the shelf of the open locker, lets go)
      st.cam = still(V(3.3, 1.5, 2.3), V(3.3, 1.49, 2.1), V(3.3, 1.2, -1.9), 50);
      const held = [LX - 0.4, 1.15, LZ - 0.06], shelf = [LOCKX + 0.06, LOCK.shelf + 0.06, LOCK.z0 + 0.24];
      const k = smooth((f - 619) / 20);
      const p = [lerp(held[0], shelf[0], k), lerp(held[1], shelf[1], k) + 0.08 * Math.sin(k * Math.PI), lerp(held[2], shelf[2], k)];
      st.david = [p[0], p[1], p[2], 0];
      const rel = smooth((f - 643) / 8);
      const onBox = planeHand(st.cam, LX, LZ, p[0] + 0.02, p[1] - 0.04, p[2]);
      const h0 = [lerp(onBox[0], rest[0][0], rel), lerp(onBox[1], rest[0][1], rel)];
      put('bree', BREE, LX, LZ, { overHead: true, expr: f > 640 ? 'grin' : 'smile', facing: -0.35, look: -0.7, hands: [h0, rest[1]] });
      st.focus = st.cam.pos.distanceTo(V(LX - 0.2, 1.25, LZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 7: { // Vending machine defeated. (lights go grey; Bree throws both arms up)
      st.cam = vendCam(); st.candy = candyAt(); st.vdim = f >= 682;
      const up = smooth((f - 680) / 6);
      put('bree', BREE, VX, VZ, { expr: f > 680 ? 'grin' : 'smile', facing: 0.2, look: 0.4, hands: [[lerp(rest[0][0], handAt(-0.32, 1.85)[0], up), lerp(rest[0][1], handAt(-0.32, 1.85)[1], up)], [lerp(rest[1][0], handAt(0.32, 1.85)[0], up), lerp(rest[1][1], handAt(0.32, 1.85)[1], up)]] });
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.1, -1.4)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 8: { // Then the boss music starts. A patient's family brought donuts. (family walks in, dad sets the box on the counter)
      st.cam = camKeys([{ f: 715, pos: V(-2.4, 1.6, 4.7), look: V(-2.4, 1.22, -1.0), fov: 52 }, { f: 843, pos: V(-2.35, 1.57, 4.3), look: V(-2.35, 1.2, -1.0), fov: 52 }], f, 0);
      const walk = (x0, x1, a, b) => lerp(x0, x1, smooth((f - a) / (b - a)));
      const moving = (a, b) => f > a + 1 && f < b - 1;
      const dx = walk(-4.9, DADX, 722, 778), mx = walk(-5.6, MOMX, 726, 782), kx = walk(-5.4, KIDX, 730, 784);
      // donut box: carried in front of dad until 786, then set on the counter by 802 and left there
      const carry = [dx, 0.98, DADZ + 0.1], onCtr = [-1.9, CTR.top + 0.05, -1.22];
      const k = smooth((f - 786) / 16), bob = moving(722, 778) ? 0.012 * Math.sin(f * 0.9) : 0;
      const b = [lerp(carry[0], onCtr[0], k), lerp(carry[1], onCtr[1], k) + 0.06 * Math.sin(k * Math.PI) + bob, lerp(carry[2], onCtr[2], k)];
      st.dbox = b;
      const rel = smooth((f - 806) / 8);
      const hL = planeHand(st.cam, dx, DADZ, b[0] - 0.31, b[1] - 0.02, b[2]), hR = planeHand(st.cam, dx, DADZ, b[0] + 0.31 - 0.26 * k, b[1] - 0.03, b[2]);
      st.dboxFront = f >= 786 && f < 816;
      const dh = [[lerp(hL[0], rest[0][0], rel), lerp(hL[1], rest[0][1], rel)], [lerp(hR[0], rest[1][0], rel), lerp(hR[1], rest[1][1], rel)]];
      const boss = f >= 731;
      put('bree', BREE, CBX, CBZ, { expr: f > 790 ? 'shock' : boss ? 'nervous' : 'smile', facing: -0.25, look: -0.5, hands: [handAt(-0.25, 1.1), handAt(0.25, 1.1)] });
      put('mom', MOM, mx, MOMZ, { mode: moving(726, 782) ? 'march' : 'stand', phase: f / 7, expr: 'grin', facing: 0.3, look: 0.5, hands: f > 792 ? [handAt(-0.2, 0.86), handAt(0.3, 1.5 + 0.06 * Math.sin(f * 0.5))] : rest });
      put('kid', KID, kx, KIDZ, { mode: moving(730, 784) ? 'march' : 'stand', phase: f / 6, expr: 'grin', facing: 0.3, look: 0.5, hands: rest }, { scale: 0.66 });
      put('dad', DAD, dx, DADZ, { mode: moving(722, 778) ? 'march' : 'stand', phase: f / 7, expr: 'grin', facing: 0.25, look: 0.5, hands: dh });
      st.focus = st.cam.pos.distanceTo(V(-2.3, 1.2, -1.0)); st.cInf = 0.8; st.flash = fin();
      st.tint = boss && f < 781 ? 0.22 * (0.5 + 0.5 * Math.sin((f - 731) * Math.PI / 8)) : 0; break;
    }
  }
  return st;
}
