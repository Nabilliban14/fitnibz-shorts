// The Bulk Bowl — shot plan (30 fps). Cafeteria (x 0): Deon (new lead) at the long table; broadcast booth (x 100): two commentators.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG, lerp } from './kit.js';
export const TOTAL = 933;
const DEON = { jacket: '#7cc36a', pants: '#2f3448', boots: '#f4f1ea', hat: 'cap', cap: '#e8483f', skin: '#6b4630', collar: '#6b4630', nobuttons: true };
const ANN = { jacket: '#3b3f52', pants: '#2f3448', boots: '#22252b', hat: 'hair', hair: '#8a8f99', skin: '#f1c9a5', collar: '#ffffff', tie: '#e8483f', moustache: '#8a8f99', headset: true };
const COH = { jacket: '#e8833a', pants: '#3b3f52', boots: '#22252b', hat: 'pony', hair: '#2a1a14', skin: '#c99067', collar: '#ffffff', headset: '#2b2e36' };
const D1 = { jacket: '#c39be0', pants: '#3b3f52', boots: '#ffffff', hat: 'hair', hair: '#5a3b22', skin: '#e0b088', collar: '#ffffff' };
const D2 = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#ffffff', hat: 'pony', hair: '#c98a4a', skin: '#f1c9a5', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 162 }, { id: 2, a: 163, b: 217 }, { id: 3, a: 218, b: 334 }, { id: 4, a: 335, b: 357 },
  { id: 5, a: 358, b: 700 }, { id: 6, a: 701, b: 819 }, { id: 7, a: 820, b: 932, set: 'booth' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const SEATZ = -0.62, SEAT = 0.51;
export const BITE2 = [184, 203], BITE6 = [742, 768], TD = 702;
export const GRAPE_UP = 880;
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'cafe', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, wrappers: f >= 730 && f < 820 };
  const OP = { mode: 'sit', seat: SEAT, seed: 14, facing: 0 };
  const deon = (op) => st.actors.push({ id: 'deon', o: DEON, view: 'front', x: 0, y: 0, z: SEATZ, blob: 0.4, op: { ...OP, blink: blinkAt(f, 3), ...op } });
  const diners = () => {
    st.actors.push({ id: 'd1', o: D1, view: 'front', x: -1.9, y: 0, z: -1.52, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 21, blink: blinkAt(f, 7), expr: 'smile', facing: 0.4, look: 0.5, hands: [handAt(-0.14, 0.86), handAt(0.14, 0.86)] } });
    st.actors.push({ id: 'd2', o: D2, view: 'front', x: -2.6, y: 0, z: -1.52, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 23, blink: blinkAt(f, 9), expr: 'smile', facing: 0.5, look: 0.6, hands: [handAt(-0.14, 0.86), handAt(0.14, 0.86)] } });
  };
  const REST = [handAt(-0.15, 0.84), handAt(0.15, 0.84)];
  const still = (pos, look, fov = 46) => camKeys([{ f: s.a, pos, look, fov }, { f: s.b, pos, look, fov }], f, 0.0005);
  const foc = (p = V(0, 1.0, SEATZ)) => st.cam.pos.distanceTo(p);
  switch (s.id) {
    case 1: { // live from the cafeteria: broadcast crane-down onto Deon's table; he waves on his name
      st.cam = camKeys([{ f: 0, pos: V(0.0, 2.4, 4.2), look: V(0.0, 1.0, -1.2), fov: 50 }, { f: 120, pos: V(0.0, 1.55, 2.75), look: V(0.0, 1.0, -0.9), fov: 48 }, { f: 162, pos: V(0.0, 1.52, 2.6), look: V(0.0, 1.0, -0.9), fov: 48 }], f, 0);
      const wv = f > 52 && f < 100 ? smooth((f - 52) / 6) * (1 - smooth((f - 92) / 8)) : 0;
      deon({ expr: f > 52 && f < 110 ? 'grin' : 'smile', look: 0, hands: [REST[0], wv > 0.01 ? handAt(lerp(0.15, 0.32, wv), lerp(0.84, 1.42, wv) + 0.04 * Math.sin(f * 0.9) * wv) : REST[1]] });
      st.focus = foc(); st.cInf = 1.5; break;
    }
    case 2: { // he opens with a side salad: two sad bites
      st.cam = still(V(0.05, 1.36, 2.35), V(0.0, 1.02, -0.8), 46);
      const op = { ...OP, prop: 'fork', propAng: EAT_ANG }, k = biteK(f, BITE2, 5, 4, 5);
      deon({ prop: 'fork', propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BITE2) ? 'nervous' : 'neutral', look: 0.1, hands: [REST[0], biteHand(DEON, op, k, [0.1, 0.84], 'fork', EAT_ANG)] });
      st.focus = foc(); st.cInf = 2.5; st.flash = f < 168 ? 0.4 * (1 - (f - 163) / 5) : 0; break;
    }
    case 3: { // instant replay from the high broadcast cam + telestrator; turnover, 90 on the board
      st.cam = still(V(0.65, 1.8, 2.4), V(0.0, 1.02, -0.5), 46);
      const op = { ...OP, prop: 'fork', propAng: EAT_ANG }, k = biteK(f, [226], 9, 10, 9);
      deon({ prop: 'fork', propAng: EAT_ANG, overHead: true, expr: f > 256 ? 'nervous' : k > 0.6 ? 'shock' : 'neutral', look: f > 256 ? 0.2 : 0, headTilt: f > 258 && f < 290 ? 4 * Math.sin((f - 258) / 3) : 0, hands: [REST[0], biteHand(DEON, op, k, [0.1, 0.84], 'fork', EAT_ANG)] });
      st.focus = foc(V(0, 0.9, -0.3)); st.cInf = 1.5; st.flash = f < 223 ? 0.55 * (1 - (f - 218) / 5) : 0; st.kick = jolt(f, 256, 6); break;
    }
    case 4: { // TIMEOUT! — hands make a T
      st.cam = still(V(0.0, 1.4, 2.6), V(0.0, 1.12, -0.8), 48);
      const t = smooth((f - 336) / 5);
      deon({ expr: 'stern', look: 0, overHead: true, hands: [handAt(lerp(-0.15, -0.34, t), lerp(0.84, 1.2, t)), handAt(lerp(0.15, 0.34, t), lerp(0.84, 1.2, t))] });
      st.focus = foc(); st.cInf = 2; st.kick = jolt(f, 336, 6); st.flash = f < 340 ? 0.5 * (1 - (f - 335) / 5) : 0; break;
    }
    case 5: { // phone: Bulking preset, sort by calories
      st.cam = camKeys([{ f: 358, pos: V(0.0, 1.36, 2.45), look: V(0.0, 1.06, -0.8), fov: 46 }, { f: 700, pos: V(0.0, 1.36, 2.3), look: V(0.0, 1.06, -0.8), fov: 46 }], f, 0);
      deon({ prop: 'phone', expr: f > 600 ? 'grin' : 'smile', look: 0.1 });
      st.focus = foc(); st.cInf = f < 366 ? 2 : 2 + 14 * smooth((f - 366) / 12); if (f > 678) st.cInf = 16 - 14 * smooth((f - 678) / 10); break;
    }
    case 6: { // TOUCHDOWN: bar spiked overhead, then two real bites; buzzer at the bell
      st.cam = still(V(0.2, 1.5, 3.0), V(0.0, 1.2, -0.8), 50);
      const up = f < 736 ? smooth((f - TD) / 6) * (1 - smooth((f - 726) / 8)) : 0;
      const op = { ...OP, prop: 'clif', propAng: EAT_ANG }, k = biteK(f, BITE6, 5, 4, 5);
      let hand = biteHand(DEON, op, k, [0.14, 0.88], 'clif', EAT_ANG);
      if (up > 0.001) { const h = handAt(0.24, 1.78 + 0.03 * Math.sin(f * 0.8)); hand = [lerp(hand[0], h[0], up), lerp(hand[1], h[1], up)]; }
      const lh = up > 0.001 ? (() => { const h = handAt(-0.26, 1.72 + 0.03 * Math.sin(f * 0.8 + 1)), r = REST[0]; return [lerp(r[0], h[0], up), lerp(r[1], h[1], up)]; })() : REST[0];
      deon({ prop: 'clif', propAng: up > 0.5 ? 0 : EAT_ANG, overHead: true, expr: up > 0.3 ? 'grin' : k > 0.6 ? 'shock' : chewing(f, BITE6) ? 'smile' : 'grin', look: 0, hands: [lh, hand] });
      st.focus = foc(); st.cInf = 2; st.kick = jolt(f, TD, 7) || jolt(f, 796, 6); st.flash = f < 706 ? 0.5 * (1 - (f - 701) / 5) : 0; break;
    }
    case 7: { // the booth: "my lunch is one grape"
      const AX = 100;
      st.cam = camKeys([{ f: 820, pos: V(AX, 1.28, 2.95), look: V(AX, 1.02, -1.0), fov: 44 }, { f: 932, pos: V(AX, 1.28, 2.8), look: V(AX, 1.02, -1.0), fov: 44 }], f, 0);
      const g = smooth((f - GRAPE_UP) / 10), gh = lerp2([0.16, 0.86], [0.2, 1.24], g);
      st.actors.push({ id: 'ann', o: ANN, view: 'front', x: AX - 0.42, y: 0, z: -0.92, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 31, blink: blinkAt(f, 5), expr: f > 905 ? 'neutral' : 'grin', facing: f > 905 ? 0 : 0.2, look: f > 905 ? 0 : 0.3,
        prop: f > GRAPE_UP - 4 ? 'grape' : null, overHead: true, hands: [handAt(-0.16, 0.86), handAt(gh[0], gh[1])] } });
      st.actors.push({ id: 'coh', o: COH, view: 'front', x: AX + 0.42, y: 0, z: -0.92, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: 33, blink: blinkAt(f, 8), expr: f > 912 ? 'shock' : 'smile', facing: -0.35, look: f > 890 ? -0.7 : -0.2, hands: [handAt(-0.16, 0.86), handAt(0.16, 0.86)] } });
      st.focus = st.cam.pos.distanceTo(V(AX, 1.1, -0.9)); st.cInf = 1.5; st.flash = f < 825 ? 0.5 * (1 - (f - 820) / 5) : 0; break;
    }
  }
  return st;
}
