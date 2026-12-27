// The Front Desk Is a Cookie Shelter — shot plan (30 fps). Cutting. Dental-office reception on Dec 28.
// 1 wide reception (DEC 28) · 2 a patient sets his leftover tin on the desk · 3 push in: COOKIE SHELTER banner over the row of tins ·
// 4 insert: Sugar Cookie's tin + tag (4 DAYS OLD / GOOD WITH KIDS chips) · 5 Corinne (in front of the desk, like a visitor) pats the tin,
// then hands off: CUTTING · 6 phone: Goal Presets → Cutting, Sort by Protein → Atkins Protein Cookie (190 cal, 10 g) · 7 she brings her own
// (bite) · 8 push in on the fruitcake alone on its cushion, cobwebs: HERE SINCE 2019.
import { smooth, V, camKeys, blinkAt, handAt, lerp, biteK, biteHand, chewing, EAT_ANG } from './kit.js';
import { DESK, SUGAR, FRUIT, PTIN0 } from './world.js';
export const TOTAL = 904;
export const CORINNE = { jacket: '#b69be0', pants: '#b69be0', boots: '#f4f1ea', hat: 'hair', style: 'curly', hair: '#24140c', skin: '#8a5a3c', collar: '#9d82cc', nobuttons: true };
export const PAT = { jacket: '#3f8f4f', pants: '#5a5048', boots: '#3b2a24', hat: 'hair', style: 'swoop', hair: '#d4d4d4', skin: '#f1c9a5', collar: '#f4f1ea', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 92 }, { id: 2, a: 93, b: 176 }, { id: 3, a: 177, b: 259 }, { id: 4, a: 260, b: 360 },
  { id: 5, a: 361, b: 441 }, { id: 6, a: 442, b: 724 }, { id: 7, a: 725, b: 764 }, { id: 8, a: 765, b: 903 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const BX = -0.42, BZ = -2.0;      // Corinne behind the desk
export const CX = 0.3, CZ = -0.8;      // Corinne in front of the desk (visiting)
export const PX = 0.36, PZ = -0.62;     // the patient
const mixH = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
/** hand target (metres on the card plane z = cz, relative to card x) that sits over world point P as seen from the camera */
export function planeHand(cam, cx, cz, px, py, pz) { const c = cam.pos, t = (cz - c.z) / (pz - c.z); return [c.x + (px - c.x) * t - cx, c.y + (py - c.y) * t]; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'rec', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, ptin: f >= 140 ? [PTIN0.x, DESK.top, PTIN0.z] : null };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const behind = (op = {}, bx = BX) => put('corinne', CORINNE, bx, BZ, { expr: 'smile', facing: -0.1, look: -0.2, hands: [handAt(-0.2, 1.0), handAt(0.2, 1.0)], ...op });
  switch (s.id) {
    case 1: { // December twenty-eighth at the dentist's office. (WIDE reception)
      const cam = still(V(-0.2, 2.25, 3.4), V(-0.2, 2.22, 3.2), V(-0.2, 1.3, -1.5), 50); st.cam = cam;
      behind({ expr: 'smile', look: 0.2 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -1.4)); st.cInf = 0.6; break;
    }
    case 2: { st.hideWall = true; // Every patient brings their leftover holiday cookies, (he sets the striped tin down; hands on it the whole way)
      const cam = still(V(0.5, 2.3, 2.6), V(0.5, 2.28, 2.45), V(0.5, 1.32, -1.2), 48); st.cam = cam;
      const k = smooth((f - 108) / 32), held = f < 140;
      const hold = [PX + 0.2, 1.02, PZ + 0.14], on = [PTIN0.x, DESK.top, PTIN0.z];
      const T = held ? [lerp(hold[0], on[0], k), lerp(hold[1], on[1], k) + 0.06 * Math.sin(Math.PI * k), lerp(hold[2], on[2], k)] : on;
      if (held) st.ptin = T;
      const yH = T[1] + 0.045, hl = planeHand(cam, PX, PZ, T[0] - 0.118, yH, T[2]), hr = planeHand(cam, PX, PZ, T[0] + 0.118, yH, T[2]);
      const off = smooth((f - 146) / 12);
      const hands = held || off < 1 ? [handAt(...mixH(hl, [-0.2, 0.86], held ? 0 : off)), handAt(...mixH(hr, [0.2, 0.86], held ? 0 : off))] : rest;
      put('pat', PAT, PX, PZ, { expr: f > 150 ? 'grin' : 'smile', facing: 0.3, look: f > 150 ? -0.6 : 0.4, hands });
      behind({ expr: f > 150 ? 'nervous' : 'smile', look: 0.6 }, -0.3);
      st.focus = cam.pos.distanceTo(V(PX, 1.2, PZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 3: { // so the front desk is now a cookie shelter. (push in: banner + row of tins; Corinne presents it)
      st.cam = camKeys([{ f: 177, pos: V(0.0, 1.9, 2.8), look: V(-0.05, 1.6, -2.0), fov: 48 }, { f: 259, pos: V(-0.02, 1.78, 2.0), look: V(-0.05, 1.65, -2.0), fov: 48 }], f, 0);
      const up = smooth((f - 222) / 10);
      behind({ expr: f > 222 ? 'grin' : 'smile', look: 0, hands: [handAt(-0.2, 1.0), handAt(...mixH([0.2, 1.0], [0.42, 1.45], up))] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.4, -1.6)); st.cInf = 0.9; st.flash = fin(); break;
    }
    case 4: { st.hideWall = true; // Sugar Cookie. Four days old. Good with kids. (insert on the tin + tag)
      st.cam = still(V(SUGAR.x + 0.02, 1.42, 0.2), V(SUGAR.x + 0.02, 1.415, 0.16), V(SUGAR.x, 1.0, -1.3), 42);
      st.focus = st.cam.pos.distanceTo(V(SUGAR.x, 1.12, -1.18)); st.cInf = 2.4; st.flash = fin(); break;
    }
    case 5: { st.hideWall = true; // Corinne is cutting, so she only visits. (in front of the desk; pats the lid, then hands up: just visiting)
      const cam = still(V(0.05, 1.5, 2.3), V(0.05, 1.49, 2.15), V(0.0, 1.2, -1.2), 46); st.cam = cam;
      const pat = planeHand(cam, CX, CZ, SUGAR.x + 0.06, DESK.top + 0.105, SUGAR.z + 0.06);
      const k = smooth((f - 368) / 10) * (1 - smooth((f - 404) / 8)), tap = f >= 378 && f < 402 ? 0.015 * Math.sin((f - 378) / 24 * Math.PI * 4) : 0;
      const showUp = smooth((f - 410) / 8);
      const hl = mixH(mixH([-0.2, 0.86], [pat[0], pat[1] + tap], k), [-0.3, 1.32], showUp), hr = mixH([0.2, 0.86], [0.3, 1.32], showUp);
      put('corinne', CORINNE, CX, CZ, { expr: f > 404 ? 'grin' : 'smile', facing: -0.3, look: f < 404 ? -0.7 : 0.1, headTilt: f < 404 ? 5 : 0, hands: [handAt(...hl), handAt(...hr)] });
      st.focus = cam.pos.distanceTo(V(CX, 1.3, CZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 6: { st.hideWall = true; // Then she opens Fitnibz … ten grams of protein. (phone left, Corinne right)
      st.cam = still(V(CX - 0.33, 1.55, 1.8), V(CX - 0.33, 1.55, 1.74), V(CX - 0.33, 1.4, CZ), 50);
      const pk = smooth((f - 698) / 12);
      put('corinne', CORINNE, CX, CZ, { prop: f < 712 ? 'phone' : null, expr: f > 690 ? 'grin' : f > 600 ? 'smile' : 'neutral', facing: -0.1, look: -0.4, hands: [handAt(-0.2, 0.86), handAt(lerp(0.22, 0.13, pk), lerp(0.98, 0.74, pk))] });
      st.focus = st.cam.pos.distanceTo(V(CX, 1.3, CZ)); st.flash = fin(0.35);
      st.cInf = 1.2 + 8 * smooth((f - 450) / 10) * (1 - smooth((f - 714) / 10)); break;
    }
    case 7: { st.hideWall = true; // She brings her own. (protein cookie, one bite at the mouth)
      st.cam = still(V(0.15, 1.5, 1.7), V(0.15, 1.5, 1.62), V(0.1, 1.3, CZ), 46);
      const op = { prop: 'qcookie', propAng: EAT_ANG, overHead: true, facing: 0, look: 0.1 };
      const k = biteK(f, [738]), chew = chewing(f, [738]);
      op.expr = k > 0.6 ? 'shock' : chew ? 'grin' : 'smile';
      const up = smooth((f - 725) / 10), rest7 = [lerp(0.13, 0.2, up), lerp(0.74, 1.1, up)];
      const hb = biteHand(CORINNE, { ...op, mode: 'stand' }, k, rest7, 'qcookie', EAT_ANG);
      op.hands = [handAt(-0.2, 0.86), hb];
      put('corinne', CORINNE, CX, CZ, op);
      st.focus = st.cam.pos.distanceTo(V(CX, 1.4, CZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 8: { st.hideWall = true; // The shelter's longest resident? The fruitcake. Here since twenty-nineteen. (slow push in on the lone fruitcake)
      st.cam = camKeys([{ f: 765, pos: V(FRUIT.x - 0.1, 1.42, 0.25), look: V(FRUIT.x, 1.14, -1.3), fov: 44 }, { f: 903, pos: V(FRUIT.x - 0.06, 1.36, -0.25), look: V(FRUIT.x, 1.13, -1.3), fov: 44 }], f, 0);
      st.tint = 0.0; st.focus = st.cam.pos.distanceTo(V(FRUIT.x, 1.12, -1.25)); st.cInf = 2.0; st.flash = fin(); break;
    }
  }
  return st;
}
