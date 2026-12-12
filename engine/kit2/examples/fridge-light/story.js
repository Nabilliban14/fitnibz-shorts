// The Freezer Light Tells All — shot plan (30 fps). Night kitchen (home set): top-freezer at x 0.9..1.8 (face z -2.65),
// the freezer light (bulb card) lives on the compartment floor; dining table at x 0, chairs at z -0.62; microwave on the counter.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
import { FLOOR } from './world.js';
export const TOTAL = 944;
const DANA = { jacket: '#7f8fd6', pants: '#5a6ab0', boots: '#f4f1ea', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', buttons: true };
export const BULB = [1.4, FLOOR, -2.5], MIC = [0.25, 0.93, -3.05];
const SEAT = 0.51, SEATZ = -0.62, OPEN = 1.9, GLOW = '#fff1d6';
export const SHOTS = [
  { id: 1, a: 0, b: 72 }, { id: 2, a: 73, b: 165 }, { id: 3, a: 166, b: 271 }, { id: 4, a: 272, b: 371 }, { id: 5, a: 372, b: 431 },
  { id: 6, a: 432, b: 510 }, { id: 7, a: 511, b: 805 }, { id: 8, a: 806, b: 882 }, { id: 9, a: 883, b: 943 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, door: OPEN };
  const cam = (p0, p1, l0, l1, fov = 46, fov1 = fov) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1 || l0, fov: fov1 }], f, 0);
  const cut = (n = 5, a = 0.4) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  const dana = (op, x, z, extra = {}) => { const a = { id: 'dana', o: DANA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 3, blink: blinkAt(f, 1), ...op }, ...extra }; st.actors.push(a); return a; };
  const bulb = (op, scale = 0.21) => st.actors.push({ id: 'bulb', view: 'bulb', o: {}, x: BULB[0], y: BULB[1], z: BULB[2], scale, blob: 0, tint: '#ffffff', op: { blink: blinkAt(f, 4), ...op } });
  const mic = (op) => st.actors.push({ id: 'mic', view: 'micro', o: {}, x: MIC[0], y: MIC[1], z: MIC[2], scale: 0.49, blob: 0, tint: '#e6e2f0', op: { blink: blinkAt(f, 5), ...op } });
  // world position of a front card's hand (dx, dy metres) — card faces the camera on yaw
  const handWorld = (x, z, dx, dy, toCam = 0.05) => { const th = Math.atan2(st.cam.pos.x - x, st.cam.pos.z - z), rx = Math.cos(th), rz = -Math.sin(th), fx = Math.sin(th), fz = Math.cos(th);
    return [x + rx * dx + fx * toCam, dy, z + rz * dx + fz * toCam]; };
  switch (s.id) {
    case 1: // The freezer light has seen things. (interview)
      st.cam = cam(V(1.38, 1.62, -1.4), V(1.38, 1.615, -1.5), V(1.38, 1.535, -2.6), null, 40, 39.5);
      bulb({ expr: 'tired', look: f > 36 ? -0.6 : 0 });
      st.focus = st.cam.pos.distanceTo(V(...BULB)); st.cInf = 3; break;
    case 2: { // Every night at two A.M., the door opens. (POV from inside the freezer)
      st.cam = cam(V(1.35, 1.66, -2.54), V(1.35, 1.66, -2.54), V(1.3, 1.25, 0.0), V(1.3, 1.27, 0.0), 58, 56);
      st.doorZ = 0.2; st.cav = true;
      st.door = OPEN * easeOut((f - 127) / 14);
      dana({ expr: f > 145 ? 'grin' : 'neutral', facing: 0, look: 0, prop: 'spoon', hands: [handAt(-0.15, 0.95), handAt(0.2, f > 140 ? 1.25 : 1.05)] }, 1.3, -1.05, { tint: GLOW });
      st.focus = st.cam.pos.distanceTo(V(1.3, 1.5, -1.05)); st.cInf = 3; st.kick = jolt(f, 141, 5); break;
    }
    case 3: { // Dana is cutting. Dana is also holding a spoon.
      st.cam = cam(V(1.25, 1.52, 0.35), V(1.22, 1.51, 0.2), V(0.85, 1.15, -2.2), null, 46, 45.5);
      const up = smooth((f - 212) / 10);
      dana({ expr: f > 214 ? 'grin' : 'smile', facing: 0.35, look: f > 240 ? 0.5 : 0, prop: 'spoon', hands: [handAt(-0.16, 0.92), handAt(0.2 + 0.06 * up, 1.0 + 0.36 * up)] }, 0.62, -2.05, { tint: '#ead9ee' });
      bulb({ expr: f > 214 ? 'shock' : 'tired', look: -0.8 });
      st.focus = st.cam.pos.distanceTo(V(0.62, 1.2, -2.05)); st.cInf = 2; st.flash = cut(); st.kick = jolt(f, 214, 5); break;
    }
    case 4: case 5: { // Monday / Tuesday at the table: bowl of cookie dough, pint(s) beside it
      const mon = s.id === 4;
      st.cam = mon ? cam(V(0.05, 1.42, 2.35), V(0.05, 1.41, 2.1), V(0.08, 1.0, -0.45), null, 44, 43.5)
                   : cam(V(0.95, 1.38, 1.95), V(0.9, 1.37, 1.8), V(0.12, 1.0, -0.5), null, 43, 42.5);
      st.door = 0; st.bowl = true; st.tPints = mon ? 1 : 3;
      const bites = mon ? [300, 324, 348] : [384, 404], k = biteK(f, bites), rest = [0.13, 0.86];
      const op = { mode: 'sit', seat: SEAT, seed: 3, facing: 0, prop: 'spoon', propAng: EAT_ANG };
      dana({ ...op, overHead: true, look: 0.1, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'grin' : 'smile', hands: [handAt(-0.15, 0.84), biteHand(DANA, op, k, rest, 'spoon', EAT_ANG)] }, 0, SEATZ, { blob: 0.4 });
      st.focus = st.cam.pos.distanceTo(V(0.05, 1.0, -0.5)); st.cInf = 3; st.flash = cut(6, 0.55); break;
    }
    case 6: { // Wednesday: no bowl — straight from the pint at the open freezer
      st.cam = cam(V(1.2, 1.5, 0.3), V(1.18, 1.49, 0.15), V(0.85, 1.2, -2.3), null, 46, 45.5);
      const X = 0.72, Z = -1.95, bites = [452, 474, 494], k = biteK(f, bites, 5, 4, 6), rest = [0.17, 1.02];
      const op = { mode: 'stand', seed: 3, facing: 0, prop: 'spoon', propAng: EAT_ANG };
      dana({ ...op, overHead: true, look: 0.1, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'grin' : 'smile', hands: [handAt(-0.16, 1.02), biteHand(DANA, op, k, rest, 'spoon', EAT_ANG)] }, X, Z, { tint: '#ead9ee' });
      st.held = handWorld(X, Z, -0.16, 0.95);
      bulb({ expr: 'shock', look: -0.9 });
      st.focus = st.cam.pos.distanceTo(V(X, 1.3, Z)); st.cInf = 3; st.flash = cut(6, 0.55); break;
    }
    case 7: // So Dana opens Fitnibz … Halo Top chocolate … (phone at the table)
      st.cam = cam(V(0.05, 1.5, 2.4), V(0.05, 1.48, 1.95), V(0, 1.02, -0.6), null, 46, 45);
      st.door = 0;
      dana({ mode: 'sit', seat: SEAT, prop: 'phone', expr: f > 700 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0, SEATZ, { blob: 0.4 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = f < 524 ? 3 : 3 + 12 * smooth((f - 524) / 12);
      if (f > 790) st.cInf = 15 - 12 * smooth((f - 790) / 10);
      st.flash = cut(); break;
    case 8: // The freezer light finally gets some sleep.
      st.cam = cam(V(1.38, 1.62, -1.4), V(1.38, 1.615, -1.55), V(1.38, 1.535, -2.6), null, 40, 39);
      st.noDough = true; st.lite = true; st.dim = true;
      bulb({ expr: 'sleep' });
      st.focus = st.cam.pos.distanceTo(V(...BULB)); st.cInf = 3; st.flash = cut(); break;
    case 9: // The microwave has agreed to an interview.
      st.cam = cam(V(0.27, 1.2, -1.5), V(0.27, 1.195, -1.63), V(0.25, 1.02, -3.05), null, 42, 41.5);
      st.door = 0;
      mic({ expr: 'nervous', look: f > 915 ? 0.7 : 0, clock: '2:00' });
      st.focus = st.cam.pos.distanceTo(V(MIC[0], MIC[1] + 0.2, MIC[2])); st.cInf = 3; st.flash = cut(); st.kick = jolt(f, 900, 5); break;
  }
  return st;
}
