// Tessa vs. Ice Cream Night — shot plan (30 fps). Living room (x 100) + freezer aisle (x 0). Dairy-free.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG, lerp } from './kit.js';
export const TOTAL = 1041;
const TESSA = { jacket: '#e0457b', pants: '#2f3448', boots: '#f4f1ea', hat: 'pony', hair: '#2a1a12', skin: '#a86a45', collar: '#ffffff', buttons: true };
const F1 = { jacket: '#4f8fd6', pants: '#3b3f5a', boots: '#f4f1ea', hat: 'hair', hair: '#1a1a1a', skin: '#e8b48a', collar: '#ffffff', glasses: true };
const F2 = { jacket: '#f2c14e', pants: '#2f3448', boots: '#e8483f', hat: 'pony', hair: '#c0632e', skin: '#f1c9a5', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 150, set: 'room' }, { id: 2, a: 151, b: 300 }, { id: 3, a: 301, b: 410, set: 'room' }, { id: 4, a: 411, b: 877 },
  { id: 5, a: 878, b: 958, set: 'room' }, { id: 6, a: 959, b: 1040, set: 'room' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const R = 100, SZ = -1.95, SEAT = 0.47, TX = 0, F1X = -0.55, F2X = 0.55;
export const TB = [892, 918, 944], F1B = [966, 1004], F2B = [984, 1020];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, fog: {} };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 2 + 1, blink: blinkAt(f, id.length), ...op }, ...extra });
  const sit = (id, o, x, op) => put(id, o, R + x, SZ, { mode: 'sit', seat: SEAT, ...op });
  const rest = [handAt(-0.14, 0.62), handAt(0.14, 0.62)];
  const wide = (z0, z1, fov = 41) => camKeys([{ f: s.a, pos: V(R, 1.3, z0), look: V(R, 1.0, -2.2), fov }, { f: s.b, pos: V(R, 1.3, z1), look: V(R, 1.01, -2.2), fov: fov - 1 }], f, 0);
  const cut = (n = 5, a = 0.45) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  // Tessa's own pint, held low in her left hand on the couch (world position follows the hand target)
  const PX = -0.08, PY = 0.6; const tPint = [R + TX + PX, PY, SZ + 0.06];
  switch (s.id) {
    case 1: // lactose intolerant; friends declare ice cream night
      st.cam = wide(3.2, 2.95);
      sit('tessa', TESSA, TX, { expr: f > 118 ? 'nervous' : 'smile', facing: 0, look: f > 118 ? -0.5 : 0, hands: rest });
      { const up = smooth((f - 112) / 8); const cheer = [handAt(-0.2 - 0.1 * up, 0.62 + 0.75 * up), handAt(0.2 + 0.1 * up, 0.62 + 0.75 * up)];
        sit('f1', F1, F1X, { expr: f > 112 ? 'laugh' : 'grin', facing: 0.3, look: 0.3, hands: f > 112 ? cheer : rest });
        sit('f2', F2, F2X, { expr: f > 112 ? 'laugh' : 'grin', facing: -0.3, look: -0.3, hands: f > 112 ? cheer : rest }); }
      st.focus = st.cam.pos.distanceTo(V(R, 0.9, SZ)); st.cInf = 3; break;
    case 2: { // the freezer aisle: cookie dough, rocky road, triple cheesecake
      st.cam = camKeys([{ f: 151, pos: V(0.0, 1.5, 2.0), look: V(0.0, 1.15, -2.4), fov: 50 }, { f: 300, pos: V(0.0, 1.5, 2.0), look: V(0.0, 1.15, -2.4), fov: 50 }], f, 0);
      const l1 = smooth((f - 156) / 9), l2 = smooth((f - 188) / 9), l3 = smooth((f - 228) / 9);
      const hold = (x, z, k) => [x + 0.2, 0.9 + 0.38 * k - 0.06, z + 0.03];
      put('f1', F1, -0.7, -1.5, { overHead: true, expr: f > 156 ? 'laugh' : 'grin', facing: 0.3, look: 0.4, hands: [handAt(-0.12, 0.85), handAt(0.2, 0.9 + 0.38 * l1)] });
      st.p1 = { p: hold(-0.7, -1.5, l1) };
      put('f2', F2, 0.7, -1.7, { overHead: true, expr: f > 188 ? 'laugh' : 'grin', facing: -0.3, look: -0.4, hands: [handAt(-0.2, 0.9 + 0.38 * l3), handAt(0.2, 0.9 + 0.38 * l2)] });
      st.p2 = { p: hold(0.7, -1.7, l2) }; st.p3 = { p: [0.7 - 0.2, 0.9 + 0.38 * l3 - 0.06, -1.7 + 0.03] };
      put('tessa', TESSA, 0.0, -1.2, { expr: f > 232 ? 'shock' : f > 160 ? 'nervous' : 'smile', facing: 0, look: f < 200 ? -0.5 : 0.5, hands: [handAt(-0.12, 0.85), handAt(0.12, 0.85)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -1.4)); st.cInf = 3; st.flash = cut(); st.kick = jolt(f, 234, 5); break;
    }
    case 3: // last time: she missed the whole movie (empty seat)
      st.cam = wide(3.2, 3.0);
      sit('f1', F1, F1X, { expr: 'grin', facing: 0.1, look: 0.1, hands: [rest[0], handAt(0.14, 0.62)] }); sit('f2', F2, F2X, { expr: 'grin', facing: -0.1, look: -0.1, hands: [handAt(-0.14, 0.62), rest[1]] });
      st.e1 = { p: [R + F1X + 0.14, 0.56, SZ + 0.04] }; st.e2 = { p: [R + F2X - 0.14, 0.56, SZ + 0.04] };
      st.focus = st.cam.pos.distanceTo(V(R, 0.9, SZ)); st.cInf = 3; st.flash = f < 307 ? 0.9 * (1 - (f - 301) / 6) : 0; break;
    case 4: // phone
      st.cam = camKeys([{ f: 411, pos: V(0.0, 1.55, 0.9), look: V(0.0, 1.12, -2.4), fov: 48 }, { f: 877, pos: V(0.0, 1.53, 0.6), look: V(0.0, 1.13, -2.4), fov: 47 }], s.a, 0);
      put('tessa', TESSA, 0.0, -1.4, { prop: 'phone', expr: f > 830 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -1.4)); st.cInf = f < 422 ? 4 : 4 + 12 * smooth((f - 422) / 12); st.flash = f < 417 ? 1 - (f - 411) / 6 : 0;
      if (f > 862) st.cInf = 16 - 12 * smooth((f - 862) / 10); break;
    case 5: case 6: { // couch: Tessa eats her dairy-free pint; then the friends steal bites
      st.cam = s.id === 5 ? wide(2.9, 2.75, 41) : wide(2.75, 2.6, 41);
      st.sd = { p: tPint };
      const op = { mode: 'sit', seat: SEAT, seed: 13, prop: 'spoon', propAng: EAT_ANG }, k = biteK(f, TB, 5, 4, 5);
      const stolen = s.id === 6;
      sit('tessa', TESSA, TX, { prop: 'spoon', propAng: EAT_ANG, overHead: true, expr: stolen ? (f > 990 ? 'stern' : 'shock') : k > 0.6 ? 'shock' : chewing(f, TB) ? 'smile' : 'grin', facing: stolen ? Math.sin(f * 0.15) * 0.6 : 0, look: stolen ? Math.sin(f * 0.15) * 0.7 : 0,
        hands: [handAt(PX - 0.02, PY + 0.06), stolen ? handAt(0.14, 0.7) : biteHand(TESSA, op, k, [PX + 0.03, PY + 0.14], 'spoon', EAT_ANG)] });
      const thief = (id, o, x, bites, reach) => { const opx = { mode: 'sit', seat: SEAT, seed: id.length * 2 + 1, prop: 'spoon', propAng: EAT_ANG }, kk = stolen ? biteK(f, bites, 6, 4, 6) : 0;
        sit(id, o, x, { prop: stolen ? 'spoon' : null, propAng: EAT_ANG, overHead: stolen, expr: kk > 0.6 ? 'shock' : stolen && chewing(f, bites) ? 'grin' : 'smile', facing: stolen ? (x < 0 ? 0.5 : -0.5) : 0.1, look: stolen ? (x < 0 ? 0.6 : -0.6) : 0,
          hands: stolen ? [rest[0], biteHand(o, opx, kk, [reach, PY + 0.14], 'spoon', EAT_ANG)] : rest }); };
      thief('f1', F1, F1X, F1B, TX + PX - F1X - 0.03); thief('f2', F2, F2X, F2B, TX + PX - F2X + 0.05);
      st.focus = st.cam.pos.distanceTo(V(R, 0.9, SZ)); st.cInf = 3; st.flash = cut(); break;
    }
  }
  return st;
}
