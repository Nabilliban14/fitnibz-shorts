// His Snack Bars Are on a Diet — shot plan (30 fps). Gym (x 0): Tariq (new lead) on the bench; snack aisle (x 100) for the box read.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
export const TOTAL = 942;
const TARIQ = { jacket: '#f2a02c', pants: '#2b2e36', boots: '#ffffff', hat: 'hair', hair: '#1a1a1a', skin: '#a86d4a', bare: true, muscle: 0.05 };
const BUDDY = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#ffffff', hat: 'cap', cap: '#e8483f', skin: '#f1c9a5', bare: true, muscle: 0.8, build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 104 }, { id: 2, a: 105, b: 199 }, { id: 3, a: 200, b: 325 }, { id: 4, a: 326, b: 644 },
  { id: 5, a: 645, b: 744 }, { id: 6, a: 745, b: 828, set: 'aisle' }, { id: 7, a: 829, b: 941 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const TX = -0.55, TZ = -1.25, SEAT = 0.48, BX = 0.45, BZ = -1.7;
const B1 = [28, 62], B7 = [846, 880, 912], BB = [858, 892];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'gym', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const tariq = (op, x = TX, z = TZ, sit = true) => st.actors.push({ id: 'tariq', o: TARIQ, view: 'front', x, y: 0, z, op: { mode: sit ? 'sit' : 'stand', seat: SEAT, seed: 5, blink: blinkAt(f, 5), ...op } });
  const eat = (bites, prop, extra = {}) => { const k = biteK(f, bites, 5, 4, 5), op = { mode: 'sit', seat: SEAT, seed: 5, prop, propAng: EAT_ANG };
    tariq({ prop, propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, bites) ? 'smile' : 'neutral', hands: [handAt(-0.15, 0.62), biteHand(TARIQ, op, k, [0.17, 0.72], prop, EAT_ANG)], ...extra }); };
  const wide = (z0, z1, x = -0.25, fov = 45) => camKeys([{ f: s.a, pos: V(x, 1.4, z0), look: V(x, 0.95, -2.0), fov }, { f: s.b, pos: V(x, 1.4, z1), look: V(x, 0.96, -2.0), fov: fov - 1 }], f, 0);
  const med = (z0, z1) => camKeys([{ f: s.a, pos: V(TX, 1.3, z0), look: V(TX, 0.95, -2.0), fov: 47 }, { f: s.b, pos: V(TX, 1.3, z1), look: V(TX, 0.96, -2.0), fov: 46 }], f, 0);
  switch (s.id) {
    case 1: // bulking; snack bars on a diet
      st.cam = wide(2.6, 2.4);
      eat(B1, 'fbar', { facing: 0, look: 0 });
      st.focus = st.cam.pos.distanceTo(V(TX, 0.9, TZ)); st.cInf = 3; break;
    case 2: { // seventy calories each; says so on the box
      st.cam = med(1.5, 1.35);
      const up = smooth((f - 108) / 10);
      st.box70 = [TX + 0.04, 0.75 + 0.24 * up, TZ + 0.12];
      tariq({ expr: f > 150 ? 'nervous' : 'neutral', facing: 0, look: 0.1, hands: [handAt(-0.07, 0.72 + 0.24 * up), handAt(0.15, 0.72 + 0.24 * up)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.0, TZ)); st.cInf = 4; st.flash = f < 110 ? 0.4 * (1 - (f - 105) / 5) : 0; break;
    }
    case 3: // needs 3200 a day; forty-six bars
      st.cam = wide(2.4, 2.2);
      st.box70 = [TX + 0.42, 0.53, TZ - 0.12];
      tariq({ expr: f > 290 ? 'dazed' : 'nervous', facing: 0, look: 0, headTilt: f > 290 ? 5 * Math.sin(f * 0.15) : 0, hands: [handAt(-0.14, 0.62), handAt(0.14, 0.62)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 0.9, TZ)); st.cInf = 3; st.kick = jolt(f, 303, 6); st.flash = f < 205 ? 0.4 * (1 - (f - 200) / 5) : 0; break;
    case 4: // phone: Bulking preset, sort by calories
      st.cam = camKeys([{ f: 326, pos: V(TX, 1.3, 1.5), look: V(TX, 0.95, -2.0), fov: 47 }, { f: 644, pos: V(TX, 1.29, 1.3), look: V(TX, 0.96, -2.0), fov: 46 }], s.a, 0);
      tariq({ prop: 'phone', expr: f > 600 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(TX, 0.9, TZ)); st.cInf = f < 340 ? 4 : 4 + 12 * smooth((f - 340) / 12); st.flash = f < 332 ? 1 - (f - 326) / 6 : 0;
      if (f > 630) st.cInf = 16 - 12 * smooth((f - 630) / 10); break;
    case 5: { // same size wrapper, four times the calories
      st.cam = med(1.5, 1.38);
      const up = smooth((f - 648) / 10), y = 0.72 + 0.4 * up;
      st.barA = [TX - 0.2, y + 0.07, TZ + 0.1]; st.barB = [TX + 0.2, y + 0.07, TZ + 0.1];
      tariq({ expr: f > 690 ? 'grin' : 'smile', facing: 0, look: f < 682 ? -0.5 : 0.5, hands: [handAt(-0.2, y), handAt(0.2, y)] });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.0, TZ)); st.cInf = 4; st.flash = f < 650 ? 0.4 * (1 - (f - 645) / 5) : 0; break;
    }
    case 6: { // reads the box before he buys it (snack aisle)
      const AX = 100;
      st.hideSign = false;
      st.cam = camKeys([{ f: 745, pos: V(AX + 0.1, 1.55, 1.4), look: V(AX + 0.0, 1.1, -3.0), fov: 48 }, { f: 828, pos: V(AX + 0.1, 1.54, 1.15), look: V(AX + 0.0, 1.12, -3.0), fov: 47 }], f, 0);
      const up = smooth((f - 752) / 10);
      st.box280 = [AX + 0.04, 0.85 + 0.3 * up, -1.85];
      tariq({ mode: 'stand', expr: f > 800 ? 'grin' : 'stern', facing: 0, look: 0.1, hands: [handAt(-0.07, 0.82 + 0.3 * up), handAt(0.15, 0.82 + 0.3 * up)] }, AX, -2.0, false);
      st.focus = st.cam.pos.distanceTo(V(AX, 1.2, -2.0)); st.cInf = 3; st.flash = f < 750 ? 0.5 * (1 - (f - 745) / 5) : 0; break;
    }
    case 7: { // the 70-cal bars? gym buddy took them. He's cutting.
      st.cam = wide(2.8, 2.6, -0.05, 46);
      eat(B7, 'clif', { facing: 0.3, look: f > 860 ? 0.7 : 0.2 });
      const k = biteK(f, BB, 5, 4, 5), op = { mode: 'stand', seed: 8, prop: 'fbar', propAng: EAT_ANG };
      st.box70 = [BX - 0.2, 0.98, BZ + 0.1];
      st.actors.push({ id: 'buddy', o: BUDDY, view: 'front', x: BX, y: 0, z: BZ, op: { ...op, blink: blinkAt(f, 3), overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BB) ? 'grin' : 'smile', facing: -0.3, look: -0.3,
        hands: [handAt(-0.2, 0.9), biteHand(BUDDY, op, k, [0.18, 0.95], 'fbar', EAT_ANG)] } });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.5)); st.cInf = 3; st.flash = f < 834 ? 0.4 * (1 - (f - 829) / 5) : 0; break;
    }
  }
  return st;
}
