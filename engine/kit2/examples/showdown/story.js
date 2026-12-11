// Showdown in Aisle Seven — shot plan (30 fps). Snack aisle; Dana vs. a floor display of party-size nacho chips (z DZ).
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { DZ } from './world.js';
export const TOTAL = 976;
const DANA = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
const COWBOY = { jacket: '#c98a4a', pants: '#3b5a8a', boots: '#6b3e22', hat: 'fedora', hatCol: '#a0703a', hair: '#3a2418', skin: '#d9a37a', collar: '#f4f1ea', moustache: '#3a2418' };
export const SHOTS = [
  { id: 1, a: 0, b: 75 }, { id: 2, a: 76, b: 187 }, { id: 3, a: 188, b: 252 }, { id: 4, a: 253, b: 389 },
  { id: 5, a: 390, b: 423 }, { id: 6, a: 424, b: 463 }, { id: 7, a: 464, b: 523 }, { id: 8, a: 524, b: 787 },
  { id: 9, a: 788, b: 861 }, { id: 10, a: 862, b: 925 }, { id: 11, a: 926, b: 975 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const DX = 0, DNZ = -1.2;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const dana = (op, x = DX, z = DNZ) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 4, blink: blinkAt(f, 4), ...op } });
  const still = (pos, look, fov = 48) => camKeys([{ f: s.a, pos, look, fov }, { f: s.b, pos, look, fov }], f, 0); // static: shelves shimmer under any push
  const onDisplay = (fov = 44) => still(V(0, 1.25, DZ + 3.7), V(0, 0.42, DZ - 2), fov);
  const onDana = (fov = 46) => still(V(0, 1.5, 1.2), V(0, 1.1, -3.0), fov);
  const hip = [handAt(-0.2, 0.82), handAt(0.22, 0.82)];
  switch (s.id) {
    case 1: // Aisle seven. High noon. (tumbleweed rolls across in front of the display)
      st.cam = still(V(0.1, 1.45, 2.2), V(0, 1.1, -4.0), 46);
      st.weed = [-1.0 + 2.0 * clamp01((f - 6) / 66), 0.17 + 0.05 * Math.abs(Math.sin(f * 0.35)), -2.4];
      st.focus = st.cam.pos.distanceTo(V(0, 1, DZ)); st.cInf = 2; break;
    case 2: { // Dana is cutting, and blocking her path is an old enemy
      st.cam = onDana();
      const z = -3.0 + 1.6 * smooth((f - 76) / 70);
      dana({ mode: f < 146 ? 'stroll' : 'stand', phase: f / 24, expr: f > 160 ? 'stern' : 'neutral', facing: 0, look: 0, hands: hip }, DX, z);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, z)); st.cInf = 3; st.flash = f < 81 ? 0.4 * (1 - (f - 76) / 5) : 0; break;
    }
    case 3: // the party-size nacho chips
      st.cam = onDisplay(); st.hideSign = true;
      st.focus = st.cam.pos.distanceTo(V(0, 0.8, DZ)); st.cInf = 2; st.kick = jolt(f, 216, 6); break;
    case 4: // twelve chips, 140 calories, nobody stops at twelve
      st.cam = onDisplay(46); st.hideSign = true;
      st.focus = st.cam.pos.distanceTo(V(0, 0.8, DZ)); st.cInf = 2; break;
    case 5: // They stare. (the bags glare back)
      st.cam = still(V(0, 0.95, DZ + 1.35), V(0, 0.82, DZ - 2), 44); st.hideSign = true;
      st.focus = st.cam.pos.distanceTo(V(0, 0.8, DZ)); st.cInf = 3; st.flash = f < 394 ? 0.4 * (1 - (f - 390) / 4) : 0; break;
    case 6: // She stares. (Dana close: stern, both eyes open, brow down)
      st.cam = still(V(0, 1.72, DNZ + 1.45), V(0, 1.62, DNZ - 2), 44);
      dana({ expr: 'stern', facing: 0, look: 0, hands: hip, headTilt: 0 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.7, DNZ)); st.cInf = 6; st.flash = f < 428 ? 0.4 * (1 - (f - 424) / 4) : 0; break;
    case 7: { // Then Dana draws first: phone up from the hip
      st.cam = still(V(0, 1.45, 0.9), V(0, 1.15, -3.0), 46);
      const d = smooth((f - 492) / 5);
      dana({ overHead: true, prop: f > 492 ? 'phone' : null, expr: f > 495 ? 'grin' : 'stern', facing: 0, look: 0, hands: [hip[0], handAt(0.22 - 0.06 * d, 0.82 + 0.4 * d)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, DNZ)); st.cInf = 3; st.kick = jolt(f, 497, 6); break;
    }
    case 8: // phone: Cutting preset, sort by protein, Quest tortilla chips
      st.cam = still(V(0, 1.5, 0.75), V(0, 1.12, -3.0), 47);
      dana({ prop: 'phone', expr: f > 740 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, DNZ)); st.cInf = f < 534 ? 4 : 4 + 12 * smooth((f - 534) / 12); st.flash = f < 528 ? 0.6 * (1 - (f - 524) / 4) : 0;
      if (f > 774) st.cInf = 16 - 12 * smooth((f - 774) / 10); break;
    case 9: { // holsters the phone and walks away (with a Quest bag)
      st.cam = onDana(48);
      const down = smooth((f - 792) / 8), walk = smooth((f - 822) / 36), x = DX - 0.32 * walk;
      dana({ overHead: true, mode: f > 822 && f < 858 ? 'stroll' : 'stand', phase: f / 22, prop: f < 798 ? 'phone' : null, expr: 'grin', facing: f > 822 ? -0.8 : 0, look: f > 822 ? -0.8 : 0,
        hands: [hip[0], handAt(0.22, 1.22 - 0.4 * down)] }, x, DNZ - 0.3);
      st.qbag = [x - 0.2, 0.76, DNZ - 0.22];
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, DNZ)); st.cInf = 3; st.flash = f < 792 ? 0.4 * (1 - (f - 788) / 4) : 0; break;
    }
    case 10: // the nacho chips stay on the shelf
      st.cam = onDisplay(); st.hideSign = true;
      st.weed = [1.0 - 2.0 * clamp01((f - 870) / 50), 0.17 + 0.05 * Math.abs(Math.sin(f * 0.35)), DZ + 0.9];
      st.focus = st.cam.pos.distanceTo(V(0, 0.8, DZ)); st.cInf = 2; st.flash = f < 866 ? 0.4 * (1 - (f - 862) / 4) : 0; break;
    case 11: { // waiting for the next cowboy
      st.cam = still(V(0.1, 1.45, 2.2), V(0, 1.1, -4.0), 46);
      const z = -8.0 + 2.2 * smooth((f - 930) / 40);
      st.actors.push({ id: 'cowboy', o: COWBOY, view: 'front', x: 0.62, y: 0, z, op: { mode: f < 965 ? 'stroll' : 'stand', phase: f / 24, seed: 12, blink: blinkAt(f, 6), expr: 'smile', facing: 0, look: 0, hands: hip } });
      st.focus = st.cam.pos.distanceTo(V(0, 1, DZ)); st.cInf = 2; st.flash = f < 930 ? 0.4 * (1 - (f - 926) / 4) : 0; break;
    }
  }
  return st;
}
