// This Is How Ana Missed Dinner — shot plan (30 fps). Seafood counter (x 0) then the frozen aisle (x 100).
// Ana (pescatarian, new) is stuck behind a man who wants every fish explained; the counter closes at 9:00.
// App: Tags → Dietary: Pescatarian, Sort by Protein → H-E-B Keta Salmon, locator "Aisle 7 · B28". Twist: the narrator was wrong.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
export const TOTAL = 899;
const ANA = { jacket: '#f07a5f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#24160f', skin: '#c68a5e', collar: '#ffffff', buttons: true };
const CARL = { jacket: '#5f8f5a', pants: '#6b5a48', boots: '#3b2a24', hat: 'bald', hair: '#d9d9de', skin: '#e8b892', moustache: '#d9d9de', glasses: true, collar: '#f4f1ea', buttons: true };
const MONGER = { jacket: '#ffffff', pants: '#3b3f52', boots: '#3b2a24', hat: 'cap', cap: '#2f6fb3', hair: '#3a2418', skin: '#a8714f', collar: '#cfe8ee' };
export const SHOTS = [
  { id: 1, a: 0, b: 98 }, { id: 2, a: 99, b: 220 }, { id: 3, a: 221, b: 325 }, { id: 4, a: 326, b: 362 },
  { id: 5, a: 363, b: 679 }, { id: 6, a: 680, b: 767 }, { id: 7, a: 768, b: 898, set: 'frozen' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const AX = -0.6, AZ = 0.2, CXc = 0.15, CZc = -0.4, MX = 1.1, MZ = -2.1, FX = 100.0, FZ = -1.4;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'counter', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, clockH: 8, clockMin: 57, shutter: 0, keta: null };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: id === 'monger' ? 0.16 : 0, z, op: { mode: 'stand', seed: id.length * 3 + 1, blink: blinkAt(f, id.length + 2), ...op } });
  const rest = [handAt(-0.13, 0.86), handAt(0.13, 0.86)];
  const ana = (op, x = AX, z = AZ) => put('ana', ANA, x, z, { hands: rest, ...op });
  // Carl points at one fish after another (alternating sides, ~26-frame beats)
  const carl = (op) => { const beat = Math.floor(f / 26) % 3, up = smooth(((f % 26) - 2) / 6);
    const hx = [0.34, -0.3, 0.42][beat], hy = 1.05 + 0.18 * up;
    put('carl', CARL, CXc, CZc, { expr: 'smile', facing: -0.15, look: -0.6, hands: [beat === 1 ? handAt(hx, hy) : handAt(-0.13, 0.86), beat === 1 ? handAt(0.13, 0.86) : handAt(hx, hy)], ...op }); };
  const monger = (op) => put('monger', MONGER, MX, MZ, { expr: 'smile', facing: 0.2, look: 0.4, hands: [handAt(-0.13, 1.0), handAt(0.3, 1.25 + 0.05 * Math.sin(f * 0.25))], headTilt: 4 * Math.sin(f * 0.18), ...op });
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  switch (s.id) {
    case 1: { // This is the story of how Ana missed dinner.
      st.cam = still(V(-0.1, 1.5, 5.4), V(-0.1, 1.5, 5.25), V(-0.1, 1.3, -1.2), V(-0.1, 1.3, -1.2), 54, 53);
      ana({ expr: f > 66 ? 'nervous' : 'neutral', facing: 0.3, look: 0.5 }); carl({}); monger({});
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -0.6)); st.cInf = 2; break;
    }
    case 2: { // Ana is pescatarian, and the fish counter closes in three minutes.
      st.hideFC = true; st.cam = still(V(-0.25, 1.55, 4.2), V(-0.25, 1.55, 4.05), V(-0.25, 1.6, -1.0), V(-0.25, 1.61, -1.0), 44);
      const look = f > 168 ? smooth((f - 168) / 8) : 0;
      ana({ expr: f > 188 ? 'shock' : 'smile', facing: -0.3 * look, look: -0.6 * look, headTilt: f > 188 ? 0 : 3 * Math.sin(f * 0.1) });
      carl({});
      st.kick = jolt(f, 190, 6);
      st.focus = st.cam.pos.distanceTo(V(AX, 1.4, AZ)); st.cInf = 4; st.flash = fin(); break;
    }
    case 3: { // The man ahead of her wants every fish explained.
      st.cam = still(V(0.55, 1.57, 3.2), V(0.55, 1.57, 3.05), V(0.55, 1.35, -1.2), V(0.55, 1.36, -1.2), 50);
      carl({}); monger({}); ana({ expr: f > 290 ? 'nervous' : 'neutral', facing: 0.4, look: 0.6, headTilt: f > 290 ? 6 * Math.sin(f * 0.3) : 0 });
      st.focus = st.cam.pos.distanceTo(V(CXc, 1.3, CZc)); st.cInf = 3; st.flash = fin(0.3); break;
    }
    case 4: { // Two minutes. (clock insert, Ana in the corner of the frame)
      st.clockMin = 58;
      st.hideFC = st.hideCL = true; st.cam = still(V(1.15, 1.75, 1.55), V(1.15, 1.75, 1.45), V(1.6, 1.85, -2.95), V(1.6, 1.86, -2.95), 44);
      st.focus = st.cam.pos.distanceTo(V(1.85, 2.1, -2.95)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 5: { // Ana opens Fitnibz … Aisle seven.
      st.clockMin = 58;
      st.hideFC = st.hideCL = true; st.cam = still(V(-0.2, 1.55, 3.6), V(-0.2, 1.55, 3.45), V(-0.2, 1.3, -1.2), V(-0.2, 1.31, -1.2), 50);
      ana({ prop: 'phone', hands: [handAt(-0.13, 0.86), null], expr: f > 640 ? 'grin' : f > 600 ? 'smile' : 'neutral', facing: 0, look: 0.1 });
      carl({});
      st.focus = st.cam.pos.distanceTo(V(AX, 1.3, AZ)); st.flash = fin(0.4);
      st.cInf = f < 372 ? 3 : 3 + 12 * smooth((f - 372) / 12) * (1 - smooth((f - 660) / 12)); break;
    }
    case 6: { // She leaves the line. The counter closes.
      st.clockMin = 59; if (f >= 735) { st.clockH = 9; st.clockMin = 0; }
      st.cam = still(V(-0.1, 1.5, 5.4), V(-0.1, 1.5, 5.3), V(-0.1, 1.3, -1.2), V(-0.1, 1.3, -1.2), 54);
      const w = smooth((f - 684) / 46), x = AX - 1.75 * w;
      if (x > -2.45) ana({ mode: f > 684 && f < 730 ? 'stroll' : 'stand', phase: f / 16, expr: 'grin', facing: -0.85, look: -0.9 }, x, AZ + 0.15 * w);
      carl({});
      st.shutter = smooth((f - 735) / 16);
      if (st.shutter < 0.95) monger({ expr: f > 730 ? 'grin' : 'smile', hands: [handAt(-0.13, 1.0), f > 728 ? handAt(0.32, 1.5 + 0.06 * Math.sin(f * 0.6)) : handAt(0.3, 1.25)] });
      st.kick = jolt(f, 751, 6);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -0.6)); st.cInf = 2; st.flash = fin(0.3); break;
    }
    case 7: { // Correction: this is the story of how Ana did not miss dinner.
      st.cam = still(V(FX, 1.5, 1.6), V(FX, 1.5, 1.5), V(FX, 1.15, -2.4), V(FX, 1.16, -2.4), 54);
      const lift = smooth((f - 776) / 10), hy = 0.95 + 0.25 * lift;
      ana({ expr: f > 776 ? 'grin' : 'smile', facing: 0, look: 0, headTilt: f > 850 ? 4 * Math.sin(f * 0.2) : 0, hands: [handAt(-0.12, hy), handAt(0.12, hy)] }, FX, FZ);
      st.keta = [FX, hy + 0.02, FZ + 0.12];
      st.focus = st.cam.pos.distanceTo(V(FX, 1.3, FZ)); st.cInf = 3; st.flash = f < 774 ? 0.7 * (1 - (f - 768) / 6) : 0; break;
    }
  }
  return st;
}
