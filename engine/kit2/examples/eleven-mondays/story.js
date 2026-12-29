// Eleven Mondays — shot plan (30 fps, word starts from work/words.json). Cutting, Type B (iterates Dana vs. the Vending Machine).
// Dana has started her diet on eleven Mondays (calendar card). Monday: meal-prep chicken & rice, no snacks. Tuesday: no snacks.
// Wednesday 3 P.M.: she presses the vending-machine key, the king-size candy bar drops into the bin, she takes it out (440 cal),
// bites: "I'll start over Monday." The plan card has no snack in it. Fitnibz: Goal Presets → Cutting, Sort by Protein → David Bar
// (150 cal, 28 g protein, DB). It goes in her tote. Wednesday 3 P.M.: hand into the tote, out with the bar, she eats it. Thursday.
import * as THREE from 'three';
import { smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, biteK, chewing, biteHand, BITE, EAT_ANG } from './kit.js';
import { DESK, DANA_DESK, BAG, VEND, KEYPAD, BIN, SLOT } from './world.js';
export const TOTAL = 1040;
export const DANA = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
export const SHOTS = [
  { id: 1, a: 0, b: 106 },     // Dana has started her diet on eleven different Mondays.
  { id: 2, a: 107, b: 200 },   // Monday: chicken, rice, no snacks.
  { id: 3, a: 201, b: 260 },   // Tuesday: no snacks.
  { id: 4, a: 261, b: 352 },   // Wednesday, three P.M.: a king-size candy bar.
  { id: 5, a: 353, b: 476 },   // Four hundred forty calories. "I'll start over Monday."
  { id: 6, a: 477, b: 558 },   // But look at the plan. There's no snack in it.
  { id: 7, a: 559, b: 838 },   // So she opens Fitnibz … twenty-eight grams of protein.
  { id: 8, a: 839, b: 878 },   // It goes in her bag.
  { id: 9, a: 879, b: 953 },   // Wednesday, three P.M. She eats it.
  { id: 10, a: 954, b: 1039 }, // And Thursday is just... Thursday.
].map((s) => ({ ...s, set: 'office' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = VEND.x - 0.64, MZ = VEND.z + 1.08;          // Dana at the machine (left of it, in front)
const W3 = (p) => V(VEND.x + p[0], p[1], VEND.z + p[2]);       // machine-local → world
export const KEYW = W3(KEYPAD), BINW = W3(BIN);
export const CANDY_BITES = [430, 450];
const candyLeft = (f) => (f < CANDY_BITES[0] + 5 ? 1 : f < CANDY_BITES[1] + 5 ? 0.62 : 0.3);
export const DAVID_BITES = [918, 936];
const davidLeft = (f) => (f < DAVID_BITES[0] + 5 ? 1 : f < DAVID_BITES[1] + 5 ? 0.62 : 0.3);
/** hand target (card units) so the hand, drawn on the card plane, sits over world point P as seen from the camera */
export function planeHand(cam, cx, cz, P) {
  const C = cam.pos, th = Math.atan2(C.x - cx, C.z - cz), n = V(Math.sin(th), 0, Math.cos(th)), A = V(cx, 0, cz);
  const d = P.clone().sub(C), t = A.clone().sub(C).dot(n) / d.dot(n), I = C.clone().add(d.multiplyScalar(t));
  const r = V(Math.cos(th), 0, -Math.sin(th));
  return handAt(I.clone().sub(A).dot(r), I.y);
}
/** world point of a card-space hand offset (metres right / up of the card origin) as seen by the camera */
export function cardPoint(cam, cx, cz, dx, dy) {
  const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz);
  return V(cx + Math.cos(th) * dx, dy, cz - Math.sin(th) * dx);
}
const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, candy: null, peek: false, clock: 3 };
  const dana = (op, x = DANA_DESK.x, z = DANA_DESK.z, extra = {}) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x, y: 0, z, blob: 0.4, ...extra, op: { mode: 'stand', seed: 3, facing: 0, expr: 'smile', ...op } });
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.22, 0.88), handAt(0.22, 0.88)];
  const deskRest = [handAt(-0.2, 1.03), handAt(0.2, 1.03)];  // hands resting on the standing desk's top edge
  const DESKCAM = [V(-0.45, 1.68, 0.2), V(-0.55, 1.42, 3.4)];
  switch (s.id) {
    case 1: { // wide at the standing desk; calendar card (overlay) above her; she winces at the count
      st.cam = still(V(-0.45, 2.1, -0.7), V(-0.55, 1.86, 3.4), 46, V(-0.45, 2.08, -0.5), V(-0.55, 1.85, 3.4));
      const wince = f > 70;
      dana({ expr: wince ? 'nervous' : 'smile', look: f < 60 ? 0.1 : -0.15, headTilt: wince ? -5 : 0, hands: deskRest });
      st.focus = st.cam.pos.distanceTo(V(DANA_DESK.x, 1.4, DANA_DESK.z)); st.cInf = 0.8; st.clock = 9; break;
    }
    case 2: { // Monday: proud, meal prep on the desk, both hands presenting it
      st.cam = still(DESKCAM[0], DESKCAM[1], 42, V(-0.45, 1.67, 0.4), DESKCAM[1]);
      const pres = smooth((f - 134) / 10);
      dana({ expr: f > 120 ? 'grin' : 'smile', look: f > 134 && f < 170 ? -0.35 : 0.05, headTilt: f > 134 && f < 170 ? -6 : 0,
        hands: [mix(deskRest[0], handAt(-0.32, 1.12), pres), mix(deskRest[1], handAt(0.05, 1.08), pres)] });
      st.focus = st.cam.pos.distanceTo(V(DANA_DESK.x, 1.3, DANA_DESK.z)); st.cInf = 1.0; st.clock = 12; st.flash = fin(); break;
    }
    case 3: { // Tuesday: same desk, closer, a tighter smile; she drums her fingers
      st.cam = still(V(-0.75, 1.66, 0.6), V(-0.62, 1.45, 3.4), 40, V(-0.75, 1.66, 0.72), V(-0.62, 1.45, 3.4));
      const drum = 0.012 * Math.sin(f * 0.9);
      dana({ expr: f > 228 ? 'nervous' : 'smile', look: f > 215 && f < 240 ? 0.5 : 0, hands: [deskRest[0], handAt(0.2, 1.03 + drum)] });
      st.focus = st.cam.pos.distanceTo(V(DANA_DESK.x, 1.35, DANA_DESK.z)); st.cInf = 1.0; st.clock = 12; st.flash = fin(); break;
    }
    case 4: { // Wednesday, 3 P.M.: key press → candy drops into the bin → she takes it out
      st.cam = still(V(5.12, 1.5, 1.25), V(5.2, 1.17, -1.9), 46, V(5.12, 1.49, 1.05), V(5.2, 1.17, -1.9));
      // candy: upright on the shelf; drops 312–322 (behind the chute panel) into the bin; taken at 340
      if (f < 312) st.candy = [SLOT[0], SLOT[1], SLOT[2], 'up', 0];
      else if (f < 322) { const k = (f - 312) / 10, kk = k * k; st.candy = [lerp(SLOT[0], BIN[0], k), lerp(SLOT[1], BIN[1] + 0.02, kk), lerp(SLOT[2], BIN[2], k), 'up', k * 1.4]; }
      else if (f < 340) st.candy = [BIN[0], BIN[1] + (f < 325 ? 0.015 * (325 - f) : 0), BIN[2], 'flat'];
      const press = smooth((f - 290) / 6) * (1 - smooth((f - 304) / 6));
      const reach = smooth((f - 326) / 9) * (1 - smooth((f - 342) / 9));
      const keyH = planeHand(st.cam, MX, MZ, KEYW.clone().add(V(0, -0.01, 0.03)));
      const binH = planeHand(st.cam, MX, MZ, BINW.clone().add(V(0, 0.03, 0.06)));
      const hold = handAt(0.13, 0.98);
      const got = f >= 340;
      let h1 = rest[1];
      if (f < 310) h1 = mix(rest[1], keyH, press);
      else if (f < 340) h1 = mix(rest[1], binH, reach);
      else h1 = mix(binH, hold, smooth((f - 340) / 9));
      dana({ prop: got ? 'candyk' : null, propAng: -0.2, expr: f > 318 ? 'grin' : 'stern', facing: 0.3, look: f < 326 ? 0.75 : 0.45, hands: [rest[0], h1], overHead: true }, MX, MZ);
      st.kick = jolt(f, 322, 5);
      st.focus = st.cam.pos.distanceTo(V(5.2, 1.3, -1.8)); st.cInf = 1.0; st.clock = 3; st.flash = fin(); break;
    }
    case 5: { // 440 cal; two bites; "I'll start over Monday."
      st.cam = still(V(5.05, 1.62, 1.0), V(5.12, 1.32, -1.8), 44, V(5.05, 1.61, 1.12), V(5.12, 1.32, -1.8));
      const k = biteK(f, CANDY_BITES), left = candyLeft(f), top = 4 - 48 * left;
      BITE.candykS = [0, top + 26];
      const op = { prop: 'candyk', barLeft: left, propAng: 0, expr: chewing(f, CANDY_BITES) ? 'grin' : f > 466 ? 'nervous' : 'smile', facing: 0, look: f < 425 ? 0.35 : 0, overHead: true, hands: [rest[0]] };
      op.hands.push(biteHand(DANA, op, k, [0.13, 0.98], 'candykS'));
      st.candy = null;
      dana(op, MX, MZ);
      st.focus = st.cam.pos.distanceTo(V(MX, 1.5, MZ)); st.cInf = 1.4; st.clock = 3; st.flash = fin(); break;
    }
    case 6: { // the plan (overlay card) over the blurred desk, no one in shot
      st.cam = still(V(-0.5, 1.5, 1.9), V(-0.55, 1.02, 3.0), 46, V(-0.5, 1.48, 2.05), V(-0.55, 1.02, 3.0));
      st.focus = 0.6; st.cInf = 9; st.flash = fin(); st.clock = 3; break;
    }
    case 7: { // phone at the desk; Dana screen-left, phone overlay screen-right
      st.cam = still(V(-0.85, 1.7, -0.35), V(-0.85, 1.44, 3.4), 42, V(-0.85, 1.69, -0.25), V(-0.85, 1.44, 3.4));
      dana({ prop: 'phone', expr: f > 790 ? 'grin' : 'smile', look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(DANA_DESK.x, 1.35, DANA_DESK.z));
      st.cInf = f < 570 ? 1.2 : 1.2 + 10 * smooth((f - 570) / 12) * (1 - smooth((f - 824) / 12)); st.flash = fin(); st.clock = 3; break;
    }
    case 8: { // into the tote: hand with the bar to the opening, down inside, out empty
      st.cam = still(V(-0.8, 1.68, 0.2), V(-0.8, 1.42, 3.4), 40);
      const top = V(BAG.x, DESK.top + BAG.h + 0.2, BAG.z), inside = V(BAG.x, DESK.top + BAG.h - 0.06, BAG.z);
      const hTop = planeHand(st.cam, DANA_DESK.x, DANA_DESK.z, top), hIn = planeHand(st.cam, DANA_DESK.x, DANA_DESK.z, inside);
      const hold = handAt(0.13, 1.0);
      let h1;
      if (f < 852) h1 = mix(hold, hTop, smooth((f - 841) / 11));
      else if (f < 860) h1 = mix(hTop, hIn, smooth((f - 852) / 7));
      else h1 = mix(hIn, deskRest[1], smooth((f - 861) / 12));
      const inBag = f >= 858;
      st.peek = inBag;
      dana({ prop: inBag ? null : 'david', propAng: -0.3, expr: f > 862 ? 'grin' : 'smile', look: -0.55, headTilt: -4, hands: [deskRest[0], h1], overHead: !inBag ? true : false });
      st.focus = st.cam.pos.distanceTo(V(DANA_DESK.x - 0.25, 1.3, DANA_DESK.z)); st.cInf = 1.0; st.flash = fin(); st.clock = 3; break;
    }
    case 9: { // Wednesday 3 P.M. again: hand into the tote, out with the bar, two bites
      st.cam = still(V(-0.72, 1.68, 0.1), V(-0.72, 1.44, 3.4), 40);
      const inside = V(BAG.x, DESK.top + BAG.h - 0.06, BAG.z), top = V(BAG.x, DESK.top + BAG.h + 0.2, BAG.z);
      const hTop = planeHand(st.cam, DANA_DESK.x, DANA_DESK.z, top), hIn = planeHand(st.cam, DANA_DESK.x, DANA_DESK.z, inside);
      const got = f >= 896;
      const left = davidLeft(f), btop = 4 - 48 * left;
      BITE.davidS = [0, btop + 26];
      const op = { prop: got ? 'david' : null, barLeft: left, propAng: 0, expr: chewing(f, DAVID_BITES) ? 'grin' : f > 900 ? 'smile' : 'neutral', look: f < 900 ? -0.5 : 0.05, overHead: true, hands: [deskRest[0]] };
      let h1;
      if (f < 890) h1 = mix(deskRest[1], hTop, smooth((f - 880) / 10));
      else if (f < 896) h1 = mix(hTop, hIn, smooth((f - 890) / 5));
      else if (f < 903) h1 = mix(hIn, hTop, smooth((f - 896) / 7));
      else if (f < 914) h1 = mix(hTop, handAt(0.13, 1.0), smooth((f - 903) / 11));
      else h1 = biteHand(DANA, op, biteK(f, DAVID_BITES), [0.13, 1.0], 'davidS');
      op.hands.push(h1);
      st.peek = !got;
      dana(op);
      st.focus = st.cam.pos.distanceTo(V(DANA_DESK.x, 1.4, DANA_DESK.z)); st.cInf = 1.0; st.flash = fin(); st.clock = 3; break;
    }
    case 10: { // Thursday: wide, she types, calm; nothing happens
      st.cam = still(V(-0.1, 1.85, -1.2), V(-0.45, 1.45, 3.4), 46, V(-0.12, 1.84, -1.0), V(-0.45, 1.45, 3.4));
      const ty = (k) => 0.008 * Math.sin(f * 1.1 + k * 2);
      dana({ expr: 'smile', look: f > 1000 ? 0.0 : -0.25, hands: [handAt(-0.15, 1.03 + ty(0)), handAt(0.15, 1.03 + ty(1))] });
      st.focus = st.cam.pos.distanceTo(V(DANA_DESK.x, 1.3, DANA_DESK.z)); st.cInf = 0.9; st.flash = fin(); st.clock = 3; break;
    }
  }
  return st;
}
