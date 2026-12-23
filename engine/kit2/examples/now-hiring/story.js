// Now Hiring: Breakfast — shot plan (30 fps). Bulking. Job-interview parody in a small office (new set).
// Kwame (new, 20s, skinny, green hoodie) interviews breakfasts. Applicant #1: a rice cake (35 cal, 1 g protein) — "We'll be in
// touch": he rolls his office chair over and moves it off the applicant chair onto his desk corner. Fitnibz: Goal Presets →
// Bulking, Sort by Calories → Kodiak Power Cakes (220 cal, 15 g protein, real DB numbers). One grocery run later the POWER CAKES
// box sits on the applicant chair → "You're hired" (HIRED stamp). Twist: the rice cake's new job — his coffee mug's coaster.
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01 } from './kit.js';
import { SEATH, KZ, DTOP, ACH, RC_T } from './world.js';
export const TOTAL = 844;
export const KWAME = { jacket: '#3f9a5a', pants: '#3b3f52', boots: '#f4f1ea', hat: 'hair', hair: '#121212', skin: '#5a3524', muscle: 0, collar: '#3f9a5a' };
export const SHOTS = [
  { id: 1, a: 0, b: 109 }, { id: 2, a: 110, b: 352 }, { id: 3, a: 353, b: 620 }, { id: 4, a: 621, b: 720 }, { id: 5, a: 721, b: 843 },
].map((s) => ({ ...s, set: 'office' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const KX = -0.1;                                         // Kwame's home spot behind the desk
const cr = Math.cos(ACH.ry), sr = Math.sin(ACH.ry);
const onChair = (lx, lz) => [ACH.x + lx * cr + lz * sr, ACH.z - lx * sr + lz * cr];
const [RCX, RCZ] = onChair(0, -0.08);
const RC_UP = [RCX, 0.48 + 0.18, RCZ, 0, ACH.ry, 0];             // upright on the applicant chair seat
const RC_LIE = 0.0315;                                           // half thickness incl. the puffy rim
export const CORNER = [0.31, DTOP + RC_LIE, -0.4];              // flat on the desk's right-back corner
const RC_FLAT = [...CORNER, -Math.PI / 2, -0.15, 0];
const MUG0 = [0.045, DTOP, -0.42], MUG1 = [CORNER[0] + 0.1, DTOP + 2 * RC_LIE, CORNER[2]];
const CLIP_DESK = [-0.13, DTOP + 0.006, -0.3, -Math.PI / 2, 0, 0];
const lerpA = (a, b, k) => a.map((v, i) => lerp(v, b[i] ?? 0, k));
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, chairX: KX, rice: null, pbox: null, clip: CLIP_DESK, mug: MUG0 };
  const still = (p0, l0, fov = 46, creep = 0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, creep);
  switch (s.id) {
    case 1: st.cam = camKeys([{ f: 0, pos: V(0.22, 1.5, 3.6), look: V(0.22, 1.12, -0.9), fov: 46 }, { f: 109, pos: V(0.22, 1.47, 3.25), look: V(0.25, 1.13, -0.9), fov: 46 }], f, 0); break;
    case 2: case 4: st.cam = still(V(0.22, 1.36, 2.7), V(0.22, 1.04, -0.8), 52); break;
    case 3: st.cam = still(V(-0.41, 1.18, 1.95), V(-0.41, 1.06, -0.8), 48); break;
    case 5: st.cam = still(V(0.04, 1.62, 1.45), V(0.04, 0.97, -0.55), 46); break;
  }
  const C = st.cam.pos;
  /** hand target (card units) for a seated card at x: the point in the card plane on the camera ray through world point P */
  const cz = s.id === 5 ? -0.45 : KZ;   // shot 5: he leans in over the desk (card plane at the mug's depth so the hand on it is visible)
  const handTo = (x, P) => { const t = (cz - C.z) / (P[2] - C.z); return handAt(C.x + (P[0] - C.x) * t - x, C.y + (P[1] - C.y) * t); };
  const REST_L = [-0.2, 0.8], REST_R = [0.2, 0.8];
  let x = KX, hl = handAt(...REST_L), hr = handAt(...REST_R), expr = 'smile', look = 0, facing = 0, prop = null;
  // ---- rice cake placement (chair until the grab, then carried, then flat on the desk corner) ----
  const GRAB = 322, LIFT = 330, SET = 342, LET = 348;
  if (f < 621 || s.id >= 4) st.rice = f < GRAB ? (s.id >= 2 ? RC_UP : null) : RC_FLAT;
  if (s.id === 1) st.rice = null;                                // the chair is empty before applicant #1
  if (s.id >= 3) st.rice = RC_FLAT;
  if (s.id >= 4) st.pbox = [RCX, 0.48, RCZ, 0, ACH.ry, 0];
  if (s.id === 1) { expr = f > 60 ? 'grin' : 'smile'; look = 0.05; }
  if (s.id === 2) {
    // clipboard: pick up 140..152, read 152..296, put down 296..306
    const up = smooth((f - 140) / 12) * (1 - smooth((f - 296) / 10));
    const held = [x + 0.3, 0.98, KZ + 0.14, -0.15, 0.1, 0.06];
    st.clip = up <= 0 ? CLIP_DESK : lerpA(CLIP_DESK, held, up);
    if (up > 0) hr = f < 140 || f > 306 ? hr : (() => { const c = st.clip; return handTo(x, [c[0] - 0.09, c[1] - 0.15 * up, c[2]]); })();
    look = f < 216 ? 0.2 : f < 262 ? 0.4 : 0.2; facing = f < 216 ? 0.1 : f < 262 ? 0.2 : 0.1;
    expr = f < 180 ? 'smile' : f < 216 ? 'neutral' : f < 262 ? 'neutral' : f < 290 ? 'stern' : 'stern';
    if (f >= 290) { look = 0.35; facing = 0.2; }
    // roll right 306..318, reach 314..GRAB, carry GRAB..SET (upright → flat on the corner), let go, roll back 342..352
    const roll = smooth((f - 304) / 12) * (1 - smooth((f - 342) / 9));
    x = lerp(KX, 0.36, roll); st.chairX = x;
    const reach = smooth((f - 312) / 10);
    const rim = (p) => [p[0] - 0.195, p[1] + 0.02, p[2]];   // hand on the cake's left rim (never on its face)
    const gripUp = rim(RC_UP);
    if (f >= GRAB && f < SET) { const k = smooth((f - GRAB) / (SET - GRAB)); const mid = [0.66, 0.9, -0.5];
      const p = k < 0.5 ? lerpA(RC_UP.slice(0, 3), mid, smooth(k * 2)) : lerpA(mid, CORNER, smooth(k * 2 - 1));
      if (k < 0.5) p[2] = lerp(RC_UP[2], mid[2], smooth(k * 5));   // comes forward (in front of him) before it swings left
      st.rice = [p[0], p[1], p[2], lerp(0, -Math.PI / 2, smooth(k)), lerp(ACH.ry, -0.15, k), 0];
      hr = handTo(x, rim(p)); expr = 'stern'; }
    else if (f >= 306 && f < GRAB) { const g = handTo(x, gripUp); hr = [lerp(hr[0], g[0], reach), lerp(hr[1], g[1], reach)]; }
    else if (f >= SET && f < 352) { const k = smooth((f - SET - 2) / 7); const g = handTo(x, rim(CORNER)); const r = handAt(...REST_R); hr = [lerp(g[0], r[0], k), lerp(g[1], r[1], k)]; expr = 'smile'; }
    if (f >= 318) { look = 0.3; facing = 0.15; }
  }
  if (s.id === 3) { prop = 'phone'; hr = handAt(0.24, 0.9); look = -0.05; expr = f > 500 ? 'grin' : f > 440 ? 'smile' : 'neutral'; }
  if (s.id === 4) { look = 0.35; facing = 0.2; expr = f > 690 ? 'grin' : 'smile';
    const pump = smooth((f - 690) / 7); hr = [lerp(hr[0], handAt(0.3, 1.25)[0], pump), lerp(hr[1], handAt(0.3, 1.25)[1], pump)]; }
  if (s.id === 5) { // lift the mug 732..752, set it on the rice cake 752..764, let go 766..776
    const g0 = (P) => handTo(x, [P[0] - 0.055, P[1] + 0.06, P[2]]);   // hand on the mug's left side
    const k = smooth((f - 742) / 20);
    const arc = Math.sin(Math.PI * clamp01((f - 742) / 20)) * 0.12;
    const mp = f < 742 ? MUG0 : f < 762 ? [lerp(MUG0[0], MUG1[0], k), lerp(MUG0[1], MUG1[1], k) + arc, lerp(MUG0[2], MUG1[2], k)] : MUG1;
    st.mug = mp;
    const rest = handAt(...REST_R);
    if (f < 728) hr = rest;
    else if (f < 738) { const t = smooth((f - 728) / 10), gg = g0(MUG0); hr = [lerp(rest[0], gg[0], t), lerp(rest[1], gg[1], t)]; }
    else if (f < 768) hr = g0(mp);
    else { const t = smooth((f - 768) / 10), gg = g0(MUG1); hr = [lerp(gg[0], rest[0], t), lerp(gg[1], rest[1], t)]; }
    look = f < 770 ? 0.3 : 0.05; facing = f < 770 ? 0.15 : 0; expr = f > 790 ? 'grin' : 'smile';
  }
  if (s.id >= 5 || (s.id === 4 && false)) {}
  if (s.id === 5 && f >= 762) st.mug = MUG1;
  st.actors.push({ id: 'kwame', o: KWAME, view: 'front', x, y: 0, z: cz, blob: 0.35, op: { mode: 'sit', seat: SEATH, seed: 5, blink: blinkAt(f, 5), expr, look, facing, prop, overHead: true, hands: [hl, hr] } });
  st.focus = C.distanceTo(V(x, 1.1, KZ)); st.cInf = s.id === 1 ? 0.8 : 1.2;
  return st;
}
