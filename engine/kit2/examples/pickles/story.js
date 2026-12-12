// He Heard Kosher and Bought Pickles — shot plan (30 fps). Eli's apartment at night (home set). Eli + Noa (new leads),
// Noa's mom and dad at dinner. Six kosher-dill jars on the table; Fitnibz Tags → Dietary → Kosher, then the barcode scanner.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
import { JARX, JARZ } from './world.js';
export const TOTAL = 853;
const ELI = { jacket: '#e0a43a', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#2a1a12', skin: '#d9a77c', collar: '#ffffff', buttons: '#7a5a1a' };
const NOA = { jacket: '#b23a5a', pants: '#2f3448', boots: '#f4f1ea', hat: 'pony', hair: '#7a3b1f', skin: '#f1c9a5', collar: '#f4f1ea' };
const MOM = { jacket: '#6a5acd', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#5a3b22', skin: '#efc39a', collar: '#f4f1ea', glasses: true };
const DAD = { jacket: '#3b4a6b', pants: '#2f3448', boots: '#2a1a12', hat: 'hair', hair: '#b8b8b8', skin: '#e8b893', collar: '#f4f1ea', glasses: true, moustache: '#9a9a9a', build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 150 },    // Noa: her parents keep kosher; Eli's on dessert
  { id: 2, a: 151, b: 267 },  // six jars of dill pickles
  { id: 3, a: 268, b: 325 },  // Noa stares at the pickles
  { id: 4, a: 326, b: 369 },  // then at Eli
  { id: 5, a: 370, b: 511 },  // opens Fitnibz: Tags, Dietary, Kosher
  { id: 6, a: 512, b: 732 },  // scans the cookies in his pantry → Lenny & Larry's, Kosher, Meets every filter
  { id: 7, a: 733, b: 780 },  // dinner goes great
  { id: 8, a: 781, b: 852 },  // her dad eats the pickles first
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const SEATZ = -0.62, SEAT = 0.51, FZ = 0.95;
export const EX = 0.45, NX = -0.45, DADX = 0.55, MOMX = 0.0, NOAX = -0.55, ELISTAND = [1.38, -0.05];
const still = (s, f, p0, l0, fov, p1, l1, fov1) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1 || p0, look: l1 || l0, fov: fov1 ?? fov }], f, 0);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', actors: [], cInf: 3, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, jars: s.id >= 7 ? 'dinner' : s.id >= 2 && s.id <= 5 ? 'row' : 'none' };
  const put = (id, o, x, z, op, seed) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed, blink: blinkAt(f, seed % 7), ...op } });
  const eli = (op, x = EX, z = FZ) => put('eli', ELI, x, z, op, 11);
  const noa = (op, x = NX, z = FZ) => put('noa', NOA, x, z, op, 4);
  const sit = (id, o, x, op, seed) => st.actors.push({ id, o, view: 'front', x, y: 0, z: SEATZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed, blink: blinkAt(f, seed % 7), ...op } });
  const crossed = [handAt(0.1, 1.12), handAt(-0.1, 1.12)];
  const two = (s, z0, z1) => still(s, f, V(0, 1.55, z0), V(0, 1.12, 0.4), 46, V(0, 1.54, z1), V(0, 1.13, 0.4), 45);
  switch (s.id) {
    case 1: { // Noa tells Eli; "he's in charge of dessert" → she points at him
      st.cam = two(s, 5.0, 4.5);
      const point = f >= 118;
      noa({ expr: point ? 'grin' : 'smile', facing: 0.6, look: 0.8, hands: [handAt(-0.15, 0.95), point ? handAt(0.42, 1.3 + 0.02 * Math.sin(f * 0.3)) : handAt(0.18 + 0.04 * Math.sin(f * 0.15), 1.05)] });
      eli({ expr: f < 118 ? 'smile' : f < 128 ? 'shock' : 'grin', facing: -0.6, look: -0.8, hands: [handAt(-0.14, 0.95), f >= 128 ? handAt(-0.02, 1.3) : handAt(0.14, 0.95)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.4, FZ)); st.cInf = 3; break;
    }
    case 2: { // six jars of dill pickles; Eli presents them (no placing — they're already bought)
      st.cam = still(s, f, V(0.33, 1.5, 4.7), V(0.33, 1.02, 0.0), 46, V(0.33, 1.49, 4.45), V(0.33, 1.02, 0.0), 45);
      const ta = f >= 200;
      eli({ expr: ta ? 'grin' : 'smile', facing: -0.7, look: -0.7, hands: [ta ? handAt(-0.38, 1.18 + 0.03 * Math.sin(f * 0.25)) : handAt(-0.14, 0.95), handAt(0.2, 1.0)] }, 0.98, 0.42);
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.0, JARZ)); st.cInf = 2; st.flash = f < 156 ? 0.35 * (1 - (f - 151) / 5) : 0; break;
    }
    case 3: { // Noa stares at the pickles (arms crossed, flat face, eyes on the jars)
      st.cam = still(s, f, V(-0.2, 1.5, 4.15), V(-0.2, 1.08, 0.3), 46, V(-0.2, 1.49, 4.0), V(-0.2, 1.09, 0.3), 45);
      noa({ expr: 'neutral', facing: 0.5, look: 0.9, hands: crossed, headTilt: 3 * smooth((f - 290) / 12) }, -0.6, FZ);
      st.focus = st.cam.pos.distanceTo(V(-0.75, 1.5, FZ)); st.cInf = 4; break;
    }
    case 4: { // then at Eli
      st.cam = two(s, 4.7, 4.5);
      noa({ expr: 'stern', facing: 0.8, look: 1.0, hands: crossed });
      eli({ expr: 'nervous', facing: -0.5, look: -0.7, hands: [handAt(-0.16, 0.95), handAt(0.2, 1.75)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.4, FZ)); st.cInf = 3; st.kick = jolt(f, 344, 5); break;
    }
    case 5: { // Eli opens Fitnibz at the table; Noa watches
      st.cam = two(s, 4.6, 4.3);
      eli({ prop: 'phone', expr: f > 487 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0.45, FZ);
      noa({ expr: f > 490 ? 'smile' : 'neutral', facing: 0.6, look: 0.8, hands: crossed }, -0.5, FZ - 0.1);
      st.focus = st.cam.pos.distanceTo(V(0, 1.4, FZ)); st.cInf = f < 382 ? 3 : 3 + 12 * smooth((f - 382) / 12); break;
    }
    case 6: { // at the kitchen counter ("his pantry"): scan the cookie box
      st.cam = still(s, f, V(-2.05, 1.55, 1.2), V(-2.1, 1.15, -3.0), 46, V(-2.05, 1.54, 0.9), V(-2.1, 1.16, -3.0), 45);
      eli({ prop: 'phone', expr: f > 690 ? 'grin' : 'smile', facing: f > 722 ? 0 : -0.3, look: f > 722 ? 0.2 : -0.4 }, -1.75, -2.35);
      st.focus = st.cam.pos.distanceTo(V(-1.9, 1.3, -2.5)); st.cInf = f < 718 ? 15 : 15 - 12 * smooth((f - 718) / 10); st.flash = f < 517 ? 0.3 * (1 - (f - 512) / 5) : 0; break;
    }
    case 7: { // dinner goes great: everyone at the table, Mom tries a cookie
      st.cam = still(s, f, V(0.4, 1.6, 5.6), V(0.4, 1.0, -0.4), 46, V(0.4, 1.58, 5.3), V(0.4, 1.0, -0.4), 45);
      const bites = [752], k = biteK(f, bites, 5, 5, 6), rest = [-0.2, 0.92];
      const mop = { mode: 'sit', seat: SEAT, seed: 21, facing: 0, prop: 'qcookie', propAng: EAT_ANG };
      sit('mom', MOM, MOMX, { prop: 'qcookie', propAng: EAT_ANG, overHead: true, facing: 0, look: 0.1, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', hands: [handAt(0.16, 0.86), biteHand(MOM, mop, k, rest, 'qcookie', EAT_ANG)] }, 21);
      sit('noa', NOA, NOAX, { expr: 'grin', facing: 0.5, look: 0.6, hands: [handAt(-0.16, 0.86), handAt(0.16, 0.86)] }, 4);
      sit('dad', DAD, DADX, { expr: 'smile', facing: -0.4, look: -0.5, hands: [handAt(-0.16, 0.86), handAt(0.16, 0.86)] }, 17);
      eli({ expr: 'grin', facing: -0.6, look: -0.6, hands: [handAt(-0.16, 0.95), handAt(0.2, 1.0)] }, ELISTAND[0], ELISTAND[1]);
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.1, -0.5)); st.cInf = 2; st.flash = f < 738 ? 0.35 * (1 - (f - 733) / 5) : 0; break;
    }
    case 8: { // Dad eats the pickles first: open jar by his plate, two bites
      st.cam = still(s, f, V(0.32, 1.45, 2.75), V(0.32, 1.02, -0.6), 46, V(0.32, 1.44, 2.55), V(0.32, 1.03, -0.6), 45);
      const bites = [806, 828], k = biteK(f, bites), rest = [0.2, 0.9];
      const dop = { mode: 'sit', seat: SEAT, seed: 17, facing: 0, prop: 'pickle', propAng: 0 };
      sit('dad', DAD, DADX, { prop: 'pickle', propAng: 0, overHead: true, facing: 0, look: 0.1, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', hands: [handAt(-0.16, 0.86), biteHand(DAD, dop, k, rest, 'pickle', 0)] }, 17);
      sit('mom', MOM, MOMX, { expr: f > 836 ? 'grin' : 'smile', facing: 0.6, look: 0.8, hands: [handAt(-0.16, 0.86), handAt(0.16, 0.86)] }, 21);
      st.focus = st.cam.pos.distanceTo(V(DADX, 1.2, SEATZ)); st.cInf = 4; break;
    }
  }
  return st;
}
