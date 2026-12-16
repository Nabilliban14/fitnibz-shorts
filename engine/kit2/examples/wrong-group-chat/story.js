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
  /** doubles rally: contacts every 40 frames, hitters alternate near/far; each hitter winds up, swings through the
   *  contact frame (paddle meets the ball) and follows through; the ball flies paddle-to-paddle. */
  const RALLY = [['hank', HANK, -0.9, 0.2, 0.2], ['dolores', DOLORES, -1.0, -6.0, 0.2], ['pearl', PEARL, 0.95, -0.3, -0.2], ['gus', GUS, 1.0, -6.4, -0.2]];
  const T = 40, C0 = 8;
  const KEYS = [[-16, 0.28, 1.0, 0], [-6, 0.42, 1.08, 1.0], [0, 0.26, 1.12, -0.35], [5, 0.06, 1.3, -0.9], [18, 0.28, 1.0, 0]]; // contact (u = 0) is mid-swing
  const poseAt = (u) => { if (u <= KEYS[0][0] || u >= KEYS[KEYS.length - 1][0]) return KEYS[0].slice(1);
    for (let i = 0; i < KEYS.length - 1; i++) if (u >= KEYS[i][0] && u <= KEYS[i + 1][0]) { const k = smooth((u - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0])); return [1, 2, 3].map((j) => KEYS[i][j] + (KEYS[i + 1][j] - KEYS[i][j]) * k); } };
  const head = (x, z, q) => [x + q[0] - 0.2 * Math.sin(q[2]), q[1] - 0.02 + 0.2 * Math.cos(q[2]), z + 0.06];
  const rally = () => {
    RALLY.forEach(([id, o, x, z, look], i) => {
      let u = 1e9; for (let k = -1; k < 6; k++) if (((k % 4) + 4) % 4 === i) { const d = f - (C0 + k * T); if (Math.abs(d) < Math.abs(u)) u = d; }
      const q = poseAt(u);
      stand(id, o, x, z, { expr: Math.abs(u) < 8 ? 'stern' : 'grin', facing: look, look: look * 1.2, hands: [handAt(-0.2, 0.92), handAt(q[0], q[1])], seed: 50 + i, overHead: true });
      st.paddles.push([x + q[0], q[1] - 0.02, z + 0.06, q[2]]);
    });
    const k = Math.floor((f - C0) / T), tt = (f - C0 - k * T) / T, A = RALLY[((k % 4) + 4) % 4], B = RALLY[(((k + 1) % 4) + 4) % 4];
    const p0 = head(A[2], A[3], KEYS[2].slice(1)), p1 = head(B[2], B[3], KEYS[2].slice(1));
    st.ball = [lerp(p0[0], p1[0], tt), lerp(p0[1], p1[1], tt) + 1.15 * 4 * tt * (1 - tt), lerp(p0[2], p1[2], tt) + 0.02];
  };
  const benchCam = (x, fov = 54) => still(V(x, 1.6, 9.3), V(x, 1.59, 9.15), V(x, 1.32, 5.6), fov);
  switch (s.id) {
    case 1: { // The Tuesday pickleball group chat has one rule: no talking about bones. (doubles rally)
      st.cam = camKeys([{ f: 0, pos: V(0.05, 2.0, 3.95), look: V(0, 0.95, -3), fov: 62 }, { f: 150, pos: V(0.05, 1.95, 3.55), look: V(0, 0.95, -3), fov: 62 }], f, 0);
      rally();
      st.focus = 7; st.cInf = 1; break;
    }
    case 2: { // Then Dolores texts: my doctor said calcium.
      st.cam = benchCam((DX + HX) / 2);
      sit('dolores', DOLORES, DX, { prop: 'phone', expr: f > 205 ? 'smile' : 'neutral', facing: 0, look: 0.1 });
      sit('hank', HANK, HX, { expr: 'neutral', facing: -0.4, look: -0.5, hands: lap });
      st.focus = st.cam.pos.distanceTo(V(DX, 0.95, BZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 3: { // Gus: mine said vitamin D.
      st.cam = benchCam((GX + HX) / 2);
      sit('gus', GUS, GX, { prop: 'phone', expr: 'stern', facing: 0, look: 0.1 });
      sit('hank', HANK, HX, { expr: 'nervous', facing: 0.4, look: 0.5, hands: lap });
      st.focus = st.cam.pos.distanceTo(V(GX, 0.95, BZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 4: { // Hank, seventy-four, opens Fitnibz.
      st.cam = still(V(0, 1.7, 10.0), V(0, 1.69, 9.8), V(0, 1.15, 5.6), 62);
      sit('dolores', DOLORES, DX, { prop: 'phone', expr: 'neutral', facing: 0.3, look: 0.4 });
      sit('hank', HANK, HX, { prop: 'phone', expr: f >= 370 ? 'smile' : 'grin', facing: 0, look: 0.1 });
      sit('gus', GUS, GX, { prop: 'phone', expr: 'neutral', facing: -0.3, look: -0.4 });
      st.focus = st.cam.pos.distanceTo(V(HX, 0.95, BZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 5: { // phone: Health → Bones, Attributes → Calcium → Fairlife → H-E-B dairy aisle
      st.cam = still(V(0, 1.3, 7.4), V(0, 1.29, 7.25), V(0, 1.0, 5.6), 46);
      sit('hank', HANK, HX, { prop: 'phone', expr: f > 600 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(HX, 0.95, BZ)); st.flash = fin(0.6);
      st.cInf = f < 412 ? 2.5 : 2.5 + 12 * smooth((f - 412) / 12) * (1 - smooth((f - 640) / 12)); break;
    }
    case 6: case 7: case 8: { // sends it… to the wrong group chat; the choir replies
      st.cam = still(V(0, 1.8, 10.1), V(0, 1.79, 9.95), V(0, 1.22, 5.6), 62);
      const shock = f > 734;
      sit('dolores', DOLORES, DX, { prop: 'phone', expr: f > 780 ? 'grin' : 'neutral', facing: 0.4, look: 0.5 });
      sit('hank', HANK, HX, { prop: 'phone', expr: f > 790 ? 'dazed' : shock ? 'shock' : 'grin', facing: 0, look: 0.1 });
      sit('gus', GUS, GX, { prop: 'phone', expr: f > 780 ? 'grin' : 'neutral', facing: -0.4, look: -0.5 });
      st.focus = st.cam.pos.distanceTo(V(HX, 0.95, BZ)); st.cInf = 2; st.kick = jolt(f, 735, 6); st.flash = s.id === 6 ? fin() : 0; break;
    }
  }
  return st;
}
