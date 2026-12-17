// The Case of the Tired Client — shot plan (30 fps). Iron / low iron. Noir-detective format (Liz as V. Lane, P.I., new):
// the client walks in tired → Tamsin (new) has low iron → the evidence: her fancy granola (0.36 mg iron) → the detective asks
// Nibz, the Fitnibz chat: "Cereal with more iron?" → Total Whole Grain, 18 mg a serving → case closed → her fee: one box
// → twist: a detective gets tired too (she hugs the box, yawns, the lamp clicks off).
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, mouthAt, lerp } from './kit.js';
import { TOP } from './world.js';
export const TOTAL = 832;
export const VERA = { jacket: '#b8a07a', pants: '#3b3f52', boots: '#2a1d14', hat: 'fedora', hatCol: '#3b3346', hair: '#2a1a12', skin: '#8a5a3c', collar: '#f4f1ea', lapel: true, tie: '#a33a3a', belt: '#6a5038' };
export const TAMSIN = { jacket: '#c39be0', pants: '#4a4a5e', boots: '#f4f1ea', hat: 'pony', hair: '#d9a05a', skin: '#f1c9a5', collar: '#fff1d6', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 76 }, { id: 2, a: 77, b: 203 }, { id: 3, a: 204, b: 301 }, { id: 4, a: 302, b: 383 }, { id: 5, a: 384, b: 462 },
  { id: 6, a: 463, b: 668 }, { id: 7, a: 669, b: 705 }, { id: 8, a: 706, b: 769 }, { id: 9, a: 770, b: 831 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const VX = 0.3, VZ = -1.8, TX = -0.75, TZ = -0.45;
const BAG_DESK = [-0.5, TOP, -0.69], BOX_DESK = [-0.18, TOP, -0.7];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'office', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, door: 0, lamp: true, bag: f >= 384 ? [-0.55, TOP, -1.25] : f >= 270 ? BAG_DESK : null, cbox: null };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.42, op: { mode: 'stand', seed: id.length * 11 + 5, blink: blinkAt(f, id.length + 5), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const vera = (op = {}) => put('vera', VERA, VX, VZ, { expr: 'stern', facing: 0, look: 0, hands: rest, ...op });
  const tam = (op = {}, x = TX, z = TZ) => put('tamsin', TAMSIN, x, z, { expr: 'stern', facing: 0.3, look: 0.4, hands: rest, ...op });
  const yawnHand = (op) => { const m = mouthAt(TAMSIN, { mode: 'stand', seed: 82, ...op }); return handAt(m.dx - 0.03, m.dy - 0.02); };
  switch (s.id) {
    case 1: { // The client walked in tired. (door opens, Tamsin shuffles in to the desk)
      st.cam = still(V(0.1, 1.7, 3.6), V(0.1, 1.69, 3.4), V(-0.5, 1.1, -1.2), 58);
      st.door = smooth((f - 4) / 18) * (1 - smooth((f - 60) / 14));
      const w = smooth((f - 18) / 50), x = lerp(-2.05, TX, w), z = lerp(-0.4, TZ, w);
      vera({ expr: 'stern', facing: -0.3, look: -0.5 });
      if (f >= 16) tam({ mode: w > 0.02 && w < 0.98 ? 'stroll' : 'stand', phase: f / 11, facing: 0.5, look: 0.5 }, x, z);
      st.focus = st.cam.pos.distanceTo(V(-0.4, 1.1, -0.8)); st.cInf = 1.2; break;
    }
    case 2: { // Tamsin has low iron, and she's tired of being tired. (a big yawn behind her hand)
      st.cam = still(V(TX + 0.1, 1.45, 2.0), V(TX + 0.1, 1.44, 1.85), V(TX + 0.05, 1.22, TZ), 46);
      const yawn = f >= 140 && f < 176, op = { facing: 0.1, look: 0.1 };
      tam({ ...op, expr: yawn ? 'shock' : 'stern', headTilt: yawn ? -6 : 0, hands: yawn ? [yawnHand(op), rest[1]] : rest });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.3, TZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 3: { // She brought the evidence: her fancy granola. (holds it up, sets it on the desk's front edge)
      st.cam = still(V(-0.3, 1.55, 2.8), V(-0.3, 1.54, 2.65), V(-0.3, 1.1, -0.9), 52);
      const down = smooth((f - 252) / 16), hy = lerp(1.12, TOP + 0.1, down), hx = lerp(0.24, 0.25, down);
      tam({ expr: 'neutral', facing: 0.3, look: 0.5, hands: [rest[0], f < 270 ? handAt(hx, hy) : rest[1]] });
      if (f < 270) st.bag = [TX + hx, hy - 0.1, lerp(TZ + 0.06, BAG_DESK[2], down)];
      vera({ expr: f > 262 ? 'stern' : 'neutral', facing: -0.3, look: -0.5 });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.1, -0.9)); st.cInf = 1.8; st.flash = fin(); break;
    }
    case 4: { // Less than half a milligram of iron. (Vera holds the bag up and reads the label through a magnifier)
      st.cam = still(V(VX - 0.1, 1.55, 1.2), V(VX - 0.1, 1.54, 1.05), V(VX - 0.1, 1.3, VZ), 46);
      const hb = handAt(-0.16, 1.12); vera({ prop: 'magnifier', expr: f > 340 ? 'stern' : 'neutral', facing: 0, look: -0.2, hands: [hb, handAt(-0.01, 1.1)] });
      st.bag = [VX - 0.16, 1.12 - 0.1, VZ + 0.12];
      st.focus = st.cam.pos.distanceTo(V(VX, 1.3, VZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 5: { // I asked Nibz, the Fitnibz chat. (bag back on the desk)
      st.cam = still(V(VX - 0.35, 1.5, 1.5), V(VX - 0.35, 1.49, 1.35), V(VX - 0.15, 1.25, VZ), 46);
      vera({ prop: 'phone', expr: 'neutral', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(VX, 1.2, VZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 6: { // phone: Nibz chat → "Cereal with more iron?" → Total Whole Grain, 18mg iron
      st.cam = still(V(VX - 0.35, 1.48, 1.35), V(VX - 0.35, 1.47, 1.2), V(VX - 0.15, 1.25, VZ), 46);
      vera({ prop: 'phone', expr: f > 600 ? 'smile' : 'neutral', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(VX, 1.2, VZ)); st.flash = fin(0.4);
      st.cInf = f < 468 ? 2 : 2 + 12 * smooth((f - 468) / 12) * (1 - smooth((f - 646) / 12)); break;
    }
    case 7: { // Case closed. (slaps the case file on the desk)
      st.cam = still(V(VX - 0.1, 1.6, 1.7), V(VX - 0.1, 1.59, 1.6), V(VX - 0.12, 1.05, -1.4), 48);
      const k = smooth((f - 670) / 5);
      vera({ expr: f > 677 ? 'smile' : 'stern', facing: 0, look: 0, hands: [[lerp(rest[0][0], handAt(-0.16, 0.83)[0], k), lerp(handAt(-0.2, 1.2)[1], handAt(-0.16, 0.83)[1], k)], rest[1]] });
      st.kick = jolt(f, 676, 5); st.focus = st.cam.pos.distanceTo(V(VX, 1.0, -1.3)); st.cInf = 2; st.flash = fin(); break;
    }
    case 8: { // My fee? One box. (Tamsin sets a box of Total on the desk)
      st.cam = still(V(-0.2, 1.55, 2.5), V(-0.2, 1.54, 2.35), V(-0.22, 1.1, -0.95), 52);
      const down = smooth((f - 740) / 14), hy = lerp(1.1, TOP + 0.12, down);
      tam({ expr: 'smile', facing: 0.3, look: 0.5, hands: [rest[0], f < 756 ? handAt(0.3, hy) : rest[1]] });
      st.cbox = f < 756 ? [TX + 0.3, hy - 0.12, lerp(TZ + 0.06, BOX_DESK[2], down)] : [TX + 0.3, TOP, BOX_DESK[2]];
      vera({ expr: f > 744 ? 'grin' : 'neutral', facing: -0.3, look: -0.5 });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.1, -0.9)); st.cInf = 1.8; st.flash = fin(); break;
    }
    case 9: { // A detective gets tired too. (hugs the box, yawns; the lamp clicks off)
      st.cam = still(V(VX, 1.5, 1.6), V(VX, 1.49, 1.45), V(VX, 1.22, VZ), 46);
      const yawn = f >= 792 && f < 812;
      vera({ expr: yawn ? 'shock' : f > 812 ? 'stern' : 'smile', facing: 0, look: 0, headTilt: f > 800 ? -5 : 0, hands: [handAt(-0.25, 1.15), rest[1]], overHead: true });
      st.cbox = [VX - 0.25, 1.15 - 0.12, VZ - 0.03];
      st.lamp = f < 818; st.tint = 0;
      st.focus = st.cam.pos.distanceTo(V(VX, 1.2, VZ)); st.cInf = 2; st.flash = fin(); break;
    }
  }
  return st;
}
