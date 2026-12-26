// The Case of the Kettle Chips — shot plan (30 fps). Seed-oil-free. Noir-detective format (Jon as J. Lane, P.I., new):
// a client walks in with "all natural, kettle cooked" chips → Lane scans the barcode: Misses: No Seed Oils → sunflower oil
// on the back under the magnifier → Filters → Tags → Attributes: No Seed Oils → Siete Kettle Chips (140 cal, avocado oil;
// Clear Lake Marketplace H-E-B, Aisle 10, B5) → case closed → twist: the client did it (she pulls out her own receipt).
import { smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { TOP, RCPT } from './world.js';
export const TOTAL = 975;
export const LANE = { jacket: '#9a8a68', pants: '#3b3f52', boots: '#2a1d14', hat: 'fedora', hatCol: '#3b3346', hair: '#2a1a12', skin: '#d9a27a', collar: '#f4f1ea', lapel: true, tie: '#a33a3a', belt: '#6a5038', moustache: '#2a1a12' };
export const ODILE = { jacket: '#b3263f', pants: '#2a2a3a', boots: '#1f1f26', hat: 'hair', bun: true, hair: '#1f1612', skin: '#f1c9a5', collar: '#f4f1ea', buttons: '#e9c46a' };
export const SHOTS = [
  { id: 1, a: 0, b: 124 }, { id: 2, a: 125, b: 221 }, { id: 3, a: 222, b: 304 }, { id: 4, a: 305, b: 418 }, { id: 5, a: 419, b: 504 },
  { id: 6, a: 505, b: 772 }, { id: 7, a: 773, b: 812 }, { id: 8, a: 813, b: 893 }, { id: 9, a: 894, b: 974 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const VX = 0.3, VZ = -1.8, TX = -0.75, TZ = -0.45;
export const BAG_DESK = [-0.13, TOP, -0.72];
// ---- card-plane geometry (cards turn about y to face the camera) ----
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** hand point (metres on the card) -> world point, pushed `depth` m toward the camera */
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
/** world point -> hand target (metres from the card origin) on the card plane, as seen from the camera */
export function planeHand(cam, cx, cz, P) {
  const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), c = cam.pos, Q = V(...P), d = Q.clone().sub(c);
  const t = n.dot(C.clone().sub(c)) / n.dot(d), H = c.clone().add(d.multiplyScalar(t));
  return [H.clone().sub(C).dot(r), H.y];
}
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'office', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, door: 0, lamp: true, bag: null, rcpt: null };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.42, op: { mode: 'stand', seed: id.length * 11 + 5, blink: blinkAt(f, id.length + 5), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const lane = (op = {}, z = VZ) => put('lane', LANE, VX, z, { expr: 'stern', facing: 0, look: 0, hands: rest, ...op });
  const odile = (op = {}, x = TX, z = TZ) => put('odile', ODILE, x, z, { expr: 'neutral', facing: 0.3, look: 0.4, hands: rest, ...op });
  // bag held in a hand (bottom of the bag 10 cm under the hand, a few cm in front of the card)
  const bagIn = (cx, cz, h, depth = -0.03) => { st.bag = handWorld(st.cam, cx, cz, h[0], h[1] - 0.1, depth); st.bagRy = basis(st.cam, cx, cz).th; };
  if (f >= 505) st.bag = [-0.25, TOP, -1.05];
  switch (s.id) {
    case 1: { // The name's Lane. Seed-oil-free, and I don't trust a label. (wide office, rain; Lane behind his desk)
      st.cam = still(V(0.25, 1.7, 3.4), V(0.25, 1.69, 3.2), V(0.1, 1.15, -1.4), 56);
      lane({ expr: 'stern', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(VX, 1.3, VZ)); st.cInf = 1.0; break;
    }
    case 2: { // Monday, a client walks in with a bag of chips. (door opens, Odile walks in holding the bag at her side)
      st.cam = still(V(-0.85, 1.7, 4.2), V(-0.85, 1.69, 4.05), V(-1.1, 1.1, -1.2), 66);
      st.door = 1;
      const w = smooth((f - 128) / 66), x = lerp(-2.2, TX, w), z = lerp(-0.4, TZ, w);
      lane({ expr: 'stern', facing: -0.3, look: -0.5 });
      const hb = [0.24, 0.84];
      odile({ mode: w > 0.02 && w < 0.98 ? 'stroll' : 'stand', phase: f / 11, facing: 0.5, look: 0.5, hands: [rest[0], handAt(...hb)] }, x, z);
      bagIn(x, z, hb);
      st.focus = st.cam.pos.distanceTo(V(-0.4, 1.1, -0.8)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 3: { // "All natural," she says. "Kettle cooked." (holds the bag up beside her face, then sets it on the desk)
      st.cam = still(V(-0.3, 1.55, 2.8), V(-0.3, 1.54, 2.65), V(-0.3, 1.1, -0.9), 52);
      const up = smooth((f - 224) / 10), down = smooth((f - 282) / 14);
      const hUp = [lerp(0.24, 0.3, up), lerp(0.84, 1.16, up)];
      const held = handWorld(st.cam, TX, TZ, hUp[0], hUp[1] - 0.1, -0.03), bw = mix3(held, BAG_DESK, down);
      st.bag = bw; st.bagRy = basis(st.cam, TX, TZ).th * (1 - down);
      const lift = smooth((f - 298) / 8);   // hand lets go and comes back down after the bag lands
      const grip = planeHand(st.cam, TX, TZ, [bw[0], bw[1] + 0.1, bw[2]]), h = f < 298 ? grip : [lerp(grip[0], 0.2, lift), lerp(grip[1], 0.86, lift)];
      odile({ expr: f > 240 ? 'smile' : 'neutral', facing: 0.3, look: 0.5, hands: [rest[0], handAt(...h)] });
      lane({ expr: 'stern', facing: -0.3, look: -0.5 });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.1, -0.9)); st.cInf = 1.8; st.flash = fin(); break;
    }
    case 4: { // I scanned the barcode. Misses: No Seed Oils. (Lane holds the bag + phone; phone overlay left, Lane right)
      st.cam = still(V(VX - 0.36, 1.5, 1.05), V(VX - 0.36, 1.49, 0.95), V(VX - 0.36, 1.22, VZ), 50);
      const hb = [-0.22, 1.0];
      lane({ prop: 'phone', overHead: true, expr: f > 360 ? 'stern' : 'neutral', facing: -0.1, look: -0.3, hands: [handAt(...hb), handAt(0.17, 1.08)] });
      bagIn(VX, VZ, hb, -0.03);
      st.focus = st.cam.pos.distanceTo(V(VX, 1.3, VZ)); st.flash = fin();
      st.cInf = 2 + 10 * smooth((f - 312) / 10) * (1 - smooth((f - 404) / 10)); break;
    }
    case 5: { // Sunflower oil, hiding in plain sight. (magnifier on the back of the bag)
      st.cam = still(V(VX - 0.1, 1.55, 1.7), V(VX - 0.1, 1.54, 1.55), V(VX - 0.1, 1.25, VZ), 48);
      const hb = [-0.16, 1.12];
      lane({ prop: 'magnifier', overHead: true, expr: f > 440 ? 'stern' : 'neutral', facing: -0.1, look: -0.6, hands: [handAt(...hb), handAt(-0.17, 0.99)] });
      bagIn(VX, VZ, hb, -0.03);
      st.focus = st.cam.pos.distanceTo(V(VX, 1.3, VZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 6: { // So I ran the filter … Siete Kettle Chips … cooked in avocado oil. (bag back on the desk; Lane on his phone, right)
      st.cam = still(V(VX - 0.36, 1.5, 1.1), V(VX - 0.36, 1.49, 1.0), V(VX - 0.36, 1.22, VZ), 50);
      lane({ prop: 'phone', expr: f > 640 ? 'smile' : 'neutral', facing: -0.1, look: -0.3, hands: [rest[0], handAt(0.17, 1.08)] });
      st.focus = st.cam.pos.distanceTo(V(VX, 1.2, VZ)); st.flash = fin(0.4);
      st.cInf = 2 + 10 * smooth((f - 508) / 10) * (1 - smooth((f - 758) / 10)); break;
    }
    case 7: { // Case closed. (slaps the case file on the desk)
      st.cam = still(V(VX - 0.1, 1.6, 1.7), V(VX - 0.1, 1.59, 1.6), V(VX - 0.12, 1.05, -1.4), 48);
      const up = smooth((f - 774) / 5), k = smooth((f - 779) / 3), off = smooth((f - 802) / 8);
      const hy = f < 779 ? lerp(0.86, 1.5, up) : f < 802 ? lerp(1.5, 0.81, k) : lerp(0.81, 0.86, off), hx = f < 779 ? lerp(-0.2, -0.5, up) : f < 802 ? -0.5 : lerp(-0.5, -0.2, off);
      lane({ overHead: true, expr: f > 781 ? 'smile' : 'stern', facing: 0, look: 0, hands: [handAt(hx, hy), rest[1]] }, -1.48);
      st.kick = jolt(f, 781, 5); st.focus = st.cam.pos.distanceTo(V(VX, 1.0, -1.3)); st.cInf = 2; st.flash = fin(); break;
    }
    case 8: { // One question left: who bought the bag? (two-shot; Lane leans in, she glances away)
      st.cam = still(V(-0.25, 1.55, 2.6), V(-0.25, 1.54, 2.42), V(-0.25, 1.1, -0.95), 52);
      lane({ expr: 'stern', facing: -0.3, look: -0.6, headTilt: f > 850 ? 5 : 0 });
      odile({ expr: f > 860 ? 'nervous' : 'neutral', facing: f > 860 ? -0.3 : 0.3, look: f > 860 ? -0.6 : 0.5 });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.1, -0.9)); st.cInf = 1.8; st.flash = fin(); break;
    }
    case 9: { // She pulls out the receipt. She did. (hand into the coat pocket, up with the receipt)
      st.cam = still(V(-0.25, 1.5, 2.6), V(-0.25, 1.49, 2.5), V(-0.25, 1.12, -0.95), 56);
      const dip = smooth((f - 896) / 7) * (1 - smooth((f - 907) / 6)), up = smooth((f - 907) / 12);
      const pocket = [0.1, 0.74], held = [0.3, 1.24];
      lane({ expr: 'stern', facing: -0.3, look: -0.6 });
      const h = up > 0 ? [lerp(pocket[0], held[0], up), lerp(pocket[1], held[1], up)] : [lerp(0.2, pocket[0], dip), lerp(0.86, pocket[1], dip)];
      odile({ expr: f > 940 ? 'grin' : 'nervous', facing: 0.05, look: f > 940 ? 0.1 : 0.3, hands: [rest[0], handAt(...h)] });
      if (f >= 908) { const w = handWorld(st.cam, TX, TZ, h[0] + 0.01, h[1] + RCPT.h / 2 - 0.04, -0.02); st.rcpt = { p: w, ry: basis(st.cam, TX, TZ).th, rz: -0.06 }; }
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 2.2; st.flash = fin(); break;
    }
  }
  return st;
}
