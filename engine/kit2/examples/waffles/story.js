// Dana vs. the Toaster — shot plan (30 fps). Night kitchen; Dana at the counter, toaster at her left.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
import { TOASTER } from './world.js';
export const TOTAL = 912;
const DANA = { jacket: '#2a9d8f', pants: '#5a6ab0', boots: '#f4f1ea', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', buttons: true };
const ROOMIE = { jacket: '#6a8f3a', pants: '#3b3f5a', boots: '#e8483f', hat: 'hair', hair: '#2a1a14', skin: '#a8714f', collar: '#4a5f2a', build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 112 }, { id: 2, a: 113, b: 246 }, { id: 3, a: 247, b: 290 }, { id: 4, a: 291, b: 332 }, { id: 5, a: 333, b: 387 },
  { id: 6, a: 388, b: 690 }, { id: 7, a: 691, b: 783 }, { id: 8, a: 784, b: 826 }, { id: 9, a: 827, b: 911 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const PX = -2.0, PZ = -2.45;
export const BITES3 = [255, 272], BITES4 = [297, 314], BITES7 = [744, 762];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'night', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, pop: 0, kod: s.id >= 7 };
  const OP = { mode: 'stand', seed: 3, facing: 0 };
  const dana = (op, x = PX) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x, y: 0, z: PZ, op: { ...OP, blink: blinkAt(f, 1), ...op } });
  const bite = (bites, prop) => { const k = biteK(f, bites, 6, 5, 6); const o = { ...OP, prop, propAng: EAT_ANG };
    return { prop, propAng: EAT_ANG, overHead: true, hands: [handAt(-0.14, 0.86), biteHand(DANA, o, k, [0.2, 1.0], prop, EAT_ANG)], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin' }; };
  const cc = (z0, z1, fov = 48, x = -1.9) => (s.id === 7 ? camKeys([{ f: s.a, pos: V(x, 1.55, z0), look: V(x, 1.05, -2.8), fov }, { f: s.b, pos: V(x, 1.55, z0), look: V(x, 1.05, -2.8), fov }], f, 0) : camKeys([{ f: s.a, pos: V(x, 1.55, z0), look: V(x, 1.05, -2.8), fov }, { f: s.b, pos: V(x, 1.54, z1), look: V(x, 1.06, -2.8), fov: fov - 1 }], f, 0));
  const pf = () => st.cam.pos.distanceTo(V(PX, 1.2, PZ));
  switch (s.id) {
    case 1: // cutting; 10 PM; waffle o'clock
      st.cam = cc(1.4, 1.2);
      dana({ expr: f < 60 ? 'smile' : 'grin', facing: 0.5, look: 0.6, hands: [handAt(-0.14, 0.86), handAt(0.14, 0.86)] });
      st.pop = 0; st.focus = pf(); st.cInf = 3; break;
    case 2: { // toaster pops two Eggos; 180 cal, 4 g protein
      st.cam = cc(1.05, 0.9, 48, -1.8);
      st.pop = f < 118 ? 0 : Math.min(1, smooth((f - 118) / 4) * 1.15);
      const grab = smooth((f - 140) / 12);
      dana({ prop: f > 146 ? 'waffle' : null, expr: f > 205 ? 'nervous' : 'grin', facing: 0.3, look: 0.5, overHead: true, hands: [handAt(-0.14, 0.86), handAt(0.2 + 0.24 * (1 - grab), 1.08 - 0.08 * grab)] });
      if (f > 146) st.pop = 0.35;
      st.focus = pf(); st.cInf = 4; st.flash = f < 118 ? 0 : f < 123 ? 0.2 * (1 - (f - 118) / 5) : 0; st.kick = jolt(f, 118, 5); break;
    }
    case 3: st.cam = cc(1.0, 0.88, 48, -1.95); dana(bite(BITES3, 'waffle')); st.focus = pf(); st.cInf = 4; break;
    case 4: st.cam = cc(1.15, 1.0, 48, -1.95); dana(bite(BITES4, 'waffle')); st.focus = pf(); st.cInf = 4; break;
    case 5: // hungry again anyway
      st.cam = cc(1.2, 1.05, 48, -1.95);
      dana({ expr: 'pained', facing: 0, look: 0.2, hands: [handAt(-0.1, 0.92), handAt(0.1, 0.92)] });
      st.focus = pf(); st.cInf = 4; st.kick = jolt(f, 348, 6); break;
    case 6: // phone
      st.cam = cc(1.55, 1.2, 48, -1.95);
      dana({ prop: 'phone', expr: f > 640 ? 'grin' : 'smile', look: 0.1 });
      st.focus = pf(); st.cInf = f < 402 ? 4 : 4 + 12 * smooth((f - 402) / 12); st.flash = f < 394 ? 1 - (f - 388) / 6 : 0;
      if (f > 678) st.cInf = 16 - 12 * smooth((f - 678) / 10); break;
    case 7: { // same toaster; Kodiak waffles; four times the protein
      st.cam = cc(1.05, 0.9, 48, -1.8);
      st.pop = f < 698 ? 0 : Math.min(1, smooth((f - 698) / 4) * 1.15);
      if (f < 734) { const grab = smooth((f - 716) / 12); dana({ prop: f > 722 ? 'kwaffle' : null, expr: 'grin', facing: 0.3, look: 0.5, overHead: true, hands: [handAt(-0.14, 0.86), handAt(0.2 + 0.24 * (1 - grab), 1.08 - 0.08 * grab)] }); if (f > 722) st.pop = 0.35; }
      else { st.pop = 0.35; dana(bite(BITES7, 'kwaffle')); }
      st.focus = pf(); st.cInf = 4; st.flash = f < 696 ? 0.5 * (1 - (f - 691) / 5) : 0; break;
    }
    case 8: // Dana is full
      st.cam = cc(1.2, 1.05, 48, -1.95); st.pop = 0.35;
      { const pat = Math.sin(f * 0.5) * 0.03; dana({ expr: 'relief', facing: 0, look: 0, hands: [handAt(-0.1, 0.95 + pat), handAt(0.12, 0.92 - pat)] }); }
      st.focus = pf(); st.cInf = 4; break;
    case 9: { // her roommate is not; he found the Eggos
      st.eggoBack = true; st.pop = 0.35;
      st.cam = camKeys([{ f: 827, pos: V(-1.7, 1.5, 1.3), look: V(-1.7, 1.05, -2.6), fov: 50 }, { f: 911, pos: V(-1.7, 1.5, 1.3), look: V(-1.7, 1.05, -2.6), fov: 50 }], f, 0);
      dana({ expr: f > 870 ? 'stern' : 'smile', facing: 0.6, look: 0.8, hands: [handAt(-0.12, 0.9), handAt(0.12, 0.9)] }, -2.2);
      const bites = [858, 878, 896], k = biteK(f, bites, 5, 4, 5), o = { mode: 'stand', seed: 8, facing: -0.3, prop: 'waffle', propAng: EAT_ANG };
      const in_ = smooth((f - 827) / 16);
      st.actors.push({ id: 'roomie', o: ROOMIE, view: 'front', x: -1.25 + 0.4 * (1 - in_), y: 0, z: -2.2, op: { ...o, blink: blinkAt(f, 4), overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', look: -0.4,
        hands: [handAt(-0.16, 0.95), biteHand(ROOMIE, o, k, [0.2, 1.0], 'waffle', EAT_ANG)] } });
      st.focus = st.cam.pos.distanceTo(V(-1.2, 1.2, -2.35)); st.cInf = 4; st.flash = f < 832 ? 0.4 * (1 - (f - 827) / 5) : 0; break;
    }
  }
  return st;
}
