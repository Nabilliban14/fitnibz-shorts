// Four Pillows — shot plan (30 fps). "Things nobody tells you about acid reflux": Nora (new) sleeps on four pillows,
// mint + chocolate are on the trigger list, the bedtime snack is a negotiation → Fitnibz Health: Acid Reflux → Alyssa's Oatmeal Bites.
// Twist (new type — the habit spreads to someone who doesn't need it): her boyfriend now sleeps on four pillows too.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { BED } from './world.js';
export const TOTAL = 989;
const NORA = { jacket: '#9fd0e6', pants: '#4f8fd6', boots: '#f4f1ea', hat: 'pony', hair: '#b5532e', skin: '#f0c09a', collar: '#ffffff', nobuttons: true };
const BF = { jacket: '#f2c14e', pants: '#3b3f52', boots: '#f4f1ea', hat: 'hair', hair: '#3b2a24', skin: '#c99067', collar: '#ffffff', nobuttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 135 }, { id: 2, a: 136, b: 252 }, { id: 3, a: 253, b: 451 }, { id: 4, a: 452, b: 555 },
  { id: 5, a: 556, b: 799 }, { id: 6, a: 800, b: 910 }, { id: 7, a: 911, b: 988 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SZ = BED.foot + 0.02, NX = -0.25, BX = 0.27, STX = -1.2, STZ = -2.3, HX3 = -0.55, HZ3 = -0.55;
export const BOXBED = [0.42, BED.top, -1.25];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'room', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, hers: 4, his: 1, box: null };
  const actor = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: id.length * 6 + 1, blink: blinkAt(f, id.length + 4), ...op }, ...extra });
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const side = [handAt(-0.2, 0.86), handAt(0.2, 0.86)], knees = [handAt(-0.18, 0.62), handAt(0.18, 0.62)];
  const sit = (id, o, x, z, op) => actor(id, o, x, z, { mode: 'sit', seat: BED.top, ...op }, { blob: 0 });
  switch (s.id) {
    case 1: { // Things nobody tells you about acid reflux. Nora has it.
      st.cam = still(V(0.0, 1.7, 3.9), V(0.0, 1.7, 3.6), V(0.0, 1.05, -1.8), V(0.0, 1.06, -1.8), 50);
      actor('nora', NORA, -0.95, -1.6, { expr: f > 100 ? 'smile' : 'neutral', facing: 0.2, look: 0.3, hands: side });
      st.box = [1.22, 0.6, -2.62, 0];
      st.focus = st.cam.pos.distanceTo(V(-0.6, 1.0, -1.8)); st.cInf = 3; break;
    }
    case 2: { // One: you sleep on four pillows, like royalty.
      st.cam = still(V(-1.02, 1.55, 1.2), V(-1.02, 1.55, 1.0), V(-0.82, 1.05, -2.6), V(-0.82, 1.06, -2.6), 44);
      const point = smooth((f - 150) / 8);
      actor('nora', NORA, STX, STZ, { expr: f > 214 ? 'grin' : 'smile', facing: 0.3, look: 0.2, headTilt: f > 214 ? 5 : 0,
        hands: [handAt(-0.2, 0.86), handAt(lerp(0.2, 0.42, point), lerp(0.86, 1.05, point))] });
      st.focus = st.cam.pos.distanceTo(V(-0.6, 1.0, STZ)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 3: { // Two: mint and chocolate are both on the trigger list. Even together. Especially together.
      st.cam = still(V(HX3, 1.6, 3.0), V(HX3, 1.6, 2.8), V(HX3, 1.15, -1.6), V(HX3, 1.16, -1.6), 46);
      const hy = 1.0 + 0.04 * Math.sin(f * 0.15);
      actor('nora', NORA, HX3, HZ3, { expr: f > 330 ? 'nervous' : 'neutral', facing: 0, look: 0, headTilt: f > 397 ? -6 : 0, hands: [handAt(-0.14, hy), handAt(0.14, hy)] });
      st.box = [HX3, hy - 0.1, HZ3 + 0.14, 0];
      st.kick = jolt(f, 397, 6);
      st.focus = st.cam.pos.distanceTo(V(HX3, 1.1, HZ3)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 4: { // Three: your bedtime snack becomes a negotiation.
      st.cam = still(V(0.1, 1.4, 2.0), V(0.1, 1.4, 1.85), V(0.1, 0.95, -1.6), V(0.1, 0.96, -1.6), 44);
      sit('nora', NORA, NX, SZ, { expr: f > 500 ? 'stern' : 'neutral', facing: 0.45, look: 0.6, hands: knees });
      st.box = [BOXBED[0], BOXBED[1], BOXBED[2], -0.35];
      st.focus = st.cam.pos.distanceTo(V(0.1, 0.9, -1.1)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 5: { // So Nora opens Fitnibz. Health, Acid Reflux. Alyssa's Oatmeal Bites … A good fit for you.
      st.cam = camKeys([{ f: 556, pos: V(NX, 1.45, 1.6), look: V(NX, 1.0, -1.6), fov: 44 }, { f: 799, pos: V(NX, 1.45, 1.35), look: V(NX, 1.01, -1.6), fov: 43 }], f, 0);
      sit('nora', NORA, NX, SZ, { prop: f >= 566 ? 'phone' : null, expr: f > 763 ? 'grin' : 'smile', facing: 0, look: 0.1, hands: f >= 566 ? [handAt(-0.18, 0.62), handAt(0.16, 0.95)] : knees });
      st.box = [BOXBED[0], BOXBED[1], BOXBED[2], -0.35];
      st.focus = st.cam.pos.distanceTo(V(NX, 0.9, SZ)); st.flash = fin(0.4);
      st.cInf = f < 570 ? 3 : 3 + 12 * smooth((f - 570) / 12) * (1 - smooth((f - 776) / 12)); break;
    }
    case 6: case 7: { // Four: your boyfriend starts sleeping on four pillows too. He doesn't have reflux. He just likes it up there.
      const c6 = s.id === 6;
      st.cam = c6 ? still(V(0.0, 2.9, 2.8), V(0.0, 2.9, 2.6), V(0.0, 0.85, -1.9), V(0.0, 0.86, -1.9), 48)
                  : still(V(0.05, 2.85, 2.5), V(0.05, 2.85, 2.35), V(0.05, 0.85, -1.9), V(0.05, 0.86, -1.9), 48);
      st.his = c6 ? (f < 868 ? 1 : Math.min(4, 1 + Math.floor((f - 868) / 7))) : 4;
      sit('nora', NORA, NX - 0.06, SZ, { expr: c6 ? 'neutral' : 'nervous', facing: 0.35, look: 0.45, hands: knees });
      const thumbs = !c6 && f > 960;
      sit('bf', BF, BX + 0.06, SZ, { expr: 'grin', facing: -0.1, look: 0, headTilt: 3 * Math.sin(f * 0.18), hands: [handAt(-0.18, 0.62), thumbs ? handAt(0.3, 1.05) : handAt(0.18, 0.62)] });
      st.focus = st.cam.pos.distanceTo(V(0, 0.9, SZ)); st.cInf = 3; st.flash = c6 ? fin(0.4) : 0; break;
    }
  }
  return st;
}
