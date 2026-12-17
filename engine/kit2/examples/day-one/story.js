// Day One in the Wild — shot plan (30 fps). Bulking. Survival-show parody: Tyrell (new) "in the wild" packed two rice cakes
// (70 cal) → one bar of signal → Fitnibz Goal Presets → Bulking, Sort by Calories → Perfect Bar (340 cal, 17 g protein)
// → "it has to stay refrigerated" → twist: the wild has a fridge — it's his mom's backyard (crane-up reveal: fence, house, Mom).
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { STUMP, DOOR } from './world.js';
export const TOTAL = 858;
export const TYRELL = { jacket: '#56a85e', pants: '#7a6a4a', boots: '#6b4228', hat: 'cap', cap: '#e8833a', hair: '#1a1a1a', skin: '#7a4a2f', bare: true, sleeve: true, muscle: 0, collar: '#3f8f4f' };
export const MOM = { jacket: '#f06ea9', pants: '#3b3f52', boots: '#ffffff', hat: 'hair', hair: '#1a1a1a', skin: '#6b3f2a', glasses: true, collar: '#ffffff', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 108 }, { id: 2, a: 109, b: 165 }, { id: 3, a: 166, b: 245 }, { id: 4, a: 246, b: 300 }, { id: 5, a: 301, b: 405 },
  { id: 6, a: 406, b: 652 }, { id: 7, a: 653, b: 741 }, { id: 8, a: 742, b: 808 }, { id: 9, a: 809, b: 857 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const TX = 0.2, TZ = 0.25;
export const MX = -5.62, MZ = 1.7;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'yard', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const ty = (op, x = TX, z = TZ) => st.actors.push({ id: 'tyrell', o: TYRELL, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 23, blink: blinkAt(f, 4), ...op } });
  const mom = (op) => st.actors.push({ id: 'mom', o: MOM, view: 'front', x: MX, y: 0, z: MZ, blob: 0.4, op: { mode: 'stand', seed: 31, blink: blinkAt(f, 6), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const hips = [handAt(-0.2, 0.98), handAt(0.2, 0.98)], rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const momBar = { prop: 'bar', hands: [handAt(-0.2, 0.86), handAt(0.2, 1.2)] };
  switch (s.id) {
    case 1: { // Day one in the wild.
      st.cam = still(V(0.35, 1.5, 4.9), V(0.35, 1.48, 4.5), V(0.1, 1.15, -1.5), 52);
      ty({ expr: 'stern', facing: 0, look: 0.2 * Math.sin(f * 0.04), hands: hips });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.2, TZ)); st.cInf = 1; break;
    }
    case 2: { // Tyrell is bulking, and he packed survival rations. (flexes skinny arms)
      st.cam = still(V(TX + 0.3, 1.5, 3.9), V(TX + 0.3, 1.49, 3.7), V(TX + 0.35, 1.15, TZ), 46);
      const k = smooth((f - 112) / 10);
      ty({ expr: f > 128 ? 'grin' : 'smile', facing: 0, look: 0, hands: [[lerp(hips[0][0], handAt(-0.36, 1.42)[0], k), lerp(hips[0][1], handAt(-0.36, 1.42)[1], k)], [lerp(hips[1][0], handAt(0.36, 1.42)[0], k), lerp(hips[1][1], handAt(0.36, 1.42)[1], k)]] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.2, TZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 3: { // Two rice cakes. Seventy calories. (the stump with the rations)
      st.cam = still(V(1.6, 1.2, 2.1), V(1.6, 1.19, 2.0), V(1.45, 0.62, 0.2), 44);
      ty({ expr: 'nervous', facing: 0.3, look: 0.6, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(STUMP.x, STUMP.top, STUMP.z)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 4: { // He will not survive.
      st.cam = camKeys([{ f: 246, pos: V(TX + 0.2, 1.55, 3.9), look: V(TX + 0.2, 1.25, TZ), fov: 46 }, { f: 290, pos: V(TX + 0.15, 1.56, 3.2), look: V(TX + 0.15, 1.3, TZ), fov: 46, roll: 3 }], f, 0);
      ty({ expr: f > 262 ? 'shock' : 'nervous', facing: 0, look: 0, headTilt: f > 262 ? 3 * Math.sin(f * 0.4) : 0, hands: rest });
      st.kick = jolt(f, 262, 6); st.focus = st.cam.pos.distanceTo(V(TX, 1.35, TZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 5: { // He finds one bar of signal and opens Fitnibz. (phone held high, then brought down)
      st.cam = still(V(TX + 0.3, 1.5, 4.2), V(TX + 0.3, 1.49, 4.0), V(TX + 0.3, 1.25, TZ), 48);
      const up = clamp01(smooth((f - 304) / 10) - smooth((f - 352) / 10)), sw = 0.08 * Math.sin(f * 0.2) * up;
      ty({ prop: 'phone', expr: f > 330 ? 'grin' : 'stern', facing: 0, look: 0.1, hands: [rest[0], handAt(0.2 + sw, lerp(1.12, 1.95, up))] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 6: { // phone: Goal Presets → Bulking, Sort by calories → Perfect Bar
      st.cam = still(V(TX + 0.2, 1.48, 3.4), V(TX + 0.2, 1.47, 3.25), V(TX + 0.2, 1.2, TZ), 46);
      ty({ prop: 'phone', expr: f > 560 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.2, TZ)); st.flash = fin(0.6);
      st.cInf = f < 410 ? 3 : 3 + 12 * smooth((f - 410) / 12) * (1 - smooth((f - 628) / 12)); break;
    }
    case 7: { // One problem: it has to stay refrigerated. (looks around the "wild" for a fridge)
      st.cam = still(V(TX + 0.3, 1.5, 3.9), V(TX + 0.3, 1.49, 3.75), V(TX + 0.3, 1.22, TZ), 48);
      ty({ prop: 'phone', expr: f > 690 ? 'shock' : 'nervous', facing: 0, look: f > 700 ? 0.7 * Math.sin((f - 700) * 0.12) : 0 });
      st.kick = jolt(f, 692, 6); st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 8: { // Luckily, the wild has a fridge. (Mom at the open back door, the fridge inside, Perfect Bar in hand)
      st.cam = still(V(-1.6, 1.5, 3.2), V(-1.7, 1.49, 3.2), V(-6.3, 1.15, 1.85), 54);
      mom({ ...momBar, expr: 'smile', facing: 0.3, look: 0.4 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 9: { // It's his mom's backyard. (crane up + pull back: fence, house, tent; Tyrell jogs to Mom)
      st.cam = camKeys([{ f: 809, pos: V(1.0, 2.0, 5.6), look: V(-3.8, 1.0, 1.4), fov: 56 }, { f: 857, pos: V(4.5, 5.0, 8.0), look: V(-1.6, 0.8, 1.4), fov: 64 }], f, 0);
      const w = smooth((f - 812) / 42), x = lerp(-1.4, -4.95, w), z = lerp(3.0, 1.05, w);
      ty({ prop: 'phone', mode: w > 0.02 && w < 0.98 ? 'march' : 'stand', phase: f / 7, expr: 'grin', facing: -0.4, look: -0.5 }, x, z);
      mom({ ...momBar, expr: 'grin', facing: 0.4, look: 0.5 });
      st.focus = st.cam.pos.distanceTo(V(x, 1.1, z)); st.cInf = 0.5; st.flash = fin(); break;
    }
  }
  return st;
}
