// Hoodie in July (Dec 30, bulking, Type B; iterates "Marcus Is Eating Air" — changed: the pain (a year of lifting, nobody asks)
// and the setting (gym in July + breakfast at home)). 30 fps, voice 30.35 s.
// S1 wide gym: Marcus curls in a grey hoodie between two tank-top regulars (Tess fans herself, Leo curls). S2 Marcus curls, Tess
// scrolls her phone (nobody asks). S3 curl + a month of ticked workout days. S4 kitchen: ONE rice cake on his plate. S5 phone:
// Goal Presets → Bulking → Sort by Calories → Clif Builders Bar 280 cal / 20 g. S6 kitchen: eats the bar (real bites). S7 gym, still
// in the hoodie, still nobody asks. S8 gym: hoodie off (folded on the bench), blue tee, relieved.
import { smooth, V, camKeys, handAt, lerp, clamp01, biteK, biteHand, chewing, BITE } from './kit.js';
import { HX } from './world.js';
export { HX };
export const TOTAL = 915;
export const MARCUS_H = { jacket: '#8a93a3', hoodie: true, pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#c99067', muscle: 0.35 };
export const MARCUS_T = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#c99067', bare: true, sleeve: true, muscle: 0.35 };
export const TESS = { jacket: '#e8483f', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', style: 'topknot', hair: '#6b3e22', skin: '#e0b08a', bare: true, muscle: 0.15 };
export const LEO = { jacket: '#2a9d8f', pants: '#3b4256', boots: '#f4f1ea', hat: 'hair', style: 'curly', hair: '#1a1414', skin: '#8a5a3c', bare: true, muscle: 0.3 };
export const SHOTS = [
  { id: 1, a: 0, b: 107 }, { id: 2, a: 108, b: 229 }, { id: 3, a: 230, b: 287 }, { id: 4, a: 288, b: 411 },
  { id: 5, a: 412, b: 708 }, { id: 6, a: 709, b: 772 }, { id: 7, a: 773, b: 822 }, { id: 8, a: 823, b: 914 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = -0.3, MZ = -0.55, TX = 0.45, TZ = -0.92, LX = 0.95, LZ = -2.0;
const SEATZ = -0.62, SEAT = 0.51;
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
const curlK = (f, tops, up = 10, down = 10) => { for (const t of tops) { if (f >= t - up && f <= t) return smooth((f - t + up) / up); if (f > t && f <= t + down) return 1 - smooth((f - t) / down); } return 0; };
const every = (a, b, p, o = 0) => { const r = []; for (let t = a + o; t <= b; t += p) r.push(t); return r; };
const M_TOPS = every(0, 914, 42, 24);
const L_TOPS = every(0, 914, 36, 10);
const DB_REST = [-0.2, 0.84], DB_TOP = [-0.12, 1.3], M_TOP = [-0.27, 1.14]; // Marcus's curl tops out beside his shoulder, never over his face
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'gym', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, db: null, db2: null, food: [] };
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.35) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const curl = (k) => [lerp(DB_REST[0], DB_TOP[0], k), lerp(DB_REST[1], DB_TOP[1], k)];
  const dbAt = (cx, cz, h) => { const w = handWorld(st.cam, cx, cz, h[0], h[1], 0.07); return { p: w, ry: basis(st.cam, cx, cz).th }; };
  // Marcus curling (left hand + 3D dumbbell), right hand relaxed at his side
  const marcusCurl = (o, op = {}) => { const k = curlK(f, M_TOPS), h = [lerp(DB_REST[0], M_TOP[0], k), lerp(DB_REST[1], M_TOP[1], k)]; st.actors.push({ id: 'marcus', o, view: 'front', x: MX, y: 0, z: MZ, blob: 0.45, op: { mode: 'stand', seed: 14, expr: 'neutral', facing: 0.1, hands: [handAt(...h), handAt(0.22, 0.86)], ...op } }); st.db = dbAt(MX, MZ, h); };
  const tess = (op = {}) => st.actors.push({ id: 'tess', o: TESS, view: 'front', x: TX, y: 0, z: TZ, blob: 0.42, flip: true, op: { mode: 'stand', seed: 23, expr: 'smile', facing: -0.2, ...op } });
  const fan = (ph = 0) => [handAt(-0.14, 0.9), handAt(0.3 + 0.04 * Math.sin((f + ph) / 2.2), 1.42 + 0.03 * Math.cos((f + ph) / 2.2))];
  const leo = () => { const h = curl(curlK(f, L_TOPS)); st.actors.push({ id: 'leo', o: LEO, view: 'front', x: LX, y: 0, z: LZ, blob: 0.42, op: { mode: 'stand', seed: 31, expr: 'stern', facing: -0.15, hands: [handAt(...h), handAt(0.22, 0.86)] } }); st.db2 = dbAt(LX, LZ, h); };
  // kitchen
  const OP = { mode: 'sit', seat: SEAT, seed: 14, facing: 0 };
  const seated = (op) => st.actors.push({ id: 'marcus', o: MARCUS_H, view: 'front', x: HX, y: 0, z: SEATZ, blob: 0.4, op: { ...OP, ...op } });
  const wide = () => still(V(0.12, 1.5, 3.85), V(0.12, 1.49, 3.7), V(0.12, 1.06, -0.8), 50);
  switch (s.id) {
    case 1: { // It's July, and Marcus is wearing a hoodie to the gym. (wide)
      st.cam = wide();
      marcusCurl(MARCUS_H, { expr: f > 70 ? 'nervous' : 'neutral' }); tess({ hands: fan(), look: -0.2 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -0.8)); st.cInf = 0.6; break;
    }
    case 2: { // He's lifted for a year. Nobody has ever asked if he lifts. (Marcus left, Tess on her phone behind-right)
      st.cam = still(V(0.05, 1.48, 2.85), V(0.05, 1.47, 2.72), V(0.05, 1.12, -0.7), 50);
      marcusCurl(MARCUS_H, { expr: f > 185 ? 'stern' : 'neutral', look: f > 160 ? 0.55 : 0.1 });
      tess({ prop: 'phone', hands: [handAt(-0.14, 0.98), handAt(0.12, 1.04)], look: -0.1, expr: 'smile' });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 3: { // He never misses a workout. (Marcus centred, mid-curl)
      st.cam = still(V(MX + 0.1, 1.55, 2.7), V(MX + 0.1, 1.55, 2.6), V(MX + 0.1, 1.28, -0.6), 50);
      marcusCurl(MARCUS_H, { expr: 'stern', look: 0 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 4: { // He misses breakfast. One rice cake. Thirty-five calories. (kitchen, his plate)
      st.set = 'home'; st.riceCake = true;
      st.cam = still(V(HX + 0.12, 1.55, 2.75), V(HX + 0.12, 1.54, 2.55), V(HX + 0.05, 0.98, -0.5), 47);
      seated({ expr: f > 360 ? 'nervous' : 'neutral', look: f > 330 ? -0.15 : 0.1, hands: [handAt(-0.2, 0.82), handAt(0.2, 0.82)], headTilt: f > 380 ? -4 : 0 });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.0, -0.45)); st.cInf = 3; st.flash = fin(); break;
    }
    case 5: { // phone (Marcus on screen right, the phone overlay on the left)
      st.set = 'home'; st.riceCake = true;
      st.cam = still(V(HX - 0.42, 1.5, 2.55), V(HX - 0.41, 1.49, 2.45), V(HX - 0.4, 1.05, -0.5), 48);
      seated({ prop: 'phone', overHead: true, expr: f > 640 ? 'grin' : 'smile', look: 0.05, hands: [handAt(-0.1, 0.8), handAt(0.1, 0.84)] });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.0, -0.45)); st.cInf = f < 426 ? 3 : 3 + 9 * smooth((f - 426) / 12) * (1 - smooth((f - 694) / 10)); st.flash = fin(); break;
    }
    case 6: { // Every morning, before the gym. (eats the Clif bar: two bites)
      st.set = 'home';
      st.cam = still(V(HX + 0.12, 1.5, 2.55), V(HX + 0.12, 1.49, 2.4), V(HX + 0.05, 1.02, -0.5), 46);
      const bites = [718, 748], k = biteK(f, bites);
      const left = f < 723 ? 1 : f < 753 ? 0.72 : 0.45; BITE.clif = [0, 6 - 48 * left]; // bite point = the bar's current top
      const op = { ...OP, prop: 'clif', propAng: 0, barLeft: left, peel: true };
      seated({ prop: 'clif', propAng: 0, barLeft: left, peel: true, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'grin', hands: [handAt(-0.2, 0.82), biteHand(MARCUS_H, op, k, [0.17, 0.92], 'clif')] });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.0, -0.45)); st.cInf = 3; st.flash = fin(); break;
    }
    case 7: { // Nobody's asked yet. (gym again, hoodie, Tess fanning)
      st.cam = still(V(0.05, 1.48, 2.85), V(0.05, 1.47, 2.75), V(0.05, 1.12, -0.7), 50);
      marcusCurl(MARCUS_H, { expr: f > 795 ? 'stern' : 'neutral', look: 0.5 }); tess({ hands: fan(9), look: -0.15 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 8: { // But the hoodie's off. It was really hot in there. (blue tee, hoodie folded on the bench)
      st.hoodOnBench = true;
      st.cam = still(V(0.1, 1.45, 2.9), V(0.1, 1.44, 2.78), V(0.1, 1.05, -0.8), 50);
      marcusCurl(MARCUS_T, { expr: f > 858 ? 'grin' : 'smile', look: f > 850 ? 0.2 : 0.6 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
  }
  return st;
}
