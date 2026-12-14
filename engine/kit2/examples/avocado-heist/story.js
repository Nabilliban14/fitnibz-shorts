// Operation: Avocado Oil — shot plan (30 fps, 997 frames). Night kitchen + pantry; Marisol (new, heist black) and her husband Rob (new, the "guard").
// Twist: the sleeping guard wakes, gives a thumbs up — the inside man showed her Fitnibz.
import * as THREE from 'three';
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
import { HINGE, SPOT, SACK } from './world.js';
export const TOTAL = 997;
const MARI = { jacket: '#26262f', collar: '#26262f', pants: '#2b2d38', boots: '#1d1b22', hat: 'pony', hair: '#24160f', skin: '#c99a72' };
const ROB = { jacket: '#78a6dc', collar: '#ffffff', pants: '#4f6fa8', boots: '#3b2a24', hat: 'hair', hair: '#3a2418', skin: '#dba67c', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 66 }, { id: 2, a: 67, b: 145 }, { id: 3, a: 146, b: 286 }, { id: 4, a: 287, b: 553 }, { id: 5, a: 554, b: 616 },
  { id: 6, a: 617, b: 700 }, { id: 7, a: 701, b: 798 }, { id: 8, a: 799, b: 896 }, { id: 9, a: 897, b: 996 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const OPEN = 1.55;
const handle = (th) => [HINGE[0] - 1.32 * Math.cos(th) + 0.06 * Math.sin(th), HINGE[1] + 1.32 * Math.sin(th) + 0.06 * Math.cos(th)];
export const ROBP = [-0.55, -0.62];
/** world point of a front card's hand offset (dx right in the card plane, dy up), pushed `back` metres behind the card plane */
function handWorld(cam, x, z, dx, dy, back = 0.05) {
  const ry = Math.atan2(cam.pos.x - x, cam.pos.z - z), r = [Math.cos(ry), -Math.sin(ry)], fw = [Math.sin(ry), Math.cos(ry)];
  return [x + r[0] * dx - fw[0] * back, dy, z + r[1] * dx - fw[1] * back];
}
const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const BAGH = 0.36; // grip below the top seam: hand y = pair origin y + BAGH
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, door: 0, red: { at: SPOT }, green: null, sack: false, hand: null };
  const mari = (op, x, z, extra = {}) => st.actors.push({ id: 'mari', o: MARI, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 3), ...op } });
  const rob = (op) => st.actors.push({ id: 'rob', o: ROB, view: 'front', x: ROBP[0], y: 0, z: ROBP[1], blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 4, blink: 0, ...op } });
  const asleep = (extra = {}) => rob({ expr: 'whistle', headTilt: 9 + 2 * Math.sin(f * 0.08), facing: 0, hands: [handAt(-0.2, 0.8), handAt(0.2, 0.8)], ...extra });
  const cam = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const MX = -1.2, MZ = -2.2;
  switch (s.id) {
    case 1: { // Marisol avoids seed oils.
      st.cam = cam(V(-1.2, 1.45, 1.25), V(-1.2, 1.45, 1.0), V(-1.2, 1.15, -2.4), V(-1.2, 1.16, -2.4), 44);
      mari({ expr: f > 20 ? 'stern' : 'neutral', facing: 0, look: 0.05 * Math.sin(f * 0.1), hands: [handAt(-0.24, 0.98), handAt(0.24, 0.98)] }, MX, MZ);
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 3; break;
    }
    case 2: { // Tonight's target: her own pantry.
      st.cam = cam(V(2.0, 1.5, 1.4), V(2.08, 1.5, 1.15), V(2.72, 1.1, -3.0), V(2.72, 1.1, -3.0), 46);
      st.focus = st.cam.pos.distanceTo(V(2.8, 1.0, -3.0)); st.cInf = 2; st.flash = fin(); break;
    }
    case 3: // The problem: game night chips, fried in canola and sunflower oil.
      st.cam = cam(V(2.56, 1.28, -0.85), V(2.56, 1.27, -1.05), V(2.62, 1.15, -3.1), V(2.62, 1.15, -3.1), 46);
      st.door = OPEN; st.focus = st.cam.pos.distanceTo(V(2.6, 1.2, -3.1)); st.cInf = 4; st.flash = fin(); break;
    case 4: { // Step one: intel. Fitnibz. Attributes, No Seed Oils. Boulder Canyon … avocado oil.
      st.cam = cam(V(-1.2, 1.5, 1.0), V(-1.2, 1.5, 0.75), V(-1.2, 1.2, -2.4), V(-1.2, 1.2, -2.4), 44);
      const ph = f >= 318;
      mari({ prop: ph ? 'phone' : null, expr: f > 528 ? 'grin' : 'neutral', facing: 0, look: 0.1, hands: ph ? [handAt(-0.22, 0.98), handAt(0.2, 1.12)] : [handAt(-0.24, 0.98), handAt(0.24, 0.98)] }, MX, MZ);
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.flash = fin();
      st.cInf = f < 344 ? 3 : 3 + 12 * smooth((f - 344) / 12) * (1 - smooth((f - 530) / 12)); break;
    }
    case 5: { // Step two: the swap. (holds up the green pair)
      st.cam = cam(V(-0.7, 1.45, 0.95), V(-0.72, 1.45, 0.8), V(-1.15, 1.15, -2.2), V(-1.15, 1.16, -2.2), 44);
      const up = smooth((f - 560) / 10), hy = 0.95 + 0.42 * up;
      mari({ expr: 'grin', facing: -0.15, look: 0.1, hands: [handAt(-0.22, 0.98), handAt(0.3, hy)] }, MX, MZ);
      st.green = { at: handWorld(st.cam, MX, MZ, 0.3, hy - BAGH) };
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 6: { // Midnight. The guard is asleep at the table. (Marisol tiptoes past with the bags)
      st.cam = cam(V(0.25, 1.6, 4.0), V(0.25, 1.6, 3.75), V(0.4, 1.1, -1.0), V(0.4, 1.1, -1.0), 54);
      asleep();
      const x = -1.7 + 4.0 * clamp01((f - 626) / 72), z = 1.0, moving = f > 626 && f < 698;
      const hy = 0.92;
      mari({ mode: moving ? 'stroll' : 'stand', phase: f / 22, expr: 'nervous', facing: 0.5, look: f > 650 && f < 682 ? -0.6 : 0.5, hands: [handAt(-0.24, 0.98), handAt(0.3, hy)] }, x, z);
      st.green = { at: handWorld(st.cam, x, z, 0.3, hy - BAGH) };
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.1, -0.6)); st.cInf = 1.5; st.flash = fin(0.3); break;
    }
    case 7: { // Bags out. Bags in. Mission complete.
      st.cam = cam(V(2.0, 1.45, 0.95), V(2.0, 1.45, 0.78), V(2.28, 1.05, -3.0), V(2.28, 1.06, -3.0), 46); st.noClock = true;
      st.sack = true;
      const X = 1.98, Z = -2.42;
      const th = OPEN * smooth((f - 702) / 12); st.door = th;
      const [hx, hz] = handle(th);
      const rest = [0.24, 0.98], spot = [SPOT[0] - X, SPOT[1] + BAGH], sk = [SACK[0] - X, 0.78];
      const seg = (a, b) => smooth((f - a) / (b - a));
      let hand; // right hand target [dx, dy]
      if (f < 714) hand = [hx - X, 0.95];
      else if (f < 722) hand = [hx - X + (spot[0] - (hx - X)) * seg(714, 721), 0.95 + (spot[1] - 0.95) * seg(714, 721)];
      else if (f < 729) hand = [spot[0] + (sk[0] - spot[0]) * seg(722, 729), spot[1] + (sk[1] - spot[1]) * seg(722, 729)];
      else if (f < 738) hand = [sk[0], sk[1] - 0.08 * Math.sin(Math.PI * clamp01((f - 729) / 8))];
      else if (f < 747) hand = [sk[0] + (spot[0] - sk[0]) * seg(738, 746), sk[1] + (spot[1] - sk[1]) * seg(738, 746)];
      else hand = [spot[0] + (rest[0] - spot[0]) * seg(747, 757), spot[1] + (rest[1] - spot[1]) * seg(747, 757)];
      const at = (d, back) => handWorld(st.cam, X, Z, d[0], d[1] - BAGH, back);
      // red pair: on the shelf → in the hand (722–729) → dropped into the sack (729–733)
      if (f < 722) st.red = { at: SPOT };
      else if (f < 729) st.red = { at: lerp3(SPOT, at(hand, 0.05), smooth((f - 721) / 3)) };
      else { const p = at(sk, 0.05), dy = 0.32 * smooth((f - 729) / 4); st.red = { at: [SACK[0] + (p[0] - SACK[0]) * 0.3, Math.max(0.05, p[1] - dy), SACK[2]] }; }
      // green pair: in the sack (top sticking out) → hand (738) → shelf (746)
      const inSack = [SACK[0], 0.3, SACK[2]];
      if (f < 738) st.green = { at: inSack };
      else if (f < 747) st.green = { at: lerp3(inSack, at(hand, 0.05), smooth((f - 737) / 3)) };
      else st.green = { at: SPOT };
      if (f >= 738 && f < 747) { const k = smooth((f - 744) / 3); st.green = { at: lerp3(st.green.at, SPOT, k) }; }
      mari({ expr: f > 760 ? 'grin' : 'stern', facing: f > 757 ? 0 : 0.45, look: f > 760 ? 0.1 : 0.6, hands: [handAt(-0.24, 0.98), handAt(hand[0], hand[1])] }, X, Z);
      st.focus = st.cam.pos.distanceTo(V(2.3, 1.1, -2.8)); st.cInf = 2.5; st.flash = fin(0.3); st.kick = jolt(f, 760, 6); break;
    }
    case 8: { // Then the guard opens one eye and gives a thumbs up.
      st.cam = cam(V(-0.55, 1.36, 2.15), V(-0.55, 1.36, 1.98), V(-0.55, 1.08, -0.62), V(-0.55, 1.08, -0.62), 48);
      const awake = f >= 822, up = smooth((f - 852) / 10);
      if (!awake) asleep();
      else rob({ expr: f > 868 ? 'smile_closed' : 'smile', facing: 0.1, look: 0.15, headTilt: 3 * (1 - smooth((f - 822) / 8)), blink: blinkAt(f, 4),
        hands: [handAt(-0.2, 0.8), handAt(0.2 + 0.14 * up, 0.8 + 0.5 * up)], overHead: up > 0.5 });
      st.thumb = up > 0.6 ? handWorld(st.cam, ROBP[0], ROBP[1], 0.34, 1.3, 0) : null;
      st.focus = st.cam.pos.distanceTo(V(ROBP[0], 1.2, ROBP[1])); st.cInf = 3; st.flash = fin(0.3); break;
    }
    case 9: { // The inside man. He's the one who showed her Fitnibz.
      st.cam = cam(V(-0.2, 1.45, 2.75), V(-0.2, 1.45, 2.5), V(-0.2, 1.1, -0.8), V(-0.2, 1.1, -0.8), 48);
      const up = smooth((f - 932) / 8);
      rob({ prop: up > 0.3 ? 'phone' : null, expr: 'grin', facing: 0.2, look: 0.3, blink: blinkAt(f, 4), hands: [handAt(-0.2, 0.8), up > 0.3 ? handAt(0.24 + 0.08 * up, 0.85 + 0.2 * up) : handAt(0.2, 0.8)] });
      mari({ expr: f < 930 ? 'shock' : 'grin', facing: -0.45, look: -0.6 }, 0.3, -1.25);
      st.phone = up > 0.9 ? handWorld(st.cam, ROBP[0], ROBP[1], 0.32, 1.17, 0) : null;
      st.focus = st.cam.pos.distanceTo(V(-0.2, 1.2, -0.9)); st.cInf = 2.5; st.flash = fin(0.3); st.kick = jolt(f, 900, 5); break;
    }
  }
  return st;
}
