// Kev Brought His Own Candy — shot plan (30 fps). Living room at night; Kev + two friends on the couch.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, lerp } from './kit.js';
export const TOTAL = 760;
const KEV = { jacket: '#e8833a', pants: '#2f3448', boots: '#3b2a24', hat: 'cap', cap: '#2a9d8f', hair: '#3a2418', skin: '#d9a37a', collar: '#fff1d6' };
const F1 = { jacket: '#4f8fd6', pants: '#3b3f5a', boots: '#f4f1ea', hat: 'hair', hair: '#1a1a1a', skin: '#8d5a3b', collar: '#ffffff' };
const F2 = { jacket: '#c39be0', pants: '#2f3448', boots: '#e8483f', hat: 'pony', hair: '#f2c14e', skin: '#f1c9a5', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 83 }, { id: 2, a: 84, b: 211 }, { id: 3, a: 212, b: 292 }, { id: 4, a: 293, b: 583 },
  { id: 5, a: 584, b: 633 }, { id: 6, a: 634, b: 712 }, { id: 7, a: 713, b: 759 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SZ = -1.95, SEAT = 0.51, KXp = 0.0, F1X = -0.68, F2X = 0.68;
export const F1B = [150, 176], F2B = [654, 680, 722, 744], F1B2 = [664, 690, 730];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const sit = (id, o, x, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z: SZ, op: { mode: 'sit', seat: SEAT, seed: id.length * 2 + 1, blink: blinkAt(f, id.length), ...op } });
  const rest = [handAt(-0.14, 0.62), handAt(0.14, 0.62)];
  const eat = (id, o, x, bites, prop, extra = {}) => { const k = biteK(f, bites, 5, 4, 5), op = { mode: 'sit', seat: SEAT, seed: id.length * 2 + 1, prop };
    sit(id, o, x, { prop, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', hands: [rest[0], biteHand(o, op, k, [0.16, 0.72], prop)], ...extra }); };
  const wide = (z0, z1, fov = 41) => camKeys([{ f: s.a, pos: V(0.0, 1.3, z0), look: V(0.0, 1.02, -2.2), fov }, { f: s.b, pos: V(0.0, 1.3, z1), look: V(0.0, 1.03, -2.2), fov: fov - 1 }], f, 0);
  const kevHold = (dx, dy) => [KXp + dx, dy, SZ + 0.12];
  switch (s.id) {
    case 1: // Kev is keto; movie night
      st.cam = wide(3.3, 3.0);
      sit('kev', KEV, KXp, { expr: 'smile', facing: 0, look: 0, hands: rest });
      sit('f1', F1, F1X, { expr: 'grin', facing: 0.3, look: 0.3, hands: rest }); sit('f2', F2, F2X, { expr: 'grin', facing: -0.3, look: -0.3, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 3; break;
    case 2: // the snack: Milk Duds; 22 g net carbs
      st.cam = wide(3.3, 3.1);
      st.duds = [F1X + 0.2, 0.74, SZ + 0.12];
      eat('f1', F1, F1X, F1B, 'dud', { facing: 0.2, look: 0.3 });
      st.actors[st.actors.length - 1].op.hands[0] = handAt(0.2, 0.68);
      sit('kev', KEV, KXp, { expr: f > 140 ? 'nervous' : 'neutral', facing: -0.6, look: -0.7, hands: rest });
      sit('f2', F2, F2X, { expr: 'smile', facing: -0.3, look: -0.4, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(-0.4, 0.9, SZ)); st.cInf = 4; st.flash = f < 89 ? 0.4 * (1 - (f - 84) / 5) : 0; break;
    case 3: // Kev's limit for the whole day: about twenty
      st.cam = camKeys([{ f: 212, pos: V(0.0, 1.25, 1.7), look: V(0.0, 0.92, -2.2), fov: 48 }, { f: 292, pos: V(0.0, 1.25, 1.55), look: V(0.0, 0.96, -2.2), fov: 47 }], f, 0);
      sit('kev', KEV, KXp, { expr: f > 262 ? 'pained' : 'nervous', facing: 0, look: 0, hands: [handAt(-0.12, 0.7), handAt(0.12, 0.7)] });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 4; st.kick = jolt(f, 268, 5); break;
    case 4: // asks Nibz
      st.cam = camKeys([{ f: 293, pos: V(0.0, 1.25, 1.8), look: V(0.0, 0.95, -2.2), fov: 48 }, { f: 583, pos: V(0.0, 1.24, 1.6), look: V(0.0, 0.96, -2.2), fov: 47 }], s.a, 0);
      sit('kev', KEV, KXp, { prop: 'phone', expr: f > 520 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = f < 305 ? 4 : 4 + 12 * smooth((f - 305) / 12); st.flash = f < 299 ? 1 - (f - 293) / 6 : 0;
      if (f > 571) st.cInf = 16 - 12 * smooth((f - 571) / 10); break;
    case 5: { // brings his own box
      st.cam = wide(3.0, 2.8);
      const up = smooth((f - 590) / 10);
      st.car = kevHold(0.18, 0.72 + 0.35 * up);
      sit('kev', KEV, KXp, { expr: 'grin', facing: 0, look: 0, hands: [rest[0], handAt(0.18, 0.72 + 0.35 * up)] });
      sit('f1', F1, F1X, { expr: f > 605 ? 'shock' : 'neutral', facing: 0.5, look: 0.6, hands: rest }); sit('f2', F2, F2X, { expr: f > 605 ? 'shock' : 'neutral', facing: -0.5, look: -0.6, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 3; st.flash = f < 589 ? 0.4 * (1 - (f - 584) / 5) : 0; break;
    }
    case 6: { // ten minutes in: the box is empty
      st.cam = wide(3.0, 2.8);
      const shake = f > 678 ? 0.03 * Math.sin((f - 678) * 1.05) : 0;
      st.car = kevHold(0.18 + shake, 1.0); st.carRot = f > 678 ? Math.PI * 0.9 : 0;
      sit('kev', KEV, KXp, { expr: f > 690 ? 'shock' : 'smile', facing: 0, look: 0.2, hands: [rest[0], handAt(0.18 + shake, 1.0)] });
      eat('f1', F1, F1X, F1B2, 'caramel', { facing: 0.2, look: 0.2 }); eat('f2', F2, F2X, F2B.slice(0, 2), 'caramel', { facing: -0.2, look: -0.2 });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 3; st.kick = jolt(f, 692, 5); break;
    }
    case 7: // and it wasn't Kev
      st.cam = camKeys([{ f: 713, pos: V(0.0, 1.28, 3.2), look: V(0.0, 1.0, -2.2), fov: 41 }, { f: 759, pos: V(0.0, 1.28, 3.05), look: V(0.0, 1.0, -2.2), fov: 40 }], f, 0);
      st.car = kevHold(0.18, 0.72); st.carRot = Math.PI * 0.5;
      sit('kev', KEV, KXp, { expr: 'stern', facing: 0, look: f < 735 ? -0.8 : 0.8, hands: [rest[0], handAt(0.18, 0.72)] });
      eat('f1', F1, F1X, [F1B2[2]], 'caramel', { facing: 0.4, look: 0.3 }); eat('f2', F2, F2X, F2B.slice(2), 'caramel', { facing: -0.4, look: -0.3 });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 4; st.flash = f < 718 ? 0.4 * (1 - (f - 713) / 5) : 0; break;
  }
  return st;
}
