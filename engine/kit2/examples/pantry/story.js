// The Pantry Layoff — shot plan (30 fps), day home set.
import { clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
import { HINGE, TUB, LBOX } from './world.js';
export const TOTAL = 990;
const ROSA = { jacket: '#e07a9a', pants: '#3b3f52', boots: '#5a3b2a', hat: 'pony', hair: '#3a2418', skin: '#e0b088', collar: '#fff1d6' };
export const SHOTS = [
  { id: 1, a: 0, b: 78 }, { id: 2, a: 79, b: 165 }, { id: 3, a: 166, b: 270 }, { id: 4, a: 271, b: 347 },
  { id: 5, a: 348, b: 755 }, { id: 6, a: 756, b: 831 }, { id: 7, a: 832, b: 906 }, { id: 8, a: 907, b: 989 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const RX = 1.85, RZ = -2.25, OPEN = 1.55;
const handle = (th) => [HINGE[0] - 1.32 * Math.cos(th) + 0.06 * Math.sin(th), HINGE[1] + 1.32 * Math.sin(th) + 0.06 * Math.cos(th)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, door: OPEN, roomy: false, plate: null, layoff: false };
  const rosa = (op, x = RX, z = RZ) => st.actors.push({ id: 'rosa', o: ROSA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 6, blink: blinkAt(f, 2), ...op } });
  const seated = (op) => st.actors.push({ id: 'rosa', o: ROSA, view: 'front', x: 0, y: 0, z: -0.62, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 6, blink: blinkAt(f, 2), ...op } });
  const cam = (a, b, p0, p1, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone().add(V(0, 0.005, 0)), fov }], f, 0);
  const pantryCam = (a, b) => cam(a, b, V(2.3, 1.55, 1.75), V(2.3, 1.54, 1.6), V(2.35, 1.05, -3.0), 46);
  switch (s.id) {
    case 1: { // appetite got smaller: one bite and done
      st.cam = cam(0, 78, V(0.1, 1.45, 2.2), V(0.1, 1.44, 2.0), V(0, 1.0, -0.6), 44);
      st.plate = 'tiny'; const B = [8], k = biteK(f, B, 6, 5, 7);
      seated({ prop: 'fork', overHead: k > 0.05, hands: [null, handAt(0.2 - 0.18 * k, 0.8 + 0.16 * k)], expr: chewing(f, B) ? 'smile_closed' : f > 45 ? 'relief' : 'smile', look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = 4; break;
    }
    case 2: { // pantry did not get the memo
      st.cam = pantryCam(79, 165);
      const th = OPEN * smooth((f - 86) / 20); st.door = th;
      const [hx] = handle(th), on = f < 100;
      rosa({ expr: f < 112 ? 'neutral' : 'shock', facing: 0.6, look: 0.7, hands: [null, on ? handAt(hx - RX, 0.95) : null] });
      st.focus = st.cam.pos.distanceTo(V(2.6, 1.0, -3.0)); st.cInf = 3; st.kick = jolt(f, 112, 5); break;
    }
    case 3: // family-size chips / cookies
      st.cam = cam(166, 270, V(2.8, 1.2, -0.45), V(2.8, 1.2, -0.52), V(2.8, 1.05, -3.2), 48);
      st.focus = st.cam.pos.distanceTo(V(2.8, 1.0, -3.2)); st.cInf = 4; break;
    case 4: // a party tub
      st.cam = cam(271, 347, V(2.8, 0.55, -1.15), V(2.8, 0.55, -1.22), V(TUB[0], 0.4, TUB[2]), 36);
      st.focus = st.cam.pos.distanceTo(V(TUB[0], 0.3, TUB[2])); st.cInf = 5; st.kick = jolt(f, 300, 5); break;
    case 5: // the phone
      st.cam = cam(348, 755, V(0.05, 1.45, 2.3), V(0.05, 1.44, 1.95), V(0, 1.0, -0.6), 45);
      seated({ prop: 'phone', expr: f > 700 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = f < 360 ? 4 : 4 + 12 * smooth((f - 360) / 12);
      st.flash = f < 354 ? 1 - (f - 348) / 6 : 0; if (f > 742) st.cInf = 16 - 12 * smooth((f - 742) / 10); break;
    case 6: { // small portions, big protein
      st.cam = cam(756, 831, V(0.1, 1.45, 2.05), V(0.1, 1.44, 1.85), V(0, 1.0, -0.5), 44);
      st.plate = 'protein'; const B = [764, 794], k = biteK(f, B, 6, 5, 7);
      seated({ prop: 'spoon', overHead: k > 0.05, hands: [null, handAt(0.2 - 0.18 * k, 0.8 + 0.16 * k)], expr: chewing(f, B) ? 'smile_closed' : 'grin', look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 5; st.flash = f < 762 ? 1 - (f - 756) / 6 : 0; break;
    }
    case 7: // the pantry finally has room
      st.cam = pantryCam(832, 906); st.roomy = true;
      rosa({ expr: 'grin', facing: 0.5, look: 0.6, hands: [handAt(-0.15, 0.95), handAt(0.15, 0.95)] });
      st.focus = st.cam.pos.distanceTo(V(2.6, 1.0, -3.0)); st.cInf = 3; st.flash = f < 838 ? 1 - (f - 832) / 6 : 0; break;
    case 8: // the chips call it a layoff
      st.cam = cam(907, 989, V(LBOX[0], 1.5, -0.85), V(LBOX[0], 1.5, -0.92), V(LBOX[0], 1.12, LBOX[2]), 44);
      st.roomy = true; st.layoff = true;
      st.focus = st.cam.pos.distanceTo(V(LBOX[0], 1.1, LBOX[2])); st.cInf = 5; st.flash = f < 913 ? 1 - (f - 907) / 6 : 0; break;
  }
  return st;
}
