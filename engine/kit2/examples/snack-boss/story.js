// The Snack Boss Is Nine — shot plan (30 fps). Grandpa Teo (type 2 diabetes) seated at the dining table; Lucía (9, small card) stands at the table's right end;
// Grandma stands by the kitchen counter on the left, revealed when Lucía points. Twist: Grandma has been running the operation all along.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
export const TOTAL = 834;
const TEO = { jacket: '#8a6a45', pants: '#3b3f52', boots: '#3b2a24', hat: 'bald', skin: '#c98e66', collar: '#f4f1ea', glasses: true, buttons: true, moustache: '#e4e4ea' };
const LUCIA = { jacket: '#f06ea9', pants: '#4f8fd6', boots: '#f4f1ea', hat: 'pony', hair: '#3a2216', skin: '#c98e66', collar: '#ffffff', sash: '#ffd84a' };
const GRAN = { jacket: '#b84a6a', pants: '#5a4a6a', boots: '#7a4a2f', hat: 'hair', hair: '#d4d6de', skin: '#c98e66', collar: '#f4f1ea', glasses: true };
const SEAT = 0.51, KS = 0.72;
export const TX = 0, TZ = -0.62, LX = 0.9, LZ = 0.6, GX = -1.55, GZ = -1.7;
export const SHOTS = [
  { id: 1, a: 0, b: 127 }, { id: 2, a: 128, b: 227 }, { id: 3, a: 228, b: 356 }, { id: 4, a: 357, b: 595 },
  { id: 5, a: 596, b: 695 }, { id: 6, a: 696, b: 747 }, { id: 7, a: 748, b: 833 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const kh = (dx, dy) => handAt(dx / KS, dy / KS); // kid hand in metres
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const push = (a) => { st.actors.push(a); return a; };
  const teo = (op) => push({ id: 'teo', o: TEO, view: 'front', x: TX, y: 0, z: TZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 31, blink: blinkAt(f, 3), facing: 0.3, look: 0.4, hands: [handAt(-0.16, 0.8), handAt(0.16, 0.8)], overHead: !!op.prop, ...op } });
  const lucia = (op, x = LX, z = LZ) => push({ id: 'lucia', o: LUCIA, view: 'front', flip: true, x, y: 0, z, scale: KS, blob: 0.4, op: { mode: 'stand', seed: 14, blink: blinkAt(f, 5), facing: 0.4, look: 0.5, hands: [kh(-0.12, 0.5), kh(0.12, 0.5)], overHead: !!op.prop, ...op } });
  const gran = (op) => push({ id: 'gran', o: GRAN, view: 'front', x: GX, y: 0, z: GZ, op: { mode: 'stand', seed: 22, blink: blinkAt(f, 7), facing: 0.3, look: 0.3, overHead: !!op.prop, ...op } });
  const cam = (p0, p1, l0, l1 = l0, fov = 47) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const flash = (n = 5, a = 0.4) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  switch (s.id) {
    case 1: // Grandpa Teo has type two diabetes, and today the snack boss is…
      st.cam = cam(V(-0.25, 1.25, 4.8), V(-0.25, 1.25, 4.8), V(-0.3, 0.95, -0.6), undefined, 50);
      teo({ prop: 'mug', expr: 'smile', facing: 0.15, look: 0.1 + 0.3 * smooth((f - 40) / 14), headTilt: 3 * smooth((f - 40) / 14), hands: [handAt(-0.16, 0.8), handAt(0.2, 0.98)] });
      gran({ expr: 'smile', facing: 0.2, look: 0.1 + 0.4 * smooth((f - 70) / 14), facing: 0.1 + 0.2 * smooth((f - 70) / 14), headTilt: 0, hands: [handAt(-0.16, 0.92), handAt(0.16, 0.92)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 2; break;
    case 2: { // Lucía. She's nine. She's strict. (she marches in from the right)
      st.cam = cam(V(0.6, 1.2, 3.7), V(0.6, 1.2, 3.5), V(0.5, 0.95, -0.2));
      const k = smooth((f - 128) / 22), x = LX + 1.0 * (1 - k);
      lucia({ mode: k < 1 ? 'stroll' : 'stand', phase: f / 10, expr: 'grin', facing: f > 186 ? 0 : 0.3, look: f > 186 ? 0 : 0.4,
        hands: f > 186 ? [kh(-0.2, 0.62), kh(0.2, 0.62)] : [kh(-0.12, 0.5), kh(0.12, 0.5)] }, x);
      teo({ expr: f > 190 ? 'nervous' : 'smile' });
      st.focus = st.cam.pos.distanceTo(V(0.6, 0.9, -0.2)); st.cInf = 3; st.flash = flash(); st.kick = jolt(f, 189, 5); break;
    }
    case 3: { // His sandwich cookies? Fourteen grams of sugar. Denied.
      st.cam = cam(V(0.6, 1.15, 3.4), V(0.6, 1.15, 3.25), V(0.5, 0.95, -0.2));
      const up = smooth((f - 232) / 10);
      lucia({ prop: 'ckpack', expr: f > 318 ? 'grin' : 'smile', facing: 0.2, look: 0.1, hands: [kh(-0.12, 0.5), kh(0.16 + 0.04 * up, 0.55 + 0.35 * up)] });
      teo({ expr: f > 322 ? 'shock' : 'nervous', look: 0.6, facing: 0.4 });
      st.focus = st.cam.pos.distanceTo(V(LX, 0.8, LZ)); st.cInf = 4; st.flash = flash(); st.kick = jolt(f, 323, 6); break;
    }
    case 4: // Lucía asks Nibz… HighKey sandwich cookies: zero grams of sugar.
      st.cam = cam(V(0.6, 1.2, 3.7), V(0.6, 1.2, 3.5), V(0.5, 0.95, -0.2));
      lucia({ prop: 'phone', expr: f > 560 ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [kh(-0.12, 0.5), kh(0.12, 0.66)] });
      teo({ expr: f > 560 ? 'smile' : 'nervous', look: 0.6, facing: 0.4 });
      st.focus = st.cam.pos.distanceTo(V(0.6, 0.9, -0.2)); st.flash = flash(6, 0.5);
      st.cInf = f < 372 ? 3 : 3 + 12 * smooth((f - 372) / 12) * (1 - smooth((f - 572) / 12)); break;
    case 5: { // Approved. Grandpa asks who taught her all this.
      st.cam = cam(V(0.6, 1.15, 3.4), V(0.6, 1.15, 3.25), V(0.5, 0.95, -0.2));
      const has = f >= 612;
      lucia({ prop: has ? null : 'hkbox', expr: 'grin', facing: 0.4, look: 0.5, hands: has ? [kh(-0.12, 0.5), kh(0.12, 0.5)] : [kh(-0.12, 0.5), kh(0.32, 0.72)] });
      teo({ prop: has ? 'hkbox' : null, expr: f > 630 ? 'neutral' : 'grin', look: 0.6, facing: 0.4, headTilt: -6 * smooth((f - 630) / 8),
        hands: has ? [handAt(-0.16, 0.8), handAt(0.3, 0.84)] : [handAt(-0.16, 0.8), handAt(0.16, 0.8)] });
      st.focus = st.cam.pos.distanceTo(V(0.5, 0.9, -0.3)); st.cInf = 3; st.flash = flash(); break;
    }
    case 6: { // Lucía points at Grandma. (pan from the table to Grandma at the counter)
      st.cam = cam(V(0.05, 1.25, 4.85), V(0.05, 1.25, 4.85), V(-0.25, 0.95, -0.6), undefined, 54);
      const pt = smooth((f - 708) / 8);
      lucia({ expr: 'grin', facing: 0.6, look: 0.8, hands: [kh(-0.12, 0.5), kh(0.14 + 0.36 * pt, 0.5 + 0.55 * pt)] }, 0.72, 0.9);
      teo({ prop: 'hkbox', expr: 'neutral', look: -0.6, facing: -0.3, hands: [handAt(-0.16, 0.8), handAt(0.28, 0.82)] });
      gran({ prop: f > 724 ? 'phone' : null, expr: f > 724 ? 'grin' : 'smile', facing: 0.2, look: 0.3, hands: f > 724 ? undefined : [handAt(-0.16, 0.92), handAt(0.16, 0.92)] });
      st.focus = st.cam.pos.distanceTo(V(-0.6, 1.0, -0.8)); st.cInf = 2; st.flash = flash(); break;
    }
    case 7: // Grandma has been running this operation since Tuesday.
      st.cam = cam(V(-1.4, 1.35, 1.6), V(-1.4, 1.35, 1.45), V(-1.55, 1.1, -1.7), V(-1.55, 1.1, -1.7), 46);
      gran({ prop: 'phone', expr: 'grin', facing: 0, look: 0, headTilt: 3 * smooth((f - 760) / 18) });
      st.focus = st.cam.pos.distanceTo(V(GX, 1.3, GZ)); st.cInf = 4; st.flash = flash(); st.kick = jolt(f, 810, 5); break;
  }
  return st;
}
