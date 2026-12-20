// The Great Rodrigo — shot plan (30 fps). Cutting. Small comedy-club stage (new).
// Rodrigo (new, tux + top hat, curled moustache) is cutting. Trick one: a king-size candy bar disappears (into Rodrigo, bite by bite,
// 440 cal). Trick two: his abs disappear, slowly, over the holidays. A real trick: phone out of the top hat → Fitnibz Goal Presets →
// Cutting → Sort by Protein → David Bar (150 cal, 28 g) → In Healthy Living at Creekside Park H-E-B. Twist: his only audience is his mom.
import { smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, biteK, chewing, biteHand, BITE } from './kit.js';
import { STAGE, HAT, MOM, SEATH } from './world.js';
export const TOTAL = 1048;
export const ROD = { jacket: '#1b1b22', pants: '#1b1b22', boots: '#111114', hat: 'tophat', skin: '#c98a5a', moustache: '#1a1a1a', collar: '#ffffff', tie: '#b3263f', lapel: '#3a3a44' };
export const MOMO = { jacket: '#f06ea9', pants: '#3b3f52', boots: '#7a4a2f', hat: 'pony', hair: '#9a9aa2', skin: '#c98a5a', glasses: true, collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 67 }, { id: 2, a: 68, b: 176 }, { id: 3, a: 177, b: 236 }, { id: 4, a: 237, b: 299 }, { id: 5, a: 300, b: 456 },
  { id: 6, a: 457, b: 513 }, { id: 7, a: 514, b: 842 }, { id: 8, a: 843, b: 922 }, { id: 9, a: 923, b: 959 }, { id: 10, a: 960, b: 1047 },
].map((s) => ({ ...s, set: 'club' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const RX = 0.2, RZ = -2.0;
export const BITES = [140, 158, 178];
/** candy bar left after each bite (bite peak = start + 5) */
const barLeft = (f) => (f < BITES[0] + 5 ? 1 : f < BITES[1] + 5 ? 0.66 : f < BITES[2] + 5 ? 0.33 : 0);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const rod = (op, x = RX, z = RZ) => st.actors.push({ id: 'rod', o: ROD, view: 'front', x, y: STAGE, z, blob: 0.45, op: { mode: 'stand', seed: 13, blink: blinkAt(f, 6), facing: 0, look: 0, expr: 'neutral', ...op } });
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0);
  const glide = (p0, l0, p1, l1, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const MED = [V(0.1, 1.72, 1.7), V(0.15, 1.62, RZ)];
  switch (s.id) {
    case 1: { // The Great Rodrigo is cutting. (wide from the back of the club; he flourishes his wand)
      st.cam = still(V(0, 1.7, 3.2), V(0.1, 1.35, -2.0), 50);
      const fl = smooth((f - 10) / 10) * (1 - smooth((f - 50) / 12));
      rod({ prop: 'wand', propAng: lerp(0.2, -0.6, fl), expr: 'grin', hands: [handAt(-0.24, 0.92), handAt(lerp(0.24, 0.38, fl), lerp(0.95, 1.45, fl))] });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.5, RZ)); st.cInf = 0.8; break;
    }
    case 2: { // For his first trick, a king-size candy bar disappears. (holds up the bar … then eats it, bite by bite)
      st.cam = still(MED[0], MED[1], 46);
      const k = biteK(f, BITES), left = barLeft(f), top = 4 - 48 * left;
      BITE.candykS = [0, top + 26];
      const show = smooth((f - 80) / 10) * (1 - smooth((f - 128) / 10));
      const op = { prop: left > 0 ? 'candyk' : null, barLeft: left, expr: chewing(f, BITES) ? 'grin' : f > 100 ? 'smile' : 'neutral', look: 0.1, hands: [handAt(-0.24, 0.92)] };
      const rest = [lerp(0.24, 0.3, show), lerp(0.98, 1.45, show)];
      op.hands.push(f >= 130 ? biteHand(ROD, op, k, [0.24, 0.98], 'candykS') : handAt(...rest));
      rod(op);
      st.focus = st.cam.pos.distanceTo(V(RX, 1.6, RZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 3: { // Four hundred forty calories. (closer: last bite, chewing, cheeks full)
      st.cam = still(V(0.2, 1.85, 0.7), V(0.2, 1.82, RZ), 46);
      const k = biteK(f, BITES), left = barLeft(f), top = 4 - 48 * left;
      BITE.candykS = [0, top + 26];
      const op = { prop: left > 0 ? 'candyk' : null, barLeft: left, expr: chewing(f, BITES) || (f > 186 && f < 232) ? (Math.floor(f / 4) % 2 ? 'grin' : 'neutral') : 'smile', look: 0.05, hands: [handAt(-0.24, 0.92)] };
      op.hands.push(left > 0 ? biteHand(ROD, op, k, [0.24, 0.98], 'candykS') : handAt(0.24, 0.98));
      rod(op);
      st.focus = st.cam.pos.distanceTo(V(RX, 1.75, RZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 4: { // Gone. Into Rodrigo. (empty jazz hands, then pats his belly)
      st.cam = still(MED[0], MED[1], 46);
      const jazz = smooth((f - 238) / 6) * (1 - smooth((f - 258) / 6)), pat = smooth((f - 262) / 6);
      const tap = pat * 0.02 * Math.sin((f - 262) * 0.7);
      rod({ expr: f > 262 ? 'grin' : 'shock', look: 0, hands: [handAt(lerp(lerp(-0.24, -0.42, jazz), -0.1, pat), lerp(lerp(0.92, 1.35, jazz), 0.92 + tap, pat)), handAt(lerp(lerp(0.24, 0.42, jazz), 0.1, pat), lerp(lerp(0.98, 1.35, jazz), 0.92 - tap, pat))] });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.6, RZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 5: { // For his second trick, his abs disappear too. Slowly. Over the holidays. (wand waved over his own stomach)
      st.cam = still(MED[0], MED[1], 46);
      const w = Math.sin((f - 330) * 0.25) * smooth((f - 326) / 8);
      rod({ prop: 'wand', propAng: -1.6 + 0.2 * w, expr: f > 385 ? 'nervous' : 'smile', look: -0.1, headTilt: f > 385 ? -6 : 0, hands: [handAt(-0.24, 0.92), handAt(0.2 + 0.03 * w, 0.98)] });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.6, RZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 6: { // So, a real trick. (hand into the top hat … comes out with his phone)
      st.cam = still(V(0.7, 1.72, 1.7), V(0.72, 1.62, RZ - 0.1), 46);
      const L = f - 457, into = smooth((L - 4) / 8) * (1 - smooth((L - 22) / 10)), dip = smooth((L - 10) / 4) * (1 - smooth((L - 18) / 5));
      const hx = lerp(0.24, HAT[0] - 0.55, into), hy = lerp(0.98, HAT[1] + 0.18 - STAGE, into) - 0.1 * dip;
      const has = L >= 16;
      rod({ prop: has ? 'phone' : null, expr: has ? 'grin' : 'neutral', look: L < 18 ? 0.7 : 0.1, facing: L < 18 ? 0.4 : 0, hands: [handAt(-0.24, 0.92), L > 30 ? handAt(lerp(0.24, 0.16, smooth((L - 30) / 10)), lerp(0.98, 1.15, smooth((L - 30) / 10))) : handAt(hx, hy)] }, 0.55);
      st.focus = st.cam.pos.distanceTo(V(0.55, 1.7, RZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 7: { // Fitnibz … Creekside Park H-E-B. (phone)
      st.cam = still(MED[0], MED[1], 46);
      rod({ prop: 'phone', expr: f > 700 ? 'grin' : 'neutral', look: 0.1, hands: [handAt(-0.24, 0.92), handAt(0.16, 1.15)] });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.6, RZ)); st.cInf = 1.2 + 11 * smooth((f - 510) / 10) * (1 - smooth((f - 832) / 10)); break;
    }
    case 8: { // Ta-da! Thank you, thank you. (arms up with the David Bar, then two bows)
      st.cam = still(V(0, 1.6, 2.3), V(0.15, 1.4, RZ), 48);
      const up = smooth((f - 846) / 6) * (1 - smooth((f - 874) / 8));
      const bow = Math.max(0, Math.sin(clamp01((f - 880) / 14) * Math.PI)) + Math.max(0, Math.sin(clamp01((f - 898) / 14) * Math.PI));
      rod({ prop: 'david', expr: 'grin', headTilt: 14 * bow, hands: [handAt(lerp(-0.24, -0.42, up), lerp(0.92, 1.5, up)), handAt(lerp(0.24, 0.4, up), lerp(0.98, 1.55, up))] });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.6, RZ)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 9: { // He's here all week. (at the mic, finger guns to the room)
      st.cam = still(V(-0.4, 1.75, 1.6), V(-0.4, 1.62, RZ), 46);
      const pt = smooth((f - 926) / 6);
      rod({ prop: 'david', expr: 'grin', look: 0, hands: [handAt(-0.24, lerp(0.92, 1.12, pt)), handAt(0.24, 0.98)] }, -0.4, -1.75);
      st.focus = st.cam.pos.distanceTo(V(-0.4, 1.6, -1.75)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 10: { // So is his only audience member. His mom. (reverse from the stage: an empty club; Mom alone at the front table, clapping)
      st.cam = glide(V(-1.35, 1.75, -1.65), V(-1.0, 0.85, 1.2), V(-1.45, 1.7, -1.55), V(-1.05, 0.9, 0.7), 54);
      const clap = f > 975 ? (Math.floor((f - 975) / 4) % 2) : 0;
      st.actors.push({ id: 'mom', o: MOMO, view: 'front', x: MOM[0], y: 0, z: MOM[1], blob: 0.35, op: { mode: 'sit', seat: SEATH, seed: 21, overHead: true, blink: blinkAt(f, 3), expr: f > 1020 ? 'grin' : 'smile', look: 0, facing: 0, hands: [handAt(clap ? -0.04 : -0.16, 0.84), handAt(clap ? 0.04 : 0.16, 0.84)] } });
      st.focus = st.cam.pos.distanceTo(V(MOM[0], 0.9, MOM[1])); st.cInf = 0.8; st.flash = fin(); break;
    }
  }
  return st;
}
