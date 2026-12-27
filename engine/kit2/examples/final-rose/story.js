// The Final Rose Goes to the Chips (Dec 28, IBS) — shot plan (30 fps, 805 frames). Nadia's living room at night, rose ceremony.
// 1 wide: Nadia (rose in hand) at the left end of the coffee table, husband Sami on the couch with a chip · 2 chips: SAFE
// 3 push-in on the salsa jar: onion · garlic · 4 Nadia: "Salsa, I'm sorry" (head shake, hand on heart) · 5 Nibz chat (phone docked)
// 6 LATER: the Fody jar at the right end; she lays a rose beside it · 7 the final rose laid by the chips · 8 wide: NO DRAMA
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
import { CHIPS, SALSA0, FODY0, TOP } from './world.js';
export const TOTAL = 805;
export const NADIA = { jacket: '#9b1d3f', dress: '#9b1d3f', pants: '#9b1d3f', boots: '#2a1630', hat: 'hair', style: 'wavy', hair: '#2a1a14', skin: '#c9946c', collar: '#9b1d3f' };
export const SAMI = { jacket: '#3f6fb3', hoodie: true, pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', style: 'swoop', hair: '#1a1410', skin: '#b07a52', collar: '#ffffff', beard: '#1a1410' };
export const SHOTS = [
  { id: 1, a: 0, b: 137 }, { id: 2, a: 138, b: 193 }, { id: 3, a: 194, b: 275 }, { id: 4, a: 276, b: 331 },
  { id: 5, a: 332, b: 595 }, { id: 6, a: 596, b: 664 }, { id: 7, a: 665, b: 744 }, { id: 8, a: 745, b: 804 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const NL = [-1.24, -1.24], NR = [1.36, -1.24], SX = 1.3, SZ = -1.95;
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
/** rose held at its stem (grip 0.12 m above the stem end), tilted by rz */
const roseAt = (h, rz) => ({ p: [h[0] + 0.12 * Math.sin(rz), h[1] - 0.12 * Math.cos(rz), h[2]], rx: 0, ry: 0, rz });
export const LAY6 = 620, LAY7 = 698;
const RD = 0.16; // the held rose sits 16 cm in front of the card plane, toward the camera
// resting roses (stem end p, stem turned flat by rz then swung by ry): head against the jar / the bowl, stem inside the tabletop
const ROSE_FODY = { p: [0.96, TOP + 0.03, -1.5], rx: 0, ry: 1.37, rz: Math.PI / 2 }, ROSE_CHIPS = { p: [-0.95, TOP + 0.03, -1.45], rx: 0, ry: -1.31, rz: -Math.PI / 2 };
/** lay a rose: hand moves to just above the spot while the rose turns flat (12 f), lets go, the rose settles onto the table (6 f), hand returns */
function layAt(f, L0, N, h0, dx, rz0, rest, cam) {
  const k = smooth((f - L0) / 12), back = smooth((f - L0 - 22) / 10), drop = clamp01((f - L0 - 12) / 6);
  const hy = lerp(h0[1], 0.66, k), hx = lerp(h0[0], dx, k), hand = [hx * (1 - back) + (dx > 0 ? 0.2 : -0.2) * back, hy * (1 - back) + 0.86 * back];
  const held = roseAt(handWorld(cam, N[0], N[1], hx, hy, RD), lerp(rz0, rest.rz, k));
  if (drop <= 0) return { hand, rose: held };
  const e = drop * drop, h1 = roseAt(handWorld(cam, N[0], N[1], dx, 0.66, RD), rest.rz);
  return { hand, rose: { p: h1.p.map((v, i) => lerp(v, rest.p[i], e)), rx: 0, ry: lerp(0, rest.ry, e), rz: rest.rz } };
}
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, salsa: null, fody: null, roses: [null, null, null, null] };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, expr: 'smile', facing: 0, ...op } });
  const still = (p0, p1, l0, fov = 46, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.22) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const restN = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  // Sami on the couch with a tortilla chip; bites on the given frames
  const sami = (bites = [], op = {}) => { const prop = 'chip1', base = { mode: 'sit', seat: 0.47, seed: 11, prop, propAng: EAT_ANG, overHead: true };
    const k = biteK(f, bites, 5, 4, 5);
    put('sami', SAMI, SX, SZ, { ...base, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', facing: -0.25, look: -0.4, hands: [handAt(-0.14, 0.62), biteHand(SAMI, base, k, [0.17, 0.7], prop)], ...op }, { blob: 0 }); };
  const lay = (L0, N, h0, dx, rz0, rest) => layAt(f, L0, N, h0, dx, rz0, rest, st.cam);
  const table = (fodyOn) => { if (fodyOn) st.fody = FODY0; else st.salsa = SALSA0; };
  switch (s.id) {
    case 1: { // Nadia has IBS, so taco night ends with a rose ceremony.
      st.cam = still(V(0.05, 1.5, 4.65), V(0.05, 1.49, 4.45), V(0.05, 1.12, -1.6), 58);
      table(false);
      const h = [0.24, 1.05]; put('nadia', NADIA, ...NL, { expr: 'smile', facing: 0.35, look: 0.5, hands: [restN[0], handAt(...h)] });
      st.roses[0] = roseAt(handWorld(st.cam, ...NL, h[0], h[1], 0.06), -0.25);
      sami([40, 96]);
      st.focus = st.cam.pos.distanceTo(V(-0.4, 1.0, -1.4)); st.cInf = 1.2; break;
    }
    case 2: { // Tortilla chips: safe.  (she gestures at the bowl with her free hand; SAFE stamp)
      st.cam = still(V(-0.9, 1.45, 2.45), V(-0.92, 1.44, 2.3), V(-0.95, 0.88, -1.25), 44);
      table(false);
      const g = smooth((f - 160) / 10), hp = [lerp(-0.2, -0.05, g), lerp(0.86, 0.98, g)], h = [0.24, 1.05];
      put('nadia', NADIA, ...NL, { expr: f > 176 ? 'grin' : 'smile', facing: 0.4, look: 0.7, hands: [handAt(...hp), handAt(...h)] });
      // she points with the rose hand toward the bowl
      const pt = smooth((f - 164) / 10), hh = [lerp(0.24, 0.38, pt), lerp(1.05, 0.9, pt)];
      st.actors[0].op.hands[1] = handAt(...hh);
      st.roses[0] = roseAt(handWorld(st.cam, ...NL, hh[0], hh[1], 0.06), lerp(-0.25, 0.9, pt));
      st.focus = st.cam.pos.distanceTo(V(CHIPS.x, 0.6, CHIPS.z)); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // The salsa? Onion and garlic.  (slow push-in on the jar)
      st.cam = still(V(-0.28, 1.05, 1.25), V(-0.28, 1.0, 0.95), V(-0.28, 0.56, -1.24), 42);
      table(false);
      st.focus = st.cam.pos.distanceTo(V(...SALSA0)); st.cInf = 8; st.flash = fin(); break;
    }
    case 4: { // Salsa, I'm sorry.  (head shake, hand on heart)
      st.cam = still(V(-1.2, 1.5, 2.3), V(-1.21, 1.5, 2.15), V(-1.2, 1.08, -1.25), 44);
      table(false);
      const shake = f >= 286 && f < 322 ? 6 * Math.sin((f - 286) * (2 * Math.PI / 12)) : 0, heart = smooth((f - 296) / 8);
      const h = [0.24, 1.05];
      put('nadia', NADIA, ...NL, { expr: f > 290 ? 'stern' : 'neutral', facing: 0.3, look: 0.7, headTilt: shake, hands: [handAt(lerp(-0.2, -0.04, heart), lerp(0.86, 1.2, heart)), handAt(...h)] });
      st.roses[0] = roseAt(handWorld(st.cam, ...NL, h[0], h[1], 0.06), -0.25);
      st.focus = st.cam.pos.distanceTo(V(NL[0], 1.4, NL[1])); st.cInf = 3; st.flash = fin(); break;
    }
    case 5: { // Then she asks Nibz ... at H-E-B.  (phone docked on the right; Nadia on the left, rose in her other hand)
      st.cam = still(V(-0.62, 1.5, 2.75), V(-0.63, 1.5, 2.6), V(-0.78, 1.05, -1.25), 46);
      table(false);
      const hr = [-0.16, 0.92];
      put('nadia', NADIA, ...NL, { prop: 'phone', expr: f > 560 ? 'grin' : 'smile', facing: 0.2, look: 0.5, hands: [handAt(...hr), handAt(0.32, 0.98)] });
      st.roses[0] = roseAt(handWorld(st.cam, ...NL, hr[0], hr[1], 0.06), -0.3);
      st.focus = st.cam.pos.distanceTo(V(NL[0], 1.3, NL[1])); st.flash = fin();
      st.cInf = 2 + 8 * smooth((f - 340) / 10) * (1 - smooth((f - 585) / 10)); break;
    }
    case 6: { // The new salsa gets a rose.  (later: the Fody jar at the right end; she lays a rose against it)
      st.cam = still(V(0.95, 1.45, 2.45), V(0.96, 1.44, 2.3), V(1.0, 0.9, -1.25), 44);
      table(true);
      const L = lay(LAY6, NR, [-0.22, 1.02], -0.42, 0.25, ROSE_FODY);
      put('nadia', NADIA, ...NR, { expr: f > 630 ? 'grin' : 'smile', facing: -0.35, look: -0.6, hands: [handAt(...L.hand), handAt(0.2, 0.86)] });
      st.roses[2] = L.rose;
      st.focus = st.cam.pos.distanceTo(V(FODY0[0], 0.8, FODY0[2])); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 7: { // And the final rose goes to the tortilla chips.
      st.cam = still(V(-0.85, 1.45, 2.45), V(-0.86, 1.44, 2.3), V(-0.9, 0.88, -1.25), 44);
      table(true);
      const L = lay(LAY7, NL, [0.24, 1.05], 0.32, -0.25, ROSE_CHIPS);
      put('nadia', NADIA, ...NL, { expr: f > 726 ? 'grin' : 'smile', facing: 0.35, look: 0.7, hands: [restN[0], handAt(...L.hand)] });
      st.roses[3] = L.rose;
      st.focus = st.cam.pos.distanceTo(V(CHIPS.x, 0.7, CHIPS.z)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 8: { // They never caused any drama.  (wide; Sami crunches a chip; NO DRAMA)
      st.cam = still(V(0.05, 1.5, 4.6), V(0.05, 1.49, 4.45), V(0.05, 1.12, -1.6), 58);
      table(true);
      put('nadia', NADIA, ...NL, { expr: 'grin', facing: 0.35, look: 0.5, hands: restN });
      st.roses[2] = ROSE_FODY; st.roses[3] = ROSE_CHIPS;
      sami([752, 776]);
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.4)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
