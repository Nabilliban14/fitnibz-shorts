// Grandma Out-Macros the Gym Bro — shot plan (30 fps). Grandma Lupe's home (day): Lupe seated at the dining table (chair x 0.55), Brock standing by the table's left end.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
export const TOTAL = 892;
export const LUPE = { jacket: '#b48fd6', pants: '#5a4a6a', boots: '#7a4a2f', hat: 'hair', hair: '#d4d6de', skin: '#d9a27a', collar: '#f4f1ea', glasses: true, buttons: true };
export const BROCK = { jacket: '#e8483f', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#d9a441', skin: '#f0c29a', bare: true, sleeve: true, muscle: 0.6 };
const SEAT = 0.51;
export const LX = 0.55, LZ = -0.62, BX = -0.72, BZ = 0.75;
export const SHOTS = [
  { id: 1, a: 0, b: 96 }, { id: 2, a: 97, b: 225 }, { id: 3, a: 226, b: 335 }, { id: 4, a: 336, b: 374 },
  { id: 5, a: 375, b: 695 }, { id: 6, a: 696, b: 770 }, { id: 7, a: 771, b: 851 }, { id: 8, a: 852, b: 891 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const lupe = (op, x = LX, z = LZ) => { st.actors.push({ id: 'lupe', o: LUPE, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 21, blink: blinkAt(f, 4), facing: -0.3, look: -0.4, hands: [handAt(-0.16, 0.8), handAt(0.16, 0.8)], ...op } }); return st.actors[st.actors.length - 1]; };
  const brock = (op, x = BX, z = BZ) => { st.actors.push({ id: 'brock', o: BROCK, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 6), facing: 0.3, look: 0.3, ...op } }); return st.actors[st.actors.length - 1]; };
  const cam = (p0, p1, l, fov = 47) => camKeys([{ f: s.a, pos: p0, look: l, fov }, { f: s.b, pos: p1, look: l.clone(), fov }], f, 0);
  const flash = (n = 5, a = 0.45) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  // double-biceps flex with a little pump
  const flex = (t0 = 0, sp = 0.35) => { const b = 0.04 * Math.sin((f - t0) * sp); return [handAt(-0.36, 1.32 + b), handAt(0.36, 1.32 + b)]; };
  switch (s.id) {
    case 1: // Brock is cutting, and he wants everyone to know it.
      st.cam = cam(V(-0.28, 1.5, 5.0), V(-0.28, 1.49, 4.8), V(-0.2, 0.9, -0.1), 47);
      brock({ expr: 'grin', facing: 0, look: 0, hands: f < 14 ? [handAt(-0.2, 0.9), handAt(0.2, 0.9)] : flex(14) });
      lupe({ expr: f > 60 ? 'neutral' : 'smile', look: -0.6 });
      st.focus = st.cam.pos.distanceTo(V(-0.2, 1.1, -0.2)); st.cInf = 2; break;
    case 2: { // He shows Grandma Lupe his cutting snack: a protein granola bar.
      st.cam = cam(V(-0.26, 1.48, 4.75), V(-0.26, 1.47, 4.55), V(-0.2, 0.9, -0.1), 47);
      const k = smooth((f - 150) / 14);
      brock({ expr: 'grin', facing: 0.5, look: 0.6, prop: f > 140 ? 'nvbar' : null, hands: [handAt(-0.18, 0.9), handAt(0.2 + 0.2 * k, 0.95 + 0.25 * k)] });
      lupe({ expr: f > 120 ? 'smile' : 'neutral', look: -0.7, facing: -0.4 });
      st.focus = st.cam.pos.distanceTo(V(-0.2, 1.1, -0.2)); st.cInf = 2; st.flash = flash(); break;
    }
    case 3: // Ten grams of protein. One hundred ninety calories. (Brock proudly holds the bar up)
      st.cam = cam(V(-0.42, 1.45, 3.25), V(-0.42, 1.45, 3.1), V(-0.55, 1.08, 0.75), 47);
      brock({ expr: 'grin', facing: 0.2, look: 0.3, prop: 'nvbar', hands: [handAt(-0.2, 1.0), handAt(0.3, 1.38 + 0.02 * Math.sin(f * 0.25))], headTilt: f > 300 ? 3 * Math.sin((f - 300) * 0.3) : 0 });
      lupe({ expr: 'neutral', look: -0.7, facing: -0.4 });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.3, BZ)); st.cInf = 4; st.flash = flash(); break;
    case 4: { // Grandma nods.
      st.cam = cam(V(0.42, 1.38, 2.25), V(0.42, 1.38, 2.15), V(0.5, 0.92, -0.6), 46);
      const n = f > 342 && f < 368 ? Math.sin((f - 342) * 0.5) : 0;
      const a = lupe({ expr: 'neutral', look: -0.5, facing: -0.3, headTilt: 3 * n, blink: n < -0.6 ? 1 : blinkAt(f, 4) });
      a.y = -0.015 * Math.max(0, n);
      st.focus = st.cam.pos.distanceTo(V(LX, 1.1, LZ)); st.cInf = 4; st.flash = flash(); break;
    }
    case 5: // Then she opens Fitnibz… (phone overlay)
      st.cam = cam(V(-0.05, 1.48, 4.0), V(-0.05, 1.47, 3.8), V(-0.08, 0.9, -0.1), 47);
      lupe({ prop: 'phone', expr: f > 640 ? 'grin' : 'smile', look: 0.1, facing: 0, hands: undefined });
      brock({ expr: f > 600 ? 'shock' : 'neutral', facing: 0.6, look: 0.8, hands: [handAt(-0.18, 0.9), handAt(0.18, 0.9)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.1, -0.3)); st.cInf = f < 392 ? 3 : 3 + 12 * smooth((f - 392) / 12); st.flash = flash(6, 0.6);
      if (f > 680) st.cInf = 15 - 12 * smooth((f - 680) / 10); break;
    case 6: // Brock has been lifting for six years.
      st.cam = cam(V(-0.55, 1.45, 3.45), V(-0.55, 1.45, 3.3), V(-0.7, 1.05, 0.75), 47);
      brock({ expr: 'grin', facing: 0, look: 0, hands: flex(696, 0.3) });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.3, BZ)); st.cInf = 4; st.flash = flash(); st.kick = jolt(f, 735, 5); break;
    case 7: // Grandma has been on the app for six minutes.
      st.cam = cam(V(0.4, 1.4, 2.45), V(0.4, 1.4, 2.3), V(0.5, 0.92, -0.6), 46);
      lupe({ prop: 'phone', expr: 'smile', look: 0.1, facing: 0, hands: undefined });
      st.focus = st.cam.pos.distanceTo(V(LX, 1.1, LZ)); st.cInf = 4; st.flash = flash(); st.kick = jolt(f, 815, 5); break;
    case 8: { // She's his coach now. Lupe holds up the David bar, Brock does jumping jacks.
      st.cam = cam(V(0, 1.4, 4.4), V(0, 1.4, 4.25), V(0, 1.05, 0.9), 50);
      const j = 0.5 - 0.5 * Math.cos((f - 852) * (2 * Math.PI / 12)); // 12-frame jumping-jack cycle
      const b = brock({ expr: 'nervous', facing: 0, look: 0.3, hands: [handAt(-0.22 - 0.2 * j, 0.85 + 0.6 * j), handAt(0.22 + 0.2 * j, 0.85 + 0.6 * j)] }, -0.42, 1.1);
      b.y = 0.05 * Math.sin(j * Math.PI);
      lupe({ mode: 'stand', expr: f > 862 ? 'grin' : 'smile', facing: -0.4, look: -0.6, prop: 'dvbar', hands: [handAt(-0.14, 0.86), handAt(0.32, 1.12)] }, 0.42, 0.85);
      st.focus = st.cam.pos.distanceTo(V(0, 1.1, 1.0)); st.cInf = 2; st.flash = flash(); break;
    }
  }
  return st;
}
