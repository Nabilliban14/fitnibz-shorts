// Dad Grilled Her Lettuce — shot plan (30 fps). Kai (vegetarian, new) + Dad (new). Dad's plan for her: grilled lettuce.
// Kai asks Nibz for vegetarian grill food with protein → Dr. Praeger's Grillhouse + MorningStar Grillers.
// Twist (the doubter becomes the convert): Dad eats two, then asks Nibz what else he can grill.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand } from './kit.js';
import { GRILL } from './world.js';
export const TOTAL = 927;
const KAI = { jacket: '#c39be0', pants: '#2f3448', boots: '#ffffff', hat: 'pony', hair: '#2a1a12', skin: '#d9a77a', collar: '#ffffff' };
const DAD = { jacket: '#e8833a', pants: '#3b3f52', boots: '#3b2a24', hat: 'cap', cap: '#2a9d8f', skin: '#d9a77a', collar: '#ffffff', moustache: '#3b2a24', build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 111 }, { id: 2, a: 112, b: 214 }, { id: 3, a: 215, b: 256 }, { id: 4, a: 257, b: 650 },
  { id: 5, a: 651, b: 754 }, { id: 6, a: 755, b: 847 }, { id: 7, a: 848, b: 926 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BITES = [764, 808];
const [gx, gy, gz] = GRILL;
export const DX = gx, DZ = gz - 0.5, KX = -0.55, KZ = -0.75;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'yard', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, food: s.id >= 5 ? 'patties' : 'lettuce' };
  const actor = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: id.length * 4 + 3, blink: blinkAt(f, id.length + 3), ...op }, ...extra });
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const atGrill = [handAt(-0.24, 1.02), handAt(0.24, 1.02)];
  const side = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  switch (s.id) {
    case 1: { // Kai is vegetarian, and Dad is hosting a barbecue.
      st.cam = still(V(0.0, 1.6, 4.65), V(0.0, 1.6, 4.65), V(0.0, 1.3, -1.5), V(0.0, 1.3, -1.5), 46);
      actor('kai', KAI, KX, KZ, { expr: 'smile', facing: 0.3 + 0.1 * Math.sin(f * 0.09), look: 0.4, headTilt: 4 * Math.sin(f * 0.11), hands: side });
      const flipH = 0.04 * Math.sin(f * 0.3);
      actor('dad', DAD, DX, DZ, { expr: f > 60 ? 'grin' : 'smile', facing: -0.2, look: -0.3, headTilt: 5 * Math.sin(f * 0.15), hands: [handAt(-0.24, 1.02), handAt(0.24 + flipH, 1.04 + flipH)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -1.0)); st.cInf = 3; break;
    }
    case 2: { // His plan for her: grilled lettuce. That's it.
      st.cam = still(V(gx, 1.75, 2.0), V(gx, 1.73, 1.8), V(gx, 1.15, -1.4), V(gx, 1.16, -1.4), 44);
      const show = smooth((f - 150) / 8);
      actor('dad', DAD, DX, DZ, { expr: f > 150 ? 'grin' : 'smile', facing: 0, look: 0.1, headTilt: f > 180 ? 4 * Math.sin(f * 0.2) : 0,
        hands: [handAt(-0.24 - 0.12 * show, 1.02 + 0.1 * show), handAt(0.24 + 0.12 * show, 1.02 + 0.1 * show)] });
      st.focus = st.cam.pos.distanceTo(V(gx, 1.1, gz)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 3: { // That's the plan. (Kai, deadpan)
      st.cam = still(V(KX + 0.05, 1.55, 1.7), V(KX + 0.05, 1.55, 1.55), V(KX + 0.05, 1.3, -1.5), V(KX + 0.05, 1.3, -1.5), 42);
      actor('kai', KAI, KX, KZ, { expr: f > 222 ? 'nervous' : 'neutral', facing: 0, look: 0, blink: 0, hands: side });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.3, KZ)); st.cInf = 4; st.flash = fin(0.4); break;
    }
    case 4: { // So Kai asks Nibz … MorningStar Grillers: sixteen grams.
      st.cam = camKeys([{ f: 257, pos: V(KX + 0.05, 1.55, 1.9), look: V(KX + 0.05, 1.28, -1.5), fov: 44 }, { f: 650, pos: V(KX + 0.05, 1.55, 1.6), look: V(KX + 0.05, 1.29, -1.5), fov: 43 }], f, 0);
      actor('kai', KAI, KX, KZ, { prop: 'phone', expr: f > 500 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.flash = fin(0.4);
      st.cInf = f < 270 ? 4 : 4 + 12 * smooth((f - 270) / 12) * (1 - smooth((f - 628) / 12)); break;
    }
    case 5: { // Dad says veggie burgers aren't real burgers.
      st.cam = still(V(gx - 0.3, 1.7, 2.5), V(gx - 0.3, 1.7, 2.5), V(gx - 0.3, 1.2, -1.4), V(gx - 0.3, 1.2, -1.4), 44);
      const shake = f > 696 && f < 740 ? 7 * Math.sin((f - 696) * 0.45) : 0;
      actor('dad', DAD, DX, DZ, { expr: 'stern', facing: -0.1, look: -0.1, headTilt: shake, hands: [handAt(0.1, 1.12), handAt(-0.1, 1.08)] });
      actor('kai', KAI, gx - 0.75, -0.95, { expr: 'smile', facing: 0.4, look: 0.5, hands: side });
      st.focus = st.cam.pos.distanceTo(V(gx, 1.2, gz)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 6: { // Dad tries one. Dad tries a second.
      st.cam = still(V(gx - 0.3, 1.7, 2.5), V(gx - 0.3, 1.7, 2.5), V(gx - 0.3, 1.25, -1.4), V(gx - 0.3, 1.25, -1.4), 44);
      const k = biteK(f, BITES, 5, 5, 6), op = { mode: 'stand', seed: DAD_SEED, prop: 'burger' };
      actor('dad', DAD, DX, DZ, { prop: 'burger', overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BITES) ? 'smile' : f > 780 ? 'grin' : 'neutral', facing: 0, look: 0,
        hands: [handAt(-0.24, 1.02), biteHand(DAD, op, k, [0.24, 1.08], 'burger', 0)] });
      actor('kai', KAI, gx - 0.75, -0.95, { expr: f > 800 ? 'grin' : 'smile', facing: 0.4, look: 0.5, hands: side });
      st.focus = st.cam.pos.distanceTo(V(gx, 1.2, gz)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 7: { // Now Dad is asking Nibz what else he can grill.
      st.cam = still(V(gx - 0.3, 1.7, 2.5), V(gx - 0.3, 1.7, 2.5), V(gx - 0.3, 1.25, -1.4), V(gx - 0.3, 1.25, -1.4), 44);
      actor('dad', DAD, DX, DZ, { prop: 'phone', expr: 'grin', facing: 0, look: 0.15, hands: [handAt(-0.22, 1.02), handAt(0.18, 1.15)] });
      actor('kai', KAI, gx - 0.75, -0.95, { expr: 'grin', facing: 0.4, look: 0.5, headTilt: 3 * Math.sin(f * 0.2), hands: side });
      st.focus = st.cam.pos.distanceTo(V(gx, 1.2, gz)); st.cInf = 3; st.flash = fin(0.4); break;
    }
  }
  return st;
}
const DAD_SEED = 'dad'.length * 4 + 3;
