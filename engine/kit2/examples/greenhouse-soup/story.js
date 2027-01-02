// Only Thing Not Growing (Jan 3, 2027, bulking, Type B, 12:00 PM) — shot plan (30 fps, voice 30.20 s → N = 912). See PLAN.md.
// 1 wide, on the lunch crate by the potting bench: Luca unscrews the thermos cup-lid, pours the Progresso Light broth, sets the thermos down ·
// 2 medium: sips (computed at the mouth) · 3 aisle: walks with the watering can, water from the rose onto the seedling trays ·
// 4 back on the crate: tips the empty cup — one last drop · 5 high wide over the rows, Luca watering, 400 PLANTS ·
// 6 beside the tall staked tomatoes (they stretch a little more), he looks up · 7 phone: Nibz chat → Campbell's Chunky card → sheet + Far West H-E-B ·
// 8 next day, same crate: same thermos pours thick chunky soup with dumplings, sip · 9 beside the tomatoes, cup raised, proud nod.
import { smooth, V, camKeys, handAt, lerp, chewing, biteK, biteHand, BITE } from './kit.js';
import { CRATE } from './world.js';
export const TOTAL = 912;
export const LUCA = { build: 'lanky', jacket: '#c8643a', collar: '#c8643a', apron: '#6f7f3a', smudge: '#5a4a35', pants: '#b89b6a', boots: '#2f4a3a', hat: 'hair', style: 'wavy', hair: '#c9963a', stubble: '#b8925e', skin: '#f1c9a5' };
export const SHOTS = [
  { id: 1, a: 0, b: 141 }, { id: 2, a: 142, b: 218 }, { id: 3, a: 219, b: 339 }, { id: 4, a: 340, b: 392 }, { id: 5, a: 393, b: 457 },
  { id: 6, a: 458, b: 527 }, { id: 7, a: 528, b: 735 }, { id: 8, a: 736, b: 809 }, { id: 9, a: 810, b: 911 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const SX = 2.45, SZ = CRATE.z1 + 0.05, SEAT = CRATE.top; // Luca on the crate (card just in front of its front edge)
const TX = -2.75, TZ = 0.2;                                // Luca beside the tomatoes
const UM = 0.00484 * 1.2;                                          // one toon "u" in metres (lanky build)
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const SET_DX = -0.3, SET_Y = SEAT + 0.012;                 // thermos standing on the crate beside him
const SET_HAND = [SET_DX, SET_Y + 24 * UM];                // hand grip for a thermos whose base is on the crate
// thermos-cup grip on top of the thermos (lid): thermos hand + (0, 34u) for an upright thermos
const lidOn = (th) => [th[0], th[1] + 34 * UM];
export const SIPS2 = [152, 188], SIP8 = [784], BITE_K = (f, s) => biteK(f, s, 7, 8, 8);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'gh', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, grow: 0 };
  const still = (p0, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0, look: l0, fov }], f, 0); // static: no shimmer on the foliage
  const seated = (op) => st.actors.push({ id: 'luca', o: LUCA, view: 'front', x: SX, y: 0, z: SZ, blob: 0, op: { mode: 'sit', seat: SEAT, seed: 5, expr: 'smile', facing: 0, fr: f, ...op } });
  const standing = (x, z, op) => st.actors.push({ id: 'luca', o: LUCA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 5, expr: 'smile', facing: 0, fr: f, ...op } });
  const wideCam = () => still(V(2.12, 1.04, 2.05), V(2.45, 0.74, -0.7), 50);
  const medCam = () => still(V(2.25, 1.22, 1.75), V(2.45, 0.92, -0.6), 50, V(2.25, 1.22, 1.66));
  const tomCam = () => still(V(-1.05, 1.35, 3.55), V(-3.0, 1.2, -0.4), 50, V(-1.08, 1.35, 3.45));
  // sip: cup in the right hand (screen right), rim computed onto the mouth; the thermos stands on the crate
  const sip = (sips, soup, lvl0, extra = {}) => {
    const k = BITE_K(f, sips), ang = -1.05 * k, op = { mode: 'sit', seat: SEAT, seed: 5, prop: 'tcup', propAng: ang, overHead: true };
    const hR = biteHand(LUCA, op, k, [0.1, 0.66], 'tcup', ang), done = sips.filter((b) => f >= b + 12).length;
    seated({ ...op, soup, lvl: Math.max(0, lvl0 - 0.35 * done), expr: k > 0.5 ? 'shock' : chewing(f, sips) ? 'smile' : 'grin', look: k > 0.2 ? 0 : 0.05,
      items: [{ kind: 'thermos', dx: SET_DX, y: SET_Y, lid: 0, steam: 0.6 }], hands: [H([-0.2, 0.5]), hR], ...extra });
    return k;
  };
  // pour: thermos in the left hand tilts toward the cup in the right hand; stream + rising level
  const pourPose = (t, soup, lvl0 = 0) => { // t 0..1 over the pour
    const tilt = smooth(t / 0.25) * (1 - smooth((t - 0.8) / 0.2)), th = lerp2([-0.1, 0.72], [-0.13, 0.88], tilt), cup = [0.08, 0.64];
    const flow = t > 0.22 && t < 0.86 ? 1 : 0, lvl = lvl0 + (1 - lvl0) * smooth((t - 0.25) / 0.55);
    return { prop0: 'thermos', prop0Ang: 1.95 * tilt, lid: 0, steam: 0.5 * (1 - tilt), prop: 'tcup', propAng: 0, soup, lvl, pour: flow, hands: [H(th), H(cup)] };
  };
  switch (s.id) {
    case 1: { // Luca is bulking, and his lunch is a thermos of Progresso Light soup.  (unscrew → lift & flip the cup → pour → set the thermos down)
      st.cam = wideCam();
      const th0 = [-0.08, 0.7];
      let op;
      if (f < 58) { // both hands on the thermos: left holds the body, right twists the cup-lid
        const reach = smooth((f - 8) / 10), tw = f > 20 ? Math.sin((f - 20) * 0.9) * 0.012 : 0, L = lidOn(th0);
        op = { prop0: 'thermos', prop0Ang: 0, lid: 1, hands: [H(th0), H(lerp2([0.2, 0.55], [L[0] + tw, L[1]], reach))], expr: f > 24 ? 'grin' : 'smile', look: -0.15 };
      } else if (f < 74) { // the cup comes off and flips upright into the right hand
        const k = smooth((f - 58) / 14), L = lidOn(th0);
        op = { prop0: 'thermos', prop0Ang: 0, lid: 0, steam: smooth((f - 58) / 8), prop: 'tcup', propAng: Math.PI * (1 - k), lvl: 0, hands: [H(th0), H(lerp2(L, [0.08, 0.64], k))], expr: 'grin', look: 0 };
      } else if (f < 116) { op = { ...pourPose((f - 74) / 42, 'light'), expr: f > 92 ? 'smile' : 'grin', look: 0.05 };
        const a = lerp2(th0, [-0.1, 0.72], smooth((f - 74) / 4)); if (f < 80) op.hands[0] = H(a);
      } else { // sets the thermos down on the crate beside him, lets go
        const k = smooth((f - 116) / 14), hL = lerp2([-0.1, 0.72], SET_HAND, k), rel = f >= 131;
        op = rel ? { prop: 'tcup', propAng: 0, soup: 'light', lvl: 1, items: [{ kind: 'thermos', dx: SET_DX, y: SET_Y, lid: 0, steam: 0.6 }], hands: [H(lerp2(SET_HAND, [-0.2, 0.5], smooth((f - 131) / 8))), H([0.1, 0.66])] }
          : { prop0: 'thermos', prop0Ang: 0, lid: 0, steam: 0.6, prop: 'tcup', propAng: 0, soup: 'light', lvl: 1, hands: [H(hL), H([0.08 + 0.02 * k, 0.64 + 0.02 * k])] };
        op.expr = 'grin'; op.look = -0.1;
      }
      seated({ overHead: true, ...op });
      st.focus = st.cam.pos.distanceTo(V(SX, 0.9, SZ)); st.cInf = 0.9; break;
    }
    case 2: { // Two cups: a hundred forty calories.  (medium: sips)
      st.cam = medCam(); sip(SIPS2, 'light', 1);
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = 1.2; break;
    }
    case 3: { // He works in a greenhouse. The plants get fed every two hours.  (walks the aisle toward camera, watering the right-hand trays)
      st.cam = still(V(0.1, 1.55, -0.75), V(0.32, 1.02, -6.5), 50, V(0.1, 1.55, -0.85));
      const z = lerp(-5.4, -3.55, (f - 219) / 120), pourK = smooth((f - 226) / 8);
      standing(0.2, z, { mode: 'stroll', phase: (f - 219) / 26, prop: 'wcan', propAng: 0.62 * pourK, streamY: pourK > 0.6 ? 975 - 0.93 / 0.00216 : null, expr: 'smile', look: 0.35, facing: 0.15,
        hands: [H([-0.2, 0.86]), H([0.5, 1.16])] });
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.3, z)); st.cInf = 0.7; break;
    }
    case 4: { // Luca gets the soup.  (back on the crate: the cup tipped all the way up, one last drop)
      st.cam = medCam();
      const k = 1 - smooth((f - 380) / 8), ang = -1.05 * k /* same computed sip pose as shot 2 (rim on the lips, base low on the hand side); lowered from 380 */, op = { mode: 'sit', seat: SEAT, seed: 5, prop: 'tcup', propAng: ang, overHead: true };
      const hR = biteHand(LUCA, op, k, [0.1, 0.66], 'tcup', ang);
      seated({ ...op, soup: 'light', lvl: 0, drop: f > 356 && f < 378 ? smooth((f - 356) / 20) : 0, expr: f > 386 ? 'nervous' : k > 0.5 ? 'shock' : 'neutral', headTilt: 0,
        items: [{ kind: 'thermos', dx: SET_DX, y: SET_Y, lid: 0, steam: 0 }], hands: [H([-0.2, 0.5]), hR] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = 1.2; break;
    }
    case 5: { // He waters four hundred plants a day,  (high wide over the rows)
      st.cam = still(V(0.15, 3.35, 1.6), V(0.1, 0.4, -4.8), 52);
      const z = lerp(-4.9, -4.2, (f - 393) / 64);
      standing(0.2, z, { mode: 'stroll', phase: (f - 393) / 26, prop: 'wcan', propAng: 0.62, streamY: 975 - 0.93 / 0.00216, expr: 'smile', look: 0.35, facing: 0.15, hands: [H([-0.2, 0.86]), H([0.5, 1.16])] });
      st.focus = 5; st.cInf = 0; break;
    }
    case 6: { // and he's the only thing in here not growing.  (beside the tall tomatoes; they stretch a little more; he looks up)
      st.cam = tomCam(); st.grow = smooth((f - 466) / 44);
      const up = smooth((f - 470) / 12);
      standing(TX, TZ, { prop: 'wcan', propAng: 0, expr: f > 500 ? 'nervous' : 'neutral', look: -0.55 * up, headTilt: -9 * up, facing: -0.25 * up, hands: [H([-0.2, 0.84]), H([0.27, 0.86])] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 0.8; break;
    }
    case 7: { // So he asks Nibz, in Fitnibz, for a soup with more calories. Campbell's Chunky chicken and dumplings.  (phone)
      st.cam = camKeys([{ f: s.a, pos: V(SX - 0.42, 1.25, 2.55), look: V(SX - 0.42, 0.88, SZ), fov: 50 }, { f: s.b, pos: V(SX - 0.42, 1.25, 2.55), look: V(SX - 0.42, 0.88, SZ), fov: 50 }], f, 0);
      seated({ prop: 'phone', grip: true, overHead: true, expr: f > 680 ? 'grin' : f > 630 ? 'smile' : 'neutral', look: -0.25, facing: -0.1,
        items: [{ kind: 'thermos', dx: SET_DX, y: SET_Y, lid: 1 }], hands: [H([-0.12, 0.66]), H([0.16, 0.88])] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.0, SZ)); st.cInf = 1.2 + 8 * smooth((f - 534) / 10) * (1 - smooth((f - 716) / 10)); break;
    }
    case 8: { // Three hundred ten calories, same thermos.  (next day: pour the chunky soup, sip)
      st.cam = wideCam(); st.grow = 1;
      if (f < 772) { const op = pourPose((f - 738) / 32, 'chunky'); if (f < 738) { op.pour = 0; }
        seated({ overHead: true, ...op, expr: 'grin', look: 0.05 }); }
      else { // set the thermos down in one move (the same arc as day one), then sip
        const k = smooth((f - 772) / 8), rel = f >= 780;
        if (!rel) seated({ overHead: true, prop0: 'thermos', prop0Ang: 0, lid: 0, steam: 0.6, prop: 'tcup', propAng: 0, soup: 'chunky', lvl: 1, expr: 'grin', hands: [H(lerp2([-0.1, 0.72], SET_HAND, k)), H([0.08, 0.64])] });
        else sip(SIP8, 'chunky', 1);
      }
      st.focus = st.cam.pos.distanceTo(V(SX, 0.9, SZ)); st.cInf = 0.9; break;
    }
    case 9: { // The tomatoes are still winning. It's closer.  (beside the tomatoes, the cup of chunky soup raised; proud nod)
      st.cam = tomCam(); st.grow = 1;
      const raise = smooth((f - 872) / 10), nod = f > 882 && f < 900 ? Math.sin((f - 882) / 18 * Math.PI) * 5 : 0;
      standing(TX, TZ, { prop: 'tcup', propAng: 0, soup: 'chunky', lvl: 0.6, expr: f > 870 ? 'grin' : 'smile', look: f < 860 ? -0.45 : 0, headTilt: f < 860 ? -7 : 0, nod, facing: f < 860 ? -0.2 : 0,
        hands: [H([-0.2, 0.84]), H(lerp2([0.24, 1.0], [0.3, 1.38], raise))] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 0.8; break;
    }
  }
  return st;
}
