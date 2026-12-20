// The Elder — shot plan (30 fps). Longevity, wild-doc format (Romeo). Produce section at dawn (new).
// A nature documentary follows Opal (new, 92, lavender cardigan) through the produce section: kale, beans, blueberries — flawless.
// Her weakness: the cookie endcap. She asks Nibz for something like her sandwich cookies but Longevity friendly → Larabar Peanut
// Butter Cookie (dates, peanuts, 4 g fiber). Twist: she turns to the hidden camera — "And what do you eat, young man?" — crisps.
import { smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { BINS, ENDCAP, HIDE, CRISPS } from './world.js';
export const TOTAL = 1208;
export const OPAL = { jacket: '#9b7fc0', dress: '#5a6fa8', pants: '#5a6fa8', boots: '#7a4a2f', hat: 'pony', hair: '#ececec', skin: '#f3d2b5', glasses: true, collar: '#f4ecd8' };
export const SHOTS = [
  { id: 1, a: 0, b: 138 }, { id: 2, a: 139, b: 215 }, { id: 3, a: 216, b: 345 }, { id: 4, a: 346, b: 373 }, { id: 5, a: 374, b: 399 }, { id: 6, a: 400, b: 430 },
  { id: 7, a: 431, b: 472 }, { id: 8, a: 473, b: 603 }, { id: 9, a: 604, b: 920 }, { id: 10, a: 921, b: 967 }, { id: 11, a: 968, b: 1087 },
  { id: 12, a: 1088, b: 1145 }, { id: 13, a: 1146, b: 1207 },
].map((s) => ({ ...s, set: 'store' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const OZ = -1.62, CZ = -0.97;          // Opal behind her cart; cart centre (handle at CZ - 0.5 + ... on her side)
const PICK = { 4: ['kale', 'kaleb', BINS.kale - 0.45], 5: ['beans', 'beanb', BINS.beans - 0.45], 6: ['blue', 'blueb', BINS.blue - 0.45] };
const ORDER = ['kale', 'beans', 'blue'];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cart: null, items: [] };
  const put = (id, o, x, z, op, blob = 0.45) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob, op: { mode: 'stand', seed: 11, blink: blinkAt(f, 4), facing: 0, look: 0, expr: 'neutral', ...op } });
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0);
  const glide = (p0, l0, p1, l1, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const onHandle = [handAt(-0.22, 0.95), handAt(0.22, 0.95)];
  const opal = (x, op, z = OZ) => put('opal', OPAL, x, z, op);
  const full = ['kale', 'beans', 'blue'];
  switch (s.id) {
    case 1: { // Here, at dawn, we find the rarest creature in the store: (empty produce section; slow push past the crew's camo netting)
      st.cam = glide(V(1.3, 1.55, 2.7), V(-0.3, 1.15, -2.4), V(1.0, 1.45, 2.0), V(-0.3, 1.1, -2.4), 46);
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.0, -2.3)); st.cInf = 0.6; break;
    }
    case 2: { // the ninety-two-year-old shopper. (Opal pushes her cart in from the back, between the bins and the cookie endcap)
      const t = clamp01((f - 139) / 70), z = lerp(-3.6, OZ, easeOut(t)), x = 1.95;
      st.cart = [x, z + 0.65];
      st.cam = still(V(1.2, 1.45, 2.2), V(1.6, 1.0, -2.0), 44);
      opal(x, { mode: t < 1 ? 'stroll' : 'stand', phase: f / 20, expr: 'smile', hands: onHandle }, z);
      st.focus = st.cam.pos.distanceTo(V(x, 1.1, z)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 3: { // She is called Opal, and she is chasing longevity. (medium with her cart at the kale bin)
      const x = PICK[4][2]; st.cart = [x, CZ];
      st.cam = still(V(x + 0.05, 1.35, 1.6), V(x, 1.15, OZ), 46);
      opal(x, { expr: f > 290 ? 'grin' : 'smile', look: 0.15, headTilt: 3 * Math.sin(f * 0.05), hands: onHandle });
      st.focus = st.cam.pos.distanceTo(V(x, 1.3, OZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 4: case 5: case 6: { // Kale. / Beans. / Blueberries. (reach into the bin on her right, lift the item into the cart)
      const [key, prop, x] = PICK[s.id], L = f - s.a;
      st.cart = [x, CZ];
      const before = ORDER.slice(0, ORDER.indexOf(key)); st.items = L >= 17 ? [...before, key] : before;
      const reach = smooth(L / 7) * (1 - smooth((L - 8) / 8)), drop = smooth((L - 8) / 8) * (1 - smooth((L - 17) / 7));
      const hx = 0.22 + 0.24 * reach - 0.1 * drop, hy = 0.95 + 0.08 * reach - 0.05 * drop;
      st.cam = still(V(x + 0.25, 1.35, 1.2), V(x + 0.2, 1.1, OZ), 46);
      opal(x, { prop: L >= 7 && L < 17 ? prop : null, expr: L > 10 ? 'smile' : 'neutral', look: L < 9 ? 0.6 : 0.1, facing: L < 9 ? 0.35 : 0, hands: [onHandle[0], handAt(hx, hy)] });
      st.focus = st.cam.pos.distanceTo(V(x, 1.2, OZ)); st.cInf = 1.2; st.flash = fin(0.6); break;
    }
    case 7: { // Flawless. (wide: full cart, a satisfied nod)
      const x = PICK[6][2]; st.cart = [x, CZ]; st.items = full;
      st.cam = still(V(1.3, 1.5, 2.3), V(0.5, 1.05, -1.8), 48);
      opal(x, { expr: 'grin', headTilt: 6 * Math.sin((f - 431) * 0.25), hands: onHandle });
      st.focus = st.cam.pos.distanceTo(V(x, 1.2, OZ)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 8: { // But even the elder has a weakness: the cookie aisle. (she stops at the cookie endcap; hand to her cheek)
      const x = ENDCAP[0] - 0.9; st.cart = [x, CZ]; st.items = full;
      st.cam = still(V(x + 0.3, 1.4, 1.5), V(x + 0.3, 1.15, -1.9), 46);
      const c = smooth((f - 520) / 10);
      opal(x, { overHead: true, expr: f > 560 ? 'smile' : 'neutral', look: 0.75, facing: 0.45, headTilt: 5 * c, hands: [onHandle[0], c > 0.02 ? handAt(lerp(0.22, 0.17, c), lerp(0.95, 1.3, c)) : onHandle[1]] });
      st.focus = st.cam.pos.distanceTo(V(x + 0.3, 1.2, -1.9)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 9: { // She asks Nibz … She approves. (phone; Nibz chat)
      const x = ENDCAP[0] - 0.9; st.cart = [x, CZ]; st.items = full;
      st.cam = still(V(x + 0.3, 1.4, 1.3), V(x + 0.25, 1.15, OZ), 46);
      const up = smooth((f - 598) / 6);
      opal(x, { prop: 'phone', expr: f > 780 ? 'grin' : 'neutral', look: 0.1, hands: [onHandle[0], handAt(lerp(0.22, 0.16, up), lerp(0.95, 1.14, up))] });
      st.focus = st.cam.pos.distanceTo(V(x, 1.25, OZ)); st.cInf = 1.2 + 11 * smooth((f - 600) / 10) * (1 - smooth((f - 906) / 10)); break;
    }
    case 10: { // She approves. (holds up the Larabar, nods)
      const x = ENDCAP[0] - 0.9; st.cart = [x, CZ]; st.items = full;
      st.cam = still(V(x + 0.3, 1.4, 1.3), V(x + 0.25, 1.15, OZ), 46);
      opal(x, { prop: 'larab', expr: 'grin', headTilt: 7 * Math.sin((f - 921) * 0.3), hands: [onHandle[0], handAt(0.2, 1.2)] });
      st.focus = st.cam.pos.distanceTo(V(x, 1.25, OZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 11: { // And then, quite unexpectedly, she turns to the camera. (telephoto from the hide; she slowly looks straight into the lens)
      const x = ENDCAP[0] - 0.9; st.cart = [x, CZ]; st.items = full;
      st.cam = glide(V(HIDE[0] + 0.05, 1.32, HIDE[1] - 0.45), V(x, 1.15, OZ), V(HIDE[0] + 0.05, 1.32, HIDE[1] - 0.45), V(x, 1.22, OZ), 40);
      const turn = smooth((f - 1030) / 16);
      opal(x, { prop: 'larab', expr: turn > 0.5 ? 'stern' : 'smile', look: lerp(0.8, 0, turn), facing: lerp(0.5, 0, turn), hands: [onHandle[0], handAt(0.2, lerp(1.2, 1.0, turn))] });
      st.kick = jolt(f, 1046, 6);
      st.focus = st.cam.pos.distanceTo(V(x, 1.4, OZ)); st.cInf = 1.5; break;
    }
    case 12: { // And what do you eat, young man? (she points at the lens)
      const x = ENDCAP[0] - 0.9; st.cart = [x, CZ]; st.items = [...full, 'lara'];
      st.cam = still(V(x - 0.05, 1.42, 0.9), V(x, 1.35, OZ), 44);
      const pt = smooth((f - 1092) / 8);
      opal(x, { overHead: true, expr: 'stern', look: 0, headTilt: -4 * pt, hands: [onHandle[0], handAt(lerp(0.2, 0.3, pt), lerp(1.0, 1.4, pt))] });
      st.focus = st.cam.pos.distanceTo(V(x, 1.4, OZ)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 13: { // Crisps. I eat crisps. (Opal has walked over to the crew's hide: tripod under camo netting, an open bag of crisps on the crate; she glares, arms crossed)
      st.cam = still(V(0.85, 1.3, 4.6), V(0.85, 0.78, 0.9), 46);
      opal(1.3, { overHead: true, expr: 'stern', look: -0.45, facing: -0.3, hands: [handAt(-0.12, 1.08), handAt(0.12, 1.08)] }, 0.95);
      st.focus = st.cam.pos.distanceTo(V(0.9, 0.8, 1.0)); st.cInf = 0.8; st.flash = fin(); break;
    }
  }
  return st;
}
