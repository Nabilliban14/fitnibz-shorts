// Jules Reads Every Label — shot plan (30 fps). Snack aisle; Jules (new lead) reads labels at the left shelf.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
export const TOTAL = 950;
const JULES = { jacket: '#e9b44c', pants: '#2f6fb3', boots: '#f4f1ea', hat: 'pony', hair: '#b5502a', skin: '#e8b48a', collar: '#56a85e', buttons: true };
const MGR = { jacket: '#f4f1ea', pants: '#2f3448', boots: '#3b2a24', hat: 'hair', hair: '#6b6f78', skin: '#c98f6a', collar: '#ffffff', tie: '#2a9d8f', moustache: '#4a4e57' };
export const SHOTS = [
  { id: 1, a: 0, b: 168 }, { id: 2, a: 169, b: 229 }, { id: 3, a: 230, b: 291 }, { id: 4, a: 292, b: 352 }, { id: 5, a: 353, b: 457 },
  { id: 6, a: 458, b: 825 }, { id: 7, a: 826, b: 905 }, { id: 8, a: 906, b: 949 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const KX = -0.5, KZ = -3.0, MX = 0.35, MZ = -3.3;
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const jules = (op, x = KX, z = KZ, flip = false) => st.actors.push({ id: 'jules', o: JULES, view: 'front', x, y: 0, z, flip, op: { mode: 'stand', seed: 7, blink: blinkAt(f, 5), ...op } });
  const shelfCam = () => (st.hideSign = true) && camKeys([{ f: s.a, pos: V(0.55, 1.5, 0.35), look: V(-0.5, 1.1, -3.2), fov: 48 }, { f: s.b, pos: V(0.55, 1.5, 0.35), look: V(-0.55, 1.15, -3.2), fov: 48 }], f, 0);
  // pick an item off the left shelf, read it up close, put it back
  const read = (prop, a, b, verdictF) => { const shelf = [-0.45, 1.27], face = [-0.34, 1.3];
    const up = smooth((f - a - 3) / 10), dn = smooth((f - (b - 14)) / 10); const h = lerp2(lerp2(shelf, face, up), shelf, dn);
    const holding = f > a + 3 && f < b - 5;
    return { prop: holding ? prop : null, hands: [handAt(0.13, 0.86), handAt(-h[0], h[1])], facing: 0.6, look: 0.4, expr: f > verdictF ? 'stern' : 'neutral', headTilt: f > verdictF ? 5 * Math.sin((f - verdictF) * 0.4) * clamp01((b - 14 - f) / 6) : 0 }; };
  switch (s.id) {
    case 1: // went vegan Monday; it's Wednesday; wants a chocolate bar
      st.cam = camKeys([{ f: 0, pos: V(0.1, 1.55, 1.6), look: V(0.0, 1.05, -3.0), fov: 50 }, { f: 168, pos: V(0.1, 1.53, 1.2), look: V(0.0, 1.07, -3.0), fov: 49 }], f, 0);
      jules({ expr: f < 100 ? 'smile' : 'grin', facing: 0, look: f > 125 ? -0.5 : 0, hands: [handAt(-0.12, 0.86), handAt(0.12, 0.86)] }, 0.0, -2.0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = 3; break;
    case 2: st.cam = shelfCam(); jules(read('bar1', 169, 229, 202), KX, KZ, true); st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; st.flash = f < 174 ? 0.4 * (1 - (f - 169) / 5) : 0; break;
    case 3: st.cam = shelfCam(); jules(read('bar2', 230, 291, 266), KX, KZ, true); st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; break;
    case 4: st.cam = shelfCam(); jules(read('bar3', 292, 352, 329), KX, KZ, true); st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; break;
    case 5: // forty labels; zero snacks
      st.cam = camKeys([{ f: 353, pos: V(0.1, 1.5, 1.2), look: V(0.0, 1.1, -3.0), fov: 48 }, { f: 457, pos: V(0.1, 1.5, 1.0), look: V(0.0, 1.1, -3.0), fov: 47 }], f, 0);
      jules({ expr: f < 400 ? 'dazed' : 'pained', facing: 0, look: 0, headTilt: 4 * Math.sin(f * 0.12), hands: [handAt(-0.12, 0.84), handAt(0.12, 0.84)] }, 0.0, -2.0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = 4; st.kick = jolt(f, 405, 5); break;
    case 6: // phone: Scan
      st.cam = camKeys([{ f: 458, pos: V(0.1, 1.55, 0.6), look: V(0.0, 1.12, -3.0), fov: 48 }, { f: 825, pos: V(0.1, 1.53, 0.3), look: V(0.0, 1.13, -3.0), fov: 47 }], f, 0);
      jules({ prop: 'phone', expr: f > 780 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0.0, -2.0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = f < 472 ? 4 : 4 + 12 * smooth((f - 472) / 12); st.flash = f < 464 ? 1 - (f - 458) / 6 : 0;
      if (f > 812) st.cInf = 16 - 12 * smooth((f - 812) / 10); break;
    case 7: { // scans everything in the store
      st.cam = shelfCam();
      const tgt = [[-0.45, 1.3], [-0.45, 0.85], [-0.45, 1.65], [-0.45, 1.1]][Math.min(3, Math.floor((f - 826) / 20))];
      jules({ prop: 'phone', hands: [handAt(0.13, 0.86), handAt(-tgt[0] - 0.05, tgt[1])], expr: 'grin', facing: 0.6, look: 0.5 }, KX, KZ, true);
      st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; st.flash = f < 831 ? 0.4 * (1 - (f - 826) / 5) : 0; break;
    }
    case 8: // including the manager
      st.cam = camKeys([{ f: 906, pos: V(-0.05, 1.5, 0.35), look: V(-0.05, 1.15, -3.3), fov: 48 }, { f: 949, pos: V(-0.05, 1.5, 0.2), look: V(-0.05, 1.15, -3.3), fov: 47 }], f, 0);
      jules({ prop: 'phone', hands: [handAt(-0.13, 0.86), handAt(0.32, 1.38)], expr: 'grin', facing: 0.7, look: 0.8 }, -0.45, -3.2);
      st.actors.push({ id: 'mgr', o: MGR, view: 'front', x: MX, y: 0, z: MZ, op: { mode: 'stand', seed: 11, blink: blinkAt(f, 6), expr: f > 925 ? 'shock' : 'neutral', facing: -0.6, look: -0.7, hands: [handAt(-0.12, 0.88), handAt(0.12, 0.88)] } });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -3.25)); st.cInf = 4; st.flash = f < 911 ? 0.4 * (1 - (f - 906) / 5) : 0; st.kick = jolt(f, 926, 5); break;
  }
  return st;
}
