// His First Grocery Run Alone — shot plan (30 fps). Yusuf's first apartment (new set). Halal.
// First apartment → Mom's list on the fridge (halal chicken / nothing weird / call me) → no idea where halal chicken lives
// → Nibz chat: "Where do I find halal chicken near me?" → Crescent Foods halal chicken breast, H-E-B meat market (back wall)
// → dinner in the pan → crosses off the list, except one line → twist: his phone rings. Mom.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
import { LISTPOS } from './world.js';
export const TOTAL = 900;
export const YUSUF = { jacket: '#56a85e', pants: '#3b5b8a', boots: '#ffffff', hat: 'hair', hair: '#1a1a1a', skin: '#c68a5e', collar: '#2f6b3a' };
export const SHOTS = [
  { id: 1, a: 0, b: 157 }, { id: 2, a: 158, b: 282 }, { id: 3, a: 283, b: 372 }, { id: 4, a: 373, b: 676 },
  { id: 5, a: 677, b: 712 }, { id: 6, a: 713, b: 826 }, { id: 7, a: 827, b: 899 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const FX = 0.6, FZ = -1.95;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'apt', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, list: 0, chicken: false };
  const yu = (x, z, op) => st.actors.push({ id: 'yusuf', o: YUSUF, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 5, blink: blinkAt(f, 5), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.82), handAt(0.2, 0.82)];
  const atList = (dy) => handAt(LISTPOS[0] - FX - 0.1, dy);
  switch (s.id) {
    case 1: { // Yusuf just moved into his first apartment, and this is his first grocery run alone.
      st.cam = still(V(-0.1, 1.6, 2.7), V(-0.1, 1.6, 2.5), V(-0.1, 1.1, -2.2), 52);
      const up = f > 40 ? smooth((f - 40) / 10) : 0;
      yu(-0.35, -1.35, { expr: f > 40 ? 'grin' : 'smile', facing: 0, look: 0, hands: [handAt(-0.24 - 0.1 * up, 0.82 + 0.6 * up), handAt(0.24 + 0.1 * up, 0.82 + 0.6 * up)] });
      st.focus = st.cam.pos.distanceTo(V(-0.35, 1.2, -1.35)); st.cInf = 2.5; break;
    }
    case 2: { // Mom's list: halal chicken, nothing weird, call me.
      st.cam = still(V(0.72, 1.45, 0.1), V(0.74, 1.45, -0.02), V(0.8, 1.22, -2.4), 46);
      yu(FX, FZ, { expr: f > 260 ? 'nervous' : 'neutral', facing: 0.5, look: 0.75, hands: [rest[0], f > 175 ? atList(1.22 - 0.07 * Math.floor(clamp01((f - 195) / 70) * 2.99)) : rest[1]] });
      st.focus = st.cam.pos.distanceTo(V(0.95, 1.3, -2.2)); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // He has no idea where halal chicken lives.
      st.cam = still(V(-0.25, 1.5, 1.35), V(-0.25, 1.5, 1.2), V(-0.3, 1.18, -1.6), 46);
      yu(-0.3, -1.45, { expr: 'nervous', facing: -0.2, look: -0.3, headTilt: 5 * Math.sin((f - 283) * 0.12), hands: [rest[0], handAt(0.16, 1.62 + 0.03 * Math.sin(f * 0.8))] });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.2, -1.45)); st.cInf = 3; st.flash = fin(); break;
    }
    case 4: { // He asks Nibz ... in the meat market on the back wall.
      st.cam = camKeys([{ f: 373, pos: V(-0.25, 1.45, 1.05), look: V(-0.3, 1.12, -1.5), fov: 46 }, { f: 676, pos: V(-0.25, 1.44, 0.9), look: V(-0.3, 1.13, -1.5), fov: 46 }], f, 0);
      yu(-0.3, -1.45, { prop: 'phone', expr: f > 600 ? 'grin' : f > 480 ? 'smile' : 'neutral', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.1, -1.45)); st.flash = fin(0.6);
      st.cInf = f < 382 ? 3 : 3 + 12 * smooth((f - 382) / 12) * (1 - smooth((f - 660) / 12)); break;
    }
    case 5: { // Dinner's handled.
      st.cam = still(V(0.1, 1.55, 0.35), V(0.1, 1.55, 0.25), V(0.3, 1.1, -2.6), 46);
      st.chicken = true;
      const jig = 0.01 * Math.sin((f - 677) * 0.9);
      yu(0.5, -2.05, { expr: 'grin', facing: -0.4, look: -0.7, hands: [handAt(-0.42 + jig, 0.97), rest[1]] });
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.0, -2.5)); st.cInf = 3; st.flash = fin(); break;
    }
    case 6: { // He crosses off everything on the list. Except one line.
      st.cam = still(V(0.72, 1.45, 0.1), V(0.74, 1.45, 0.0), V(0.8, 1.22, -2.4), 46);
      st.list = f < 735 ? 0 : f < 800 ? 1 : 2;
      const strike = f >= 722 && f < 760 ? Math.sin((f - 722) * 0.55) * 0.08 : 0, row = f < 742 ? 1.4 : 1.33;
      const circ = f >= 790 && f < 812 ? (f - 790) / 22 * Math.PI * 2 : 0;
      const pen = f < 722 ? atList(1.2) : f < 760 ? handAt(LISTPOS[0] - FX - 0.1 + strike, row) : f >= 790 && f < 812 ? handAt(LISTPOS[0] - FX - 0.12 + 0.08 * Math.cos(circ), 1.25 + 0.03 * Math.sin(circ)) : atList(1.18);
      yu(FX, FZ, { expr: f > 800 ? 'nervous' : 'smile', facing: 0.5, look: 0.75, hands: [rest[0], pen] });
      st.focus = st.cam.pos.distanceTo(V(0.95, 1.3, -2.2)); st.cInf = 3; st.flash = fin(); break;
    }
    case 7: { // His phone rings. Mom.
      st.cam = still(V(-0.2, 1.62, 2.3), V(-0.2, 1.62, 2.2), V(-0.25, 1.42, -1.5), 46);
      const buzz = f >= 840 && f < 880 ? 0.01 * Math.sin(f * 1.0) : 0;
      yu(-0.25 + buzz, -1.45, { prop: 'phone', expr: f < 845 ? 'neutral' : f < 868 ? 'shock' : 'smile', facing: 0, look: 0.1 });
      st.kick = jolt(f, 845, 5); st.focus = st.cam.pos.distanceTo(V(-0.25, 1.2, -1.45)); st.cInf = 3; st.flash = fin(); break;
    }
  }
  return st;
}
