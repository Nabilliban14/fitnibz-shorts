// Bulking on a Twelve-Hour Shift — shot plan (30 fps). Clinic / nurses' station (x 0) + hospital cafeteria (x 100).
// Tasha (new lead, nurse in blue scrubs with patch pockets, bun) stows three bulking snacks in her pockets, eats them between patients.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG, lerp } from './kit.js';
import { pocketAnchor } from './lib/toon.js';
export const TOTAL = 1000;
const SKIN = '#8a5a3c';
const TASHA0 = { jacket: '#2f7fd8', pants: '#2f7fd8', boots: '#ffffff', hat: 'hair', hair: '#2a1a14', bun: true, bunTie: '#f2c14e', skin: SKIN, collar: SKIN, nobuttons: true, pockets: true };
const P1 = { jacket: '#dff3f7', pants: '#9fb4c7', boots: '#c9ccd2', hat: 'bald', skin: '#f1c9a5', glasses: true, moustache: '#c9ccd2' };
const P2 = { jacket: '#f06ea9', pants: '#3b3f52', boots: '#ffffff', hat: 'pony', hair: '#c98a4a', skin: '#e0b088', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 92 }, { id: 2, a: 93, b: 218 }, { id: 3, a: 219, b: 440 }, { id: 4, a: 441, b: 594 },
  { id: 5, a: 595, b: 698 }, { id: 6, a: 699, b: 767 }, { id: 7, a: 768, b: 858 }, { id: 8, a: 859, b: 902 }, { id: 9, a: 903, b: 999, set: 'cafe' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const TX = 0.35, TZ = -1.0;
// stow moments (hand arrives in the pocket)
const IN1 = 556, IN2 = 676, IN3 = 748;
const BITE7 = [796, 826], BITE8 = [862, 884];
const toM = (pa) => [(pa.x - 300) * 0.00216, (975 - pa.y - 10 * pa.u) * 0.00216];
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'clinic', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, clock: 3.08, hidePoster: s.id >= 4 && s.id <= 8 };
  // pocket contents by frame
  const R = [], L = [];
  if (f >= IN1 && s.id < 7) R.push('clif'); if (f >= IN3 && s.id < 7) R.push('jerky'); if (f >= IN2 && s.id < 7) L.push('cookie');
  if (s.id === 7) { L.push('cookie'); R.push('jerky'); }
  if (s.id === 8) { if (f < 879) R.push('jerky'); }
  let o = { ...TASHA0, pk: [L, R] };
  if (s.id === 9) { const k = smooth((f - 909) / 9); o = { ...TASHA0, pkBig: Math.round(k * 10) / 10, pk: k > 0.05 ? [['cookie', 'clif', 'jerky', 'banana', 'clif'], ['jerky', 'clif', 'cookie', 'apple', 'jerky']] : [['cookie'], ['clif', 'jerky']] }; }
  const tasha = (op, x = TX, z = TZ) => st.actors.push({ id: 'tasha', o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 4, blink: blinkAt(f, 4), ...op } });
  const pocket = (side, op = {}) => toM(pocketAnchor(o, { mode: 'stand', seed: 4, ...op }, side));
  const still = (pos, look, fov = 46) => camKeys([{ f: s.a, pos, look, fov }, { f: s.b, pos, look, fov }], f, 0.0006);
  const REST0 = handAt(-0.2, 0.86);
  // hold an item up at the chest, then slide it into a pocket at `arrive`
  const stow = (prop, side, show, arrive) => {
    const up = [0.3, 1.2], pk = pocket(side), down = smooth((f - (arrive - 16)) / 16), back = smooth((f - (arrive + 10)) / 12);
    const raise = smooth((f - show) / 10);
    let h = lerp2(lerp2([0.2, 0.86], up, raise), pk, down); if (f > arrive + 10) h = lerp2(pk, [0.2, 0.86], back);
    return { prop: f < arrive ? prop : null, hands: [REST0, handAt(h[0], h[1])] };
  };
  const tz = (a, b) => (f >= a && f <= b ? 1 : 0);
  switch (s.id) {
    case 1: { // Tasha is a nurse, and she's bulking (flex on "bulking")
      st.cam = camKeys([{ f: 0, pos: V(0.2, 1.4, 2.7), look: V(0.25, 0.98, -1.5), fov: 45 }, { f: 92, pos: V(0.2, 1.38, 2.3), look: V(0.25, 0.98, -1.5), fov: 44 }], f, 0);
      const fl = smooth((f - 60) / 8);
      tasha({ expr: f > 62 ? 'grin' : 'smile', facing: 0, look: 0, hands: [handAt(-0.2, 0.86), handAt(lerp(0.2, 0.45, fl), lerp(0.86, 1.36, fl))], headTilt: f > 62 ? 4 : 0 });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.0, TZ)); st.cInf = 2; break;
    }
    case 2: { // twelve-hour shifts, zero lunch breaks: walks the floor, the clock spins 7 → 7
      st.cam = still(V(0.4, 1.5, 2.6), V(0.45, 1.25, -2.0), 50);
      const t = clamp01((f - 96) / 118); st.clock = 7 + 12 * smooth(t);
      const x = lerp(0.0, 0.75, clamp01((f - 93) / 110));
      tasha({ mode: f < 203 ? 'stroll' : 'stand', phase: f / 22, expr: f > 160 ? 'dazed' : 'neutral', facing: 0.2, look: 0.3, hands: [handAt(-0.2, 0.86), handAt(0.2, 0.86)] }, x, -1.35);
      st.focus = st.cam.pos.distanceTo(V(x, 1.0, -1.35)); st.cInf = 2; st.flash = f < 98 ? 0.4 * (1 - (f - 93) / 5) : 0; break;
    }
    case 3: { // phone: Goal Presets Bulking, Sort by Calories, three pocket snacks
      st.cam = camKeys([{ f: 219, pos: V(TX, 1.35, 1.8), look: V(TX, 1.1, -2.0), fov: 47 }, { f: 440, pos: V(TX, 1.35, 1.6), look: V(TX, 1.1, -2.0), fov: 46 }], f, 0);
      tasha({ prop: 'phone', expr: f > 400 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.1, TZ)); st.cInf = f < 228 ? 3 : 3 + 13 * smooth((f - 228) / 12);
      if (f > 424) st.cInf = 16 - 13 * smooth((f - 424) / 10); st.flash = f < 224 ? 0.4 * (1 - (f - 219) / 5) : 0; break;
    }
    case 4: case 5: case 6: { // countdown: each snack held up, then slid into a pocket
      const cfg = { 4: ['clif', 1, 452, IN1], 5: ['cookie', -1, 600, IN2], 6: ['jpouch', 1, 702, IN3] }[s.id];
      st.cam = camKeys([{ f: s.a, pos: V(TX - 0.05, 1.3, 1.95), look: V(TX, 1.15, -2.0), fov: 46 }, { f: s.b, pos: V(TX - 0.05, 1.3, 1.8), look: V(TX, 1.15, -2.0), fov: 45 }], f, 0);
      const sw = stow(cfg[0], cfg[1], cfg[2], cfg[3]);
      tasha({ ...sw, expr: f > cfg[3] ? 'grin' : 'smile', facing: 0, look: f < cfg[3] - 16 ? 0.3 : 0.0, headTilt: f > cfg[3] && f < cfg[3] + 14 ? 5 : 0 });
      st.focus = st.cam.pos.distanceTo(V(TX, 1.0, TZ)); st.cInf = 3; st.flash = f < s.a + 5 ? 0.35 * (1 - (f - s.a) / 5) : 0; break;
    }
    case 7: { // hour twelve: bites of the bar next to patient 1 (exam table)
      st.clock = 7.0;
      st.cam = still(V(0.0, 1.4, 3.3), V(0.0, 1.0, -1.5), 50);
      const x = 0.35, z = -1.05, op = { mode: 'stand', seed: 4, prop: 'clif', propAng: EAT_ANG }, k = biteK(f, BITE7, 5, 4, 5);
      const rest = toM(pocketAnchor(o, op, 1)); rest[1] += 0.12;
      tasha({ prop: 'clif', propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BITE7) ? 'smile' : 'neutral', facing: -0.3, look: f < 786 ? -0.6 : 0, hands: [REST0, biteHand(o, op, k, rest, 'clif', EAT_ANG)] }, x, z);
      st.actors.push({ id: 'p1', o: P1, view: 'front', x: -0.4, y: 0, z: -0.55, op: { mode: 'sit', seat: 0.51, seed: 9, blink: blinkAt(f, 9), expr: 'smile', facing: 0.4, look: 0.6, hands: [handAt(-0.16, 0.66), handAt(0.16, 0.66)] } });
      st.focus = st.cam.pos.distanceTo(V(0.0, 1.0, -0.8)); st.cInf = 2; st.flash = f < 773 ? 0.5 * (1 - (f - 768) / 5) : 0; break;
    }
    case 8: { // between patients: cookie bite (from the left pocket), then a jerky strip (from the right)
      st.cam = still(V(1.0, 1.4, 3.3), V(1.0, 1.0, -1.5), 50);
      const prop = f < 879 ? 'cookie' : 'jstick', op = { mode: 'stand', seed: 4, prop, propAng: EAT_ANG }, k = biteK(f, BITE8, 5, 4, 5);
      const rL = toM(pocketAnchor(o, op, -1)), rR = toM(pocketAnchor(o, op, 1)); rL[1] += 0.1; rR[1] += 0.1;
      const rest = lerp2(rL, rR, smooth((f - 874) / 6));
      tasha({ prop, propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BITE8) ? 'smile' : 'neutral', facing: 0.3, look: 0.4, hands: [REST0, biteHand(o, op, k, rest, prop, EAT_ANG)] }, 0.6, -1.05);
      st.actors.push({ id: 'p2', o: P2, view: 'front', x: 1.4, y: 0, z: -0.5, op: { mode: 'sit', seat: 0.51, seed: 11, blink: blinkAt(f, 11), expr: 'smile', facing: -0.4, look: -0.7, hands: [handAt(-0.16, 0.66), handAt(0.16, 0.66)] } });
      st.focus = st.cam.pos.distanceTo(V(1.0, 1.0, -0.8)); st.cInf = 2; st.flash = f < 864 ? 0.4 * (1 - (f - 859) / 5) : 0; break;
    }
    case 9: { // cafeteria: her pockets out-stock the empty counter
      const AX = 100;
      st.cam = camKeys([{ f: 903, pos: V(AX + 0.7, 1.4, 1.9), look: V(AX + 0.7, 1.15, -1.5), fov: 48 }, { f: 955, pos: V(AX + 0.7, 1.4, 1.9), look: V(AX + 0.7, 1.15, -1.5), fov: 48 },
        { f: 955.004, pos: V(AX + 0.1, 1.5, 2.85), look: V(AX + 0.1, 1.12, -2.2), fov: 54 }, { f: 999, pos: V(AX + 0.1, 1.5, 2.85), look: V(AX + 0.1, 1.12, -2.2), fov: 54 }], f, 0);
      tasha({ expr: f > 912 ? 'grin' : 'smile', facing: -0.2, look: f > 955 ? -0.6 : 0, hands: [handAt(-0.27, 0.98), handAt(0.27, 0.98)], headTilt: f > 912 ? 3 * Math.sin((f - 912) * 0.2) : 0 }, AX + 0.75, -1.25);
      st.focus = st.cam.pos.distanceTo(V(AX + 0.5, 1.0, -1.6)); st.cInf = 2; st.kick = jolt(f, 910, 6); st.flash = f < 908 ? 0.4 * (1 - (f - 903) / 5) : 0; break;
    }
  }
  return st;
}
