// Andre's Roommate Stress-Bakes — shot plan (30 fps). Cutting. Night kitchen; Andre (new lead) left, roommate right, brownie tray between.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
export const TOTAL = 1000;
const ANDRE = { jacket: '#56a85e', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#1a1a1a', skin: '#7a4a2f', collar: '#ffffff', moustache: '#1a1a1a' };
const ROOMIE = { jacket: '#c39be0', pants: '#3b3f5a', boots: '#f2c14e', hat: 'pony', hair: '#d9a05a', skin: '#f1c9a5', collar: '#ffffff', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 97 }, { id: 2, a: 98, b: 145 }, { id: 3, a: 146, b: 190 }, { id: 4, a: 191, b: 250 }, { id: 5, a: 251, b: 366 },
  { id: 6, a: 367, b: 420 }, { id: 7, a: 421, b: 455 }, { id: 8, a: 456, b: 520 }, { id: 9, a: 521, b: 840 }, { id: 10, a: 841, b: 888 },
  { id: 11, a: 889, b: 945 }, { id: 12, a: 946, b: 999 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const AX = -2.1, AZ = -2.4, RX = -1.05, RZ = -2.6;
export const B6 = [378, 398], B7 = [428], B8 = [470, 492], B10 = [846, 866];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'night', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, f, eaten: 0, steam: false, bowl: null };
  const andre = (op, x = AX) => st.actors.push({ id: 'andre', o: ANDRE, view: 'front', x, y: 0, z: AZ, op: { mode: 'stand', seed: 5, blink: blinkAt(f, 2), ...op } });
  const roomie = (op, x = RX) => st.actors.push({ id: 'roomie', o: ROOMIE, view: 'front', x, y: 0, z: RZ, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 4), ...op } });
  const stir = (x = RX, fast = 1) => { st.bowl = [x - 0.2, 0.93, RZ + 0.12]; const a = f * 0.45 * fast; return { prop: 'spoonv', propAng: Math.PI, hands: [handAt(-0.2, 0.98), handAt(-0.2 + 0.04 * Math.cos(a), 1.17 + 0.015 * Math.sin(a))] }; };
  const bite = (bites, prop) => { const k = biteK(f, bites, 6, 5, 6), o = { mode: 'stand', seed: 5, prop, propAng: EAT_ANG };
    return { prop, propAng: EAT_ANG, overHead: true, hands: [handAt(-0.14, 0.86), biteHand(ANDRE, o, k, [0.2, 1.0], prop, EAT_ANG)], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin' }; };
  const cam = (x, z0, z1, fov = 48, lx = x) => camKeys([{ f: s.a, pos: V(x, 1.55, z0), look: V(lx, 1.08, -2.8), fov }, { f: s.b, pos: V(x, 1.54, z1), look: V(lx, 1.09, -2.8), fov: fov - 1 }], f, 0);
  const cut = (n = 5, a = 0.4) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  const both = () => st.cam.pos.distanceTo(V(-1.6, 1.2, -2.5));
  switch (s.id) {
    case 1: // Andre is cutting; roommate stress-bakes
      st.cam = cam(-1.58, 1.6, 1.4);
      andre({ expr: 'smile', facing: 0.3, look: 0.4, hands: [handAt(-0.12, 0.86), handAt(0.12, 0.86)] });
      roomie({ ...stir(), expr: f > 45 ? 'nervous' : 'neutral', facing: -0.2, look: -0.2, headTilt: 3 * Math.sin(f * 0.3) });
      st.focus = both(); st.cInf = 3; break;
    case 2: // she has finals
      st.cam = cam(-1.45, 0.85, 0.75, 48, -1.15);
      roomie({ ...stir(RX, 2), expr: 'dazed', facing: 0, look: 0, headTilt: 4 * Math.sin(f * 0.4) });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.2, RZ)); st.cInf = 4; st.flash = cut(); break;
    case 3: // so there are brownies
      st.cam = camKeys([{ f: 146, pos: V(-1.55, 1.25, -2.1), look: V(-1.55, 0.97, -3.0), fov: 44 }, { f: 190, pos: V(-1.55, 1.22, -2.2), look: V(-1.55, 0.97, -3.0), fov: 43 }], f, 0);
      st.steam = true; st.focus = st.cam.pos.distanceTo(V(-1.55, 0.97, -3.0)); st.cInf = 6; st.flash = cut(5, 0.6); break;
    case 4: // every single night
      st.cam = cam(-1.58, 1.5, 1.4);
      andre({ expr: 'nervous', facing: 0.3, look: 0.4, hands: [handAt(-0.12, 0.86), handAt(0.12, 0.86)] });
      roomie({ ...stir(RX, 1.6), expr: 'dazed', facing: 0, look: 0 });
      st.focus = both(); st.cInf = 3; st.flash = (f - 191) % 15 < 3 ? 0.25 : 0; break;
    case 5: { // one brownie: 240 cal, 3 g protein (holds it up)
      st.cam = cam(-2.05, 1.1, 0.95); st.eaten = 1;
      const up = smooth((f - 256) / 10);
      andre({ prop: f > 256 ? 'brownie' : null, overHead: true, expr: f > 320 ? 'nervous' : 'grin', facing: 0.2, look: 0.3, hands: [handAt(-0.12, 0.86), handAt(0.42 - 0.2 * up, 0.98 + 0.35 * up)] });
      st.focus = st.cam.pos.distanceTo(V(AX, 1.2, AZ)); st.cInf = 4; st.flash = cut(); break;
    }
    case 6: st.cam = cam(-2.05, 1.0, 0.9); st.eaten = 1; andre(bite(B6, 'brownie')); st.focus = st.cam.pos.distanceTo(V(AX, 1.2, AZ)); st.cInf = 4; st.flash = cut(); break;
    case 7: st.cam = cam(-2.05, 0.95, 0.88); st.eaten = 2; andre({ ...bite(B7, 'brownie'), facing: 0.2 }); st.focus = st.cam.pos.distanceTo(V(AX, 1.2, AZ)); st.cInf = 4; st.flash = cut(); break;
    case 8: st.cam = cam(-1.8, 1.25, 1.1); st.eaten = 3; andre(bite(B8, 'brownie')); roomie({ ...stir(), expr: 'smile', facing: -0.5, look: -0.6 }); st.focus = st.cam.pos.distanceTo(V(AX, 1.2, AZ)); st.cInf = 3; st.flash = cut(); break;
    case 9: // phone
      st.cam = camKeys([{ f: 521, pos: V(-2.05, 1.55, 0.9), look: V(-2.05, 1.12, -2.8), fov: 48 }, { f: 840, pos: V(-2.05, 1.53, 0.65), look: V(-2.05, 1.13, -2.8), fov: 47 }], s.a, 0);
      st.eaten = 3;
      andre({ prop: 'phone', expr: f > 790 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(AX, 1.2, AZ)); st.cInf = f < 532 ? 4 : 4 + 12 * smooth((f - 532) / 12); st.flash = f < 527 ? 1 - (f - 521) / 6 : 0;
      if (f > 828) st.cInf = 16 - 12 * smooth((f - 828) / 10); break;
    case 10: st.cam = cam(-2.05, 1.0, 0.9); st.eaten = 3; andre(bite(B10, 'pbrown')); st.focus = st.cam.pos.distanceTo(V(AX, 1.2, AZ)); st.cInf = 4; st.flash = cut(); break;
    case 11: // roommate is not thrilled
      st.cam = cam(-1.58, 1.4, 1.3); st.eaten = 3;
      andre({ prop: 'pbrown', overHead: true, propAng: EAT_ANG, expr: 'grin', facing: 0.4, look: 0.5, hands: [handAt(-0.12, 0.86), handAt(0.2, 1.0)] });
      roomie({ expr: 'stern', facing: -0.6, look: -0.7, headTilt: f > 905 ? -6 : 0, hands: [handAt(-0.14, 0.9), handAt(0.14, 0.9)] });
      st.focus = both(); st.cInf = 3; st.flash = cut(); st.kick = jolt(f, 905, 5); break;
    case 12: // two more finals: back to stirring, faster
      st.cam = cam(-1.45, 0.85, 0.7, 48, -1.15); st.eaten = 3;
      roomie({ ...stir(RX, 2.6), expr: f > 965 ? 'dazed' : 'stern', facing: 0, look: 0, headTilt: 5 * Math.sin(f * 0.5) });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.2, RZ)); st.cInf = 4; st.flash = cut(); st.kick = jolt(f, 975, 5); break;
  }
  return st;
}
