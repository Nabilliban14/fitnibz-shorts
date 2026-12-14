// Five Nights, One Minibar — shot plan (30 fps). Dev (new) is cutting on a five-night work trip in a hotel room.
// Mon/Tue: the minibar candy bar (250 cal, 5g protein). Wed: Fitnibz → Goal Presets Cutting → Sort Protein → Barebells (H-E-B, Aisle 5).
// Thu/Fri: Barebells. Twist (new type — the win shows up on the bill): minibar candy bars $12 each vs the Barebells 4-pack $9.47.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp, biteK, chewing, biteHand } from './kit.js';
import { BED, CHAIR, MB } from './world.js';
export const TOTAL = 969;
export const DEV = { jacket: '#2f3f6b', pants: '#3b3f52', boots: '#2a1d18', hat: 'hair', hair: '#1c1616', skin: '#a8714a', collar: '#ffffff', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 91 }, { id: 2, a: 92, b: 266 }, { id: 3, a: 267, b: 351 }, { id: 4, a: 352, b: 700 }, { id: 5, a: 701, b: 774 }, { id: 6, a: 775, b: 968 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = 1.28, MZ = -2.36, SX = -1.9, SZ = BED.foot + 0.02, AX = CHAIR.x, AZ = CHAIR.front + 0.02, EX = -0.35, EZ = -1.5;
export const PACK_CHAIR = [CHAIR.x + 0.47, 0.62, -2.4, -0.3];
export const BITES2 = [150, 196, 228], BITES3 = [306, 330], BITES5 = [706, 734, 756];
const IN = [0.52, 0.9], REST = [0.2, 1.0];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, door: 0, candy: 3, pack: null, bag: null };
  const OP = { mode: 'stand', seed: 7, facing: 0 };
  const dev = (x, z, op, extra = {}) => st.actors.push({ id: 'dev', o: DEV, view: 'front', x, y: 0, z, op: { ...OP, blink: blinkAt(f, 3), ...op }, ...extra });
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const side = [handAt(-0.2, 0.9), handAt(0.2, 0.9)];
  // reach into the minibar and come out with a candy bar: t0 reach start, door 0..1 timings
  const grab = (t0, bites, opx = {}) => {
    const reach = smooth((f - t0) / 12) * (1 - smooth((f - t0 - 16) / 12)), has = f >= t0 + 14;
    st.candy = has ? (t0 < 200 ? 2 : 1) : (t0 < 200 ? 3 : 2);
    if (!has || f < t0 + 28) {
      const h = reach > 0 ? [lerp(REST[0], IN[0], reach), lerp(0.9, IN[1], reach)] : [0.2, 0.9];
      return { prop: has ? 'bar1' : null, overHead: true, hands: [handAt(-0.2, 0.9), handAt(h[0], h[1])], facing: 0.25, look: 0.45, ...opx };
    }
    const op = { ...OP, prop: 'bar1' }, k = biteK(f, bites, 6, 6, 7);
    return { prop: 'bar1', overHead: true, hands: [handAt(-0.2, 0.9), biteHand(DEV, op, k, REST, 'bar1', 0)], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : (opx.expr ?? 'grin'), facing: 0, look: 0.1 };
  };
  switch (s.id) {
    case 1: { // Dev is cutting, on a five-night work trip.
      st.cam = still(V(0.1, 1.6, 3.5), V(0.1, 1.6, 3.2), V(-0.1, 1.1, -2.2), V(-0.1, 1.11, -2.2), 52);
      const k = smooth((f - 4) / 46), x = lerp(1.1, EX, k), walking = f > 4 && f < 50;
      dev(x, EZ, { mode: walking ? 'stroll' : 'stand', phase: f / 10, expr: f > 55 ? 'grin' : 'smile', facing: walking ? -0.3 : 0.1, look: walking ? -0.4 : 0.2,
        hands: [handAt(-0.2, 0.9), handAt(0.36, 0.96)] });
      st.bag = [x + 0.36, EZ + 0.06, 0];
      st.focus = st.cam.pos.distanceTo(V(EX, 1.2, EZ)); st.cInf = 3; break;
    }
    case 2: { // Monday: the minibar candy bar. 250 calories, 5 grams of protein.
      st.cam = still(V(0.95, 1.55, 2.5), V(0.95, 1.55, 2.25), V(1.5, 1.15, -2.6), V(1.5, 1.16, -2.6), 46);
      st.door = smooth((f - 98) / 12) * (1 - smooth((f - 132) / 12));
      dev(MX, MZ, grab(110, BITES2, { expr: 'grin' }));
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 3: { // Tuesday: the minibar candy bar.
      st.cam = still(V(1.35, 1.5, 1.9), V(1.35, 1.5, 1.75), V(1.55, 1.15, -2.6), V(1.55, 1.16, -2.6), 44);
      st.door = f < 296 ? 1 - smooth((f - 285) / 10) : 0;
      dev(MX, MZ, grab(268, BITES3, { expr: 'nervous' }));
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 4: { // Wednesday, Dev opens Fitnibz … H-E-B, aisle five.
      st.cam = camKeys([{ f: 352, pos: V(SX + 0.1, 1.5, 2.6), look: V(SX + 0.1, 0.95, -1.6), fov: 46 }, { f: 700, pos: V(SX + 0.1, 1.5, 2.35), look: V(SX + 0.1, 0.96, -1.6), fov: 45 }], f, 0);
      const ph = f >= 372;
      dev(SX, SZ, { mode: 'sit', seat: BED.top, prop: ph ? 'phone' : null, expr: f > 640 ? 'grin' : f > 560 ? 'smile' : 'neutral', facing: 0, look: 0.1,
        hands: ph ? [handAt(-0.18, 0.62), handAt(0.16, 0.95)] : [handAt(-0.18, 0.62), handAt(0.18, 0.62)] }, { blob: 0 });
      st.focus = st.cam.pos.distanceTo(V(SX, 0.9, SZ)); st.flash = fin(0.4);
      st.cInf = f < 380 ? 3 : 3 + 12 * smooth((f - 380) / 12) * (1 - smooth((f - 684) / 12)); break;
    }
    case 5: { // Thursday and Friday: Barebells.
      const fri = f >= 721;
      st.cam = fri ? still(V(AX + 0.3, 1.45, 2.0), V(AX + 0.3, 1.45, 1.85), V(AX + 0.1, 1.08, -2.2), V(AX + 0.1, 1.09, -2.2), 46)
                   : still(V(AX - 0.35, 1.5, 2.3), V(AX - 0.35, 1.5, 2.2), V(AX, 1.08, -2.2), V(AX, 1.09, -2.2), 46);
      const op = { ...OP, mode: 'sit', seat: CHAIR.seat, prop: 'bbar' }, k = biteK(f, BITES5, 5, 5, 6), rest = [0.2, 0.75];
      dev(AX, AZ, { mode: 'sit', seat: CHAIR.seat, prop: 'bbar', overHead: true, hands: [handAt(-0.18, 0.55), biteHand(DEV, op, k, rest, 'bbar', 0)],
        expr: k > 0.6 ? 'shock' : chewing(f, BITES5) ? 'smile' : 'grin', facing: 0, look: 0.1 }, { blob: 0 });
      st.pack = PACK_CHAIR;
      st.focus = st.cam.pos.distanceTo(V(AX, 1.0, AZ)); st.cInf = 3; st.flash = fin(0.4) + (f >= 721 && f < 726 ? 0.4 * (1 - (f - 721) / 5) : 0); break;
    }
    case 6: { // Then checkout. Minibar candy bars: $12 each. The Barebells four-pack: $9.47.
      st.cam = still(V(EX + 0.05, 1.45, 3.3), V(EX + 0.05, 1.45, 3.05), V(EX + 0.05, 1.42, -1.5), V(EX + 0.05, 1.43, -1.5), 52);
      const e = f > 925 ? 'grin' : f > 852 ? 'shock' : 'neutral';
      dev(EX, EZ, { expr: e, facing: 0, look: 0, headTilt: f > 925 ? 4 : 0, hands: [handAt(-0.2, 0.9), handAt(0.36, 0.96)] });
      st.bag = [EX + 0.36, EZ + 0.06, 0];
      st.kick = jolt(f, 853, 6);
      st.focus = st.cam.pos.distanceTo(V(EX, 1.2, EZ)); st.cInf = 3; st.flash = fin(0.4); break;
    }
  }
  return st;
}
