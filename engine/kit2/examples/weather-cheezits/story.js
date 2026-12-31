// Weather Cheez-Its (Jan 1, cutting, Type B) — shot plan (30 fps, voice 29.47 s → N = 884). See PLAN.md.
// 1 on air at the map (CUTTING) · 2 COMMERCIAL: at the desk, crackers from the box · 3 the serving (27 crackers · 150 cal · 3 g) ·
// 4 never stops at 27: quick bites, counter 27 → 41 · 5 phone: search "cheez-it" → Goal Presets → Cutting → Sort by Protein → Cheez-It Protein
// · 6 next break: same desk, the PROTEIN box, same orange squares, ×2+ PROTEIN · 7 back on air: SCATTERED CRUMBS map, crumbs on her blazer.
import { smooth, V, camKeys, handAt, lerp, clamp01, chewing, biteK, biteHand } from './kit.js';
import { DESK, BOXD } from './world.js';
export const TOTAL = 884;
export const GRACE = { jacket: '#1f8a5b', collar: '#ffffff', lapel: true, pants: '#22252e', boots: '#22252e', hat: 'pony', style: 'spacebuns', hair: '#1f1614', skin: '#9a6440', earrings: true };
export const SHOTS = [
  { id: 1, a: 0, b: 94 }, { id: 2, a: 95, b: 176 }, { id: 3, a: 177, b: 335 }, { id: 4, a: 336, b: 425 },
  { id: 5, a: 426, b: 700 }, { id: 6, a: 701, b: 780 }, { id: 7, a: 781, b: 883 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
// ---- card-plane geometry (cards yaw toward the camera position) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const toM = (c) => [(c[0] - 300) * 0.00216, (975 - c[1]) * 0.00216];
// ---- positions ----
export const MX = -0.2, MZ = -1.5;            // Grace at the map (left of it)
export const DX = 4.18, DZ = -1.88;            // Grace behind the desk (desk back edge z −1.75)
export const BOXP = [4.46, DESK.top, -1.58];   // cracker box on the desk, her right-hand side (screen right)
// bites per shot (start frames); each bite: dip into the box (b−7..b−1), lift to the mouth (biteK), chew
const B2 = [132, 154], B3 = [196, 234, 272, 308], B4 = [340, 358, 376, 394, 412], B6 = [716, 738];
const ALLB = [...B2, ...B3, ...B4, ...B6];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'studio', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, onair: true, crumbMap: false, box: null, crumbs: null };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const grace = (x, z, op) => st.actors.push({ id: 'grace', o: GRACE, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 11, expr: 'smile', facing: 0, ...op } });
  const onCard = (P, cx = DX, cz = DZ) => cardPt(st.cam, cx, cz, P instanceof Array ? V(...P) : P);
  // ---- desk eating: right hand (hands[1]) rests at the box opening, dips in, lifts a cracker to the mouth ----
  const deskEat = (bites, op = {}) => {
    const kind = st.box.kind, top = [BOXP[0], BOXP[1] + BOXD.h + 0.015, BOXP[2]];
    const rest = onCard(top), dip = onCard([top[0], top[1] - 0.045, top[2]]);
    const eop = { prop: 'cheez1', overHead: true };
    let hR, food = false;
    const bi = bites.findIndex((b) => f >= b - 7 && f < b), bj = bites.findIndex((b) => f >= b && f < b + 16);
    if (bi >= 0) { const b = bites[bi], kin = smooth((f - (b - 7)) / 3), kout = smooth((f - (b - 4)) / 4); hR = H(lerp2(lerp2(rest, dip, kin), rest, kout)); food = f >= b - 4; }
    else { const k = biteK(f, bites); hR = biteHand(GRACE, { ...eop, ...op }, k, rest, 'cheez1', 0); if (bj >= 0) food = f < bites[bj] + 7; }
    const k = biteK(f, bites);
    return { hands: [H([-0.2, DESK.top]) /* left hand flat on the desk top */, hR], prop: food ? 'cheez1' : null, overHead: true, k, chew: chewing(f, bites) };
  };
  const deskBox = (kind) => { st.box = { kind, p: BOXP, ry: 0 }; };
  switch (s.id) {
    case 1: { // Grace is cutting, and she does the weather at five.
      st.cam = still(V(0.62, 1.4, 3.0), V(0.62, 1.32, -2.7), 52, V(0.62, 1.4, 2.88));
      const up = smooth((f - 14) / 10);
      grace(MX, MZ, { prop: 'remote', propAng: -0.5, expr: 'grin', facing: 0.25, look: 0.45, press: f > 40 && f < 48 ? 1 : 0,
        hands: [H([-0.2, 0.86]), H(lerp2([0.22, 0.95], [0.4, 1.38], up))] });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 1.2; break;
    }
    case 2: case 3: case 4: { // COMMERCIAL: crackers from the box at the desk
      st.onair = false; deskBox('old');
      if (s.id === 2) st.cam = still(V(4.1, 1.45, 1.45), V(4.18, 1.22, -2.0), 46, V(4.1, 1.45, 1.3));
      else if (s.id === 3) st.cam = still(V(4.18, 1.46, 1.05), V(4.2, 1.24, -2.0), 44, V(4.18, 1.46, 0.95));
      else st.cam = still(V(3.95, 1.46, 1.15), V(4.2, 1.26, -2.0), 44, V(3.95, 1.46, 1.05));
      const bites = s.id === 2 ? B2 : s.id === 3 ? B3 : B4;
      const E = deskEat(bites);
      let expr = E.k > 0.6 ? 'shock' : E.chew ? 'smile' : 'grin';
      if (s.id === 4 && f > 414) expr = 'nervous';
      grace(DX, DZ, { prop: E.prop, overHead: true, expr, look: E.k > 0.2 ? 0 : 0.25, facing: 0.05, hands: E.hands });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.35, DZ)); st.cInf = s.id === 2 ? 1.2 : 1.8; break;
    }
    case 5: { // So she opens Fitnibz … seven grams of protein.
      st.onair = false; deskBox('old');
      st.cam = still(V(3.84, 1.25, 2.35), V(3.84, 1.45, -2.0), 42, V(3.84, 1.25, 2.3));
      grace(DX, DZ, { prop: 'phone', overHead: true, expr: f > 660 ? 'grin' : f > 580 ? 'smile' : 'nervous', look: 0.05, facing: -0.05, hands: [H([-0.1, 1.16]), H([0.1, 1.2])] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.35, DZ)); st.cInf = f < 440 ? 1.4 : 1.4 + 9 * smooth((f - 440) / 12) * (1 - smooth((f - 690) / 10)); break;
    }
    case 6: { // Same orange squares. More than double the protein.  (next break: the PROTEIN box, same desk)
      st.onair = false; deskBox('pro');
      st.cam = still(V(4.18, 1.46, 1.05), V(4.2, 1.24, -2.0), 44, V(4.18, 1.46, 0.95));
      const E = deskEat(B6);
      grace(DX, DZ, { prop: E.prop, overHead: true, expr: E.k > 0.6 ? 'shock' : E.chew ? 'smile' : 'grin', look: E.k > 0.2 ? 0 : 0.2, facing: 0.05, hands: E.hands });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.35, DZ)); st.cInf = 1.8; break;
    }
    case 7: { // Tonight's forecast: scattered crumbs.
      st.crumbMap = f >= 840;
      st.cam = still(V(0.62, 1.4, 3.0), V(0.62, 1.32, -2.7), 52, V(0.62, 1.4, 2.9));
      const up = smooth((f - 830) / 10);
      grace(MX, MZ, { prop: 'remote', propAng: -0.5, expr: f > 862 ? 'grin' : 'smile', facing: 0.25, look: f > 836 ? 0.45 : 0.05, press: f > 838 && f < 846 ? 1 : 0,
        // free hand rests on the remote while the arms are down, then drops to her side as she points (f 826–834)
        hands: [H(lerp2([0.17, 0.93], [-0.2, 0.86], smooth((f - 826) / 8))), H(lerp2([0.22, 0.95], [0.4, 1.38], up))] });
      // crumbs on her blazer (lapels / chest), a few cm in front of the card
      const { th } = basis(st.cam, MX, MZ);
      st.crumbs = [[-0.07, 1.28], [0.05, 1.22], [-0.1, 1.12], [0.09, 1.08], [-0.02, 1.17]].map(([dx, dy], i) => { const p = handWorld(st.cam, MX, MZ, dx, dy, 0.06); return [p.x, p.y, p.z, th, 0.4 * i]; });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 1.2; break;
    }
  }
  return st;
}
