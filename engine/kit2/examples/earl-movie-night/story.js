// Earl's Guide to Movie Night — shot plan (30 fps). Kidneys. Movie theater (new).
// Earl (new, 70s, long brown coat) presents his five-step movie-night guide. Step 3 is new: scan the popcorn first
// (Fitnibz Scan tab: white cheddar popcorn → "Misses: Kidneys"; SkinnyPop White Cheddar → "A good fit for you").
// Twist: the usher he shares with is his grandson, in the same coat.
import { smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { SEATH, ROWS, SEATX } from './world.js';
export const TOTAL = 851;
export const EARL = { jacket: '#7a5032', dress: '#7a5032', pants: '#3b3f52', boots: '#2b2e36', hat: 'bald', skin: '#eab892', moustache: '#e6e6e6', glasses: true, collar: '#7a5032' };
export const KID = { jacket: '#7a5032', dress: '#7a5032', pants: '#2b2e36', boots: '#1f1f24', hat: 'cap', cap: '#b3263f', skin: '#c98a5a', collar: '#7a5032' };
const NB1 = { jacket: '#4f8fd6', pants: '#2b2e36', boots: '#2b2e36', hat: 'pony', hair: '#3b2a24', skin: '#f1c9a5', collar: '#4f8fd6' };
const NB2 = { jacket: '#2a9d8f', pants: '#3b3f52', boots: '#2b2e36', hat: 'hair', hair: '#c98a4a', skin: '#ffe2c2', collar: '#2a9d8f' };
export const SHOTS = [
  { id: 1, a: 0, b: 121 }, { id: 2, a: 122, b: 195 }, { id: 3, a: 196, b: 295 }, { id: 4, a: 296, b: 645 },
  { id: 5, a: 646, b: 715 }, { id: 6, a: 716, b: 788 }, { id: 7, a: 789, b: 825 }, { id: 8, a: 826, b: 850 },
].map((s) => ({ ...s, set: 'theater' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const EX = SEATX[8], EZ = ROWS[0] - 0.02;       // Earl seated (aisle seat, front row)
export const BAG = [1.73, 0.66, ROWS[1] + 0.12];        // 3D popcorn bag standing on the aisle armrest (shot 4)
export const UX = -2.22, UZ = ROWS[0] + 0.2;            // usher's stop in the aisle, beside Earl's row
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, bag: null };
  const put = (id, o, x, z, op, blob = 0.45) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length + 2), facing: 0, look: 0, expr: 'neutral', ...op } });
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0);
  const glide = (p0, l0, p1, l1, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const seated = { mode: 'sit', seat: SEATH };
  const lap = [handAt(-0.14, 0.62), handAt(0.14, 0.62)];
  const neighbors = () => { put('nb1', NB1, SEATX[6], EZ, { ...seated, expr: 'smile', facing: 0.05, look: -0.1, hands: lap }, 0.35); put('nb2', NB2, SEATX[7], ROWS[1] - 0.02, { ...seated, expr: 'neutral', facing: 0.1, look: 0.1, hands: lap }, 0.35); };
  switch (s.id) {
    case 1: { // Earl has kidney disease, and this is his guide to movie night. (wide from the screen side; Earl in his aisle seat)
      st.cam = glide(V(-0.2, 1.7, -6.0), V(-1.1, 0.85, -1.8), V(-0.45, 1.55, -5.5), V(-1.2, 0.85, -1.8), 50);
      put('earl', EARL, EX, EZ, { ...seated, expr: f > 30 ? 'smile' : 'neutral', facing: -0.15, look: -0.2, hands: lap });
      neighbors();
      st.focus = st.cam.pos.distanceTo(V(EX, 1.0, EZ)); st.cInf = 1; break;
    }
    case 2: { // Step one: wear the big coat. (full body in the aisle in front of the screen; he holds his lapels open)
      st.cam = still(V(-2.2, 1.1, -5.9), V(-2.2, 1.0, -2.6), 46);
      const k = smooth((f - 150) / 10);
      put('earl', EARL, -2.2, -2.6, { expr: f > 160 ? 'grin' : 'smile', headTilt: -4 * k, hands: [handAt(lerp(-0.2, -0.4, k), lerp(0.9, 1.05, k)), handAt(lerp(0.2, 0.4, k), lerp(0.9, 1.05, k))] });
      st.focus = st.cam.pos.distanceTo(V(-2.2, 1.2, -2.6)); st.cInf = 1; st.flash = fin(); break;
    }
    case 3: { // Step two: the popcorn goes in the left pocket. (waist-up; bag lowered into the left coat pocket, hand pats it)
      st.cam = still(V(-2.28, 1.2, -5.5), V(-2.2, 1.05, -2.6), 44);
      const down = smooth((f - 232) / 24), push = smooth((f - 258) / 8), out = smooth((f - 274) / 8);
      const hx = lerp(0.2, 0.22, down), hy = lerp(1.02, 0.9, down) - 0.1 * push + 0.08 * out;
      const pat = f > 282 ? 0.015 * Math.sin((f - 282) * 0.9) : 0;
      put('earl', EARL, -2.2, -2.6, { prop: f < 266 ? 'popw' : null, expr: f > 270 ? 'grin' : 'neutral', look: 0.35 * down, facing: 0.1, headTilt: 4 * down, hands: [handAt(-0.2, 0.88), handAt(hx + (f > 274 ? 0.02 : 0), hy + pat)] });
      st.focus = st.cam.pos.distanceTo(V(-2.2, 1.2, -2.6)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 4: { // Step three: scan it first … A good fit for him. (seated; phone aimed at the bag on the armrest)
      st.cam = still(V(-1.35, 1.22, -4.35), V(-1.55, 0.88, -1.9), 46);
      st.bag = 'both';
      const raise = smooth((f - 330) / 14);
      put('earl', EARL, EX, EZ, { ...seated, prop: raise > 0.05 ? 'phone' : null, expr: f > 500 && f < 548 ? 'nervous' : f > 600 ? 'grin' : 'neutral', look: 0.45, facing: 0.25, headTilt: 3,
        hands: [handAt(-0.14, 0.62), raise > 0.05 ? handAt(lerp(0.14, 0.3, raise), lerp(0.62, 0.84, raise)) : handAt(0.14, 0.62)] });
      st.focus = st.cam.pos.distanceTo(V(EX, 0.95, EZ)); st.flash = fin();
      st.cInf = 1.5 + 11 * smooth((f - 392) / 10) * (1 - smooth((f - 630) / 10)); break;
    }
    case 5: { // Step four: act natural. (whistling, eyes darting, SkinnyPop in his lap)
      st.noExit = true;
      st.cam = still(V(-1.36, 1.2, -4.45), V(-1.3, 0.86, -2.0), 48);
      const dart = Math.sin((f - 650) * 0.16);
      put('earl', EARL, EX, EZ, { ...seated, prop: 'popsk', expr: 'whistle', look: 0.7 * dart, facing: 0.25 * dart, headTilt: 2 * dart, hands: [handAt(-0.14, 0.62), handAt(0.22, 0.76)] });
      put('nb2', NB2, SEATX[7], ROWS[1] - 0.02, { ...seated, expr: 'neutral', facing: 0.1, look: 0.1, hands: lap }, 0.35);
      st.focus = st.cam.pos.distanceTo(V(EX, 0.95, EZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 6: { // Step five: share with the usher. (usher strolls down the aisle; Earl holds the bag out; usher's hand reaches in)
      st.cam = still(V(-1.9, 1.35, -4.75), V(-1.85, 0.95, -1.8), 50);
      const walkK = clamp01((f - 716) / 34), uz = lerp(-0.2, UZ, easeOut(walkK));
      const offer = smooth((f - 740) / 10), reach = smooth((f - 752) / 8) * (1 - smooth((f - 776) / 8));
      const bagDx = lerp(0.14, 0.4, offer), bagDy = lerp(0.7, 0.92, offer);
      put('earl', EARL, EX, EZ, { ...seated, prop: 'popsk', expr: f > 745 ? 'smile' : 'neutral', look: 0.6, facing: 0.35, hands: [handAt(-0.14, 0.62), handAt(bagDx, bagDy)] });
      const bagSX = -EX + bagDx, uHand = handAt(lerp(-0.22, bagSX + UX - 0.01, reach), lerp(0.9, bagDy + 0.12 - 0.05 * smooth((f - 760) / 5) * (1 - smooth((f - 770) / 5)), reach));
      put('usher', KID, UX, uz, { mode: walkK < 1 ? 'stroll' : 'stand', phase: f / 16, prop: 'flash', propAng: 0.4, expr: f > 760 ? 'grin' : 'neutral', look: walkK < 1 ? 0 : -0.55, facing: walkK < 1 ? 0 : -0.35, hands: [uHand, handAt(0.2, 0.9)] });
      st.focus = st.cam.pos.distanceTo(V(-1.85, 1.0, -1.9)); st.cInf = 1; st.flash = fin(); break;
    }
    case 7: { // That's his grandson. (closer two-shot, both grinning)
      st.noExit = true;
      st.cam = still(V(-1.84, 1.3, -4.85), V(-1.84, 1.05, -1.9), 46);
      put('earl', EARL, EX, EZ, { ...seated, prop: 'popsk', expr: 'grin', look: 0.6, facing: 0.35, hands: [handAt(-0.14, 0.62), handAt(0.38, 0.9)] });
      put('usher', KID, UX, UZ, { prop: 'flash', propAng: 0.4, expr: 'grin', look: -0.5, facing: -0.3, headTilt: -4, hands: [handAt(-0.2, 0.9), handAt(0.2, 0.9)] });
      st.focus = st.cam.pos.distanceTo(V(-1.85, 1.15, -1.9)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 8: { // Same coat. (full body, side by side in the aisle, matching long coats)
      st.cam = still(V(-2.22, 1.1, -5.6), V(-2.22, 1.0, -2.45), 46);
      const pose = smooth((f - 832) / 8);
      put('earl', EARL, -1.9, -2.45, { prop: 'popsk', expr: 'grin', look: 0.3, facing: 0.15, hands: [handAt(-0.22, 0.88), handAt(0.18, 0.98)] });
      put('usher', KID, -2.55, -2.25, { prop: 'flash', propAng: 0.4, expr: 'grin', look: -0.3, facing: -0.15, hands: [handAt(lerp(-0.2, -0.34, pose), lerp(0.88, 1.06, pose)), handAt(0.2, 0.9)] });
      st.kick = jolt(f, 828, 5);
      st.focus = st.cam.pos.distanceTo(V(-2.2, 1.2, -2.4)); st.cInf = 1; st.flash = fin(0.5); break;
    }
  }
  return st;
}
