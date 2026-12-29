// She Bakes When She's Nervous (Dec 30, Type B, iterates His Roommate Stress-Bakes) — 30 fps, N = 920.
// Night kitchen; Andre left, roommate in front of the oven, cookie tray on the counter between them.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
import { TRAY } from './world.js';
export const TOTAL = 920;
const ANDRE = { jacket: '#56a85e', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#1a1a1a', skin: '#7a4a2f', collar: '#ffffff', moustache: '#1a1a1a' };
const ROOMIE = { jacket: '#c39be0', pants: '#3b3f5a', boots: '#f2c14e', hat: 'pony', hair: '#d9a05a', skin: '#f1c9a5', collar: '#ffffff', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 109 }, { id: 2, a: 110, b: 237 }, { id: 3, a: 238, b: 303 }, { id: 4, a: 304, b: 319 }, { id: 5, a: 320, b: 334 },
  { id: 6, a: 335, b: 348 }, { id: 7, a: 349, b: 453 }, { id: 8, a: 454, b: 749 }, { id: 9, a: 750, b: 820 }, { id: 10, a: 821, b: 919 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const AX = -1.95, AZ = -2.4, RX = -0.72, RZ = -2.45;
export const B3 = [270], B4 = [305], B5 = [321], B6 = [336], B9 = [758, 780];
export function frameState(f) {
  const s = shotAt(f);
  const st = { wrapper: null, shot: s.id, set: 'night', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, f, eaten: 0, ovenOn: true, bowl: null, mitts: null, trayAt: null };
  const andre = (op, x = AX) => st.actors.push({ id: 'andre', o: ANDRE, view: 'front', x, y: 0, z: AZ, op: { mode: 'stand', seed: 5, blink: blinkAt(f, 2), ...op } });
  const roomie = (op, x = RX) => st.actors.push({ id: 'roomie', o: ROOMIE, view: 'front', x, y: 0, z: RZ, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 4), ...op } });
  // a world point seen through the camera, moved onto an actor's card plane (z = zc): where a hand must be drawn to touch it
  const onCard = (x, y, z, ax, zc) => { const C = st.cam.pos, k = (zc - C.z) / (z - C.z); return handAt(C.x + (x - C.x) * k - ax, C.y + (y - C.y) * k); };
  // the bowl rests ON the counter beside her (Dec 30 review: no floating bowl); left hand steadies the rim, right hand turns the spoon
  const BOWL = [RX - 0.36, 0.93, -2.92];
  const stir = (fast = 1, still = false) => { st.bowl = BOWL; const a = still ? 0.6 : f * 0.45 * fast; st.stirA = a;
    const rim = onCard(BOWL[0] - 0.12, BOWL[1] + 0.1, BOWL[2] + 0.02, RX, RZ), tip = onCard(BOWL[0] + 0.0696 * Math.cos(a), BOWL[1] + 0.2655, BOWL[2] - 0.0696 * Math.sin(a), RX, RZ);
    return still ? { prop: null } : { prop: null, hands: [rim, tip] }; };
  // tray carried in mitts: tray centre (RX+dx, y, RZ+0.1); hands at the tray ends, mitts over the hands, just in front of the card
  const carry = (dx, y) => { st.trayAt = [RX + dx, y, RZ + 0.1]; st.mitts = [[RX + dx - 0.25, y + 0.03, RZ + 0.14], [RX + dx + 0.25, y + 0.03, RZ + 0.14]]; return { prop: null, hands: [handAt(dx - 0.25, y + 0.03), handAt(dx + 0.25, y + 0.03)] }; };
  const bite = (bites, prop, rest = [0.2, 1.0]) => { const k = biteK(f, bites, 5, 5, 6), o = { mode: 'stand', seed: 5, prop, propAng: EAT_ANG };
    return { prop, propAng: EAT_ANG, overHead: true, hands: [handAt(-0.14, 0.86), biteHand(ANDRE, o, k, rest, prop, EAT_ANG)], expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin' }; };
  const cam = (x, z0, z1, fov = 48, lx = x, ly = 1.08) => camKeys([{ f: s.a, pos: V(x, 1.55, z0), look: V(lx, ly, -2.8), fov }, { f: s.b, pos: V(x, 1.54, z1), look: V(lx, ly + 0.01, -2.8), fov: fov - 1 }], f, 0);
  const cut = (n = 4, a = 0.22) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  const dist = (x, z) => st.cam.pos.distanceTo(V(x, 1.2, z));
  switch (s.id) {
    case 1: { // Andre is cutting, and his roommate bakes when she's nervous: tray out of the oven in mitts, set on the counter
      st.cam = cam(-1.25, 2.15, 1.95);
      andre({ expr: f > 60 ? 'smile' : 'neutral', facing: 0.3, look: 0.45, hands: [handAt(-0.12, 0.86), handAt(0.12, 0.86)] });
      // she holds the fresh tray up in mitts in front of the (lit) oven the whole shot, fidgeting; it is on the counter after the cut
      const lift = smooth(f / 20) * 0.08 + 0.012 * Math.sin(f * 0.5) * smooth((f - 40) / 10);
      roomie({ ...carry(0, 0.98 + lift), expr: f > 40 ? 'nervous' : 'neutral', facing: -0.2, look: -0.35, headTilt: 3 * Math.sin(f * 0.35) });
      st.focus = dist(-1.3, -2.5); st.cInf = 3; break;
    }
    case 2: { // one of her cookies: 170 cal, 2 g protein — Andre reaches into the tray and holds one up
      st.cam = cam(-1.75, 0.95, 0.85, 48, -1.75);
      // hand travels to the front-left cookie on the tray (its real projected spot), picks it up at 126, lifts it to show
      const grab = onCard(TRAY[0] - 0.165, TRAY[1] + 0.03, TRAY[2] + 0.1, AX, AZ), got = f >= 126;
      const go = smooth((f - 110) / 16), back = smooth((f - 128) / 14);
      const h0 = [0.2, 1.0], h1 = [0.22, 1.25], g0 = [(grab[0] - 300) * 0.00216, (975 - grab[1]) * 0.00216];
      const hx = got ? g0[0] + (h1[0] - g0[0]) * back : h0[0] + (g0[0] - h0[0]) * go, hy = got ? g0[1] + (h1[1] - g0[1]) * back : h0[1] + (g0[1] - h0[1]) * go;
      st.eaten = got ? 1 : 0;
      andre({ prop: got ? 'cookie' : null, overHead: true, expr: f > 200 ? 'grin' : 'smile', facing: 0.25, look: 0.35, hands: [handAt(-0.12, 0.86), handAt(hx, hy)] });
      st.focus = dist(AX, AZ); st.cInf = 4; st.flash = cut(); break;
    }
    case 3: st.cam = cam(-1.95, 0.85, 0.75); st.eaten = 1; andre({ ...bite(B3, 'cookie'), facing: 0.15 }); st.focus = dist(AX, AZ); st.cInf = 4; st.flash = cut(); break;
    case 4: st.cam = cam(-1.9, 0.8, 0.75); st.eaten = 2; andre({ ...bite(B4, 'cookie'), facing: 0.1 }); st.focus = dist(AX, AZ); st.cInf = 4; st.flash = cut(3, 0.2); break;
    case 5: st.cam = cam(-2.0, 0.78, 0.72); st.eaten = 3; andre({ ...bite(B5, 'cookie'), facing: 0.2 }); st.focus = dist(AX, AZ); st.cInf = 4; st.flash = cut(3, 0.2); break;
    case 6: st.cam = cam(-1.85, 0.75, 0.7); st.eaten = 4; andre({ ...bite(B6, 'cookie'), facing: 0.15 }); st.focus = dist(AX, AZ); st.cInf = 4; st.flash = cut(3, 0.2); break;
    case 7: // job interview tomorrow; very nervous: rehearsing while stirring another batch
      st.cam = cam(-1.35, 0.6, 0.5, 48, -0.8); st.eaten = 4;
      roomie({ ...stir(f > 408 ? 2.2 : 1.2), expr: f > 405 ? 'nervous' : 'neutral', facing: 0, look: f > 405 ? 0.25 * Math.sin(f * 0.6) : 0, headTilt: (f > 405 ? 5 : 2) * Math.sin(f * 0.45) });
      st.focus = dist(RX, RZ); st.cInf = 4; st.flash = cut(); st.kick = jolt(f, 410, 5); break;
    case 8: // phone
      // phone overlay sits high (P.y 90); Andre is framed low so his face is below it, looking up at the phone
      st.cam = camKeys([{ f: 454, pos: V(-1.95, 1.95, 2.5), look: V(-1.95, 2.42, AZ), fov: 48 }, { f: 749, pos: V(-1.95, 1.95, 2.35), look: V(-1.95, 2.4, AZ), fov: 48 }], f, 0);
      st.eaten = 4;
      andre({ prop: 'phone', expr: f > 690 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = dist(AX, AZ); st.cInf = f < 466 ? 4 : 4 + 12 * smooth((f - 466) / 12); st.flash = f < 460 ? 1 - (f - 454) / 6 : 0;
      if (f > 736) st.cInf = 16 - 12 * smooth((f - 736) / 10); break;
    case 9: // Andre has one, and he's full
      st.cam = cam(-1.8, 1.05, 0.95, 48, -1.75); st.eaten = 4;
      st.wrapper = [AX - 0.14, 0.88, AZ + 0.08];  // open Quest-style wrapper in his left hand (the cookie came out of it)
      if (f < 798) andre({ ...bite(B9, 'qcookie'), facing: 0.2 });
      else andre({ expr: 'smile', facing: 0.3, look: 0.4, hands: [handAt(-0.14, 0.86), handAt(0.12, 0.84)] });
      st.focus = dist(AX, AZ); st.cInf = 4; st.flash = cut(); break;
    case 10: { // next day: she got the job; now she's baking to celebrate (fresh full tray, oven on, stirring again)
      st.cam = cam(-1.35, 1.55, 1.4); st.eaten = 0;
      if (f < 862) { stir(1, true); const up = smooth((f - 826) / 8) * (0.85 + 0.15 * Math.sin(f * 0.5));
        roomie({ expr: 'grin', facing: -0.1, look: -0.2, hands: [handAt(-0.2 - 0.2 * up, 0.95 + 0.55 * up), handAt(0.2 + 0.2 * up, 0.95 + 0.55 * up)] }); }
      else roomie({ ...stir(2.4), expr: 'grin', facing: -0.1, look: -0.3 });
      andre({ expr: f > 880 ? 'nervous' : 'smile', facing: 0.35, look: 0.5, hands: [handAt(-0.12, 0.86), handAt(0.12, 0.86)] });
      st.focus = dist(-1.3, -2.5); st.cInf = 3; st.flash = cut(); st.kick = jolt(f, 884, 5); break;
    }
  }
  return st;
}
