// Kev vs. the Banana — shot plan (30 fps), aisle set at origin (aisle runs along z, shelves at x ±1.1).
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
import { STAND } from './world.js';
export const TOTAL = 890;
const KEV = { jacket: '#e8833a', pants: '#2f3448', boots: '#3b2a24', hat: 'cap', cap: '#2a9d8f', hair: '#3a2418', skin: '#d9a37a', collar: '#fff1d6' };
export const SHOTS = [
  { id: 1, a: 0, b: 68 }, { id: 2, a: 69, b: 158 }, { id: 3, a: 159, b: 310 }, { id: 4, a: 311, b: 398 },
  { id: 5, a: 399, b: 683 }, { id: 6, a: 684, b: 777 }, { id: 7, a: 778, b: 889 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const lerp = (a, b, t) => a + (b - a) * t;
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const BANANA_REST = [STAND[0] - 0.05, STAND[1] + 0.03, STAND[2] + 0.2];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cartPos: [0.45, 1.2], banana: BANANA_REST, bananaRot: Math.PI + 0.4 };
  const kev = (op, x, z, extra = {}) => st.actors.push({ id: 'kev', o: KEV, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 17, blink: blinkAt(f, 3), ...op }, ...extra });
  const pushHands = [handAt(-0.22, 0.97), handAt(0.22, 0.97)];
  const pusher = (cx, cz, op) => { st.cartPos = [cx, cz]; kev({ hands: pushHands, ...op }, cx, cz - 0.62); };
  switch (s.id) {
    case 1: { // pushing the cart up the aisle toward camera
      const cz = -3.0 + 1.3 * smooth(f / 68);
      st.cam = camKeys([{ f: 0, pos: V(0.15, 1.55, 2.6), look: V(0.25, 1.0, -3.0), fov: 48 }, { f: 68, pos: V(0.15, 1.53, 2.3), look: V(0.25, 1.02, -2.6), fov: 47 }], s.a, 0);
      pusher(0.0, cz, { mode: 'stroll', phase: f / 24, expr: 'smile', facing: 0, look: 0 });
      st.focus = st.cam.pos.distanceTo(V(0.25, 1.2, cz - 0.6)); st.cInf = 3; break;
    }
    case 2: { // bread? no. pasta? no.  (left shelf, hand into the shelf and out with the item)
      const KX = -0.55, KZ = -4.2, shelf = [-0.47, 1.27], chest = [-0.17, 1.13];
      st.cam = camKeys([{ f: 69, pos: V(0.35, 1.5, -1.9), look: V(-0.55, 1.12, -4.3), fov: 50 }, { f: 158, pos: V(0.33, 1.49, -2.15), look: V(-0.55, 1.13, -4.3), fov: 49 }], f, 0);
      let h = shelf, item = null, shake = 0;
      if (f < 112) { const up = smooth((f - 69) / 11), dn = smooth((f - 100) / 11); h = lerp2(lerp2(shelf, chest, up), shelf, dn); item = 'loaf'; if (f > 88 && f < 100) shake = 1; }
      else { const up = smooth((f - 112) / 11), dn = smooth((f - 145) / 12); h = lerp2(lerp2(shelf, chest, up), shelf, dn); item = 'pasta'; if (f > 132 && f < 145) shake = 1; }
      const pos = [KX + h[0], h[1], KZ + 0.07];
      if (!(f >= 157 || (f >= 110 && f < 113))) st[item] = pos;
      kev({ hands: [handAt(h[0], h[1]), null], expr: shake ? 'stern' : 'neutral', facing: -1, look: -0.5, headTilt: shake ? 7 * Math.sin((f / 8) * Math.PI * 2) : 0 }, KX, KZ);
      st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; break;
    }
    case 3: { // the banana
      const KX = 0.22, KZ = -1.9, rest = [BANANA_REST[0] - KX, BANANA_REST[1] - 0.03], face = [0.2, 1.3];
      st.cam = camKeys([{ f: 159, pos: V(-0.25, 1.48, 0.7), look: V(0.45, 1.1, -2.1), fov: 48 }, { f: 310, pos: V(-0.2, 1.47, 0.35), look: V(0.45, 1.12, -2.1), fov: 47 }], f, 0);
      let h = rest;
      if (f < 260) h = lerp2(rest, face, smooth((f - 160) / 14)); else h = lerp2(face, rest, smooth((f - 262) / 24));
      const held = f < 288;
      if (held) { st.banana = [KX + h[0] + 0.02, h[1] + 0.03, KZ + 0.08]; st.bananaRot = Math.PI + 0.9; }
      const surrender = smooth((f - 292) / 8);
      const hands = f < 290 ? [null, handAt(h[0], h[1])] : [handAt(-0.32, lerp(1.0, 1.6, surrender)), handAt(lerp(rest[0], 0.32, surrender), lerp(rest[1], 1.6, surrender))];
      kev({ hands, expr: f < 186 ? 'neutral' : f < 292 ? 'shock' : 'nervous', facing: 1, look: 0.5 }, KX, KZ);
      st.focus = st.cam.pos.distanceTo(V(0.4, 1.15, -2.1)); st.cInf = 5; st.kick = jolt(f, 187); break;
    }
    case 4: { // hungry; the whole aisle is watching
      st.cam = camKeys([{ f: 311, pos: V(0.1, 1.6, 1.4), look: V(0.15, 1.1, -3.4), fov: 52 }, { f: 398, pos: V(0.1, 1.58, 1.1), look: V(0.15, 1.12, -3.4), fov: 51 }], s.a, 0);
      pusher(0.15, -1.6, { expr: f < 345 ? 'pained' : 'nervous', facing: f > 355 ? (Math.floor(f / 16) % 2 ? 1 : -1) : 0, look: f > 355 ? (Math.floor(f / 16) % 2 ? 0.7 : -0.7) : 0 });
      st.focus = st.cam.pos.distanceTo(V(0.15, 1.2, -2.2)); st.cInf = 3; st.kick = jolt(f, 324, 5); break;
    }
    case 5: { // phone
      st.cam = camKeys([{ f: 399, pos: V(0.2, 1.55, 1.2), look: V(0.2, 1.1, -2.6), fov: 48 }, { f: 683, pos: V(0.2, 1.53, 0.8), look: V(0.2, 1.12, -2.6), fov: 47 }], s.a, 0);
      st.cartPos = [0.2, -1.5];
      kev({ prop: 'phone', hands: [pushHands[0], null], expr: f > 600 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0.2, -2.12);
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.2, -2.1)); st.cInf = f < 410 ? 4 : 4 + 12 * smooth((f - 410) / 12); st.flash = f < 405 ? 1 - (f - 399) / 6 : 0;
      if (f > 668) st.cInf = 16 - 12 * smooth((f - 668) / 10); break;
    }
    case 6: { // full cart, rolls out a winner
      const cz = -3.4 + 1.9 * smooth((f - 684) / 93);
      st.cam = camKeys([{ f: 684, pos: V(0.1, 1.5, 1.9), look: V(0.25, 1.0, -2.8), fov: 48 }, { f: 777, pos: V(0.1, 1.48, 1.7), look: V(0.25, 1.02, -2.2), fov: 47 }], s.a, 0);
      st.haul = true; pusher(0.0, cz, { mode: 'stroll', phase: f / 24, expr: 'grin', facing: 0, look: 0 });
      st.focus = st.cam.pos.distanceTo(V(0.25, 1.2, cz - 0.6)); st.cInf = 3; st.flash = f < 690 ? 1 - (f - 684) / 6 : 0; break;
    }
    case 7: { // the banana watches him leave
      const cz = -6.0 + 6.6 * clamp01((f - 778) / 70);
      st.cam = camKeys([{ f: 778, pos: V(0.35, 1.3, 0.4), look: V(0.45, 0.95, -2.8), fov: 46 }, { f: 889, pos: V(0.5, 1.15, -0.9), look: V(0.62, 0.92, -2.5), fov: 42 }], s.a, 0);
      st.haul = true; st.banana = null;
      if (cz < 0.5) pusher(-0.45, cz, { mode: 'stroll', phase: f / 24, expr: 'grin', facing: 0, look: 0 }); else st.cartPos = [0.05, 3];
      st.focus = st.cam.pos.distanceTo(V(...BANANA_REST)); st.cInf = 8; break;
    }
  }
  return st;
}
