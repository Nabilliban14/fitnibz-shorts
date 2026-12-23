// Fifteen Chips Is Not a Record — shot plan (30 fps). Rocco's living room turned record venue.
// Rocco (new lead, 30s, mustard sweater) attempts "the biggest snack for 160 calories"; the adjudicator (new, 40s woman, black
// blazer, white collar, clipboard) judges. Chips: 15 chips on a plate. Nibz chat -> popcorn. The judge scoops four 1-cup measures
// from the bowl (hand on every cup), flips her clipboard page to the NEW RECORD certificate, then (twist) flips to
// SMALLEST SNACK EVER ATTEMPTED next to the tiny chip plate Rocco holds up.
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01 } from './kit.js';
import { CT, RT } from './world.js';
export const TOTAL = 830;
export const ROCCO = { jacket: '#d9a521', pants: '#3b3f52', boots: '#5a3b2a', hat: 'hair', hair: '#2a1a12', skin: '#d9a07a', collar: '#d9a521' };
export const JUDGE = { jacket: '#1b1b22', pants: '#4a4f5c', boots: '#1b1b22', hat: 'pony', hair: '#5a3b2a', skin: '#c98f6a', collar: '#ffffff', lapel: true, armCol: '#5d6475', handCol: '#c98f6a' };
export const SHOTS = [
  { id: 1, a: 0, b: 63 }, { id: 2, a: 64, b: 185 }, { id: 3, a: 186, b: 340 }, { id: 4, a: 341, b: 471 },
  { id: 5, a: 472, b: 557 }, { id: 6, a: 558, b: 661 }, { id: 7, a: 662, b: 829 },
].map((s) => ({ ...s, set: 'room' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const RX = -0.35, RZ = -1.95, RZ2 = -1.84;          // Rocco by the coffee table (in front of the couch)
const RX2 = 0.3;                       // Rocco behind the record table, left of the judge
const JX = 1.0, JZ = -1.62;            // judge behind the record table
const JX7 = -1.25, JZ7 = -1.72;        // judge at the coffee table for the twist
const PLATE0 = [-0.15, CT.top, -1.36], BAG0 = [-0.74, CT.top, -1.5];
const BOWL1 = [0.6, RT.top, -1.36];
const SLOT = (i) => [0.8 + i * 0.13, RT.top, -1.44];
const SCOOP = [492, 514, 536, 558], SC_LEN = 22;
const FLIP1 = [600, 614], RAISE1 = [614, 628], FLIP2 = [694, 710], RAISE2 = [710, 724];
const L3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const seg = (f, a, b) => smooth((f - a) / (b - a));
/** hand target on a card plane (z = az) for a 3D point P, projected along the camera ray */
function reach(cam, ax, az, P) { const C = cam.pos, t = (az - C.z) / (P[2] - C.z); return handAt(C.x + t * (P[0] - C.x) - ax, C.y + t * (P[1] - C.y)); }
/** cup path for scoop cycle k (0..1): slot -> above bowl -> dipped -> above bowl -> slot */
function cupAt(i, k) {
  const s = SLOT(i), up = [s[0], s[1] + 0.1, s[2]], ab = [BOWL1[0], BOWL1[1] + 0.2, BOWL1[2]], dip = [BOWL1[0], BOWL1[1] + 0.06, BOWL1[2]];
  if (k < 0.18) return s;
  if (k < 0.32) return L3(s, up, smooth((k - 0.18) / 0.14));
  if (k < 0.45) return L3(up, ab, smooth((k - 0.32) / 0.13));
  if (k < 0.55) return L3(ab, dip, smooth((k - 0.45) / 0.1));
  if (k < 0.65) return L3(dip, ab, smooth((k - 0.55) / 0.1));
  if (k < 0.78) return L3(ab, up, smooth((k - 0.65) / 0.13));
  if (k < 0.9) return L3(up, s, smooth((k - 0.78) / 0.12));
  return s;
}
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const med = (cx, d0, d1, ly, z = -1.85, cy = 1.72) => camKeys([{ f: s.a, pos: V(cx, cy, z + d0), look: V(cx, ly, z), fov: 46 }, { f: s.b, pos: V(cx, cy, z + d1), look: V(cx, ly, z), fov: 46 }], f, 0);
  const still = (p0, p1, l0, l1, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  switch (s.id) {
    case 1: st.cam = still(V(0.32, 1.7, 3.75), V(0.32, 1.7, 3.75), V(0.32, 1.54, -2.0), V(0.32, 1.54, -2.0), 46); break;
    case 2: st.cam = med(-0.3, 3.7, 3.5, 0.72); break;
    case 3: st.cam = f < 269 ? med(-0.3, 3.3, 3.2, 0.62, -1.75, 1.64) : camKeys([{ f: 269, pos: V(-0.3, 0.96, 0.02), look: V(-0.3, 0.45, -1.35), fov: 46 }, { f: 340, pos: V(-0.3, 0.95, -0.05), look: V(-0.3, 0.45, -1.35), fov: 46 }], f, 0); break;
    case 4: st.cam = med(-0.75, 3.6, 3.45, 0.75); break;
    case 5: st.cam = med(0.7, 3.8, 3.8, 0.82, -1.5); break;
    case 6: st.cam = med(0.78, 3.42, 3.42, 0.85, -1.5); break;
    case 7: st.cam = med(-0.8, 3.7, 3.5, 0.75); break;
  }
  const cam = st.cam;
  // ---- props on the set ----
  st.cups = [0, 1, 2, 3].map((i) => SLOT(i));
  st.fill = [0, 1, 2, 3].map((i) => f >= SCOOP[i] + SC_LEN * 0.5);
  st.plate = PLATE0;
  st.bag = s.id <= 3 ? null : BAG0;
  st.bowl = s.id >= 5 ? BOWL1 : null;
  // ---- ROCCO ----
  const rRest = [handAt(-0.2, 0.92), handAt(0.2, 0.92)];
  let rOp = { expr: 'smile', look: 0, facing: 0, hands: rRest }, rx = RX;
  if (s.id === 1 || s.id === 2 || s.id === 3) {
    // holding the CHIPS bag: up proudly in shot 2, lowered in shot 3 while the other hand points at the plate
    let bh = [-0.27, 0.98];
    if (s.id === 2) bh = [-0.27, lerp(0.98, 1.1, seg(f, 70, 84))];
    if (s.id === 3) bh = [-0.27, f < 262 ? lerp(1.1, 0.95, seg(f, 186, 196)) : lerp(0.95, 1.32, seg(f, 254, 266))];
    st.bag = [RX + bh[0], bh[1] - 0.12, RZ + 0.1, 0, 0, 0];
    const bagHand = reach(cam, RX, RZ, [RX + bh[0], bh[1], RZ + 0.1]);
    if (s.id === 3) {
      const pt = seg(f, 200, 214), tip = reach(cam, RX, RZ, [PLATE0[0] + 0.05, PLATE0[1] + 0.35, PLATE0[2] - 0.15]);
      const r0 = handAt(0.2, 0.92); rOp.hands = [bagHand, [lerp(r0[0], tip[0], pt), lerp(r0[1], tip[1], pt)]];
      rOp.expr = f > 300 ? 'nervous' : f > 250 ? 'shock' : 'smile'; rOp.look = 0.15;
    } else { rOp.hands = [bagHand, handAt(0.2, 0.92)]; rOp.expr = s.id === 2 ? 'grin' : 'smile'; }
  }
  if (s.id === 4) { const ph = seg(f, 341, 350); rOp = { expr: f > 440 ? 'grin' : 'neutral', look: 0, facing: 0, prop: f >= 343 ? 'phone' : null, hands: [handAt(-0.2, 0.92), [lerp(handAt(0.2, 0.92)[0], handAt(0.1, 0.95)[0], ph), lerp(handAt(0.2, 0.92)[1], handAt(0.1, 0.95)[1], ph)]] }; }
  if (s.id === 5 || s.id === 6) {
    rx = RX2;
    // shot 5 opens with Rocco lowering the popcorn bowl onto the record table, both hands on its rim
    const low = seg(f, 472, 486), rel = seg(f, 488, 498);
    const b = s.id === 5 ? L3([0.56, RT.top + 0.14, -1.45], BOWL1, low) : BOWL1;
    st.bowl = b;
    const lh = reach(cam, RX2, RZ2, [b[0] - 0.17, b[1] + 0.13, b[2]]), rh = reach(cam, RX2, RZ2, [b[0] + 0.0, b[1] + 0.15, b[2] + 0.17]);
    const L0 = handAt(-0.2, 1.0), R0 = handAt(0.2, 1.0);
    const hold = s.id === 5 ? 1 - rel : 0;
    rOp = { expr: f > 575 ? 'grin' : 'smile', look: 0.3, facing: 0.15, hands: [[lerp(L0[0], lh[0], hold), lerp(L0[1], lh[1], hold)], [lerp(R0[0], rh[0], hold), lerp(R0[1], rh[1], hold)]] };
    if (f > 632) rOp.expr = 'grin';
  }
  if (s.id === 7) {
    // Rocco picks the chip plate up off the coffee table and holds it up, tilted to camera
    const reachK = seg(f, 664, 672), lift = seg(f, 672, 690);
    const hi = [RX - 0.26, 1.08, RZ + 0.22];
    const pY = lift < 0.5 ? lerp(PLATE0[1], hi[1], smooth(lift * 2)) : hi[1], pZ = lift < 0.5 ? PLATE0[2] : lerp(PLATE0[2], hi[2], smooth(lift * 2 - 1)), pX = lerp(PLATE0[0], hi[0], lift);
    st.plate = [pX, pY, pZ, 0, 0.75 * lift, 0];
    const grip = reach(cam, RX, RZ, [pX, pY + 0.01, pZ + 0.1]), L0 = handAt(-0.2, 0.92);
    rOp = { expr: f > 730 ? 'nervous' : 'smile', look: -0.2, facing: -0.15, hands: [[lerp(L0[0], grip[0], Math.max(reachK, lift)), lerp(L0[1], grip[1], Math.max(reachK, lift))], handAt(0.2, 0.92)] };
  }
  st.actors.push({ id: 'rocco', o: ROCCO, view: 'front', x: rx, y: 0, z: rx === RX2 ? RZ2 : RZ, blob: 0.45, op: { mode: 'stand', seed: 5, blink: blinkAt(f, 5), overHead: true, ...rOp } });
  // ---- JUDGE ----
  const jx = s.id === 7 ? JX7 : JX, jz = s.id === 7 ? JZ7 : JZ;
  let jOp = { expr: 'stern', look: s.id === 7 ? 0.2 : -0.2, facing: s.id === 7 ? 0.1 : -0.1 };
  // clipboard: left hand (right hand scoops) until the twist, then the right hand (it sits on Rocco's side)
  const side = 1;
  const F = s.id === 7 ? FLIP2 : FLIP1, R = s.id === 7 ? RAISE2 : RAISE1;
  const up = s.id === 5 || s.id === 6 ? 1 : seg(f, R[0], R[1]);
  const cx = side * lerp(0.27, 0.33, up), by = lerp(1.07, 1.18, up), bz = jz + 0.13;
  const flipK = f >= F[0] && f < F[1] ? Math.sin(Math.PI * (f - F[0]) / (F[1] - F[0])) : 0;
  st.clip = [jx + cx, by, bz, 0, 0, 0];
  st.pageRot = -1.45 * flipK;
  st.page = s.id === 7 ? (f >= (F[0] + F[1]) / 2 ? 'small' : 'rec') : f >= (FLIP1[0] + FLIP1[1]) / 2 ? 'rec' : 'log';
  const clipHand = reach(cam, jx, jz, [jx + cx + side * 0.125, by + 0.14, bz]);
  const freeRest = handAt(-side * 0.2, 0.95);
  let free = freeRest;
  if (flipK > 0 || (f >= F[0] - 6 && f < F[1] + 4)) {
    // free hand goes to the page's bottom corner and lifts it with the page
    const th = -1.45 * flipK, tip = [jx + cx - side * 0.08, by + 0.32 - 0.29 * Math.cos(th), bz + 0.03 - 0.29 * Math.sin(th)];
    const t = reach(cam, jx, jz, tip), k = f < F[0] ? seg(f, F[0] - 6, F[0]) : f >= F[1] ? 1 - seg(f, F[1], F[1] + 4) : 1;
    free = [lerp(freeRest[0], t[0], k), lerp(freeRest[1], t[1], k)];
  }
  // scooping: the right hand holds each measure by its handle from the slot to the bowl and back
  if (s.id === 5 || s.id === 6) {
    for (let i = 0; i < 4; i++) { const k = (f - SCOOP[i]) / SC_LEN; if (k < 0 || k > 1) continue;
      const c = cupAt(i, k); st.cups[i] = c;
      const handle = reach(cam, jx, jz, [c[0] + 0.03, c[1] + 0.112, c[2]]);
      const g = k < 0.15 ? smooth(k / 0.15) : k > 0.92 ? 1 - smooth((k - 0.92) / 0.08) : 1;
      free = [lerp(freeRest[0], handle[0], g), lerp(freeRest[1], handle[1], g)];
      jOp.look = -0.35; }
    if (f > 640) jOp.expr = 'smile';
  }
  if (s.id === 7) jOp.expr = f > 716 ? 'smile' : 'stern';
  jOp.hands = side < 0 ? [clipHand, free] : [free, clipHand];
  st.actors.push({ id: 'judge', o: JUDGE, view: 'front', x: jx, y: 0, z: jz, blob: 0.45, op: { mode: 'stand', seed: 11, blink: blinkAt(f, 11), overHead: true, ...jOp } });
  st.focus = cam.pos.distanceTo(V(cam.look.x, 1.1, -1.8));
  return st;
}
