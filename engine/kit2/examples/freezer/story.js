// Dana vs. the Freezer Aisle — shot plan (30 fps). Freezer aisle at x 0, home at x 100.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
import { HERO } from './freezerset.js';
export const TOTAL = 965;
const DANA = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
const H = 100, T = 0.77, SEATZ = -0.62, SEAT = 0.51;
export const DX = 0.05, DZ = -1.6;
export const SHOTS = [
  { id: 1, a: 0, b: 103 }, { id: 2, a: 104, b: 188 }, { id: 3, a: 189, b: 283 }, { id: 4, a: 284, b: 421 }, { id: 5, a: 422, b: 477 },
  { id: 6, a: 478, b: 530 }, { id: 7, a: 531, b: 855 }, { id: 8, a: 856, b: 964, set: 'home' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'aisle', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, choc: { p: HERO }, prot: null, fog: {}, haze: 0 };
  const dana = (op, x = DX, z = DZ) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 3, blink: blinkAt(f, 1), ...op } });
  const cam = (a, b, p0, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p0.clone(), look: l.clone(), fov }], f, 0); // static: shelves shimmer under any push
  const held = (hy = 1.12) => { st.choc = { p: [DX + 0.2, hy - 0.06, DZ + 0.1] }; return handAt(0.2, hy); };
  switch (s.id) {
    case 1: // the freezer aisle knows it
      st.cam = cam(0, 103, V(0.0, 1.5, 2.1), V(0.1, 1.15, -2.4), 52);
      dana({ expr: f < 60 ? 'smile' : 'nervous', facing: 0.3, look: f < 60 ? 0.2 : 0.7, hands: [handAt(-0.12, 0.85), handAt(0.12, 0.85)] }, -0.45, -1.4);
      st.focus = st.cam.pos.distanceTo(V(-0.2, 1.2, -1.6)); st.cInf = 3; break;
    case 2: // the pint stares at her
      st.cam = cam(104, 188, V(HERO[0] - 0.1, 1.42, -1.0), V(HERO[0], 1.36, HERO[2]), 42);
      st.focus = st.cam.pos.distanceTo(V(...HERO)); st.cInf = 6; st.flash = f < 109 ? 0.6 * (1 - (f - 104) / 5) : 0; break;
    case 3: case 4: { // she holds it: 380 cal per serving; three servings
      st.cam = s.id === 3 ? cam(189, 283, V(0.15, 1.45, 1.4), V(0.08, 1.12, -1.8), 48) : cam(284, 421, V(-0.35, 1.45, 1.35), V(0.1, 1.12, -1.8), 48);
      const lift = s.id === 3 ? smooth((f - 192) / 12) : 1;
      dana({ expr: s.id === 3 ? (f > 225 ? 'shock' : 'smile') : f > 350 ? 'nervous' : 'stern', facing: 0.2, look: 0.5, hands: [handAt(-0.12, 0.85), held(0.95 + 0.17 * lift)] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = 4; st.kick = s.id === 3 ? jolt(f, 226, 5) : 0; break;
    }
    case 5: // the freezer door fogs up
      st.cam = cam(422, 477, V(HERO[0] - 0.2, 1.3, -0.4), V(HERO[0], 1.2, -2.6), 46);
      st.fog = { 3: smooth((f - 440) / 26), 4: smooth((f - 432) / 24), 5: smooth((f - 446) / 26) };
      st.focus = st.cam.pos.distanceTo(V(HERO[0], 1.2, -2.45)); st.cInf = 4; break;
    case 6: // so does her judgment
      st.cam = cam(478, 530, V(0.15, 1.45, 1.4), V(0.08, 1.12, -1.8), 48);
      st.fog = { 3: 1, 4: 1, 5: 1 }; st.haze = smooth((f - 482) / 14);
      dana({ expr: 'dazed', facing: 0, look: 0, headTilt: 5 * Math.sin(f * 0.15), hands: [handAt(-0.12, 0.85), held(1.07)] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = 5; break;
    case 7: // the phone
      st.cam = cam(531, 855, V(0.05, 1.5, 1.35), V(0.05, 1.15, -1.8), 48);
      st.fog = { 3: 0.4, 4: 0.4, 5: 0.4 };
      dana({ prop: 'phone', expr: f > 800 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = f < 544 ? 4 : 4 + 12 * smooth((f - 544) / 12);
      st.flash = f < 537 ? 1 - (f - 531) / 6 : 0; if (f > 843) st.cInf = 16 - 12 * smooth((f - 843) / 10); break;
    case 8: { // eats the whole pint, on purpose
      st.cam = cam(856, 964, V(H + 0.2, 1.45, 2.4), V(H + 0.05, 1.0, -0.5), 46);
      st.choc = null; st.prot = { p: [H + 0.16, T, -0.05] };
      const bites = [868, 892, 916], k = biteK(f, bites, 6, 6, 7);
      dana({ prop: 'spoonv', expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', facing: 0, look: 0.1, hands: [handAt(-0.12, 0.8), handAt(0.06 - 0.03 * k, 0.88 + 0.19 * k)], overHead: k > 0.05, mode: 'sit', seat: SEAT }, H, SEATZ);
      st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.5)); st.cInf = 4; st.flash = f < 862 ? 0.6 * (1 - (f - 856) / 6) : 0; break;
    }
  }
  return st;
}
