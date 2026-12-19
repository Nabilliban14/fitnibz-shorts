// Eight P.M., Again — shot plan (30 fps). Pregnancy, TIME-LOOP format. Nina (new, 7 months pregnant) wants ice cream at 8 PM;
// her husband Leo (new) runs out through the open door and comes back with vanilla ("Not that one"), the clock rewinds to 8:00,
// chocolate ("Not that one"), rewinds again → Leo opens Fitnibz first: Health → Pregnancy, Sort by Protein → Halo Top Sea Salt
// Caramel (100 cal, 6 g protein) → one bite, "That one" → the clock finally moves: 8:01 → "Babe? Pickles."
import { smooth, V, camKeys, blinkAt, handAt, biteK, chewing, biteHand, mouthAt, BITE, EAT_ANG, lerp, clamp01 } from './kit.js';
import { CHAIR, CLOCK } from './world.js';
export const TOTAL = 1060;
export const NINA = { jacket: '#f06ea9', belly: '#f06ea9', pants: '#3d4a7a', boots: '#f4f1ea', hat: 'pony', hair: '#5a3020', skin: '#e0ac84', collar: '#ffffff' };
export const LEO = { jacket: '#2a9d8f', pants: '#4a4f63', boots: '#2b2e36', hat: 'hair', hair: '#1a1a1a', skin: '#a8714a', collar: '#f4f1ea', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 164 }, { id: 2, a: 165, b: 242 }, { id: 3, a: 243, b: 320 }, { id: 4, a: 321, b: 363 }, { id: 5, a: 364, b: 442 },
  { id: 6, a: 443, b: 490 }, { id: 7, a: 491, b: 574 }, { id: 8, a: 575, b: 811 }, { id: 9, a: 812, b: 897 }, { id: 10, a: 898, b: 1003 }, { id: 11, a: 1004, b: 1059 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const NX = CHAIR.x, NZ = CHAIR.front + 0.04, LX = 0.32, LZ = -1.85;
export const PX = -0.12, PY = 0.55; // pint in Nina's left hand, low over her lap
const BITE0 = 839;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, clock: [8, 0], pints: {}, rewind: 0, loop: 1 };
  const nina = (op) => st.actors.push({ id: 'nina', o: NINA, view: 'front', x: NX, y: 0, z: NZ, blob: 0.4, op: { mode: 'sit', seat: CHAIR.seat, seed: 5, blink: blinkAt(f, 3), facing: 0.15, look: 0.2, expr: 'smile', hands: [handAt(-0.13, 0.66), handAt(0.13, 0.66)], ...op } });
  const leo = (op, x = LX, z = LZ, extra = {}) => st.actors.push({ id: 'leo', o: LEO, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 5), facing: -0.15, look: -0.2, expr: 'smile', hands: [handAt(-0.2, 0.86), handAt(0.2, 0.86)], ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 6 ? k * (1 - (f - s.a) / 6) : 0);
  const wide = () => still(V(0.15, 1.55, 2.4), V(0.15, 1.54, 2.2), V(0.15, 1.2, -2.4), 56);
  const shake = (f0, f1) => (f > f0 && f < f1 ? 9 * Math.sin((f - f0) * Math.PI * 2 / 12) * (1 - clamp01((f - f1 + 6) / 6)) : 0);
  // Leo comes back through the open door (hallway) holding a pint in his screen-left hand, offers it to Nina
  const comeBack = (kind, f0, no) => {
    const w = smooth((f - f0) / 24), x = lerp(1.02, 0.27, w), z = lerp(-3.45, -1.5, w), off = smooth((f - f0 - 26) / 8) * (1 - smooth((f - no - 18) / 10));
    const h = handAt(lerp(-0.22, -0.36, off), lerp(1.22, 1.12, off));
    leo({ overHead: true, mode: w > 0.02 && w < 0.98 ? 'march' : 'stand', phase: f / 6, expr: f > no + 16 ? 'nervous' : 'grin', look: -0.3, hands: [h, handAt(0.2, 0.86)] }, x, z);
    const hx = (h[0] - 300) * 0.00216, hy = (975 - h[1]) * 0.00216;
    st.pints[kind] = [x + hx - 0.06, hy - 0.07, z + 0.08, 0];
    nina({ expr: f > no - 2 ? 'stern' : 'smile', look: 0.35, headTilt: shake(no, no + 26) });
    st.focus = st.cam.pos.distanceTo(V(NX, 1.0, NZ)); st.cInf = 0.8;
  };
  // rewind: clock hands spin back to 8:00, both reset to their 8 PM places
  const rewind = (f0, f1) => { const k = clamp01((f - f0) / (f1 - f0)); const mins = Math.round((1 - smooth(k)) * 150 / 5) * 5; st.clock = [8 + Math.floor(mins / 60), mins % 60]; st.rewind = f < f1 + 4 ? 1 - clamp01((f - f1) / 4) : 0; };
  switch (s.id) {
    case 1: { // Eight P.M. Nina is seven months pregnant, and she wants ice cream.
      st.cam = wide();
      nina({ expr: f > 118 ? 'grin' : 'smile', look: f > 118 ? 0.35 : 0.2, headTilt: f > 125 ? 4 * Math.sin(f * 0.12) : 0, hands: f > 118 ? [handAt(-0.13, 0.66), handAt(0.16, 0.95)] : [handAt(-0.13, 0.66), handAt(0.13, 0.66)] });
      leo({ look: -0.4, expr: f > 140 ? 'nervous' : 'smile' });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.8)); st.cInf = 0.6; break;
    }
    case 2: { // Her husband Leo runs to the store. (side view, out through the open door into the hallway)
      st.cam = wide();
      const w = clamp01((f - 199) / 36), x = lerp(LX, 1.02, smooth(clamp01(w * 1.45))), z = lerp(LZ, -4.3, w);
      if (f < 198) leo({ expr: 'grin', look: -0.4, hands: [handAt(-0.2, 0.86), handAt(0.25, 1.2)] });
      else if (z > -4.25) st.actors.push({ id: 'leoS', o: LEO, view: 'side', dir: [0.5, -1], x, y: 0, z, blob: 0.4, op: { mode: 'march', phase: (f - 199) / 7, seed: 9, expr: 'grin', blink: 0 } });
      nina({ look: 0.45, expr: 'grin' });
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.0, -2.3)); st.cInf = 0.6; st.flash = fin(); break;
    }
    case 3: { // Vanilla. "Not that one."
      st.cam = camKeys([{ f: 243, pos: V(0.15, 1.55, 2.4), look: V(0.15, 1.2, -2.4), fov: 56 }, { f: 262, pos: V(0.15, 1.55, 2.4), look: V(0.15, 1.2, -2.4), fov: 56 }, { f: 290, pos: V(-0.15, 1.45, 1.1), look: V(-0.15, 1.05, -2.0), fov: 50 }, { f: 320, pos: V(-0.15, 1.44, 1.0), look: V(-0.15, 1.05, -2.0), fov: 50 }], f, 0);
      comeBack('van', 243, 274); st.flash = fin(); break;
    }
    case 4: { // Eight P.M. Again. (rewind, LOOP 2)
      st.cam = wide(); st.loop = 2; rewind(321, 337);
      nina({}); leo({ expr: f > 337 ? 'shock' : 'nervous', look: -0.6, headTilt: -6 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.8)); st.cInf = 0.6; break;
    }
    case 5: { // Chocolate. "Not that one."
      st.cam = camKeys([{ f: 364, pos: V(0.15, 1.55, 2.4), look: V(0.15, 1.2, -2.4), fov: 56 }, { f: 380, pos: V(0.15, 1.55, 2.4), look: V(0.15, 1.2, -2.4), fov: 56 }, { f: 408, pos: V(-0.15, 1.45, 1.1), look: V(-0.15, 1.05, -2.0), fov: 50 }, { f: 442, pos: V(-0.15, 1.44, 1.0), look: V(-0.15, 1.05, -2.0), fov: 50 }], f, 0);
      st.loop = 2; comeBack('choc', 362, 393); st.flash = fin(); break;
    }
    case 6: { // Eight P.M. Again. (rewind, LOOP 3; Leo already has his phone out, low)
      st.cam = wide(); st.loop = 3; rewind(443, 459);
      nina({}); leo({ prop: 'phone', expr: f > 466 ? 'stern' : 'shock', look: -0.6, headTilt: -6, hands: [handAt(-0.2, 0.86), handAt(0.2, 0.9)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.8)); st.cInf = 0.6; break;
    }
    case 7: case 8: { // This time, Leo opens Fitnibz first. (phone up) → phone overlay
      st.cam = still(V(0.35, 1.45, 1.05), V(0.35, 1.45, 0.92), V(0.25, 1.15, -1.85), 46); st.loop = 3;
      const up = smooth((f - 512) / 14);
      leo({ prop: 'phone', expr: f > 700 ? 'grin' : 'smile', look: 0.1, facing: 0, hands: [handAt(lerp(-0.2, -0.12, up), lerp(0.86, 1.14, up)), handAt(lerp(0.2, 0.15, up), lerp(0.9, 1.2, up))] });
      nina({ look: 0.4 });
      st.focus = st.cam.pos.distanceTo(V(LX, 1.3, LZ)); st.flash = s.id === 7 ? fin() : 0;
      st.cInf = f < 578 ? 1.5 : 1.5 + 12 * smooth((f - 578) / 10) * (1 - smooth((f - 786) / 10)); break;
    }
    case 9: case 11: { // One bite. "That one." / "Babe? Pickles."
      st.cam = s.id === 9 ? still(V(-0.2, 1.3, 1.35), V(-0.2, 1.29, 1.2), V(-0.2, 1.0, -1.75), 46) : still(V(-0.18, 1.32, 1.45), V(-0.18, 1.31, 1.32), V(-0.18, 1.02, -1.75), 46);
      st.clock = s.id === 9 ? [8, 0] : [8, 1];
      const op = { mode: 'sit', seat: CHAIR.seat, seed: 5, prop: 'spoon', propAng: EAT_ANG, facing: 0.15 };
      const k = s.id === 9 ? biteK(f, [BITE0], 5, 5, 6) : 0, dip = s.id === 9 ? smooth((f - 834) / 3) * (1 - smooth((f - 837) / 2)) : 0;
      const U = mouthAt(NINA, op).u, b0 = BITE.spoon, ca = Math.cos(EAT_ANG), sa = Math.sin(EAT_ANG), bx = (b0[0] * ca - b0[1] * sa) * U, by = -(b0[0] * sa + b0[1] * ca) * U;
      const rest = [PX - bx, PY + 0.16 - by - 0.05 * dip], food = s.id === 9 && f >= 836 && f <= BITE0 + 7;
      const exprN = s.id === 9 ? (k > 0.6 ? 'shock' : chewing(f, [BITE0]) ? 'smile' : f > 864 ? 'grin' : 'smile') : f > 1030 ? 'grin' : 'smile';
      // hand-off (shot 9 start): Leo holds the Halo pint out by its right side, Nina's left hand takes it by its left side
      // (both hands on it 818–824), then she brings it to her lap; she has been waiting with the spoon in her right hand.
      const LX9 = 0.0, LZ9 = -1.38, HO = [-0.4, 0.84], S0 = [LX9 - 0.3 - 0.1, 0.92], LAP = [NX + PX, PY];
      let P = LAP, pz = NZ + 0.06, leoH = null, ninaReach = 1, nOff = 0.075;
      if (s.id === 9 && f < 830) {
        const a = smooth((f - 812) / 6), b = smooth((f - 824) / 6);
        P = f < 824 ? [lerp(S0[0], HO[0], a), lerp(S0[1], HO[1], a)] : [lerp(HO[0], LAP[0], b), lerp(HO[1], LAP[1], b)];
        pz = lerp(-1.3, NZ + 0.06, b); ninaReach = a;
        if (f < 826) leoH = handAt(P[0] + 0.1 - LX9, P[1] + 0.06);
        nOff = lerp(0.105, 0.075, b);
      }
      const ninaL = ninaReach >= 1 ? handAt(P[0] - nOff - NX, P[1] + 0.06) : (() => { const r = handAt(-0.13, 0.66), t = handAt(P[0] - nOff - NX, P[1] + 0.06); return [lerp(r[0], t[0], ninaReach), lerp(r[1], t[1], ninaReach)]; })();
      const up = s.id === 9 ? 1 - smooth((f - 824) / 8) : 0, restU = [lerp(rest[0], 0.2, up), lerp(rest[1], 0.82, up)];
      nina({ prop: 'spoon', propAng: EAT_ANG, overHead: true, spoonFood: food, spoonFoodColor: '#e3b56a', expr: exprN, look: s.id === 11 ? 0.5 : 0.2, headTilt: s.id === 11 ? -6 : 0,
        hands: [ninaL, biteHand(NINA, op, k, restU, 'spoon', EAT_ANG)] });
      st.pints.halo = [P[0], P[1], pz, 0];
      const clasp = [handAt(-0.06, 1.02), handAt(0.06, 1.02)];
      const back = s.id === 9 ? smooth((f - 826) / 6) : 1, lh = leoH || clasp[0];
      const leoL = leoH ? leoH : [lerp(handAt(-0.33, 0.96)[0], clasp[0][0], back), lerp(handAt(-0.33, 0.96)[1], clasp[0][1], back)];
      if (s.id === 9) leo({ overHead: true, expr: f > 868 ? 'grin' : 'nervous', look: -0.4, hands: [leoL, clasp[1]] }, LX9, LZ9);
      else leo({ expr: f > 1010 ? 'shock' : 'grin', look: -0.4, headTilt: f > 1035 ? 3 * Math.sin((f - 1035) * 0.5) : 0, hands: clasp }, LX9, LZ9);
      st.focus = st.cam.pos.distanceTo(V(NX, 1.0, NZ)); st.cInf = 1.6; st.flash = fin(); if (s.id === 11) st.kick = 0; break;
    }
    case 10: { // The clock finally moves. Eight-oh-one.
      st.cam = still(V(CLOCK[0] + 0.05, 2.05, -1.15), V(CLOCK[0] + 0.05, 2.06, -1.3), V(CLOCK[0], 2.12, CLOCK[2]), 40);
      st.clock = f >= 934 ? [8, 1] : [8, 0];
      st.kick = f >= 934 && f < 941 ? f - 934 : 0;
      st.focus = st.cam.pos.distanceTo(V(CLOCK[0], CLOCK[1], CLOCK[2])); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
