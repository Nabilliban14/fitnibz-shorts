// Dana vs. the Checkout Lane — shot plan (30 fps).
import { clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
import { CANDY } from './world.js';
export const TOTAL = 960;
const DANA = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
const GUY = { jacket: '#f2a02c', pants: '#2f3448', boots: '#3b2a24', hat: 'cap', cap: '#4f8fd6', skin: '#d9a37a' };
export const SHOTS = [
  { id: 1, a: 0, b: 155 }, { id: 2, a: 156, b: 217 }, { id: 3, a: 218, b: 316 }, { id: 4, a: 317, b: 366 }, { id: 5, a: 367, b: 417 },
  { id: 6, a: 418, b: 750 }, { id: 7, a: 751, b: 805 }, { id: 8, a: 806, b: 875 }, { id: 9, a: 876, b: 959 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const DX = 0.1, DZ = -0.98, CZ = -0.45;
const GRIP = [handAt(-0.2, 0.955), handAt(0.2, 0.955)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'lane', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cartA: [DX, 0, CZ], cartB: null, cheese: null, wave: 0 };
  const dana = (op, x = DX, z = DZ) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 3, blink: blinkAt(f, 1), ...op } });
  const cam = (a, b, p0, p1, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p0.clone(), look: l.clone(), fov }], f, 0); // static: thin cart wires shimmer under any push
  switch (s.id) {
    case 1: // the perfect cart
      st.cam = cam(0, 155, V(0.15, 1.8, 1.7), V(0.15, 1.79, 1.55), V(0.1, 0.8, -0.7), 46);
      dana({ expr: f < 60 ? 'smile' : 'grin', facing: 0, look: 0.1, hands: GRIP });
      st.focus = st.cam.pos.distanceTo(V(DX, 0.9, -0.7)); st.cInf = 3; break;
    case 2: // the checkout lane happens
      st.cam = cam(156, 217, V(-0.65, 1.6, 2.9), V(-0.65, 1.59, 2.8), V(-0.5, 1.1, -1.5), 48);
      dana({ expr: f < 185 ? 'smile' : 'shock', facing: -0.5, look: -0.7, hands: GRIP });
      st.focus = st.cam.pos.distanceTo(V(-0.4, 1.1, -1.4)); st.cInf = 3; st.kick = jolt(f, 186, 5); break;
    case 3: // eye level, kid level
      st.cam = cam(218, 316, V(-1.15, 1.15, 0.35), V(-1.15, 1.15, 0.3), V(-1.15, 1.1, -1.7), 52);
      st.focus = st.cam.pos.distanceTo(V(-1.15, 1.0, -1.7)); st.cInf = 4; break;
    case 4: case 8: // the candy that waves / stops waving
      st.cam = cam(s.a, s.b, V(-1.1, 1.32, -0.65), V(-1.1, 1.32, -0.7), V(CANDY[0], 1.22, -1.7), 44);
      st.wave = s.id === 4 ? 1 : f < 812 ? 1 : 0;
      st.focus = st.cam.pos.distanceTo(V(CANDY[0], 1.25, CANDY[2])); st.cInf = 6; break;
    case 5: // Dana grips the cart
      st.cam = cam(367, 417, V(0.2, 1.8, 1.05), V(0.2, 1.8, 1.05), V(0.1, 1.08, -1.0), 46);
      dana({ expr: 'stern', facing: -0.3, look: -0.6, hands: GRIP, headTilt: f > 380 ? 1.5 * Math.sin(f * 1.0) : 0 });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.1, DZ)); st.cInf = 5; st.kick = jolt(f, 380, 5); break;
    case 6: // the phone
      st.cam = cam(418, 750, V(0.15, 1.55, 1.6), V(0.15, 1.54, 1.35), V(0.1, 1.1, -1.0), 46);
      dana({ prop: 'phone', expr: f > 700 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.1, DZ)); st.cInf = f < 430 ? 4 : 4 + 12 * smooth((f - 430) / 12);
      st.flash = f < 424 ? 1 - (f - 418) / 6 : 0; if (f > 738) st.cInf = 16 - 12 * smooth((f - 738) / 10); break;
    case 7: { // string cheese goes in the cart
      st.cam = cam(751, 805, V(0.3, 1.7, 1.75), V(0.3, 1.69, 1.65), V(0.12, 0.98, -0.7), 46);
      const lift = smooth((f - 752) / 10), drop = smooth((f - 772) / 14);
      const hx = 0.24 - 0.06 * lift, hy = 0.95 + 0.25 * lift;
      dana({ expr: f > 786 ? 'grin' : 'smile', facing: 0, look: 0.3, hands: [GRIP[0], handAt(hx, hy)] });
      const c0 = [DX + hx, hy, DZ + 0.08], c1 = [DX - 0.05, 0.8, CZ + 0.12];
      st.cheese = f < 772 ? c0 : [c0[0] + (c1[0] - c0[0]) * drop, c0[1] + (c1[1] - c0[1]) * drop + 0.15 * Math.sin(Math.PI * drop), c0[2] + (c1[2] - c0[2]) * drop];
      st.focus = st.cam.pos.distanceTo(V(DX, 0.9, -0.7)); st.cInf = 4; st.flash = f < 757 ? 1 - (f - 751) / 6 : 0; break;
    }
    case 9: { // already waving at the guy behind her
      st.cam = cam(876, 959, V(-0.4, 1.62, 3.6), V(-0.4, 1.61, 3.5), V(-0.4, 1.1, -1.1), 52);
      st.cartA = [0.28, 0, CZ]; st.cartB = [-0.65, 0, -0.1]; st.wave = 2;
      dana({ expr: 'smile', facing: 0.3, look: 0.4, hands: GRIP }, 0.28, DZ);
      const w = Math.sin((f - 876) * 0.55);
      st.actors.push({ id: 'guy', o: GUY, view: 'front', x: -0.65, y: 0, z: -0.65, blob: 0.45, op: { mode: 'stand', seed: 8, blink: blinkAt(f, 5), expr: f > 905 ? 'laugh' : 'grin', facing: -0.5, look: -0.6, hands: f > 905 ? [GRIP[0], handAt(0.32 + 0.06 * w, 1.62)] : GRIP } });
      st.focus = st.cam.pos.distanceTo(V(-0.6, 1.1, -1.0)); st.cInf = 3; st.flash = f < 882 ? 1 - (f - 876) / 6 : 0; break;
    }
  }
  return st;
}
