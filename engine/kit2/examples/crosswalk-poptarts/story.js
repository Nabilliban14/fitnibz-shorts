// The Pouch Has Two (Jan 3, cutting, Type B) — shot plan (30 fps, voice 31.48 s → N = 948). See PLAN.md.
// 1 wide: Sofia (crossing guard) at the curb, STOP paddle + Pop-Tarts pouch, kids crossing; she leans the paddle on the sign pole ·
// 2 she tears the pouch, pulls out a pastry, three bites · 3 the second pastry comes out, confident nod, one bite ·
// 4 8:05, the school bell rings, empty pouch, hand on her stomach · 5 on her stool with the phone (Goal Presets → Cutting → Sort by Protein →
// Legendary protein pastry, Bee Cave H-E-B row) · 6 next morning: ONE Legendary pastry, bites · 7 wide: paddle up, kids stop at the curb,
// last bite, wrapper folded into her vest pocket.
import * as THREE from 'three';
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, chewing, BITE } from './kit.js';
import { mouthAnchor, POUCH, TART_H, pouchStrip } from './lib/toon.js';
import { SP, STOOL, PAD_LEAN, ROAD } from './world.js';
export const TOTAL = 948;
export const SOFIA = { jacket: '#1f2d4f', vest: '#d7f23a', noBadge: true, vpocket: 1, pants: '#1c1c22', boots: '#2a2a30', hat: 'hair', style: 'curly', hair: '#3a2418',
  skin: '#8d5a3b', gloves: '#ffffff' };
