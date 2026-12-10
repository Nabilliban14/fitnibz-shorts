// Marcus Got Lost in H-E-B — shot plan (30 fps). Bulking. One long aisle; the sign changes as he wanders.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
export const TOTAL = 956;
const MARCUS = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#c99067', bare: true, sleeve: true, muscle: 0.35 };
export const SHOTS = [
  { id: 1, a: 0, b: 107 }, { id: 2, a: 108, b: 200 }, { id: 3, a: 201, b: 272 }, { id: 4, a: 273, b: 305 }, { id: 5, a: 306, b: 390 },
  { id: 6, a: 391, b: 790 }, { id: 7, a: 791, b: 835 }, { id: 8, a: 836, b: 865 }, { id: 9, a: 866, b: 907 }, { id: 10, a: 908, b: 955 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cartPos: [0.6, 3.5] };
  const put = (op, x, z, extra = {}) => st.actors.push({ id: 'marcus', o: MARCUS, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 4, blink: blinkAt(f, 3), ...op }, ...extra });
  const pushHands = [handAt(-0.22, 0.91), handAt(0.22, 0.91)];
  const pusher = (cx, cz, op) => { st.cartPos = [cx, cz]; put({ hands: pushHands, ...op }, cx, cz - 0.62); };
  const aisleCam = (z0, fov = 48, x = 0.1) => camKeys([{ f: s.a, pos: V(x, 1.55, z0), look: V(0.1, 1.0, -3.0), fov }, { f: s.b, pos: V(x, 1.55, z0), look: V(0.1, 1.0, -3.0), fov }], f, 0);
  const cut = (n = 5, a = 0.45) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  switch (s.id) {
    case 1: { // bulking; H-E-B is enormous: tiny Marcus far down a huge aisle
      st.sign = 'AISLE  ·  1 of 42';
      const cz = -7.5 + 2.2 * smooth(f / 107);
      st.cam = camKeys([{ f: 0, pos: V(0.1, 1.7, 1.6), look: V(0.1, 1.2, -6.0), fov: 50 }, { f: 107, pos: V(0.1, 1.7, 1.6), look: V(0.1, 1.2, -6.0), fov: 50 }], f, 0);
      pusher(0.0, cz, { mode: 'stroll', phase: f / 24, expr: 'smile', facing: 0, look: 0 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, cz - 0.6)); st.cInf = 2; break;
    }
    case 2: // needs one thing: protein granola
      st.sign = 'AISLE  ·  1 of 42';
      st.cam = camKeys([{ f: 108, pos: V(0.1, 1.5, 1.0), look: V(0.0, 1.1, -3.0), fov: 48 }, { f: 200, pos: V(0.1, 1.5, 0.8), look: V(0.0, 1.12, -3.0), fov: 47 }], f, 0);
      st.cartPos = [0.0, -1.4];
      put({ hands: pushHands, expr: f > 160 ? 'grin' : 'smile', facing: 0, look: 0.1, headTilt: f > 160 ? 4 * Math.sin(f * 0.15) : 0 }, 0.0, -2.02);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = 4; st.flash = cut(); break;
    case 3: { // twenty minutes in: candle aisle
      st.sign = 'CANDLES  ·  14'; st.signCol = '#c39be0';
      const cz = -3.4 + 1.0 * smooth((f - 201) / 71);
      st.cam = aisleCam(0.7);
      pusher(0.0, cz, { mode: 'stroll', phase: f / 30, expr: 'nervous', facing: Math.sin(f * 0.08) * 0.7, look: Math.sin(f * 0.08) * 0.8 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, cz - 0.6)); st.cInf = 3; st.flash = cut(); break;
    }
    case 4: { // then pet food
      st.sign = 'PET FOOD  ·  21'; st.signCol = '#e8833a';
      const cz = -3.3 + 0.6 * smooth((f - 273) / 32);
      st.cam = aisleCam(0.6);
      pusher(0.0, cz, { mode: 'stroll', phase: f / 30, expr: 'nervous', facing: 0, look: 0, headTilt: 4 * Math.sin(f * 0.25) });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, cz - 0.6)); st.cInf = 3; st.flash = cut(); break;
    }
    case 5: { // passed the bananas four times
      st.sign = 'PRODUCE  ·  1'; st.signCol = '#56a85e';
      const cz = -3.2 + 0.9 * smooth((f - 306) / 84);
      st.cam = aisleCam(0.7);
      pusher(0.0, cz, { mode: 'stroll', phase: f / 30, expr: f > 350 ? 'dazed' : 'nervous', facing: 0, look: 0 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, cz - 0.6)); st.cInf = 3; st.flash = cut(); st.kick = jolt(f, 372, 5); break;
    }
    case 6: // phone
      st.sign = 'PRODUCE  ·  1'; st.signCol = '#56a85e';
      st.cam = camKeys([{ f: 391, pos: V(0.1, 1.55, 1.0), look: V(0.0, 1.12, -3.0), fov: 48 }, { f: 790, pos: V(0.1, 1.53, 0.7), look: V(0.0, 1.13, -3.0), fov: 47 }], s.a, 0);
      st.cartPos = [0.0, -1.4];
      put({ prop: 'phone', hands: [pushHands[0], null], expr: f > 740 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0.0, -2.02);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = f < 403 ? 4 : 4 + 12 * smooth((f - 403) / 12); st.flash = f < 397 ? 1 - (f - 391) / 6 : 0;
      if (f > 778) st.cInf = 16 - 12 * smooth((f - 778) / 10); break;
    case 7: { // sprints (away from camera, fast)
      st.sign = 'PRODUCE  ·  1'; st.signCol = '#56a85e';
      const z = -5.2 + 3.2 * smooth((f - 791) / 44);
      st.cam = aisleCam(1.2, 50);
      put({ mode: 'march', phase: f / 9, expr: 'grin', facing: 0, look: 0, lift: 90 }, 0.0, z);
      st.cartPos = [0.6, 3.5]; st.hideSign = true;
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, z)); st.cInf = 2; st.flash = cut(); break;
    }
    case 8: { // wrong way: skids and turns back toward camera
      st.sign = 'BAKERY  ·  2'; st.signCol = '#e8483f';
      const z = -2.4;
      st.cam = aisleCam(0.9, 48);
      put({ mode: 'stand', expr: f < 850 ? 'shock' : 'nervous', facing: f < 850 ? 0 : 0.8 * Math.sin((f - 850) * 0.3), look: f < 850 ? 0 : 0.9 * Math.sin((f - 850) * 0.3), headTilt: 4 * Math.sin(f * 0.5), hands: [handAt(-0.25, 1.35), handAt(0.25, 1.35)] }, 0.0, z);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, z)); st.cInf = 3; st.flash = cut(); st.kick = jolt(f, 838, 6); break;
    }
    case 9: { // finds the granola: lifts the bag off the shelf
      st.sign = 'CEREAL  ·  8'; st.signCol = '#2f6fb3';
      st.hideSign = true; const KX = -0.5, KZ = -3.0, shelf = [-0.47, 1.25], show = [-0.3, 1.15];
      st.cam = camKeys([{ f: 866, pos: V(0.4, 1.5, 0.35), look: V(-0.35, 1.25, -3.3), fov: 48 }, { f: 907, pos: V(0.4, 1.5, 0.35), look: V(-0.35, 1.25, -3.3), fov: 48 }], f, 0);
      const up = smooth((f - 872) / 12), h = [lerp(shelf[0], show[0], up), lerp(shelf[1], show[1], up)];
      put({ prop: f > 872 ? 'bag2' : null, hands: [handAt(-0.13, 0.88), handAt(-h[0], h[1])], expr: f > 880 ? 'grin' : 'smile', facing: 0.4, look: 0.3 }, KX, KZ, { flip: true });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; st.flash = cut(); break;
    }
    case 10: // can't find the exit: spins with the bag, signs everywhere
      st.sign = f < 930 ? 'CEREAL  ·  8' : 'EXIT  ·  ???'; st.signCol = f < 930 ? '#2f6fb3' : '#e8483f';
      st.cam = camKeys([{ f: 908, pos: V(0.1, 1.55, 1.1), look: V(0.0, 1.15, -3.0), fov: 48 }, { f: 955, pos: V(0.1, 1.54, 0.95), look: V(0.0, 1.16, -3.0), fov: 47 }], f, 0);
      put({ prop: 'bag2', hands: [handAt(-0.13, 0.88), handAt(0.2, 1.1)], expr: f > 925 ? 'nervous' : 'grin', facing: Math.sin((f - 908) * 0.12) * 0.9, look: Math.sin((f - 908) * 0.12) * 0.9 }, 0.0, -1.9);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -1.9)); st.cInf = 4; st.flash = cut(); break;
  }
  return st;
}
