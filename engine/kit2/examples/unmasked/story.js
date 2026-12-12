// Unmasked: The Smoothie — shot plan (30 fps). Morning kitchen; Ava (new lead) seated at the dining table (middle chair, x 0).
// Food characters (foods.js) are drawn at Ava's prop scale everywhere: held as toon prop 'food', or standing on the table as a card
// whose scale is corrected by depth so it reads the same size as the held version at the moment of each mask swap.
import * as THREE from 'three';
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, biteHand, lerp } from './kit.js';
import { mouthAnchor } from './lib/toon.js';
export const TOTAL = 925;
const AVA = { jacket: '#6c7bff', pants: '#2f3448', boots: '#ffffff', hat: 'pony', hair: '#b5532a', skin: '#8d5a3b', collar: '#fff1c9', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 123 }, { id: 2, a: 124, b: 210 }, { id: 3, a: 211, b: 297 }, { id: 4, a: 298, b: 432 },
  { id: 5, a: 433, b: 552 }, { id: 6, a: 553, b: 711 }, { id: 7, a: 712, b: 767 }, { id: 8, a: 768, b: 924 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const AX = 0, AZ = -0.64, SEAT = 0.51, T = 0.77, BX = 0.5, BZ = -0.44, SU = 0.00216;
export const SWAP1 = 460, SWAP2 = 848;
const OP0 = { mode: 'sit', seat: SEAT, seed: 21, facing: 0 };
const U = mouthAnchor(AVA, OP0).u;
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const fwd = (c) => c.look.clone().sub(c.pos).normalize();
/** depth along the view direction */
const depth = (c, p) => p.clone().sub(c.pos).dot(fwd(c));
/** standing food card scale so it reads like a held prop in Ava's card plane */
const foodScale = (c) => depth(c, V(BX, 1.0, BZ)) / depth(c, V(BX, 1.0, AZ));
/** world point of a standing food card's local point (design u above the grip anchor) */
const foodPt = (c, ly) => { const s = foodScale(c); return V(BX, T + (6 - ly) * 1.6 * U * SU * s, BZ); };
/** hand target (handAt metres, Ava card) that sits on the camera ray through world point P */
const handOn = (c, P) => { const d = P.clone().sub(c.pos), t = (AZ - c.pos.z) / d.z, h = c.pos.clone().add(d.multiplyScalar(t)); return [h.x - AX, h.y]; };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, food: [], cubes: 0 };
  const ava = (op) => st.actors.push({ id: 'ava', o: AVA, view: 'front', x: AX, y: 0, z: AZ, blob: 0.4, op: { ...OP0, blink: blinkAt(f, 4), expr: 'smile', look: 0, hands: [handAt(-0.16, 0.8), handAt(0.16, 0.8)], ...op, headTilt: (op.headTilt || 0) + 2.2 * Math.sin(f * 0.13) } });
  const food = (spec, c) => st.actors.push({ id: 'food', o: { ...spec, u: U }, view: 'food', x: BX, y: T, z: BZ, op: {}, scale: foodScale(c), blob: 0.16, blobY: T });
  // static cameras (camera creep over the window/fridge textures shimmered in the flicker audit)
  const cam = (p0, p1, look0, look1, fov0) => camKeys([{ f: s.a, pos: p1, look: look1, fov: fov0 }, { f: s.b, pos: p1, look: look1, fov: fov0 }], f, 0);
  const sip = (starts, kind, rest = [0.2, 0.86], extra = {}) => { const k = biteK(f, starts, 6, 9, 7), ang = -1.0 * k, op = { ...OP0, prop: 'food', propAng: ang };
    return { prop: 'food', food: { kind, expr: 'smile', look: -0.5, ...extra }, propAng: ang, overHead: true, hands: [handAt(-0.16, 0.8), biteHand(AVA, op, k, rest, 'food', ang)], k }; };
  const flashIn = (n = 5, a = 0.4) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  const MED = () => cam(V(0.2, 0.98, 1.95), V(0.2, 0.98, 1.82), V(0.2, 1.14, -0.55), V(0.2, 1.14, -0.55), 44, 44);
  switch (s.id) {
    case 1: { // Ava drinks a healthy green smoothie every single morning
      st.cam = camKeys([{ f: 0, pos: V(0.4, 1.4, 1.9), look: V(0.05, 1.0, -0.6), fov: 44 }, { f: 123, pos: V(0.4, 1.4, 1.9), look: V(0.05, 1.0, -0.6), fov: 44 }], f, 0);
      const e = sip([10, 78], 'gsmooth', [0.2, 0.86], { expr: 'smile' });
      ava({ ...e, expr: e.k > 0.5 ? 'shock' : 'grin', facing: 0, look: 0 });
      st.focus = depth(st.cam, V(AX, 1.1, AZ)); st.cInf = 2; break;
    }
    case 2: { // something about it felt suspicious
      st.cam = MED();
      const shifty = f > 150 ? Math.sin((f - 150) / 7) : -0.5;
      food({ kind: 'gsmooth', expr: f > 150 ? 'shifty' : 'smile', look: f > 150 ? (shifty > 0 ? 1 : -1) : -0.6, sweat: f > 168 }, st.cam);
      ava({ expr: f > 160 ? 'nervous' : 'smile', facing: 0.35, look: 0.7, headTilt: f > 166 ? 5 * smooth((f - 166) / 8) : 0, hands: [handAt(-0.16, 0.8), handAt(0.12, 0.8)] });
      st.focus = depth(st.cam, V(0.1, 1.0, -0.5)); st.cInf = 3; st.flash = flashIn(); break;
    }
    case 3: { // forty-nine grams of sugar suspicious
      st.cam = cam(V(0.2, 0.98, 1.90), V(0.2, 0.98, 1.75), V(0.2, 1.14, -0.5), V(0.2, 1.14, -0.5), 44, 44);
      st.cubes = clamp01((f - 222) / 40) * 12;
      food({ kind: 'gsmooth', expr: f > 242 ? 'busted' : 'shifty', look: f > 242 ? -1 : Math.sin(f / 6) > 0 ? 1 : -1, sweat: true }, st.cam);
      ava({ expr: f > 244 ? 'shock' : 'nervous', facing: 0.15, look: f > 244 ? 0 : -0.4, hands: [handAt(-0.16, 0.8), handAt(0.12, 0.8)] });
      st.focus = depth(st.cam, V(0.0, 1.0, -0.45)); st.cInf = 3; st.flash = flashIn(); st.kick = jolt(f, 242, 7); break;
    }
    case 4: // So Ava opens Fitnibz. Macros, Low Sugar.
      st.cam = cam(V(0.2, 0.98, 2.05), V(0.2, 0.98, 1.92), V(0.2, 1.14, -0.6), V(0.2, 1.14, -0.6), 44, 44);
      food({ kind: 'gsmooth', expr: 'shifty', look: Math.sin(f / 9) > 0 ? 1 : -1, sweat: true }, st.cam);
      ava({ prop: 'phone', expr: f > 404 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = depth(st.cam, V(AX, 1.15, AZ)); st.cInf = f < 312 ? 3 : 3 + 12 * smooth((f - 312) / 12); st.flash = flashIn(6, 0.8);
      if (f > 416) st.cInf = 15 - 12 * smooth((f - 416) / 10); break;
    case 5: { // Time to pull off the mask. It was a milkshake all along!
      const zoom = easeOut((f - 486) / 12);
      st.cam = camKeys([{ f: 433, pos: V(0.2, 0.98, 1.92), look: V(0.2, 1.14, -0.55), fov: 44 }, { f: 486, pos: V(0.2, 0.98, 1.92), look: V(0.2, 1.14, -0.55), fov: 44 }, { f: 498, pos: V(0.2, 0.98, 1.72), look: V(0.2, 1.14, -0.55), fov: 44, roll: 3, ease: easeOut }, { f: 552, pos: V(0.2, 0.98, 1.68), look: V(0.2, 1.14, -0.55), fov: 44, roll: 3 }], f, 0);
      const c = st.cam, cap = handOn(c, foodPt(c, -47)), rest = [0.2, 0.84], up = [0.5, 1.36];
      const reach = smooth((f - 436) / 18), lift = easeOut((f - SWAP1) / 14);
      let h = lerp2(rest, cap, reach), op = {};
      if (f >= SWAP1) {
        h = lerp2(cap, up, lift);
        op = { prop: 'food', food: { kind: 'gmask', expr: 'smile' }, propAng: 0.12 * Math.sin((f - SWAP1) / 5) * (1 - 0.6 * clamp01((f - 500) / 30)), overHead: true };
        food({ kind: 'shake', expr: f > 495 ? 'busted' : 'shock', look: f > 495 ? -1 : 0, sweat: f > 500 }, c);
      } else food({ kind: 'gsmooth', expr: f > 448 ? 'shock' : 'shifty', look: f > 448 ? -1 : Math.sin(f / 5) > 0 ? 1 : -1, sweat: true, grip: reach > 0.97 }, c);
      ava({ ...op, expr: f >= SWAP1 ? (f > 520 ? 'nervous' : 'shock') : 'grin', facing: 0.25, look: 0.5, hands: [handAt(-0.16, 0.8), handAt(h[0], h[1])] });
      st.focus = depth(c, V(0.1, 1.05, -0.5)); st.cInf = 3 + 2 * zoom; st.kick = jolt(f, 486, 7) || jolt(f, SWAP1, 5); st.flash = flashIn() + (f >= SWAP1 && f < SWAP1 + 4 ? 0.35 * (1 - (f - SWAP1) / 4) : 0); break;
    }
    case 6: // Ava switches to an OWYN protein shake: 20 g protein, 1 g sugar (phone)
      st.cam = cam(V(0.2, 0.98, 2.05), V(0.2, 0.98, 1.92), V(0.2, 1.14, -0.6), V(0.2, 1.14, -0.6), 44, 44);
      food({ kind: 'shake', expr: 'busted', look: -1, sweat: true }, st.cam);
      ava({ prop: 'phone', expr: f > 660 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = depth(st.cam, V(AX, 1.15, AZ)); st.cInf = f < 566 ? 3 : 3 + 12 * smooth((f - 566) / 12); st.flash = flashIn(6, 0.6);
      if (f > 699) st.cInf = 15 - 12 * smooth((f - 699) / 10); break;
    case 7: { // Mystery solved.
      st.cam = MED();
      const e = sip([718], 'owyn', [0.2, 0.86]);
      food({ kind: 'shake', expr: 'busted', look: -1, sweat: true }, st.cam);
      ava({ ...e, expr: f > 736 ? 'grin' : e.k > 0.5 ? 'smile' : 'smile', facing: 0, look: 0 });
      st.focus = depth(st.cam, V(0.06, 1.1, -0.55)); st.cInf = 3; st.flash = flashIn(); break;
    }
    case 8: { // But under the milkshake mask? Another mask. A candy bar.
      st.cam = camKeys([{ f: 768, pos: V(0.2, 0.98, 1.8), look: V(0.2, 1.14, -0.55), fov: 44 }, { f: 846, pos: V(0.2, 0.98, 1.8), look: V(0.2, 1.14, -0.55), fov: 44 }, { f: 924, pos: V(0.2, 0.98, 1.8), look: V(0.2, 1.14, -0.55), fov: 44 }], f, 0);
      const c = st.cam, top = handOn(c, foodPt(c, -44)), rest = [0.2, 0.84], up = [0.5, 1.36];
      const reach = smooth((f - 826) / 18), lift = easeOut((f - SWAP2) / 14);
      let h = lerp2(rest, top, reach), op = {};
      if (f >= SWAP2) {
        h = lerp2(top, up, lift);
        op = { prop: 'food', food: { kind: 'smask', expr: 'smile' }, propAng: 0.12 * Math.sin((f - SWAP2) / 5) * (1 - 0.6 * clamp01((f - 880) / 30)), overHead: true };
        food({ kind: 'candy', expr: f > 884 ? 'busted' : 'shock', look: f > 884 ? 1 : 0, sweat: f > 890 }, c);
      } else food({ kind: 'shake', expr: f > 800 ? 'shifty' : 'busted', look: f > 800 ? (Math.sin(f / 5) > 0 ? 1 : -1) : -1, sweat: true, grip: reach > 0.97 }, c);
      ava({ ...op, expr: f >= SWAP2 ? 'shock' : f > 790 ? 'nervous' : 'smile', facing: 0.25, look: 0.5, headTilt: f > 790 && f < SWAP2 ? 5 * smooth((f - 790) / 8) : 0, hands: [handAt(-0.16, 0.8), handAt(h[0], h[1])] });
      st.focus = depth(c, V(0.1, 1.05, -0.5)); st.cInf = 3; st.flash = flashIn() + (f >= SWAP2 && f < SWAP2 + 4 ? 0.35 * (1 - (f - SWAP2) / 4) : 0); st.kick = jolt(f, SWAP2, 5) || jolt(f, 884, 7); break;
    }
  }
  if (st.cam && !st.noWiden) { st.cam = { ...st.cam, fov: st.cam.fov * 1.24, look: st.cam.look.clone().setY(st.cam.look.y + 0.1), pos: st.cam.pos.clone().setY(st.cam.pos.y + 0.12) }; } // wide framing (Nabil: no head crops)
  return st;
}
/** for the overlay: screen anchor of the food card top in world space */
export function foodTop(st, ly) { return foodPt(st.cam, ly); }
