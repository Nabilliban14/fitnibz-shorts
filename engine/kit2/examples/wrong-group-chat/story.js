// The Wrong Group Chat — shot plan (30 fps). Bone health. Pickleball court + bench (new set).
// The Tuesday pickleball group chat's one rule: no talking about bones → Dolores (new): "my doctor said calcium" → Gus (new):
// "mine said vitamin D" → Hank (new, 74) opens Fitnibz: Health → Bones, Attributes → Calcium → Fairlife chocolate milk (13 g protein),
// H-E-B dairy aisle (product locator) → he sends the aisle to the group chat → twist: the wrong group chat — the church choir wants it too.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { BENCH } from './world.js';
export const TOTAL = 836;
export const HANK = { jacket: '#2a9d8f', pants: '#f4f1ea', boots: '#ffffff', hat: 'cap', cap: '#ffffff', hair: '#e8e8ec', skin: '#e2b08c', moustache: '#e8e8ec', glasses: true, collar: '#ffffff' };
export const DOLORES = { jacket: '#f06ea9', pants: '#3b3f5a', boots: '#ffffff', hat: 'pony', hair: '#cfd2d8', skin: '#c98f6a', collar: '#ffffff', glasses: true };
export const GUS = { jacket: '#f2c14e', pants: '#3b4a6b', boots: '#ffffff', hat: 'bald', hair: '#a7adb5', skin: '#8a5a3c', build: 'stout', moustache: '#a7adb5', collar: '#ffffff' };
export const PEARL = { jacket: '#c39be0', pants: '#f4f1ea', boots: '#ffffff', hat: 'hair', hair: '#f4f1ea', skin: '#f1c9a5', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 150 }, { id: 2, a: 151, b: 245 }, { id: 3, a: 246, b: 322 }, { id: 4, a: 323, b: 405 },
  { id: 5, a: 406, b: 655 }, { id: 6, a: 656, b: 715 }, { id: 7, a: 716, b: 768 }, { id: 8, a: 769, b: 835 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const BZ = BENCH.z + 0.02, DX = -0.85, HX = 0.0, GX = 0.85;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'court', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, paddles: [], ball: null };
  const stand = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 6 + 1, blink: blinkAt(f, id.length + 1), ...op } });
  const sit = (id, o, x, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z: BZ, blob: 0.35, op: { mode: 'sit', seat: BENCH.seat, seed: id.length * 6 + 1, blink: blinkAt(f, id.length + 1), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const lap = [handAt(-0.18, 0.62), handAt(0.18, 0.62)];
  /** a player in ready stance; the paddle hand swings; the 3D paddle sits on the hand */
  const player = (id, o, x, z, swingF, i, look) => {
    const sw = Math.exp(-(((f - swingF) % 60 + 60) % 60) / 8), dx = 0.26 + 0.12 * sw, dy = 1.0 + 0.25 * sw;
    stand(id, o, x, z, { expr: 'grin', facing: look, look: look * 1.2, hands: [handAt(-0.2, 0.92), handAt(dx, dy)], seed: 50 + i });
    st.paddles.push([x + dx, dy - 0.02, z + 0.06, -0.3 * sw]);
  };
  const benchCam = (x, fov = 46) => still(V(x, 1.6, 8.3), V(x, 1.59, 8.15), V(x, 1.32, 4.6), fov);
  switch (s.id) {
    case 1: { // The Tuesday pickleball group chat has one rule: no talking about bones. (doubles rally)
      st.cam = camKeys([{ f: 0, pos: V(0.05, 2.0, 3.95), look: V(0, 0.95, -3), fov: 62 }, { f: 150, pos: V(0.05, 1.95, 3.55), look: V(0, 0.95, -3), fov: 62 }], f, 0);
      player('hank', HANK, -0.9, 0.2, 10, 0, 0.2); player('pearl', PEARL, 0.95, -0.3, 40, 1, -0.2);
      player('dolores', DOLORES, -1.0, -6.0, 25, 2, 0.2); player('gus', GUS, 1.0, -6.4, 55, 3, -0.2);
      const t = ((f + 30) % 60) / 60, near = Math.floor((f + 30) / 60) % 2 === 0, z0 = near ? 0.0 : -6.0, z1 = near ? -6.0 : 0.0;
      st.ball = [lerp(near ? -0.6 : 1.2, near ? 1.2 : -0.6, t), 0.9 + 2.0 * t * (1 - t) * 2, lerp(z0, z1, t)];
      st.focus = 7; st.cInf = 1; break;
    }
    case 2: { // Then Dolores texts: my doctor said calcium.
      st.cam = benchCam(DX + 0.2);
      sit('dolores', DOLORES, DX, { prop: 'phone', expr: f > 205 ? 'smile' : 'neutral', facing: 0, look: 0.1 });
      sit('hank', HANK, HX, { expr: 'neutral', facing: -0.4, look: -0.5, hands: lap });
      st.focus = st.cam.pos.distanceTo(V(DX, 0.95, BZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 3: { // Gus: mine said vitamin D.
      st.cam = benchCam(GX - 0.2);
      sit('gus', GUS, GX, { prop: 'phone', expr: 'stern', facing: 0, look: 0.1 });
      sit('hank', HANK, HX, { expr: 'nervous', facing: 0.4, look: 0.5, hands: lap });
      st.focus = st.cam.pos.distanceTo(V(GX, 0.95, BZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 4: { // Hank, seventy-four, opens Fitnibz.
      st.cam = still(V(0, 1.7, 9.0), V(0, 1.69, 8.8), V(0, 1.15, 4.6), 62);
      sit('dolores', DOLORES, DX, { prop: 'phone', expr: 'neutral', facing: 0.3, look: 0.4 });
      sit('hank', HANK, HX, f >= 370 ? { prop: 'phone', expr: 'smile', facing: 0, look: 0.1 } : { expr: 'grin', facing: 0, look: 0.1, hands: lap });
      sit('gus', GUS, GX, { prop: 'phone', expr: 'neutral', facing: -0.3, look: -0.4 });
      st.focus = st.cam.pos.distanceTo(V(HX, 0.95, BZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 5: { // phone: Health → Bones, Attributes → Calcium → Fairlife → H-E-B dairy aisle
      st.cam = still(V(0, 1.3, 6.4), V(0, 1.29, 6.25), V(0, 1.0, 4.6), 46);
      sit('hank', HANK, HX, { prop: 'phone', expr: f > 600 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(HX, 0.95, BZ)); st.flash = fin(0.6);
      st.cInf = f < 412 ? 2.5 : 2.5 + 12 * smooth((f - 412) / 12) * (1 - smooth((f - 640) / 12)); break;
    }
    case 6: case 7: case 8: { // sends it… to the wrong group chat; the choir replies
      st.cam = still(V(0, 1.8, 9.1), V(0, 1.79, 8.95), V(0, 1.22, 4.6), 62);
      const shock = f > 734;
      sit('dolores', DOLORES, DX, { expr: f > 780 ? 'grin' : 'neutral', facing: 0.4, look: 0.5, hands: lap });
      sit('hank', HANK, HX, { prop: 'phone', expr: f > 790 ? 'dazed' : shock ? 'shock' : 'grin', facing: 0, look: 0.1 });
      sit('gus', GUS, GX, { expr: f > 780 ? 'grin' : 'neutral', facing: -0.4, look: -0.5, hands: lap });
      st.focus = st.cam.pos.distanceTo(V(HX, 0.95, BZ)); st.cInf = 2; st.kick = jolt(f, 735, 6); st.flash = s.id === 6 ? fin() : 0; break;
    }
  }
  return st;
}
