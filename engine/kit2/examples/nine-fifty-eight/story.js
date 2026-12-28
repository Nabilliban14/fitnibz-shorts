// 9:58 PM, Again (Dec 29, low-fat, TIME-LOOP format) — shot plan (30 fps, N = 970). Game night in Benny's living room.
// Benny (new: stocky, green flannel, spiky hair, beard) and Sam (new: orange football jersey, curly hair, TV remote in his hand the
// whole time) on the couch; corner TV with the game and a scoreboard bug reading "9:58 PM". Every "Touchdown" Sam presses the remote
// and the broadcast rewinds — the narrator thinks it's a time loop. The room never resets (Benny keeps his bag).
// 1 wide hook · 2 Benny grabs the Lay's Classic · 3 TOUCHDOWN (Sam cheers) · 4 REWIND "9:58. Again." · 5 phone: Scan → Lay's Classic
// 160 cal · 10 g fat · 6 TOUCHDOWN · 7 REWIND · 8 phone: Filters → Macros → Other Filters → Low Fat → Lay's Baked 120 cal · 3.5 g fat ·
// 9 Sam hands over the Baked bag · 10 Benny opens it · 11 TV: 9:59 PM · 12 loop broken (Benny eats a chip) · 13 CORRECTION ·
// 14 Sam presses the remote, the same touchdown again; Benny deadpan.
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, chewing, biteHand, EAT_ANG, jolt } from './kit.js';
import { TOP, BAG, sealTip, TVC, TVN } from './world.js';
export const TOTAL = 970;
export const BENNY = { jacket: '#3f7a3a', buttons: '#24461f', collar: '#2c5a28', pants: '#3b4a6b', boots: '#6b4a32', hat: 'hair', style: 'spiky', hair: '#6b4426', beard: '#5a3a20', skin: '#e3ad84', build: 'stout' };
export const SAM = { jacket: '#e8833a', collar: '#ffffff', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', style: 'curly', hair: '#1a1410', skin: '#8a5a3a' };
export const SHOTS = [
  { id: 1, a: 0, b: 141 }, { id: 2, a: 142, b: 178 }, { id: 3, a: 179, b: 206 }, { id: 4, a: 207, b: 266 }, { id: 5, a: 267, b: 405 },
  { id: 6, a: 406, b: 435 }, { id: 7, a: 436, b: 494 }, { id: 8, a: 495, b: 664 }, { id: 9, a: 665, b: 702 }, { id: 10, a: 703, b: 739 },
  { id: 11, a: 740, b: 780 }, { id: 12, a: 781, b: 828 }, { id: 13, a: 829, b: 889 }, { id: 14, a: 890, b: 932 }, { id: 15, a: 933, b: 969 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BX = -0.42, BZ = -1.98, SX = 0.4, SZ = -1.9;
// table spots
const CLASSIC0 = { p: [-0.33, TOP, -1.4], ry: 0.1 }, BAKED0 = { p: [0.4, TOP, -1.4], ry: -0.12 }, PHONE_T = { p: [-0.26, TOP, -1.25], ry: 0.4 };
// ---- card-plane geometry (cards yaw toward the camera position) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** world point of a hand (dx right of the card centre, dy above the floor) pushed `depth` toward the camera */
export const handWorld = (cam, cx, cz, dx, dy, depth = 0) => { const { r, n } = basis(cam, cx, cz); return V(cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth); };
/** card coordinates [dx, dy] of the point on the card plane that the camera sees at world point P (so a hand there touches P on screen) */
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const rotY = (v, ry) => [v[0] * Math.cos(ry) + v[2] * Math.sin(ry), v[1], -v[0] * Math.sin(ry) + v[2] * Math.cos(ry)];
/** world point of a bag-local point */
const bagPt = (pose, l) => { const q = rotY(l, pose.ry || 0); return V(pose.p[0] + q[0], pose.p[1] + q[1], pose.p[2] + q[2]); };
/** pose of a bag held so that its local grip point sits at the hand (card cx,cz; hand dx,dy), depth toward the camera, facing the camera */
function heldPose(cam, cx, cz, h, grip, depth = 0.12, extra = {}) { const { th } = basis(cam, cx, cz), w = handWorld(cam, cx, cz, h[0], h[1], depth), q = rotY(grip, th);
  return { p: [w.x - q[0], w.y - q[1], w.z - q[2]], ry: th, ...extra }; }
const lerpPose = (a, b, t) => ({ p: a.p.map((v, i) => lerp(v, b.p[i], t)), ry: lerp(a.ry, b.ry, t), open: lerp(a.open || 0, b.open || 0, t) });
const GL = [-BAG.w / 2, 0.15, 0.0], GR = [BAG.w / 2, 0.15, 0.0]; // side grips (left / right edge)
const GLo = [-BAG.w / 2 - 0.022, 0.22, 0.0], GRo = [BAG.w / 2 + 0.022, 0.22, 0.0]; // hand-off pinch points just outside the edges: the drawn hands overlap the edge and stay visible
const H = (p) => handAt(p[0], p[1]);
// ---- TV picture over time: the play runs, TOUCHDOWN, Sam rewinds (◀◀), the play runs again ----
function tvAt(f) {
  const play = (f0, f1, p0, p1) => ({ mode: 'game', p: lerp(p0, p1, clamp01((f - f0) / (f1 - f0))), anim: true });
  const rew = (f0, f1) => ({ mode: 'rew', p: 1 - smooth((f - f0) / (f1 - f0)), anim: true });
  let t;
  if (f < 184) t = play(0, 184, 0.0, 1);
  else if (f < 207) t = { mode: 'td', p: 1, tdF: 184, anim: true };
  else if (f < 229) t = rew(207, 229);
  else if (f < 410) t = play(229, 410, 0, 1);
  else if (f < 436) t = { mode: 'td', p: 1, tdF: 410, anim: true };
  else if (f < 458) t = rew(436, 458);
  else if (f < 740) t = play(458, 740, 0, 0.92);
  else if (f < 893) t = { mode: 'game', p: lerp(0.92, 1, clamp01((f - 740) / 10)), score: 27, anim: true };
  else if (f < 912) t = rew(893, 912);
  else if (f < 930) t = play(912, 930, 0.55, 1);
  else t = { mode: 'td', p: 1, tdF: 930, anim: true };
  t.clock = f >= 754 && f < 900 ? '9:59 PM' : '9:58 PM';
  return t;
}
export const PRESS = [207, 436, 893, 952]; // Sam's remote presses (rewinds)
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, bags: {}, tphone: null, tv: tvAt(f), rewind: 0 };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0, op: { mode: 'sit', seat: 0.47, seed: id.length * 7 + 3, expr: 'smile', facing: 0, ...op } });
  const still = (p0, p1, l0, fov = 46, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const restB = [[-0.15, 0.66], [0.15, 0.66]];
  // Sam: remote in his right (screen-right) hand, pointed at the TV; press = arm out toward the TV, key lights
  const samOp = (op = {}, pressF = null, cheer = 0) => { const pk = pressF === null ? 0 : smooth((f - pressF + 6) / 5) * (1 - smooth((f - pressF - 10) / 6));
    const hr = [lerp(0.17, 0.33, pk), lerp(0.72, 0.92, pk)], up = smooth(cheer);
    return { prop: 'remote', propAng: lerp(1.05, 0.2, up), press: pk > 0.5 && f >= pressF - 1 ? 1 : 0, facing: 0.35, look: 0.6, expr: 'smile',
      hands: [H([lerp(-0.14, -0.3, up), lerp(0.66, 1.42, up)]), H([lerp(hr[0], 0.3, up), lerp(hr[1], 1.45, up)])], ...op }; };
  const sam = (op) => put('sam', SAM, SX, SZ, op);
  const benny = (op) => put('benny', BENNY, BX, BZ, op);
  const classicHeld = (h, depth = 0.12) => heldPose(st.cam, BX, BZ, h, GL, depth);
  // cameras
  const WIDE = () => still(V(0.62, 1.45, 3.7), V(0.62, 1.45, 3.5), V(0.62, 1.22, -1.8), 50);
  const TDC = () => still(V(-0.5, 1.5, 2.5), V(-0.5, 1.5, 2.4), V(1.0, 1.38, -1.5), 52);
  const BEN = () => still(V(0.0, 1.4, 1.4), V(0.0, 1.4, 1.28), V(0.0, 1.12, -1.9), 46);
  const MED2 = () => still(V(0.0, 1.4, 1.55), V(0.0, 1.4, 1.42), V(0.0, 0.72, -1.9), 46);
  const TVI = () => { const c = TVC.clone().addScaledVector(TVN, 2.7); c.y = TVC.y - 0.1; return still(c, c.clone().addScaledVector(TVN, -0.12), TVC.clone().setY(TVC.y - 0.25), 42); };
  switch (s.id) {
    case 1: { // It's 9:58 P.M., game night, and Benny is eating lower fat.
      st.cam = WIDE();
      st.bags.classic = CLASSIC0; st.bags.baked = BAKED0;
      benny({ expr: f > 84 ? 'grin' : 'smile', look: f < 70 ? 0.5 : -0.25, facing: f < 70 ? 0.25 : 0, hands: restB.map(H) });
      sam(samOp());
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.9)); st.cInf = 1.2; break;
    }
    case 2: { // He grabs the chips.  (reach, grip the Classic bag's left edge, lift it to his chest)
      st.cam = MED2();
      st.bags.baked = BAKED0;
      const reach = smooth((f - 144) / 9), lift = smooth((f - 155) / 12);
      const held = classicHeld([-0.27, 0.86]);
      const pose = f < 155 ? CLASSIC0 : lerpPose(CLASSIC0, held, lift);
      st.bags.classic = pose;
      const grip = cardPt(st.cam, BX, BZ, bagPt(pose, GL)), hL = f < 155 ? [lerp(restB[0][0], grip[0], reach), lerp(restB[0][1], grip[1], reach)] : grip;
      benny({ expr: f > 160 ? 'grin' : 'smile', look: -0.3, facing: -0.05, overHead: false, hands: [H(hL), H(restB[1])] });
      sam(samOp());
      st.focus = st.cam.pos.distanceTo(V(-0.1, 1.0, -1.9)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 3: case 6: { // Touchdown. (TV + Sam cheers, remote raised)
      st.cam = TDC();
      st.bags.baked = BAKED0;
      const t0 = s.id === 3 ? 182 : 410;
      const h = [-0.24, 0.84]; st.bags.classic = classicHeld(h);
      benny({ expr: s.id === 3 ? 'smile' : 'stern', look: 0.6, facing: 0.3, hands: [H(h), H(s.id === 6 ? [0.2, 0.84] : restB[1])], prop: s.id === 6 ? 'phone' : null });
      const ch = smooth((f - t0) / 6) * (1 - smooth((f - s.b + 4) / 4));
      sam(samOp({ expr: f > t0 ? 'grin' : 'smile', look: 0.7, headTilt: f > t0 ? 4 * Math.sin((f - t0) * 0.5) : 0 }, null, ch));
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.0, -1.8)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 4: case 7: { // Nine fifty-eight. Again.  (Sam presses the remote; the TV rewinds; Benny still holds the bag)
      st.cam = WIDE();
      st.bags.baked = BAKED0;
      const p = PRESS[s.id === 4 ? 0 : 1], h = [-0.24, 0.84]; st.bags.classic = classicHeld(h);
      const shocked = f > p + 4 && f < p + 40;
      benny({ expr: s.id === 4 ? (shocked ? 'shock' : 'nervous') : (shocked ? 'stern' : 'neutral'), look: f < p + 30 ? 0.6 : 0.05, facing: 0.15, headTilt: s.id === 4 ? -5 : 0,
        hands: [H(h), H(s.id === 7 ? [0.2, 0.84] : restB[1])], prop: s.id === 7 ? 'phone' : null });
      sam(samOp({ expr: 'smile' }, p));
      st.rewind = f < p + 24 ? clamp01((f - p) / 3) : 1 - clamp01((f - p - 24) / 5);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.9)); st.cInf = 1.2; break;
    }
    case 5: case 8: { // phone moments (docked phone on the right; Benny on the left with the bag + phone)
      st.cam = BEN();
      st.bags.baked = BAKED0;
      const up = smooth((f - s.a - 2) / 10);
      const scan = s.id === 5;
      const hb = scan ? [lerp(-0.24, -0.22, up), lerp(0.84, 0.88, up)] : [-0.22, 0.8];
      st.bags.classic = classicHeld(hb);
      const hp = [lerp(0.16, 0.22, up), lerp(0.8, 0.84, up)];
      const exprB = scan ? (f > 372 ? 'stern' : 'smile') : (f > 600 ? 'grin' : 'smile');
      if (!scan && f >= 650) { // set the Classic bag and the phone down on the table before the cut
        const kb = smooth((f - 650) / 9), pose = lerpPose(classicHeld([-0.22, 0.8]), CLASSIC0, kb); st.bags.classic = pose;
        const gb = cardPt(st.cam, BX, BZ, bagPt(pose, GL));
        const tp = cardPt(st.cam, BX, BZ, V(PHONE_T.p[0], TOP + 0.02, PHONE_T.p[2])), kp = smooth((f - 651) / 8), back = smooth((f - 661) / 4), down = f >= 659;
        const hpp = down ? [lerp(tp[0], 0.15, back), lerp(tp[1], 0.66, back)] : [lerp(hp[0], tp[0], kp), lerp(hp[1], tp[1] + 0.06, kp)];
        if (down) st.tphone = PHONE_T;
        benny({ prop: down ? null : 'phone', expr: exprB, look: -0.1, facing: 0, overHead: true, hands: [H(gb), H(hpp)] });
      } else benny({ prop: 'phone', expr: exprB, look: 0.15, facing: 0.05, hands: [H(hb), H(hp)] });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.2, BZ)); st.flash = fin();
      st.cInf = 2 + 8 * smooth((f - s.a - 4) / 10) * (1 - smooth((f - s.b + 14) / 10)); break;
    }
    case 9: { // Sam brought some.  (Sam lifts the Baked bag off the table and hands it over; Benny takes it)
      st.cam = MED2();
      st.bags.classic = CLASSIC0; st.tphone = PHONE_T;
      const g0 = 670, g1 = 678, meet = 690, rel = 697;
      // Sam's left (screen-left) hand: reach (g0..g1), grip the bag's right edge, carry it toward Benny (g1..meet), let go (rel)
      const mid = heldPose(st.cam, SX, SZ, [-0.42, 0.95], GRo, 0.14);
      const toBen = heldPose(st.cam, BX, BZ, [0.22, 0.84], GLo, 0.14);
      const carry = smooth((f - g1) / (meet - g1)), take = smooth((f - rel) / 6);
      const pose = f < g1 ? BAKED0 : f < rel ? lerpPose(BAKED0, mid, carry) : lerpPose(mid, toBen, take);
      st.bags.baked = pose;
      const sGrip = cardPt(st.cam, SX, SZ, bagPt(pose, GRo)), bGrip = cardPt(st.cam, BX, BZ, bagPt(pose, GLo));
      const sReach = smooth((f - g0) / (g1 - g0)), sBack = smooth((f - rel) / 6), sRest = [-0.14, 0.66];
      const sL = f < g1 ? [lerp(sRest[0], sGrip[0], sReach), lerp(sRest[1], sGrip[1], sReach)] : f < rel ? sGrip : [lerp(sGrip[0], sRest[0], sBack), lerp(sGrip[1], sRest[1], sBack)];
      const bReach = smooth((f - (meet - 8)) / 8), bRest = restB[1];
      const bR = f < meet ? [lerp(bRest[0], bGrip[0], bReach), lerp(bRest[1], bGrip[1], bReach)] : bGrip;
      const so = samOp({ expr: 'grin', look: -0.6, facing: -0.25 });
      so.hands[0] = H(sL); so.overHead = true; sam(so);
      benny({ expr: f > meet ? 'grin' : 'smile', look: 0.5, facing: 0.2, overHead: true, hands: [H(restB[0]), H(bR)] });
      st.focus = st.cam.pos.distanceTo(V(-0.1, 1.0, -1.9)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 10: { // He opens the bag.  (both hands on the seal tips, pulls it open)
      st.cam = still(V(-0.35, 1.36, 0.6), V(-0.35, 1.36, 0.5), V(-0.4, 1.02, -1.9), 46);
      st.bags.classic = CLASSIC0; st.tphone = PHONE_T;
      const o = smooth((f - 712) / 10), pose = heldPose(st.cam, BX, BZ, [0, 0.8], [0, 0, 0], 0.16, { open: o });
      st.bags.baked = pose;
      const hl = cardPt(st.cam, BX, BZ, bagPt(pose, sealTip(o, -1))), hr = cardPt(st.cam, BX, BZ, bagPt(pose, sealTip(o, 1)));
      benny({ expr: f > 722 ? 'grin' : 'smile', look: 0, facing: 0, overHead: true, hands: [H(hl), H(hr)] });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.0, BZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 11: { // Nine fifty-nine.  (TV insert: the clock flips)
      st.cam = TVI();
      st.kick = jolt(f, 754, 6);
      st.focus = st.cam.pos.distanceTo(TVC); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 12: case 13: { // The loop is broken. (Benny eats a chip from the open bag) / Correction: it was never a loop.
      st.cam = s.id === 12 ? still(V(-0.62, 1.38, 0.95), V(-0.62, 1.38, 0.85), V(-0.62, 1.1, -1.9), 46) : true ? WIDE() : camKeys([{ f: 829, pos: V(0.62, 1.45, 3.5), look: V(0.62, 1.22, -1.8), fov: 50 }, { f: 850, pos: V(0.62, 1.45, 3.5), look: V(0.62, 1.22, -1.8), fov: 50 }, { f: 889, pos: V(0.62, 1.45, 3.25), look: V(0.62, 1.22, -1.8), fov: 50 }], f, 0);
      st.classic = null; st.bags.classic = CLASSIC0; st.tphone = PHONE_T;
      const hb = [-0.22, 0.8], pose = { ...heldPose(st.cam, BX, BZ, hb, GL, 0.12), open: 1 }; st.bags.baked = pose;
      const BITES = [798];
      const mouthIn = cardPt(st.cam, BX, BZ, bagPt(pose, [0.02, BAG.h + 0.03, 0]));
      const op = { mode: 'sit', seat: 0.47, prop: 'chip1', propAng: EAT_ANG };
      const dip = s.id === 12 ? smooth((f - 784) / 5) * (1 - smooth((f - 793) / 4)) : 0, k = s.id === 12 ? biteK(f, BITES, 5, 4, 6) : 0;
      const restR = [lerp(restB[1][0], mouthIn[0], dip), lerp(restB[1][1], mouthIn[1], dip)];
      const holding = s.id === 12 && f >= 790 && f < 805;
      const freeze = s.id === 13 && f >= 829 && f < 846;
      benny({ prop: holding ? 'chip1' : null, propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BITES) ? 'smile' : s.id === 13 ? 'neutral' : 'grin', look: s.id === 13 && f > 852 ? 0.6 : 0, facing: s.id === 13 && f > 852 ? 0.25 : 0,
        hands: [H(hb), holding ? biteHand(BENNY, op, k, restR, 'chip1', EAT_ANG) : H(restR)], still: freeze });
      sam(samOp({ expr: 'smile', still: freeze }));
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.9)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 14: { // Sam keeps rewinding the same touchdown.  (Sam presses the remote, grinning; Benny deadpan with the open bag)
      st.cam = TDC();
      st.bags.classic = CLASSIC0; st.tphone = PHONE_T;
      const hb = [-0.22, 0.8]; st.bags.baked = { ...heldPose(st.cam, BX, BZ, hb, GL, 0.12), open: 1 };
      benny({ expr: 'neutral', look: 0.55, facing: 0.2, hands: [H(hb), H(restB[1])] });
      sam(samOp({ expr: 'grin', look: 0.7 }, PRESS[2]));
      st.focus = st.cam.pos.distanceTo(V(0.6, 1.0, -1.8)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 15: { // ...the same touchdown.  (two-shot: Benny deadpan with the open bag, Sam grinning, presses again)
      st.cam = MED2();
      st.bags.classic = CLASSIC0; st.tphone = PHONE_T;
      const hb = [-0.22, 0.8]; st.bags.baked = { ...heldPose(st.cam, BX, BZ, hb, GL, 0.12), open: 1 };
      benny({ expr: 'neutral', look: f > 945 ? 0.55 : 0, facing: f > 945 ? 0.2 : 0, hands: [H(hb), H(restB[1])] });
      sam(samOp({ expr: 'grin', look: 0.7, facing: 0.35 }, 952));
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.9)); st.cInf = 1.5; st.flash = fin(); break;
    }
  }
  return st;
}
