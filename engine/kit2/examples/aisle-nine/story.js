// Walt Found Aisle 9 — shot plan (30 fps). Clinic (x 100) then the grocery aisle (x 0).
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
export const TOTAL = 862;
const WALT = { jacket: '#8a5a3a', pants: '#4a4f5c', boots: '#3b2a24', hat: 'fedora', hatCol: '#3b3f52', hair: '#d9d9de', skin: '#e2b08c', moustache: '#d9d9de', glasses: true, buttons: true, collar: '#f4f1ea' };
const DOC = { jacket: '#ffffff', pants: '#4f8fd6', boots: '#3b2a24', hat: 'hair', hair: '#2a1a14', skin: '#8d5a3b', collar: '#cfe8ee', glasses: true };
const CLERK = { jacket: '#56a85e', pants: '#2f3448', boots: '#f4f1ea', hat: 'cap', cap: '#e8483f', hair: '#3a2418', skin: '#f1c9a5', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 133, set: 'clinic' }, { id: 2, a: 134, b: 224 }, { id: 3, a: 225, b: 291 }, { id: 4, a: 292, b: 367 },
  { id: 5, a: 368, b: 736 }, { id: 6, a: 737, b: 785 }, { id: 7, a: 786, b: 861 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const CX = 100, lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export const CLX = 0.55, CLZ = -2.6;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cartPos: [0.6, 3.5] };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: id.length * 3, blink: blinkAt(f, id.length), ...op }, ...extra });
  const pushHands = [handAt(-0.22, 0.97), handAt(0.22, 0.97)];
  const walt = (op, x, z) => put('walt', WALT, x, z, op);
  const pusher = (cx, cz, op) => { st.cartPos = [cx, cz]; walt({ hands: pushHands, ...op }, cx, cz - 0.62); };
  const aisleCam = (z0, z1, fov = 48, x = 0.15) => camKeys([{ f: s.a, pos: V(x, 1.55, z0), look: V(0.2, 1.0, -3.0), fov }, { f: s.b, pos: V(x, 1.55, z0), look: V(0.2, 1.0, -3.0), fov }], f, 0); // static: shelves shimmer under any push
  switch (s.id) {
    case 1: // high blood pressure; doctor: go easy on the salt
      st.cam = camKeys([{ f: 0, pos: V(CX + 0.08, 1.45, 3.3), look: V(CX + 0.08, 1.05, -1.0), fov: 50 }, { f: 133, pos: V(CX + 0.08, 1.44, 3.1), look: V(CX + 0.08, 1.06, -1.0), fov: 49 }], f, 0);
      walt({ mode: 'sit', seat: 0.51, expr: f > 90 ? 'nervous' : 'neutral', facing: 0.5, look: 0.6, hands: [handAt(-0.14, 0.62), handAt(0.14, 0.62)] }, CX - 0.4, -0.5);
      put('doc', DOC, CX + 0.55, -1.25, { expr: f > 85 ? 'stern' : 'smile', facing: -0.5, look: -0.6, hands: [handAt(-0.14, 0.9), f > 85 && f < 128 ? handAt(0.22, 1.35) : handAt(0.14, 0.9)] });
      st.focus = st.cam.pos.distanceTo(V(CX, 1.0, -0.9)); st.cInf = 3; break;
    case 2: { // went looking for unsalted peanuts
      st.sign = 'BAKING  ·  3';
      const cz = -3.2 + 1.2 * smooth((f - 134) / 90);
      st.cam = aisleCam(0.9, 0.6);
      pusher(0.0, cz, { mode: 'stroll', phase: f / 26, expr: 'neutral', facing: Math.sin(f * 0.07) * 0.8, look: Math.sin(f * 0.07) * 0.8 });
      st.focus = st.cam.pos.distanceTo(V(0.0, 1.2, cz - 0.6)); st.cInf = 3; st.flash = f < 139 ? 0.5 * (1 - (f - 134) / 5) : 0; break;
    }
    case 3: { // twenty minutes; six aisles
      st.sign = f < 254 ? 'CEREAL  ·  5' : 'PASTA  ·  6';
      const cz = -3.4 + 1.0 * smooth((f - 225) / 66);
      st.cam = aisleCam(0.6, 0.4);
      pusher(0.0, cz, { mode: 'stroll', phase: f / 34, expr: 'pained', facing: 0, look: 0, headTilt: 3 * Math.sin(f * 0.2) });
      st.focus = st.cam.pos.distanceTo(V(0.0, 1.2, cz - 0.6)); st.cInf = 3; st.flash = f >= 254 && f < 259 ? 0.4 * (1 - (f - 254) / 5) : 0; break;
    }
    case 4: // one very confused store clerk
      st.sign = 'PASTA  ·  6';
      st.cam = camKeys([{ f: 292, pos: V(0.1, 1.5, 1.3), look: V(0.1, 1.1, -3.0), fov: 48 }, { f: 367, pos: V(0.1, 1.5, 1.15), look: V(0.2, 1.1, -3.0), fov: 47 }], f, 0);
      st.cartPos = [-0.22, -1.7];
      walt({ expr: 'neutral', facing: 0.6, look: 0.7, hands: [handAt(-0.14, 0.9), f < 330 ? handAt(0.25, 1.3) : handAt(0.14, 0.9)] }, -0.22, -2.35);
      { const sh = smooth((f - 320) / 8); put('clerk', CLERK, CLX, CLZ, { expr: f > 318 ? 'nervous' : 'neutral', facing: -0.6, look: -0.6, headTilt: f > 318 ? 8 * Math.sin(f * 0.25) : 0, hands: [handAt(-0.14 - 0.2 * sh, 0.9 + 0.35 * sh), handAt(0.14 + 0.2 * sh, 0.9 + 0.35 * sh)] }); }
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.2, -2.5)); st.cInf = 4; break;
    case 5: // phone
      st.sign = 'PASTA  ·  6';
      st.cam = camKeys([{ f: 368, pos: V(0.2, 1.55, 1.2), look: V(0.2, 1.1, -2.6), fov: 48 }, { f: 736, pos: V(0.2, 1.53, 0.8), look: V(0.2, 1.12, -2.6), fov: 47 }], s.a, 0);
      st.cartPos = [0.2, -1.5];
      walt({ prop: 'phone', hands: [pushHands[0], null], expr: f > 700 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0.2, -2.12);
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.2, -2.1)); st.cInf = f < 380 ? 4 : 4 + 12 * smooth((f - 380) / 12); st.flash = f < 374 ? 1 - (f - 368) / 6 : 0;
      if (f > 724) st.cInf = 16 - 12 * smooth((f - 724) / 10); break;
    case 6: { // walks straight to it: aisle 9, takes the jar
      st.sign = 'NUTS  ·  9';
      const KX = -0.55, KZ = -4.0, shelf = [-0.47, 1.27], chest = [-0.17, 1.13];
      st.cam = camKeys([{ f: 737, pos: V(0.35, 1.55, 0.2), look: V(-0.35, 1.45, -4.5), fov: 50 }, { f: 785, pos: V(0.35, 1.55, 0.2), look: V(-0.35, 1.45, -4.5), fov: 50 }], f, 0);
      const up = smooth((f - 752) / 10), h = lerp2(shelf, chest, up);
      st.jar = [KX + h[0] - 0.02, h[1] - 0.01, KZ + 0.07];
      walt({ hands: [handAt(h[0], h[1]), null], expr: 'grin', facing: -1, look: -0.5 }, KX, KZ);
      st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; st.flash = f < 742 ? 0.5 * (1 - (f - 737) / 5) : 0; break;
    }
    case 7: { // the clerk follows him, taking notes
      st.sign = 'NUTS  ·  9';
      const cz = -4.2 + 2.2 * smooth((f - 786) / 75);
      st.cam = camKeys([{ f: 786, pos: V(0.15, 1.55, 0.4), look: V(0.15, 1.05, -3.2), fov: 50 }, { f: 861, pos: V(0.15, 1.55, 0.4), look: V(0.15, 1.05, -3.2), fov: 50 }], f, 0);
      pusher(-0.2, cz, { mode: 'stroll', phase: f / 24, expr: 'grin', facing: 0, look: 0 });
      st.jar = [-0.2, 0.8, cz - 0.15];
      const kz = cz - 1.25, write = f > 820 ? Math.sin(f * 0.9) * 0.015 : 0;
      put('clerk', CLERK, 0.55, kz, { mode: 'stroll', phase: f / 24 + 0.4, expr: f > 820 ? 'smile' : 'neutral', facing: -0.2, look: -0.3, hands: [handAt(-0.05 + write, 1.12), handAt(0.12, 1.08)] });
      st.pad = [0.55 + 0.1, 1.08, kz + 0.06];
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.2, cz - 0.6)); st.cInf = 3; st.flash = f < 791 ? 0.4 * (1 - (f - 786) / 5) : 0; break;
    }
  }
  return st;
}
