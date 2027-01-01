// The Seagull Eats Better Than Him (Jan 2, 2027, bulking, Type B) — shot plan (30 fps, voice 32.76 s → N = 983). See PLAN.md.
// 1 sunrise wide: Rohan fishing off the pier · 2 on the cooler: turkey sandwich on thin diet bread, real bites; numbers card ·
// 3 last bite, "7:00 AM" — brushes off the crumbs · 4 a seagull on the railing gulps a whole fish; Rohan stares · 5 phone: search
// "bread" → Filters → Macros → Goal Presets → Bulking → Dave's Killer Bread 21 Whole Grains → Meets every filter (Brook Hollow H-E-B) ·
// 6 same turkey, same pier: thick seeded sandwich, bites · 7 still no fish (slack line); he holds the sandwich up like a trophy catch.
import { smooth, V, camKeys, blinkAt, handAt, lerp, chewing, biteK, biteHand, BITE } from './kit.js';
import { COOLER } from './world.js';
export const TOTAL = 983;
export const ROHAN = { jacket: '#c8643a', vest: '#6f7f4a', pants: '#a88f5f', boots: '#5a3b22', hat: 'hair', style: 'swoop', hair: '#1b1b22', skin: '#b97a52', collar: '#c8643a', stubble: '#3a2a24' };
export const SHOTS = [
  { id: 1, a: 0, b: 145 }, { id: 2, a: 146, b: 338 }, { id: 3, a: 339, b: 392 }, { id: 4, a: 393, b: 480 }, { id: 5, a: 481, b: 810 },
  { id: 6, a: 811, b: 870 }, { id: 7, a: 871, b: 982 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const GX = 0.35, GZ = -0.5, SX = COOLER.x, SZ = COOLER.z + 0.28;
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
const TIP = [1.95, 2.35, -0.75];
const PROPPED = { a: [1.0, 0.0, -0.95], b: [TIP[0], TIP[1] - 0.15, TIP[2] - 0.2] }, PLINE = [TIP[0] + 0.25, -1.2, TIP[2] - 0.2];
// sandwich bites (share left drops 0.2 per bite); the thin diet-bread one is gone after the fifth
export const B_THIN = [168, 212, 252, 296, 342], B_THICK = [824, 850];
const SANG = -0.55;
const leftAt = (f, bites) => Math.max(0, 1 - 0.2 * bites.filter((b) => f >= b + 7).length);
function setBite(left) { const L = -3 + 50 * left; BITE.sandw = [(L - (left < 0.999 ? 6 : 0) - 2) * 1.6, 0]; }
export const GULLS = { tilt: [440, 450, 468, 478], fish: [450, 466], bulge: [464, 478] };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'pier', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0.12, cam: null, rod: PROPPED, lineEnd: PLINE, gull: null };
  const still = (p0, p1, l0, fov = 50, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const seated = (op) => st.actors.push({ id: 'rohan', o: ROHAN, view: 'front', x: SX, y: 0, z: SZ, blob: 0, op: { mode: 'sit', seat: COOLER.top, seed: 21, expr: 'smile', facing: 0, ...op } });
  // eating a held sandwich on the cooler (computed bites at the mouth, arm over the head the whole shot)
  const eat = (bites, thick, extra = {}) => {
    const left = leftAt(f, bites); setBite(left);
    const op = { mode: 'sit', seat: COOLER.top, prop: left > 0.01 ? 'sandw' : null, propAng: SANG, overHead: true, thick, barLeft: left };
    const rest = [0.17, 0.8];
    const hR = biteHand(ROHAN, op, biteK(f, bites), rest, 'sandw', SANG), k = biteK(f, bites);
    seated({ ...op, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', look: k > 0.2 ? 0 : 0.05, hands: [handAt(-0.14, 0.64), hR], ...extra });
    st.sandW = handWorld(st.cam, SX, SZ, (hR[0] - 300) * 0.00216 + 0.02, (975 - hR[1]) * 0.00216 + 0.06, 0.05);
    return { left, k };
  };
  switch (s.id) {
    case 1: { // Rohan is bulking, and he fishes off the pier every Saturday at sunrise. (wide: standing, rod out over the right railing, the sun behind)
      st.cam = still(V(-1.0, 1.6, 3.4), V(-0.95, 1.6, 3.2), V(0.9, 1.45, -0.9), 54);
      const hb = [0.24, 1.0], hr = [0.06 + 0.04 * Math.sin(f * 0.25), 1.06 + 0.04 * Math.cos(f * 0.25)];
      st.actors.push({ id: 'rohan', o: ROHAN, view: 'front', x: GX, y: 0, z: GZ, blob: 0.45, op: { mode: 'stand', seed: 21, expr: f > 60 ? 'grin' : 'smile', facing: 0.4, look: 0.8, hands: [handAt(...hr), handAt(...hb)] } });
      st.rod = { a: handWorld(st.cam, GX, GZ, hb[0], hb[1], 0.06), b: TIP }; st.lineEnd = [TIP[0] + 0.25, -1.2, TIP[2]];
      st.focus = st.cam.pos.distanceTo(V(GX, 1.2, GZ)); st.cInf = 0.8; break;
    }
    case 2: { // Lunch is a turkey sandwich on diet bread. Two slices: ninety calories, five grams of protein.
      st.cam = still(V(-0.62, 1.32, 3.05), V(-0.62, 1.32, 2.9), V(0.12, 0.92, -0.8), 50);
      eat(B_THIN, 0);
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = 1.2; break;
    }
    case 3: { // He eats it by seven A.M. (last bite, then he brushes the crumbs off his hands)
      st.cam = still(V(-0.5, 1.3, 2.75), V(-0.5, 1.3, 2.65), V(0.1, 0.92, -0.8), 50);
      if (f < 352) eat(B_THIN, 0);
      else { const h = biteHand(ROHAN, { mode: 'sit', seat: COOLER.top, prop: 'sandw', propAng: SANG }, biteK(f, B_THIN), [0.17, 0.8], 'sandw', SANG), m = smooth((f - 356) / 8);
        const br = Math.sin((f - 364) * 0.9) * smooth((f - 364) / 4) * (1 - smooth((f - 384) / 6));
        const hR = [h[0] + (handAt(0.06, 0.8)[0] - h[0]) * m, h[1] + (handAt(0.06, 0.8)[1] - h[1]) * m], hL0 = handAt(-0.14, 0.64), hL1 = handAt(-0.06, 0.78);
        seated({ overHead: true, expr: chewing(f, B_THIN) ? 'smile' : 'grin', look: -0.2 * m, headTilt: -3 * m,
          hands: [[hL0[0] + (hL1[0] - hL0[0]) * m + 0.03 / 0.00216 * br, hL0[1] + (hL1[1] - hL0[1]) * m], [hR[0] - 0.03 / 0.00216 * br, hR[1]]] }); }
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = 1.2; break;
    }
    case 4: { // Then he watches a seagull eat a whole fish. (the gull on the railing beyond him; Rohan turns to stare)
      st.cam = still(V(-0.1, 1.42, 2.45), V(-0.08, 1.42, 2.37), V(0.34, 1.08, -1.0), 54);
      const T = GULLS;
      const tilt = smooth((f - T.tilt[0]) / (T.tilt[1] - T.tilt[0])) * (1 - smooth((f - T.tilt[2]) / (T.tilt[3] - T.tilt[2])));
      st.gull = { tilt, fish: smooth((f - T.fish[0]) / (T.fish[1] - T.fish[0])), bulge: Math.max(0, Math.min(1, (f - T.bulge[0]) / (T.bulge[1] - T.bulge[0]))), hop: f > 470 ? Math.max(0, Math.sin((f - 470) / 10 * Math.PI)) : 0 };
      if (f < T.bulge[0]) st.gull.bulge = 0;
      const turn = smooth((f - 400) / 10);
      seated({ expr: f > 446 ? 'shock' : 'smile', facing: 0.5 * turn, look: 0.9 * turn, headTilt: f > 446 ? 5 : 0, hands: [handAt(-0.14, 0.64), handAt(0.14, 0.64)] });
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.1, -1.4)); st.cInf = 0.9; break;
    }
    case 5: { // So he opens Fitnibz … twelve grams of protein. (phone on the left, Rohan on the cooler on the right)
      st.cam = still(V(SX - 0.34, 1.18, 2.35), V(SX - 0.34, 1.18, 2.3), V(SX - 0.34, 0.95, SZ), 50);
      st.gull = { tilt: 0, fish: 1, bulge: 0 }; st.lamps = false;
      seated({ prop: 'phone', overHead: true, expr: f > 740 ? 'grin' : f > 600 ? 'smile' : 'neutral', facing: -0.1, look: -0.3, hands: [handAt(-0.12, 0.64), handAt(0.2, 0.86)] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = 1.5 + 9 * smooth((f - 490) / 10) * (1 - smooth((f - 796) / 10)); break;
    }
    case 6: { // Same turkey. Same pier. (the thick seeded sandwich, real bites)
      st.cam = still(V(-0.6, 1.32, 2.95), V(-0.6, 1.32, 2.82), V(0.15, 0.92, -0.8), 50);
      st.gull = { tilt: 0, fish: 1, bulge: 0 };
      eat(B_THICK, 1);
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = 1.1; break;
    }
    case 7: { // Still no fish. But lunch is finally a keeper. (slack line; then he raises the sandwich high like a trophy catch)
      st.cam = still(V(-0.1, 1.4, 3.0), V(-0.1, 1.4, 2.88), V(0.2, 1.05, -0.8), 50);
      st.gull = { tilt: 0, fish: 1, bulge: 0 };
      const left = 0.6; setBite(left);
      const up = smooth((f - 918) / 12), shrug = f < 910 ? smooth((f - 880) / 8) * (1 - smooth((f - 902) / 8)) : 0;
      const hR = [lerp(0.17, 0.34, up), lerp(0.8, 1.36, up) + 0.06 * shrug], hL = up > 0 ? [lerp(-0.14, -0.22, up), lerp(0.64, 0.8, up)] : [lerp(-0.14, -0.3, shrug), 0.64 + 0.3 * shrug];
      seated({ prop: 'sandw', propAng: lerp(SANG, -0.3, up), overHead: true, thick: 1, barLeft: left, expr: f > 920 ? 'grin' : 'neutral', look: f < 910 ? 0.7 : 0, facing: f < 910 ? 0.4 : 0, headTilt: f < 910 ? -4 : 3 * up,
        hands: [handAt(...hL), handAt(...hR)] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.1, SZ)); st.cInf = 1.0; break;
    }
  }
  return st;
}
