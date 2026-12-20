// Dear Big Toe — shot plan (30 fps). Gout. Hank's garage at night (new).
// Hank (new, 50s, red flannel, ball cap) writes an apology letter to his big toe: last Saturday's sardines on crackers in the
// garage → the toe "swelled up like a tomato" → Fitnibz Filters → Health → Gout: the sardines drop off, StarKist Chicken Creations
// stays (90 cal, 11 g protein) → same garage, same crackers. Twist: the toe writes back — and wants to talk about the beer fridge.
import { smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, biteK, chewing, biteHand } from './kit.js';
import { BENCH, FRIDGE } from './world.js';
export const TOTAL = 964;
export const HANK = { jacket: '#b3263f', pants: '#3b5b8a', boots: '#5a3b22', hat: 'cap', cap: '#2f4f7a', skin: '#e8b48a', moustache: '#7a4a2f', build: 'stout', collar: '#2a1630' };
export const SHOTS = [
  { id: 1, a: 0, b: 76 }, { id: 2, a: 77, b: 142 }, { id: 3, a: 143, b: 248 }, { id: 4, a: 249, b: 308 }, { id: 5, a: 309, b: 341 },
  { id: 6, a: 342, b: 683 }, { id: 7, a: 684, b: 749 }, { id: 8, a: 750, b: 822 }, { id: 9, a: 823, b: 907 }, { id: 10, a: 908, b: 963 },
].map((s) => ({ ...s, set: 'garage' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const HX = 0, HZ = -1.62;
export const BITES1 = [186, 210, 232], BITES2 = [700, 724];
const writeHand = (f) => handAt(0.06 + 0.04 * Math.sin(f * 0.5), 0.9 + 0.008 * Math.sin(f * 1.3));
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, props: [] };
  const hank = (op) => st.actors.push({ id: 'hank', o: HANK, view: 'front', x: HX, y: 0, z: HZ, blob: 0.45, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 5), facing: 0, look: 0, expr: 'neutral', ...op } });
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0);
  const glide = (p0, l0, p1, l1, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const restL = handAt(-0.2, 0.95);
  const writing = { prop: 'pen', propAng: 0.5, look: 0.05, headTilt: 8, expr: 'neutral' };
  switch (s.id) {
    case 1: { // Dear Big Toe. It's Hank. (wide: garage at night, Hank writing at the bench under the bulb)
      st.props = ['letter'];
      st.cam = glide(V(0.5, 1.6, 2.6), V(0, 1.1, -1.4), V(0.35, 1.5, 2.0), V(0, 1.1, -1.4), 48);
      hank({ ...writing, hands: [restL, writeHand(f)], look: f > 44 ? 0.2 : 0.05, headTilt: f > 44 ? 0 : 8, expr: f > 44 ? 'smile' : 'neutral' });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.3, HZ)); st.cInf = 0.8; break;
    }
    case 2: { // I know the gout has been rough on you. (medium; pen paused, a sympathetic look down at his foot)
      st.props = ['letter'];
      st.cam = still(V(0.15, 1.3, 1.9), V(0, 1.15, -1.5), 48);
      hank({ ...writing, expr: 'nervous', look: -0.1, headTilt: -6, hands: [restL, handAt(0.07, 0.9)] });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.4, HZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 3: { // Last Saturday, I ate sardines on crackers in the garage (flashback: bites of sardine-topped crackers)
      st.props = ['tin'];
      st.cam = still(V(-0.2, 1.3, 2.0), V(0, 1.12, -1.5), 48);
      const k = biteK(f, BITES1);
      const op = { prop: 'sardcr', expr: k > 0.6 ? 'shock' : chewing(f, BITES1) ? 'grin' : 'smile', look: 0.1, hands: [handAt(-0.24, 0.95)] };
      op.hands.push(biteHand(HANK, op, k, [0.3, 0.96], 'sardcr'));
      hank(op);
      st.focus = st.cam.pos.distanceTo(V(HX, 1.4, HZ)); st.cInf = 1.5; st.flash = fin(0.8); break;
    }
    case 4: { // and you swelled up like a tomato. (Hank jolts; the overlay toe swells into a tomato)
      st.props = ['tin'];
      st.cam = still(V(-0.2, 1.3, 2.0), V(0, 1.12, -1.5), 48);
      const up = smooth((f - 252) / 6);
      hank({ expr: 'shock', look: -0.2, headTilt: 6 * up, hands: [handAt(lerp(-0.24, -0.4, up), lerp(0.95, 1.4, up)), handAt(lerp(0.3, 0.4, up), lerp(0.96, 1.4, up))] });
      st.kick = jolt(f, 270, 7);
      st.focus = st.cam.pos.distanceTo(V(HX, 1.4, HZ)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 5: { // That's on me. (present; hand on his chest)
      st.props = ['letter'];
      st.cam = still(V(0.15, 1.3, 1.9), V(0, 1.15, -1.5), 48);
      const h = smooth((f - 311) / 8);
      hank({ expr: 'nervous', headTilt: -7 * h, look: 0.1, hands: [handAt(lerp(-0.2, -0.05, h), lerp(0.95, 1.3, h)), handAt(0.07, 0.97)], prop: 'pen', propAng: 0.5 });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.4, HZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 6: { // So tonight, I opened Fitnibz … eleven grams of protein. (phone)
      st.props = ['letter'];
      st.cam = still(V(0.1, 1.3, 1.8), V(0, 1.15, -1.5), 48);
      const raise = smooth((f - 356) / 12);
      hank({ prop: 'phone', propAng: 0, expr: f > 600 ? 'grin' : 'neutral', look: 0.1, hands: [restL, handAt(lerp(0.2, 0.16, raise), lerp(0.95, 1.12, raise))] });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.4, HZ));
      st.cInf = 1.5 + 11 * smooth((f - 378) / 10) * (1 - smooth((f - 668) / 10)); st.flash = fin(); break;
    }
    case 7: { // Same garage. Same crackers. (crackers with chicken; StarKist pouch on the bench)
      st.props = ['pouch'];
      st.cam = still(V(-0.2, 1.3, 2.0), V(0, 1.12, -1.5), 48);
      const k = biteK(f, BITES2);
      const op = { prop: 'chkcr', expr: chewing(f, BITES2) ? 'grin' : 'smile', look: 0.1, hands: [handAt(-0.24, 0.95)] };
      op.hands.push(biteHand(HANK, op, k, [0.3, 0.96], 'chkcr'));
      hank(op);
      st.focus = st.cam.pos.distanceTo(V(HX, 1.4, HZ)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 8: { // Love, Hank. P.S. (signs the letter with a flourish)
      st.props = ['letter', 'pouch'];
      st.cam = glide(V(0.15, 1.3, 1.95), V(0, 1.12, -1.5), V(0.1, 1.3, 1.65), V(0, 1.12, -1.5), 48);
      const sign = f < 790 ? 1 : 0;
      hank({ ...writing, expr: f > 790 ? 'smile' : 'neutral', hands: [restL, sign ? handAt(0.02 + 0.09 * smooth((f - 755) / 30) + 0.02 * Math.sin(f * 0.8), 0.9) : handAt(0.12, 0.95)] });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.4, HZ)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 9: { // The toe wrote back. Apology accepted. (morning light; a tiny note on the bench; Hank reads it through a magnifier)
      st.props = ['note', 'pouch'];
      st.cam = still(V(0.25, 1.3, 1.8), V(0.05, 1.08, -1.4), 48);
      const lean = smooth((f - 830) / 10);
      hank({ prop: 'magnifier', expr: f > 868 ? 'shock' : 'neutral', look: 0.25, headTilt: 6 * lean, hands: [handAt(-0.2, 0.95), handAt(lerp(0.2, 0.15, lean), lerp(0.98, 0.9, lean))] });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.3, HZ)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 10: { // Now, about the beer fridge. (wide; camera drifts to the mini fridge; Hank side-eyes it)
      st.props = ['note', 'pouch'];
      st.cam = still(V(0.72, 1.6, 3.4), V(0.72, 0.92, -1.8), 50);
      hank({ prop: 'magnifier', expr: 'nervous', look: 0.8, facing: 0.5, hands: [handAt(-0.2, 0.95), handAt(0.2, 0.98)] });
      st.focus = st.cam.pos.distanceTo(V(1.0, 1.0, -1.8)); st.cInf = 0.8; st.flash = fin(); break;
    }
  }
  return st;
}
