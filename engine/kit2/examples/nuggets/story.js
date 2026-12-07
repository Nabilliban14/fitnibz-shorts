// Nugget Night — shot plan (30 fps). Home (night) at x 0, frozen aisle at x 100.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
export const TOTAL = 955;
const BILAL = { jacket: '#2f6fb3', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#1f1612', skin: '#b07850', collar: '#ffffff' };
const PAL1 = { jacket: '#e8833a', pants: '#3b3f52', boots: '#3b2a24', hat: 'cap', cap: '#e8483f', hair: '#3a2418', skin: '#f1c9a5' };
const PAL2 = { jacket: '#c39be0', pants: '#2b2e36', boots: '#f4f1ea', hat: 'pony', hair: '#c9853a', skin: '#f1c9a5' };
const A = 100, T = 0.77, SEATZ = -0.62, SEAT = 0.51;
export const BX = A + 0.05, BZ = -1.55;
export const SHOTS = [
  { id: 1, a: 0, b: 169 }, { id: 2, a: 170, b: 205, set: 'aisle' }, { id: 3, a: 206, b: 375, set: 'aisle' }, { id: 4, a: 376, b: 467, set: 'aisle' },
  { id: 5, a: 468, b: 745, set: 'aisle' }, { id: 6, a: 746, b: 808 }, { id: 7, a: 809, b: 954 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, boxB: null, boxH: null, plate: null };
  const sit = (id, o, seed, op, x, z = SEATZ) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed, blink: blinkAt(f, seed % 5), ...op } });
  const stand = (op, x = BX, z = BZ) => st.actors.push({ id: 'bilal', o: BILAL, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 6, blink: blinkAt(f, 1), ...op } });
  const rest = [handAt(-0.12, 0.8), handAt(0.12, 0.8)];
  const cam = (a, b, p0, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p0.clone(), look: l.clone(), fov }], f, 0);
  const wide = () => cam(s.a, s.b, V(0.05, 1.55, 3.2), V(0, 1.02, -0.7), 48);
  const eat = (seedF) => { const k = biteK(f, seedF, 6, 6, 7); return { prop: 'nug1', expr: k > 0.6 ? 'shock' : chewing(f, seedF) ? 'grin' : 'smile', hands: [handAt(-0.12, 0.8), handAt(0.15 - 0.11 * k, 0.9 + 0.17 * k)], overHead: k > 0.05 }; };
  switch (s.id) {
    case 1: // the group chat demands nuggets
      st.cam = cam(0, 169, V(0.15, 1.5, 2.6), V(0.0, 1.0, -0.5), 46);
      sit('bilal', BILAL, 6, { prop: 'phone', expr: f > 131 ? 'shock' : 'smile', facing: 0, look: 0.1 }, 0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 4; st.kick = jolt(f, 132, 5); break;
    case 2: // Bilal eats halal
      st.cam = cam(170, 205, V(A + 0.0, 1.5, 1.6), V(A + 0.05, 1.12, -1.8), 48);
      stand({ expr: 'smile', facing: 0, look: 0.2, hands: [handAt(-0.12, 0.85), handAt(0.12, 0.85)] });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.2, BZ)); st.cInf = 3; st.flash = f < 176 ? 0.6 * (1 - (f - 170) / 6) : 0; break;
    case 3: // twelve kinds; not one says halal
      st.cam = cam(206, 375, V(A + 0.0, 1.5, 2.2), V(A + 0.0, 1.15, -2.4), 54);
      stand({ expr: f > 334 ? 'nervous' : 'neutral', facing: f % 60 < 30 ? -0.6 : 0.6, look: f % 60 < 30 ? -0.7 : 0.7, hands: [handAt(-0.12, 0.85), handAt(0.12, 0.85)] }, A - 0.35, -1.45);
      st.focus = st.cam.pos.distanceTo(V(A, 1.2, -2.0)); st.cInf = 3; break;
    case 4: { // reads every box like a scholar
      st.cam = cam(376, 467, V(A + 0.1, 1.45, 1.45), V(A + 0.05, 1.18, -1.8), 48);
      st.boxB = { p: [BX - 0.2, 1.18, BZ + 0.1], rz: 0.1 };
      stand({ prop: 'magnifier', expr: 'stern', facing: -0.4, look: -0.6, hands: [handAt(-0.2, 1.12), handAt(0.02 + 0.03 * Math.sin(f * 0.15), 1.17 + 0.03 * Math.sin(f * 0.11))], overHead: true });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.2, BZ)); st.cInf = 4; break;
    }
    case 5: // the phone
      st.cam = cam(468, 745, V(A + 0.05, 1.5, 1.35), V(A + 0.05, 1.15, -1.8), 48);
      stand({ prop: 'phone', expr: f > 700 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.2, BZ)); st.cInf = f < 481 ? 4 : 4 + 12 * smooth((f - 481) / 12);
      st.flash = f < 474 ? 1 - (f - 468) / 6 : 0; if (f > 733) st.cInf = 16 - 12 * smooth((f - 733) / 10); break;
    case 6: // game night is saved
      st.cam = wide(); st.plate = { p: [0, T, -0.05] }; st.boxH = { p: [0.42, T + 0.1, -0.18], rx: -0.0 };
      sit('p1', PAL1, 11, { facing: 0.4, look: 0.4, ...eat([770]) }, -0.55); sit('p2', PAL2, 17, { facing: -0.4, look: -0.4, ...eat([780]) }, 0.55);
      sit('bilal', BILAL, 6, { expr: 'grin', facing: 0, look: 0, hands: rest }, 0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 3; st.flash = f < 752 ? 0.6 * (1 - (f - 746) / 6) : 0; break;
    case 7: { // his friends aren't even Muslim; where does he get these
      st.cam = wide(); st.plate = { p: [0, T, -0.05] };
      const up = smooth((f - 896) / 10);
      st.boxH = f < 896 ? { p: [0.42, T + 0.1, -0.18] } : { p: [0.17, 1.0 + 0.18 * up, -0.48] };
      sit('p1', PAL1, 11, { facing: 0.4, look: 0.4, ...eat([818, 846]), ...(f > 870 ? { prop: null, expr: 'grin', hands: [handAt(-0.12, 0.8), handAt(0.2, 0.95)] } : {}) }, -0.55);
      sit('p2', PAL2, 17, { facing: -0.4, look: -0.4, ...eat([826]), ...(f > 870 ? { prop: null, expr: 'grin', hands: [handAt(-0.2, 0.95), handAt(0.12, 0.8)] } : {}) }, 0.55);
      sit('bilal', BILAL, 6, { expr: f > 900 ? 'grin' : 'smile', facing: 0, look: 0, hands: [handAt(-0.12, 0.8), f < 896 ? handAt(0.12, 0.8) : handAt(0.17, 1.0 + 0.18 * up)], overHead: up > 0.3 }, 0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 3; break;
    }
  }
  return st;
}
