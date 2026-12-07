// Ray's Cereal Has a Secret — shot plan (30 fps), home set at origin.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
export const TOTAL = 930;
const RAY = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#3b2a24', hat: 'bald', hair: '#7a6a5a', skin: '#a86d4a', build: 'stout', moustache: '#8a8a8a', glasses: true, collar: '#ffffff' };
const LENA = { jacket: '#f2a02c', pants: '#2f3448', boots: '#f4f1ea', hat: 'pony', hair: '#2a1a12', skin: '#a86d4a' };
export const SHOTS = [
  { id: 1, a: 0, b: 129 }, { id: 2, a: 130, b: 219 }, { id: 3, a: 220, b: 334 }, { id: 4, a: 335, b: 384 }, { id: 5, a: 385, b: 411 },
  { id: 6, a: 412, b: 447 }, { id: 7, a: 448, b: 486 }, { id: 8, a: 487, b: 777 }, { id: 9, a: 778, b: 855 }, { id: 10, a: 856, b: 929 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const SEATZ = -0.62, SEAT = 0.51, T = 0.77;
export const BOXZ = -0.2, BOXY = T + 0.15;
export const FRIDGE_TOP = [1.3, 2.15, -2.78];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, boxA: null, boxB: null, bowl: null, mound: 0.3, pour: null };
  const ray = (op, x = 0, z = SEATZ, extra = {}) => st.actors.push({ id: 'ray', o: RAY, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 13, blink: blinkAt(f, 3), ...op }, ...extra });
  const lena = (op, x, z = SEATZ, extra = {}) => st.actors.push({ id: 'lena', o: LENA, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 4, blink: blinkAt(f, 2), ...op }, ...extra });
  const cam = (a, b, p0, p1, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone(), fov }], f, 0);
  const table = () => cam(s.a, s.b, V(0.05, 1.55, 3.0), V(0.05, 1.54, 2.85), V(0, 1.0, -0.7), 48);
  switch (s.id) {
    case 1: // Ray, his bowl, the frosted box
      st.cam = cam(0, 129, V(0.2, 1.5, 2.4), V(0.2, 1.49, 2.15), V(0.05, 0.98, -0.5), 46);
      st.bowl = [0, -0.15]; st.mound = 0.25; st.boxA = { p: [0.32, BOXY, BOXZ] };
      ray({ expr: f < 95 ? 'smile' : 'grin', facing: 0, look: 0.3, hands: [handAt(-0.12, 0.8), handAt(0.12, 0.8)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.4)); st.cInf = 4; break;
    case 2: // one serving = 12 g added sugar
      st.cam = cam(130, 219, V(0.3, 1.42, 2.15), V(0.3, 1.41, 2.0), V(0.12, 0.98, -0.3), 46);
      st.bowl = [0, -0.15]; st.mound = 0.25; st.boxA = { p: [0.32, BOXY, BOXZ] };
      ray({ expr: f < 165 ? 'smile' : 'nervous', facing: 0.3, look: 0.6, hands: [handAt(-0.12, 0.8), handAt(0.12, 0.8)] });
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.0, -0.2)); st.cInf = 5; st.kick = jolt(f, 160, 5); break;
    case 3: { // he pours a mountain
      st.cam = cam(220, 334, V(0.28, 1.45, 2.15), V(0.28, 1.44, 2.0), V(0.05, 1.0, -0.3), 45);
      const tilt = smooth((f - 230) / 12) * (1 - smooth((f - 316) / 12));
      const rz = 2.15 * tilt, cx = 0.3 - 0.13 * tilt, cy = BOXY + (1.07 - BOXY) * smooth((f - 222) / 10) - (1.07 - BOXY) * smooth((f - 322) / 10);
      st.boxA = { p: [cx, cy, BOXZ + 0.02], rz };
      st.bowl = [0, -0.15]; st.mound = 0.25 + 0.75 * smooth((f - 240) / 65);
      if (tilt > 0.95) st.pour = { top: [cx - Math.sin(rz) * 0.15, cy + Math.cos(rz) * 0.15, BOXZ + 0.02], bowl: [0, T + 0.1 + 0.12 * st.mound, -0.15] };
      ray({ expr: f > 296 ? 'grin' : 'smile', facing: 0.2, look: 0.2, hands: [handAt(-0.12, 0.8), handAt(cx, cy)], overHead: false });
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.0, -0.25)); st.cInf = 5; st.kick = jolt(f, 302, 5); break;
    }
    case 4: { // daughter puts the box on top of the fridge
      st.cam = cam(335, 384, V(0.9, 1.6, 1.3), V(0.9, 1.59, 1.15), V(1.2, 1.35, -2.6), 50);
      const up = smooth((f - 338) / 14), back = smooth((f - 354) / 8), rel = f > 364;
      const p0 = [1.16, 1.15, -2.0], p1 = [FRIDGE_TOP[0], FRIDGE_TOP[1], -2.1], p2 = FRIDGE_TOP;
      const bp = f < 354 ? p0.map((v, i) => v + (p1[i] - v) * up) : p1.map((v, i) => v + (p2[i] - v) * back);
      st.boxA = { p: bp };
      const hy = rel ? 2.05 - 0.95 * smooth((f - 366) / 10) : bp[1], hx = rel ? 0.3 - 0.1 * smooth((f - 366) / 10) : bp[0] - 0.98;
      st.actors.push({ id: 'lena', o: LENA, view: 'front', x: 0.98, y: 0, z: -2.0, blob: 0.45, op: { mode: 'stand', seed: 4, blink: blinkAt(f, 2), expr: rel ? 'grin' : 'stern', facing: 0.4, look: f > 370 ? 0 : 0.6, hands: [null, handAt(hx, hy)], overHead: hy > 1.5 } });
      st.focus = st.cam.pos.distanceTo(V(1.1, 1.4, -2.2)); st.cInf = 4; st.flash = f < 340 ? 0.5 * (1 - (f - 335) / 5) : 0; break;
    }
    case 5: { // he finds it
      st.cam = cam(385, 411, V(0.9, 1.6, 1.3), V(0.9, 1.6, 1.25), V(1.2, 1.35, -2.6), 50);
      const dn = smooth((f - 392) / 12);
      const bp = [FRIDGE_TOP[0] - 0.15 * dn, FRIDGE_TOP[1] - 1.0 * dn, FRIDGE_TOP[2] + 0.7 * dn];
      st.boxA = { p: bp };
      st.actors.push({ id: 'ray', o: RAY, view: 'front', x: 1.05, y: 0, z: -2.0, blob: 0.45, op: { mode: 'stand', seed: 13, blink: blinkAt(f, 3), expr: f > 398 ? 'grin' : 'stern', facing: 0.3, look: 0.6, hands: [null, handAt(bp[0] - 1.05, bp[1])], overHead: bp[1] > 1.45 } });
      st.focus = st.cam.pos.distanceTo(V(1.1, 1.4, -2.2)); st.cInf = 4; break;
    }
    case 6: { // she hides it again: behind her back, half of it poking out
      st.cam = cam(412, 447, V(0.9, 1.6, 1.3), V(0.9, 1.59, 1.2), V(1.2, 1.35, -2.6), 50);
      st.boxA = { p: [1.31, 0.98, -2.12], rz: 0.15 };
      st.actors.push({ id: 'lena', o: LENA, view: 'front', x: 1.0, y: 0, z: -2.0, blob: 0.45, op: { mode: 'stand', seed: 4, blink: blinkAt(f, 2), expr: 'whistle', facing: -0.2, look: -0.4, hands: [handAt(-0.14, 0.95), handAt(0.2, 0.98)] } });
      st.focus = st.cam.pos.distanceTo(V(1.1, 1.3, -2.2)); st.cInf = 4; break;
    }
    case 7: { // he finds it again
      st.cam = table();
      const up = smooth((f - 450) / 8), bp = [0.55 + 0.2, 0.95 + 0.25 * up, -0.48];
      st.boxA = { p: bp, rz: -0.15 };
      ray({ expr: 'laugh', facing: -0.3, look: -0.5, hands: [null, handAt(0.2, bp[1])], overHead: up > 0.3 }, 0.55);
      lena({ expr: 'pained', facing: 0.4, look: 0.7, hands: [handAt(-0.12, 0.8), handAt(0.12, 0.8)] }, -0.55);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 4; st.kick = jolt(f, 452, 5); break;
    }
    case 8: // the phone
      st.cam = cam(487, 777, V(0.05, 1.55, 3.3), V(0.05, 1.53, 3.0), V(0, 1.0, -0.8), 50);
      st.boxA = { p: [0.62, BOXY, -0.15] };
      lena({ prop: 'phone', expr: f > 720 ? 'grin' : 'smile', facing: 0.3, look: 0.4 }, -0.55);
      ray({ expr: f > 720 ? 'grin' : 'neutral', facing: -0.4, look: -0.5, hands: [handAt(-0.12, 0.8), handAt(0.12, 0.8)] }, 0.55);
      st.focus = st.cam.pos.distanceTo(V(0, 1.05, -0.65)); st.cInf = f < 500 ? 4 : 4 + 12 * smooth((f - 500) / 12);
      st.flash = f < 493 ? 1 - (f - 487) / 6 : 0; if (f > 765) st.cInf = 16 - 12 * smooth((f - 765) / 10); break;
    case 9: { // still crunchy: real bites
      st.cam = cam(778, 855, V(0.2, 1.42, 2.2), V(0.2, 1.41, 2.0), V(0.05, 1.0, -0.5), 46);
      st.bowl = [0, -0.15]; st.mound = 0.35; st.boxB = { p: [0.32, BOXY, BOXZ] };
      const bites = [786, 826], k = biteK(f, bites, 6, 6, 7);
      ray({ prop: 'spoon', expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', facing: 0, look: 0.1, hands: [handAt(-0.12, 0.8), handAt(0.1 - 0.06 * k, 0.86 + 0.2 * k)], overHead: k > 0.05 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 5; st.flash = f < 782 ? 0.6 * (1 - (f - 778) / 4) : 0; break;
    }
    case 10: { // now he hides that box from her
      st.cam = table();
      st.boxB = { p: [0.6, 0.98, -0.47], ry: -0.4 };
      ray({ expr: 'grin', facing: 0.6, look: 0.9, hands: [handAt(-0.06, 0.98), handAt(0.14, 0.98)] }, 0.55);
      lena({ expr: 'onebrow', facing: 0.5, look: 0.8, hands: [handAt(-0.12, 0.8), handAt(0.12, 0.8)] }, -0.55);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 4; st.flash = f < 862 ? 0.5 * (1 - (f - 856) / 6) : 0; break;
    }
  }
  return st;
}