const KIDS = [
  { jacket: '#e8483f', pants: '#4f8fd6', boots: '#ffffff', hat: 'hair', style: 'pigtails', hair: '#2a1a12', tie2: '#f2c14e', skin: '#c98e66', backpack: '#4f8fd6' },
  { jacket: '#56a85e', pants: '#2f3448', boots: '#e8483f', hat: 'hair', style: 'afro', hair: '#1d1410', skin: '#6b4228', backpack: '#f2a02c' },
  { jacket: '#f2c14e', pants: '#5b616b', boots: '#4f8fd6', hat: 'hair', style: 'bob', hair: '#c9772f', skin: '#f0c8a0', backpack: '#e0457b' },
  { jacket: '#4f8fd6', pants: '#2b2e36', boots: '#f2c14e', hat: 'hair', style: 'spiky', hair: '#3a2216', skin: '#e0b088', backpack: '#7a57c2' },
  { jacket: '#f06ea9', pants: '#3b4256', boots: '#ffffff', hat: 'hair', style: 'spacebuns', hair: '#5a3424', tie2: '#8a4fd6', skin: '#a86b4a', backpack: '#2a9d8f' },
];
const KS = 0.56;
export const SHOTS = [
  { id: 1, a: 0, b: 116 }, { id: 2, a: 117, b: 239 }, { id: 3, a: 240, b: 339 }, { id: 4, a: 340, b: 434 },
  { id: 5, a: 435, b: 744 }, { id: 6, a: 745, b: 820 }, { id: 7, a: 821, b: 947 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SX = 3.6, SZ = 1.2, SX6 = 3.35; // next morning she stands a step nearer the crossing
// bites (frames the lift starts); the pastry shortens after each bite (hand end stays)
export const B2 = [166, 192, 218], B3 = [312], B6 = [755, 787], B7 = [858, 886];
const bk = (f, B) => biteK(f, B, 5, 5, 6);
const leftAfter = (f, B, steps) => { let n = 0; for (const s of B) if (f >= s + 10) n++; return steps[n]; };
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const seg = (f, a, b) => smooth((f - a) / Math.max(1, b - a));
const uOf = (op) => mouthAnchor(SOFIA, op).u;
/** hand target for a bite with the pastry's bite point at its (shrinking) top edge */
function tartHand(op, k, rest, left, ang) { BITE[op.prop] = [0, 4 - TART_H * left + 1]; return biteHand(SOFIA, op, k, rest, op.prop, ang); }

export function frameState(f) {
  const s = shotAt(f);
  const st = { f, shot: s.id, set: 'cross', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, paddle: null, mouth: null, bell: 0, belly: null };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const right = () => { const d = st.cam.look.clone().sub(st.cam.pos); d.y = 0; d.normalize(); return new THREE.Vector3(-d.z, 0, d.x); };
  /** world point of a card-relative offset (dx right along the card, dy up, dz toward the camera) */
  const cardW = (ax, az, dx, dy, dz = 0.06) => { const r = right(), b = st.cam.pos.clone().sub(V(ax, 0, az)); b.y = 0; b.normalize(); return [ax + r.x * dx + b.x * dz, dy, az + r.z * dx + b.z * dz]; };
  /** card offset of a world point (inverse of cardW, ignoring depth) */
  const toCard = (ax, az, p) => { const r = right(); return [(p[0] - ax) * r.x + (p[2] - az) * r.z, p[1]]; };
  const sofia = (op, x = SX, z = SZ, extra = {}) => st.actors.push({ id: 'sofia', o: { ...SOFIA, ...(extra.o || {}) }, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 17, ...op } });
  const kidSide = (i, x, z, phase, moving, dir = 1) => { const y = lerp(-0.09, 0, smooth((Math.abs(x) - ROAD.x + 0.12) / 0.24)); // steps up the curb
    st.actors.push({ id: 'kid' + i, o: KIDS[i], view: 'side', dir: [dir, 0], x, y, z, scale: KS, blob: 0.3, op: moving ? { mode: 'march', stride: 0.5, phase, seed: 40 + i * 7, expr: 'smile' } : { mode: 'stand', seed: 40 + i * 7, expr: 'smile' } }); };
  const paddleHeld = (ax, az, h, tilt = 0) => { const w = cardW(ax, az, (h[0] - 300) * 0.00216, (975 - h[1]) * 0.00216); st.paddle = [w[0], w[1], w[2], tilt, Math.atan2(st.cam.pos.x - w[0], st.cam.pos.z - w[2])]; };
  const paddleLean = () => { st.paddle = [...PAD_LEAN.p, PAD_LEAN.rz, Math.atan2(st.cam.pos.x - PAD_LEAN.p[0], st.cam.pos.z - PAD_LEAN.p[2])]; };
  const sideR = handAt(0.22, 0.8), sideL = handAt(-0.22, 0.8);
  switch (s.id) {
    case 1: { // Sofia is cutting, and breakfast is Pop-Tarts at her crosswalk.
      st.cam = still(V(4.2, 1.5, 7.2), V(2.2, 1.0, -3.0), 56, V(4.15, 1.49, 7.0), V(2.2, 1.0, -3.0));
      const hold = handAt(0.5, 0.9), pouchH = handAt(-0.24, 0.92);
      // 96..106: carry the paddle to the sign pole (bottom end stays near the ground), 106..114 hand back to her side
      const lean = toCard(SX, SZ, PAD_LEAN.p), leanH = handAt(lean[0], lean[1]);
      let hR = hold; if (f >= 96) hR = lerp2(hold, leanH, seg(f, 96, 106)); if (f >= 108) hR = lerp2(leanH, sideR, seg(f, 108, 116));
      const carry = seg(f, 96, 106);
      sofia({ expr: f > 30 ? 'grin' : 'smile', look: f > 60 && f < 90 ? -0.35 : 0.1, hands: [pouchH, hR], prop0: 'tpouch', pouch: { open: 0, n: 2 }, overHead: true });
      if (f < 96) paddleHeld(SX, SZ, hold); else if (f < 106) { const a = cardW(SX, SZ, (hold[0] - 300) * 0.00216, 0.9);
        st.paddle = [lerp(a[0], PAD_LEAN.p[0], carry), lerp(0.9, PAD_LEAN.p[1], carry), lerp(a[2], PAD_LEAN.p[2], carry), PAD_LEAN.rz * carry, Math.atan2(st.cam.pos.x - PAD_LEAN.p[0], st.cam.pos.z - PAD_LEAN.p[2])]; }
      else paddleLean();
      for (let i = 0; i < 3; i++) { const dir = i === 2 ? -1 : 1, x = [0.9, 1.5, 2.6][i] + dir * f * 0.012, z = [-0.35, -0.6, 0.2][i]; kidSide(i, x, z, (f * 0.012) / 0.447 + i * 0.3, true, dir); }
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.cInf = 1; break;
    }
    case 2: case 3: { // One pouch: 370 cal, 4 g protein. / The pouch has two. She calls that one breakfast.
      // shots 2 and 3 are one continuous take (a slow push-in), so there is no jump cut between them
      st.cam = camKeys([{ f: 117, pos: V(2.55, 1.35, 5.0), look: V(3.85, 1.12, 1.1), fov: 42 }, { f: 339, pos: V(2.7, 1.37, 4.55), look: V(3.85, 1.12, 1.1), fov: 42 }], f, 0);
      paddleLean();
      const pouchH = handAt(-0.14, 0.9), u = uOf({ mode: 'stand', seed: 17 });
      const P = (x, y) => [pouchH[0] + x * u, pouchH[1] + y * u];
      const opening = P(2, POUCH.open - 6), outP = P(34, POUCH.open - 26), restE = handAt(0.2, 0.96);
      const op = { prop0: 'tpouch', overHead: true, look: 0.05 };
      let open = 1, n = 2, hR = restE, prop = null, ang = 0, fromPouch = false, left = 1, expr = 'smile', B = [];
      // pull-out choreography: pinch (p0) → lift out (p0..p1, clipped below the opening) → swing upright to the eating rest (p1..p2)
      const pull = (p0, p1, p2, approach) => {
        if (f < p0) { hR = lerp2(approach, opening, seg(f, p0 - 10, p0)); return; }
        prop = 'ptart'; n -= 1;
        if (f < p1) { hR = lerp2(opening, outP, seg(f, p0 + 2, p1)); ang = Math.PI; fromPouch = true; return; }
        const t = seg(f, p1, p2); hR = lerp2(outP, restE, t); ang = lerp(Math.PI, -0.2, t);
      };
      if (s.id === 2) {
        open = seg(f, 128, 140);
        const corner = (k) => { const q = pouchStrip(k); return P((q[1][0] + q[2][0]) / 2, (q[1][1] + q[2][1]) / 2); };
        if (f < 128) hR = lerp2(sideR, corner(0), seg(f, 117, 127));
        else if (f < 142) hR = corner(Math.min(open, 0.45)); // the hand lets go once the strip is up; it flops down the side by itself
        else pull(150, 160, 168, corner(0.45));
        B = B2; left = leftAfter(f, B2, [1, 0.62, 0.3, 0]);
        if (f >= 168) { ang = -0.2; prop = left > 0.01 ? 'ptart' : null; }
      } else {
        n = 1; pull(254, 264, 274, restE);
        if (f < 244) { prop = null; }
        B = B3; left = leftAfter(f, B3, [1, 0.62]);
        if (f >= 274) ang = -0.2;
      }
      const k = f >= (s.id === 2 ? 168 : 274) ? bk(f, B) : 0;
      if (prop) { op.prop = prop; op.propAng = ang; op.barLeft = left; op.fromPouch = fromPouch; }
      if (k > 0) hR = tartHand({ ...op, mode: 'stand', seed: 17 }, k, [0.2, 0.96], left, ang);
      expr = k > 0.55 ? 'whistle' : chewing(f, B) ? (Math.floor(f / 3) % 2 ? 'smile' : 'neutral') : s.id === 3 && f > 282 ? 'grin' : 'smile';
      const nod = s.id === 3 && f > 286 && f < 306 ? Math.sin((f - 286) / 20 * Math.PI * 2) : 0;
      sofia({ ...op, expr, pouch: { open, n: Math.max(0, n) }, hands: [pouchH, hR], nod, look: prop && k < 0.2 ? -0.1 : 0.05 });
      const m = mouthAnchor(SOFIA, { mode: 'stand', seed: 17 }); st.mouth = cardW(SX, SZ, (m.x - 300) * 0.00216, (975 - m.y) * 0.00216);
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.cInf = 3; break;
    }
    case 4: { // Then the last bell rings, and she's hungry again. (8:05)
      st.cam = still(V(5.4, 2.0, 6.8), V(1.8, 1.3, -3.0), 48, V(5.36, 1.99, 6.65), V(1.8, 1.3, -3.0));
      paddleLean();
      st.bell = f >= 366 && f < 396 ? 1 : 0;
      const belly = handAt(0.04, 1.0), sag = seg(f, 398, 410);
      sofia({ expr: f < 398 ? (f > 368 ? 'shock' : 'smile') : 'nervous', look: f > 364 && f < 396 ? -0.25 : 0, headTilt: -5 * sag, prop0: 'tpouch', pouch: { open: 1, n: 0, crumple: 1 },
        hands: [handAt(-0.24, 0.86), lerp2(sideR, belly, seg(f, 396, 406))], overHead: true });
      st.belly = cardW(SX, SZ, 0.04, 1.0);
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.cInf = 1; break;
    }
    case 5: { // the phone, on her stool
      const cx = STOOL.x, cz = STOOL.front + 0.02;
      st.cam = still(V(5.25, 1.25, 4.3), V(5.67, 0.9, 0.8), 44, V(5.27, 1.24, 4.15), V(5.67, 0.9, 0.8));
      paddleLean();
      st.actors.push({ id: 'sofia', o: SOFIA, view: 'front', x: cx, y: 0, z: cz, blob: 0.35, op: { mode: 'sit', seat: STOOL.seat, seed: 17, prop: 'phone', overHead: true,
        expr: f > 650 ? 'grin' : 'smile', look: -0.15, facing: -0.1, hands: [handAt(-0.13, 0.62), handAt(0.16, 0.78)] } });
      st.focus = st.cam.pos.distanceTo(V(cx, 0.95, cz)); st.cInf = 3 + 8 * smooth((f - 446) / 14) * (1 - smooth((f - 728) / 10)); break;
    }
    case 6: { // Still strawberry. Still frosted. (next morning, ONE Legendary pastry)
      st.cam = still(V(2.0, 1.35, 4.9), V(3.05, 1.12, 1.1), 42, V(2.03, 1.34, 4.72), V(3.05, 1.12, 1.1));
      const padH = handAt(-0.58, 0.85), left = leftAfter(f, B6, [1, 0.82, 0.64]), k = bk(f, B6);
      const op = { prop: 'lpast', propAng: -0.2, barLeft: left, wrap: true, overHead: true };
      const hR = k > 0 ? tartHand({ ...op, mode: 'stand', seed: 17 }, k, [0.2, 0.96], left, -0.2) : handAt(0.2, 0.96);
      sofia({ ...op, expr: k > 0.55 ? 'whistle' : chewing(f, B6) ? (Math.floor(f / 3) % 2 ? 'smile' : 'neutral') : 'grin', hands: [padH, hR], look: 0.05 }, SX6, SZ);
      paddleHeld(SX6, SZ, padH);
      const m = mouthAnchor(SOFIA, { mode: 'stand', seed: 17 }); st.mouth = cardW(SX6, SZ, (m.x - 300) * 0.00216, (975 - m.y) * 0.00216);
      st.focus = st.cam.pos.distanceTo(V(SX6, 1.2, SZ)); st.cInf = 3; break;
    }
    case 7: { // The kids stop when she says stop. Now, so does breakfast.
      st.cam = still(V(8.6, 1.5, 4.5), V(-2.1, 0.95, -0.9), 38, V(8.45, 1.49, 4.42), V(-2.1, 0.95, -0.9));
      const up = seg(f, 834, 846), padH = lerp2(handAt(-0.58, 0.85), handAt(-0.6, 1.36), up);
      const left = leftAfter(f, B7, [0.64, 0.36, 0]), k = bk(f, B7);
      let prop = left > 0.01 ? 'lpast' : 'wrapf', hR = handAt(0.2, 0.96), vp = 1;
      const pocket = handAt(0.09, 1.1);
      if (f >= 900) hR = lerp2(handAt(0.2, 0.96), handAt(0.12, 1.02), seg(f, 900, 908)); // folds the empty wrapper
      if (f >= 908) hR = lerp2(handAt(0.12, 1.02), pocket, seg(f, 908, 918));
      if (f >= 920) { prop = null; vp = 2; hR = lerp2(pocket, sideR, seg(f, 922, 934)); }
      const op = { prop, propAng: prop === 'wrapf' ? 0.3 * seg(f, 900, 908) : -0.2, barLeft: left, wrap: true, overHead: true };
      if (k > 0) hR = tartHand({ ...op, mode: 'stand', seed: 17 }, k, [0.2, 0.96], Math.max(left, 0.3), -0.2);
      sofia({ ...op, expr: k > 0.55 ? 'whistle' : f > 832 && f < 852 ? 'stern' : chewing(f, B7) ? (Math.floor(f / 3) % 2 ? 'smile' : 'neutral') : 'grin', hands: [padH, hR], look: f < 860 ? -0.4 : 0.05 }, SX, SZ, { o: { vpocket: vp } });
      paddleHeld(SX, SZ, padH);
      // across the street, three kids trot along the far sidewalk to the crossing (profile, moving toward screen right) and stop
      // at the curb as the paddle goes up (834-846)
      for (let i = 0; i < 3; i++) { const stopZ = [-1.0, -0.5, 0.0][i], x = [-3.45, -3.6, -3.5][i], t = clamp01((f - 821) / 27), d = 0.65 * (1 - (1 - t) * (1 - t));
        st.actors.push({ id: 'kid' + (i + 2), o: KIDS[i + 2], view: 'side', dir: [0, -1], x, y: 0, z: stopZ + 0.65 - d, scale: KS, blob: 0.3,
          op: t < 1 ? { mode: 'march', stride: 0.5, phase: d / 0.447 + i * 0.3, seed: 40 + i * 7, expr: 'smile' } : { mode: 'stand', seed: 40 + i * 7, expr: f > 856 ? 'smile' : 'shock' } }); }
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.cInf = 1; break;
    }
  }
  return st;
}
