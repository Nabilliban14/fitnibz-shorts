// He Planned the Whole Menu — shot plan (30 fps). Candlelit anniversary dinner at home (night). IBS.
// Nadia (new) has IBS; husband Omar (new) planned a surprise dinner: garlic bread, French onion soup, extra-garlic pasta
// → Nadia smiles, quietly opens Nibz chat → "Low FODMAP pasta sauce?" → Fody Tomato Basil (tagged Low FODMAP, no onion/garlic)
// → dinner saved (both eat red pasta, real bites) → twist: Omar finishes the garlic bread alone in the kitchen, very happy.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, mouthAt, EAT_ANG } from './kit.js';
import { BREAD, SOUP, PASTA, BOARD } from './world.js';
export const TOTAL = 984;
export const NADIA = { jacket: '#8e3fa8', pants: '#3b2a4a', boots: '#2a1630', hat: 'hair', hair: '#1f140f', skin: '#c68a5e', collar: '#f4e2c6', buttons: true };
export const OMAR = { jacket: '#2f3f6b', pants: '#2f3448', boots: '#3b2a24', hat: 'hair', hair: '#16110e', skin: '#a86d4a', collar: '#ffffff', tie: '#d64534', moustache: '#16110e' };
export const SHOTS = [
  { id: 1, a: 0, b: 182 }, { id: 2, a: 183, b: 332 }, { id: 3, a: 333, b: 440 }, { id: 4, a: 441, b: 672 },
  { id: 5, a: 673, b: 781 }, { id: 6, a: 782, b: 853 }, { id: 7, a: 854, b: 983 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const SEATZ = -0.62, SEAT = 0.51, NX = -0.55, OX = 0.55, KX = -2.3, KZ = -2.55;
const BN = [688, 738], BO = [704, 752], BK = [866, 900];
export function frameState(f) {
  const s = shotAt(f);
  const st = { pastaEaten: f > 781 ? [2, 2] : [0, 0], shot: s.id, set: 'home', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, save: false, board: false, slice: null };
  const sit = (id, o, x, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z: SEATZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: id.length * 3 + 1, blink: blinkAt(f, id.length + 2), ...op } });
  const stand = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 3 + 1, blink: blinkAt(f, id.length + 2), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.84), handAt(0.2, 0.84)];
  switch (s.id) {
    case 1: { // Nadia has IBS, and her husband Omar just planned a surprise anniversary dinner.
      st.cam = still(V(0.25, 1.55, 3.3), V(0.25, 1.54, 3.1), V(0.25, 1.02, -0.6), 60);
      const ta = smooth((f - 108) / 10);
      sit('nadia', NADIA, NX, { expr: f < 120 ? 'smile' : 'grin', facing: 0.35, look: 0.5, hands: rest });
      stand('omar', OMAR, 1.0, -0.55, // standing at the end of the table, presenting the dinner (in front of his chair, not behind it)
        { expr: 'grin', facing: -0.3, look: -0.4, hands: ta > 0 ? [handAt(-0.2 - 0.25 * ta, 1.0 + 0.3 * ta), handAt(0.2 + 0.25 * ta, 1.0 + 0.3 * ta)] : [handAt(-0.2, 0.86), handAt(0.2, 0.86)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.8)); st.cInf = 2.5; break;
    }
    case 2: { // Garlic bread. French onion soup. Pasta with extra garlic. (whip from dish to dish)
      const K = (fk, x) => ({ f: fk, pos: V(x, 1.25, 1.35), look: V(x, 0.92, -0.45), fov: 58 });
      st.cam = camKeys([K(183, -0.58), K(210, -0.58), K(220, 0.58), K(254, 0.58), { f: 266, pos: V(0, 1.38, 1.95), look: V(0, 0.95, -0.45), fov: 64 }, { f: 332, pos: V(0, 1.37, 1.82), look: V(0, 0.95, -0.45), fov: 64 }], f, 0);
      sit('nadia', NADIA, NX, { expr: f < 300 ? 'smile' : 'stern', facing: 0.2, look: 0.2, hands: rest });
      sit('omar', OMAR, OX, { expr: 'grin', facing: -0.2, look: -0.3, hands: rest });
      st.focus = st.cam.pos.distanceTo(st.cam.look); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // Nadia smiles, and quietly opens Nibz chat.
      st.cam = still(V(-0.5, 1.38, 1.55), V(-0.5, 1.37, 1.4), V(-0.5, 1.08, -0.62), 46);
      sit('nadia', NADIA, NX, { prop: 'phone', expr: f < 371 ? 'smile' : f < 396 ? 'stern' : 'smile', facing: f < 396 ? 0.3 : 0, look: f < 396 ? 0.6 : 0.1 });
      sit('omar', OMAR, OX, { expr: 'grin', facing: -0.3, look: -0.5, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.1, SEATZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 4: { // phone: Nibz chat
      st.cam = still(V(-0.5, 1.36, 1.35), V(-0.5, 1.35, 1.15), V(-0.5, 1.08, -0.62), 46);
      sit('nadia', NADIA, NX, { prop: 'phone', expr: f > 600 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      sit('omar', OMAR, OX, { expr: 'grin', facing: -0.3, look: -0.5, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.1, SEATZ)); st.flash = fin(0.6);
      st.cInf = f < 446 ? 3 : 3 + 12 * smooth((f - 446) / 12) * (1 - smooth((f - 654) / 12)); break;
    }
    case 5: { // Dinner is saved. The anniversary is saved. (both eat the red pasta)
      st.save = true;
      st.cam = still(V(0, 1.5, 2.65), V(0, 1.49, 2.5), V(0, 1.02, -0.6), 56);
      // each bite: fork dips to the plate (red pasta on), up to the mouth (gone at the bite), back down empty; plates empty as they eat
      const REST = [0.2, 0.8], DIP = [0.06, 0.74];
      const eat = (B) => { const s0 = B.find((s) => f >= s - 14 && f < s + 11), dip = s0 === undefined ? 0 : f < s0 - 8 ? smooth((f - s0 + 14) / 6) : 1;
        return { rest: [REST[0] + (DIP[0] - REST[0]) * dip, REST[1] + (DIP[1] - REST[1]) * dip], food: B.some((s) => f >= s - 8 && f < s + 8), n: B.filter((s) => f >= s - 8).length }; };
      const eN = eat(BN), eO = eat(BO); st.pastaEaten = [eN.n, eO.n];
      const opN = { prop: 'fork', propAng: EAT_ANG, overHead: true, forkFood: eN.food, forkFoodColor: '#d64534' }, kN = biteK(f, BN, 6, 5, 7);
      sit('nadia', NADIA, NX, { ...opN, expr: kN > 0.6 ? 'shock' : chewing(f, BN) ? 'grin' : 'smile', facing: 0.15, look: 0.2, hands: [rest[0], biteHand(NADIA, { mode: 'sit', seat: SEAT, ...opN }, kN, eN.rest, 'fork')] });
      const opO = { prop: 'fork', propAng: EAT_ANG, overHead: true, forkFood: eO.food, forkFoodColor: '#d64534' }, kO = biteK(f, BO, 6, 5, 7);
      sit('omar', OMAR, OX, { ...opO, expr: kO > 0.6 ? 'shock' : chewing(f, BO) ? 'grin' : 'smile', facing: -0.15, look: -0.2, hands: [rest[0], biteHand(OMAR, { mode: 'sit', seat: SEAT, ...opO }, kO, eO.rest, 'fork')] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 6: { // Omar's garlic bread was not. (the board alone on the kitchen counter)
      st.save = true; st.board = true;
      st.cam = still(V(-2.9, 1.42, -1.95), V(-2.9, 1.41, -2.05), V(-2.95, 0.98, -3.05), 44);
      st.focus = st.cam.pos.distanceTo(V(...BOARD)); st.cInf = 4; st.flash = fin(); break;
    }
    case 7: { // He's finishing it in the kitchen. Alone. Very happy.
      st.save = true; st.board = true; st.boardN = 2;
      st.cam = still(V(-2.45, 1.5, -0.3), V(-2.45, 1.49, -0.45), V(-2.45, 1.15, -2.6), 52);
      const op = { prop: null, overHead: true }, m = mouthAt(OMAR, { mode: 'stand', seed: 13, facing: 0 }), k = biteK(f, BK, 6, 5, 7);
      // the slice gets shorter with each bite (right end stays in his hand, bitten left end shrinks)
      const sc = 1 - 0.3 * BK.filter((b) => f >= b + 8).length, scPre = 1 - 0.3 * BK.filter((b) => f >= b + 11 + 7).length;
      const r = [KX + 0.24, 1.0], at = [KX + m.dx + 0.005 - 0.05 + 0.1 * scPre, m.dy + 0.005]; // slice's left end in the mouth, hand on its right end
      const sx = r[0] + (at[0] - r[0]) * k, sy = r[1] + (at[1] - r[1]) * k;
      st.slice = [sx + 0.05 - 0.05 * sc, sy, KZ + 0.06, 0.3 - 0.3 * k, sc];
      const happy = f > 935, bob = happy ? 0.03 * Math.sin(f * 0.25) : 0;
      stand('omar', OMAR, KX, KZ, { ...op, seed: 13, expr: k > 0.6 ? 'shock' : chewing(f, BK) ? 'grin' : happy ? 'grin' : 'smile', facing: 0, look: 0.1, headTilt: happy ? 6 * Math.sin(f * 0.2) : 0, hands: [handAt(-0.2, 0.9 + bob), handAt(sx - KX + 0.05, sy - 0.012)] });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.3, KZ)); st.cInf = 3; st.flash = fin(); break;
    }
  }
  return st;
}
