// Cooking With Kofi — shot plan (30 fps). Bulking. Cooking-show parody: Kofi (new) is bulking and refuses to cook. Step one,
// puffed rice ("air with a crunch") → Fitnibz: Goal Presets: Bulking, Sort by calories → Bear Naked Peanut Butter Granola
// (260 cal a serving) → he pours it, then whole milk → "Step three: there is no step three" (he just eats) → next week he still
// won't cook (the oven still wears its NEW sticker).
import { smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG, lerp } from './kit.js';
import { TOP, BOWL, RICE0, BAG0, JUG0 } from './world.js';
export const TOTAL = 900;
export const KOFI = { jacket: '#ffffff', pants: '#2f3448', boots: '#2b2e36', hat: 'hair', hair: '#1a1a1a', skin: '#6b4026', collar: '#e8483f', buttons: true, muscle: 0.35 };
export const SHOTS = [
  { id: 1, a: 0, b: 164 }, { id: 2, a: 165, b: 235 }, { id: 3, a: 236, b: 356 }, { id: 4, a: 357, b: 578 }, { id: 5, a: 579, b: 650 },
  { id: 6, a: 651, b: 702 }, { id: 7, a: 703, b: 790 }, { id: 8, a: 791, b: 899 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const KX = 0, KZ = -1.25;
export const BITES = [722, 756];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'studio', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, gran: 0, milk: 0 };
  const kofi = (op) => st.actors.push({ id: 'kofi', o: KOFI, view: 'front', x: KX, y: 0, z: KZ, blob: 0, op: { mode: 'stand', seed: 7, blink: blinkAt(f, 3), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.3, 1.0), handAt(0.3, 1.0)];
  const wide = () => still(V(0, 1.75, 3.1), V(0, 1.74, 2.9), V(0, 1.25, -1.3), 50);
  const med = () => still(V(0.05, 2.05, 2.15), V(0.05, 2.04, 2.0), V(0.05, 1.08, -1.0), 44);
  if (f >= 640) st.gran = 1; if (f >= 702) st.milk = 1;
  switch (s.id) {
    case 1: { // Welcome back to Cooking With Kofi… refuses to cook. (host arms open, then arms crossed)
      st.cam = wide();
      const open = smooth((f - 10) / 10) * (1 - smooth((f - 120) / 10)), cross = smooth((f - 128) / 8);
      const hands = cross > 0 ? [handAt(-0.3 + 0.38 * cross, 1.0 + 0.22 * cross), handAt(0.3 - 0.38 * cross, 1.0 + 0.24 * cross)] : [handAt(-0.3 - 0.25 * open, 1.0 + 0.4 * open), handAt(0.3 + 0.25 * open, 1.0 + 0.4 * open)];
      kofi({ expr: f > 128 ? 'stern' : 'grin', hands, headTilt: f > 128 ? -6 : 0 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, KZ)); st.cInf = 0.8; break;
    }
    case 2: { // Today's recipe: breakfast. (points at the empty bowl)
      st.cam = med();
      const pt = smooth((f - 180) / 8);
      kofi({ expr: 'grin', look: 0.2 * pt, hands: [rest[0], handAt(0.3 - 0.12 * pt, 1.0 + 0.08 * pt)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, KZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 3: { // Step one: puffed rice. That's air with a crunch. (lifts the box, gives it a slow shake: it weighs nothing)
      st.cam = med();
      const up = smooth((f - 248) / 10) * (1 - smooth((f - 338) / 14)), sh = f > 300 && f < 336 ? 0.025 * Math.sin((f - 300) * (2 * Math.PI / 10)) : 0;
      const hx = lerp(RICE0[0] + 0.02, -0.34, up) + sh, hy = lerp(TOP + 0.13, 1.32, up);
      kofi({ expr: f > 318 ? 'stern' : 'smile', look: -0.35, facing: -0.1, hands: [handAt(hx, hy), rest[1]] });
      st.rice = [KX + hx, hy - 0.13, KZ - 0.03 + (1 - up) * (RICE0[2] - KZ + 0.03), 0];
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, KZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 4: { // phone: Goal Presets → Bulking, Sort → Calories → Bear Naked Peanut Butter Granola
      st.cam = still(V(0.05, 2.0, 2.0), V(0.05, 1.99, 1.88), V(0.05, 1.15, -1.0), 44);
      kofi({ prop: 'phone', expr: f > 540 ? 'grin' : 'smile', look: 0.1, hands: [handAt(-0.12, 1.18), handAt(0.16, 1.24)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.25, KZ)); st.flash = fin(0.3);
      st.cInf = f < 362 ? 2 : 2 + 12 * smooth((f - 362) / 10) * (1 - smooth((f - 566) / 10)); break;
    }
    case 5: { // Two hundred sixty calories a serving. (holds the bag up, then pours it into the bowl)
      st.cam = med();
      const up = smooth((f - 582) / 9) * (1 - smooth((f - 640) / 10)), tilt = smooth((f - 612) / 10) * (1 - smooth((f - 640) / 8));
      const rz = 1.75 * tilt;
      // bag origin = bottom centre; hand grips the bag's middle (0.14 up the bag axis)
      const bx = lerp(BAG0[0] - 0.02, 0.36, up) - 0.06 * tilt, by = lerp(TOP, 1.12, up) + 0.05 * tilt;
      const hx = bx - 0.14 * Math.sin(rz), hy = by + 0.14 * Math.cos(rz);
      kofi({ expr: f > 612 ? 'grin' : 'smile', look: tilt > 0.3 ? 0.2 : 0.3, hands: [rest[0], handAt(hx - KX, hy)] });
      st.bag = [bx, by, KZ - 0.03 + (1 - up) * (BAG0[2] - KZ + 0.03), rz];
      st.pourG = tilt > 0.75; st.gran = smooth((f - 620) / 20);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, KZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 6: { // Step two: whole milk. (pours the jug — hand on the handle, spout over the bowl)
      st.cam = med(); st.gran = 1;
      const up = smooth((f - 653) / 8) * (1 - smooth((f - 694) / 7)), tilt = smooth((f - 664) / 8) * (1 - smooth((f - 694) / 7));
      const rz = 1.25 * tilt;
      const jx = lerp(JUG0[0] - 0.02, 0.3, up), jy = lerp(TOP, 1.1, up);
      const hx = jx + 0.08 * Math.cos(rz) - 0.14 * Math.sin(rz), hy = jy + 0.08 * Math.sin(rz) + 0.14 * Math.cos(rz);
      kofi({ expr: 'grin', look: 0.25, hands: [rest[0], handAt(hx - KX, hy)] });
      st.jug = [jx, jy, KZ - 0.03 + (1 - up) * (JUG0[2] - KZ + 0.03), rz];
      st.pourM = tilt > 0.8; st.milk = smooth((f - 670) / 24);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, KZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 7: { // Step three: there is no step three. (he just eats it, two real spoonfuls at the mouth)
      st.cam = med();
      const op = { mode: 'stand', seed: 7, prop: 'spoon', propAng: EAT_ANG }, k = biteK(f, BITES, 6, 5, 6);
      kofi({ prop: 'spoon', propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BITES) ? 'smile' : 'grin', hands: [rest[0], biteHand(KOFI, op, k, [BOWL[0] - KX + 0.02, 1.08], 'spoon', EAT_ANG)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, KZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 8: { // Join us next week, when Kofi still won't cook. (wide; waves with the free hand, chewing; the NEW sticker)
      st.cam = wide();
      const B2 = [796], k = biteK(f, B2, 6, 5, 6), op = { mode: 'stand', seed: 7, prop: 'spoon', propAng: EAT_ANG };
      const wv = smooth((f - 820) / 8), wave = [handAt(-0.42 + 0.05 * Math.sin(f * 0.6) * wv, 1.0 + 0.55 * wv), biteHand(KOFI, op, k, [BOWL[0] - KX + 0.02, 1.08], 'spoon', EAT_ANG)];
      kofi({ prop: 'spoon', propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, B2) ? 'smile' : 'grin', hands: wave });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, KZ)); st.cInf = 0.8; st.flash = fin(); break;
    }
  }
  return st;
}
