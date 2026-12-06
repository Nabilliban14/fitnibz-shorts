// Healthy-ish — shot plan (30 fps), day home set.
import { clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
import { BH, BD } from './world.js';
export const TOTAL = 1060;
const MAYA = { jacket: '#c39be0', pants: '#5a4a7a', boots: '#f4f1ea', hat: 'pony', hair: '#1f140f', skin: '#d9a37a', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 112 }, { id: 2, a: 113, b: 180 }, { id: 3, a: 181, b: 232 }, { id: 4, a: 233, b: 421 },
  { id: 5, a: 422, b: 835 }, { id: 6, a: 836, b: 887 }, { id: 7, a: 888, b: 1059 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = -1.6, MZ = -2.4, BX = MX + 0.45, BZ = -2.97, CT = 0.93;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, box: [BX, CT, BZ, 0], bowl: 0 };
  const maya = (op, x = MX, z = MZ) => st.actors.push({ id: 'maya', o: MAYA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 4, blink: blinkAt(f, 3), ...op } });
  const two = (a, b, p0, p1, l, fov = 44) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone().add(V(0, 0.01, 0)), fov: fov - 1 }], f, 0);
  const held = (dx, dy, rot) => { st.box = [MX + dx, dy - BH / 2, MZ + 0.12, rot]; return handAt(dx, dy); };
  switch (s.id) {
    case 1:
      st.cam = two(0, 112, V(-1.3, 1.5, 0.6), V(-1.3, 1.5, 0.6), V(-1.35, 1.05, -2.6), 47);
      maya({ expr: f < 80 ? 'smile' : 'grin', facing: 0.4, look: 0.5, headTilt: 2 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = 3; break;
    case 2:
      st.cam = two(113, 180, V(-1.4, 1.45, 0.1), V(-1.4, 1.44, -0.1), V(-1.4, 1.12, -2.7), 40);
      maya({ expr: 'smile', facing: 0.6, look: 0.8 });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.08, BZ)); st.cInf = 4; break;
    case 3: { // reach, lift, flip
      st.cam = two(181, 232, V(-1.4, 1.45, 0.05), V(-1.4, 1.44, -0.05), V(-1.4, 1.12, -2.7), 40);
      const r = smooth((f - 182) / 12), l = smooth((f - 196) / 12), flip = smooth((f - 206) / 18);
      let h;
      if (f < 196) h = handAt(0.2 + 0.25 * r, 0.82 + 0.28 * r);
      else { const dx = 0.45 - 0.17 * l, dy = 1.1 + 0.15 * l; st.box = [MX + dx, CT + (dy - BH / 2 - CT) * l, BZ + (MZ + 0.12 - BZ) * l, Math.PI * flip]; h = handAt(dx, dy); }
      if (f >= 196 && l >= 1) h = held(0.28, 1.25, Math.PI * flip);
      maya({ expr: f < 214 ? 'neutral' : 'onebrow', facing: 0.5, look: 0.6, hands: [null, h] });
      st.focus = st.cam.pos.distanceTo(V(MX + 0.3, 1.1, MZ)); st.cInf = 4; break;
    }
    case 4: // reading the back
      st.cam = two(233, 421, V(-1.48, 1.45, -0.45), V(-1.48, 1.44, -0.55), V(-1.47, 1.32, -2.3), 42);
      maya({ expr: f < 330 ? 'onebrow' : f < 379 ? 'nervous' : 'shock', facing: 0.5, look: 0.6, hands: [null, held(0.28, 1.25, Math.PI)] });
      st.focus = st.cam.pos.distanceTo(V(MX + 0.28, 1.05, MZ + 0.1)); st.cInf = 6; st.kick = jolt(f, 381, 5); break;
    case 5: // phone at the table
      st.cam = two(422, 835, V(0.05, 1.45, 2.3), V(0.05, 1.44, 1.95), V(0, 1.0, -0.6), 45);
      st.actors.push({ id: 'maya', o: MAYA, view: 'front', x: 0, y: 0, z: -0.62, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 4, blink: blinkAt(f, 3), prop: 'phone', expr: f > 790 ? 'grin' : 'smile', facing: 0, look: 0.1 } });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = f < 434 ? 4 : 4 + 12 * smooth((f - 434) / 12);
      st.flash = f < 428 ? 1 - (f - 422) / 6 : 0; if (f > 822) st.cInf = 16 - 12 * smooth((f - 822) / 10); break;
    case 6: { // builds her bowl: spoon dips into the bowl at 846 and 866
      st.cam = two(836, 887, V(0.1, 1.45, 1.95), V(0.1, 1.45, 1.95), V(0, 1.0, -0.5), 45);
      const k = biteK(f, [838, 858], 6, 4, 7);
      st.bowl = f < 846 ? 1 : f < 866 ? 2 : 3;
      st.actors.push({ id: 'maya', o: MAYA, view: 'front', x: 0, y: 0, z: -0.62, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 4, blink: blinkAt(f, 3), prop: 'spoon', hands: [null, handAt(0.28 - 0.26 * k, 0.86 + 0.06 * k)], expr: 'grin', facing: 0, look: 0.2 } });
      st.focus = st.cam.pos.distanceTo(V(0, 0.95, -0.4)); st.cInf = 5; st.flash = f < 842 ? 1 - (f - 836) / 6 : 0; break;
    }
    case 7: // the box looks at its own label
      st.cam = two(888, 1059, V(BX + 0.04, 1.12, -1.98), V(BX + 0.04, 1.11, -2.06), V(BX + 0.04, 1.02, BZ), 44);
      st.focus = st.cam.pos.distanceTo(V(BX, 1.08, BZ)); st.cInf = 6; st.flash = f < 894 ? 1 - (f - 888) / 6 : 0; st.kick = jolt(f, 1022, 5); break;
  }
  return st;
}
