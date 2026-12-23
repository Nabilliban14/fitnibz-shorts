// The Control Group — shot plan (30 fps). High fiber. Science-fair parody: Zoe (new, 10, purple cardigan, glasses) presents
// "WHY IS DAD STARVING BY 10 AM?" → Exhibit 1: Dad's plain bagel (Thomas' Plain Bagels, 270 cal, 2 g fiber) → 10:02, Dad
// (new) jabbing the office vending-machine keypad → Zoe's Fitnibz: Filters → Macros → Other Filters → High Fiber → Dave's
// Killer Bread Mini Bagels (300 cal, 9 g fiber) → Day 2, 12:00: Dad at his desk, made it to lunch → the judge pins a blue
// ribbon on her board → twist: the control group, Dad's coworker Steve (new), still at the vending machine.
import { smooth, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, backOut } from './kit.js';
import { RIB, PLATE1, VEND } from './world.js';
export const TOTAL = 1014;
export const ZOE = { jacket: '#9b6bd6', pants: '#2f3448', boots: '#f4f1ea', hat: 'pony', hair: '#2a1a12', skin: '#8d5a3b', collar: '#ffffff', buttons: true, glasses: true, build: 'kid' };
export const DAD = { jacket: '#8fb8de', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#2a1a12', skin: '#8d5a3b', collar: '#ffffff', tie: '#d64545' };
export const STEVE = { jacket: '#7a8c3a', pants: '#4a4f5c', boots: '#3b2a24', hat: 'bald', skin: '#f1c9a5', moustache: '#c9853a', collar: '#ffffff', tie: '#4f8fd6', glasses: true };
export const JUDGE = { jacket: '#6b7280', pants: '#2b2e36', boots: '#2b2e36', hat: 'hair', hair: '#d9d9de', skin: '#e2b08c', collar: '#ffffff', lapel: true, bowtie: '#d64545' };
export const SHOTS = [
  { id: 1, a: 0, b: 101 }, { id: 2, a: 102, b: 223 }, { id: 3, a: 224, b: 354 }, { id: 4, a: 355, b: 451 },
  { id: 5, a: 452, b: 739 }, { id: 6, a: 740, b: 832 }, { id: 7, a: 833, b: 872 }, { id: 8, a: 873, b: 1013 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const ZX = -0.95, ZZ = -1.02;               // Zoe's mark (front-left of her table)
export const JX = 1.12, JZ = -1.42;                // the judge, beside the board's right wing
const ZOE5 = [-2.1, 0.78];
const OX = 200;                                    // office set offset
export const DX = OX + 1.72, DZ = -1.25;           // Dad / Steve at the vending machine (right of it, keypad on his left)
const KEY = (i) => [OX + VEND.x + 0.287 + (i % 3) * 0.05, 1.317 - Math.floor(i / 3) * 0.06, VEND.z + 0.47];
/** hand target (card units) so the hand, drawn on the card plane z = cz, sits over world point P as seen from the camera */
function planeHand(cam, cx, cz, px, py, pz, scale = 1) {
  const c = cam.pos, t = (cz - c.z) / (pz - c.z);
  const ix = c.x + (px - c.x) * t, iy = c.y + (py - c.y) * t;
  return [(ix - cx) / scale, iy / scale];
}
const mixH = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'fair', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, ribbon: null, noon: false, press: -1 };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)], kidRest = [handAt(-0.15, 0.6), handAt(0.15, 0.6)];
  const zoe = (op = {}) => put('zoe', ZOE, ZX, ZZ, { expr: 'grin', facing: 0.15, look: 0.2, hands: kidRest, ...op }, { blob: 0.35 });
  const ribbonOn = () => [RIB[0], RIB[1], RIB[2]];
  // Dad (or Steve) jabbing the keypad: hand arrives at f0, then a press every 9 frames (each press 3 frames deep)
  const jabber = (id, o, cam, f0, expr, x = DX, z = DZ) => {
    const r0 = [-0.2, 0.86];
    const k = smooth((f - f0) / 10), n = Math.max(0, Math.floor((f - f0 - 10) / 9)), ph = (f - f0 - 10) % 9;
    const key = [4, 1, 7, 2, 5, 8, 3, 6, 0][n % 9], P = KEY(key);
    const tgt = planeHand(cam, x, z, P[0] + 0.012, P[1], P[2]);
    const back = f - f0 >= 10 && ph >= 3 ? 0.045 : 0;          // pulls back between jabs, touches on ph 0–2
    const h0 = mixH(r0, [tgt[0] + back * 0.6, tgt[1] - back * 0.3], k);
    if (f - f0 >= 10 && ph < 3) st.press = key;
    put(id, o, x, z, { expr, facing: -0.35, look: -0.7, hands: [handAt(...h0), handAt(0.2, 0.86)] });
  };
  switch (s.id) {
    case 1: { // Science fair. Zoe, age ten. (wide on the gym; Zoe beside her tri-fold, waves on her name)
      st.cam = still(V(0, 1.45, 4.3), V(0, 1.42, 3.8), V(0, 1.15, -1.8), 50);
      const wv = f > 40 && f < 92 ? Math.sin((f - 40) * 0.45) * 0.05 : 0;
      zoe({ hands: f > 40 && f < 92 ? [kidRest[0], handAt(0.24 + wv, 1.16)] : kidRest, expr: 'grin', look: 0 });
      st.focus = st.cam.pos.distanceTo(V(ZX, 0.9, ZZ)); st.cInf = 0.8; break;
    }
    case 2: { // Her question: why is Dad starving by ten A.M.? (medium: Zoe gestures up at the board's title)
      st.cam = still(V(-0.17, 2.75, 3.5), V(-0.17, 2.73, 3.35), V(-0.17, 0.6, -1.7), 46);
      const up = smooth((f - 150) / 10);
      zoe({ expr: f > 160 ? 'stern' : 'smile', look: f > 150 ? 0.6 : 0.2, facing: 0.3, headTilt: f > 160 ? -6 : 0, hands: [kidRest[0], handAt(lerp(0.15, 0.3, up), lerp(0.6, 1.08, up))] });
      st.focus = st.cam.pos.distanceTo(V(-0.4, 1.1, -1.4)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 3: { // Exhibit one: Dad's plain bagel. Two grams of fiber. (Zoe points at plate 1)
      const cam = still(V(-0.32, 2.8, 3.3), V(-0.32, 2.78, 3.15), V(-0.17, 0.72, -1.4), 46); st.cam = cam;
      const pt = planeHand(cam, ZX, ZZ, PLATE1[0] - 0.12, PLATE1[1] + 0.08, PLATE1[2]);
      const k = smooth((f - 232) / 9);
      zoe({ expr: f > 312 ? 'stern' : 'grin', look: 0.6, facing: 0.35, hands: [kidRest[0], handAt(...mixH([0.15, 0.6], [Math.min(pt[0], 0.36), Math.max(pt[1], 0.66)], k))] });
      st.focus = st.cam.pos.distanceTo(V(...PLATE1)); st.cInf = 1.6; st.flash = fin(); break;
    }
    case 4: { // Ten-oh-two: Dad is at the vending machine. (office; Dad jabs the keypad)
      st.set = 'office';
      const cam = still(V(OX + 1.36, 1.45, 2.75), V(OX + 1.36, 1.44, 2.6), V(OX + 1.36, 1.15, -1.5), 54); st.cam = cam;
      jabber('dad', DAD, cam, 372, f > 420 ? 'dazed' : 'nervous');
      st.focus = st.cam.pos.distanceTo(V(DX - 0.2, 1.3, DZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 5: { // So Zoe opened Fitnibz. Filters. Macros. High Fiber. Dave's Killer Bread mini bagels. Nine grams of fiber.
      st.cam = still(V(-0.15, 1.0, 2.45), V(-0.17, 0.99, 2.35), V(-3.6, 0.75, -1.4), 46);
      put('zoe', ZOE, ZOE5[0], ZOE5[1], { expr: 'grin', facing: 0.15, look: 0.2, hands: kidRest, blink: blinkAt(f, 3), seed: 34, ...{ prop: 'phone', expr: f > 700 ? 'grin' : 'smile', look: 0.1, facing: 0.1, hands: [kidRest[0], handAt(0.13, 0.64)] } }, { blob: 0.35 });
      st.focus = st.cam.pos.distanceTo(V(ZOE5[0], 0.9, ZOE5[1])); st.flash = fin();
      st.cInf = 1.4 + 3 * smooth((f - 505) / 10) * (1 - smooth((f - 716) / 10)); break;
    }
    case 6: { // Day two: Dad makes it all the way to lunch. (office, clock 12:00, Dad relaxed with his mug)
      st.set = 'office'; st.noon = true;
      st.cam = still(V(OX - 1.05, 1.5, 2.6), V(OX - 1.05, 1.49, 2.4), V(OX - 1.25, 1.42, -2.0), 48);
      const sip = f > 790 ? smooth((f - 790) / 8) * (1 - smooth((f - 812) / 8)) : 0;
      put('dad', DAD, OX - 1.25, -1.15, { prop: 'mug', expr: f > 805 ? 'grin' : 'smile', facing: 0.1, look: 0.2, hands: [handAt(-0.2, 0.86), handAt(0.2, 1.04 + 0.01 * Math.sin(f * 0.2) + 0 * sip)] });
      st.focus = st.cam.pos.distanceTo(V(OX - 1.25, 1.3, -1.15)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 7: { // Blue ribbon. (the judge pins it on the board's right wing; Zoe cheers)
      const cam = still(V(0.05, 1.42, 3.9), V(0.05, 1.41, 3.75), V(0.05, 1.1, -1.6), 50); st.cam = cam;
      const R = ribbonOn(), at = planeHand(cam, JX, JZ, R[0] + 0.03, R[1] + 0.03, R[2]);
      const L = f - 833, wk = smooth(L / 11), jx = lerp(JX + 0.55, JX, wk), k = smooth((L - 11) / 8);
      const carry = [-0.3, 1.05];
      const h0 = L < 22 ? mixH(carry, at, k) : mixH(at, [-0.2, 0.86], smooth((L - 24) / 8));
      if (L < 19) st.ribbon = [jx + h0[0], h0[1] - 0.03, JZ + 0.06]; // in his hand (card plane, just in front of the card)
      else st.ribbon = R;
      put('judge', JUDGE, jx, JZ, { mode: L < 11 ? 'march' : 'stand', phase: L / 7, expr: 'smile', facing: -0.4, look: -0.6, hands: [handAt(...h0), handAt(0.2, 0.86)] });
      const ch = L > 20 ? Math.abs(Math.sin((L - 20) * 0.35)) * 0.06 : 0;
      zoe({ expr: L > 18 ? 'grin' : 'shock', look: 0.5, facing: 0.3, hands: L > 20 ? [handAt(-0.2, 1.12 + ch), handAt(0.2, 1.12 + ch)] : kidRest });
      st.focus = st.cam.pos.distanceTo(V(0.2, 1.1, -1.4)); st.cInf = 0.9; st.flash = fin(); st.kick = jolt(f, 852, 5); break;
    }
    case 8: { // And the control group? Dad's coworker, Steve. Still at the vending machine.
      st.set = 'office';
      const cam = still(V(OX + 0.88, 1.5, 3.1), V(OX + 0.88, 1.49, 2.9), V(OX + 0.88, 1.18, -1.6), 54); st.cam = cam;
      jabber('steve', STEVE, cam, 880, f > 950 ? 'dazed' : 'nervous');
      put('dad', DAD, OX + 0.3, -0.75, { prop: 'mug', expr: f > 930 ? 'grin' : 'smile', facing: 0.3, look: 0.6, hands: [handAt(-0.2, 0.86), handAt(0.2, 1.04)] });
      st.focus = st.cam.pos.distanceTo(V(DX - 0.2, 1.3, DZ)); st.cInf = 0.9; st.flash = fin(); break;
    }
  }
  return st;
}
