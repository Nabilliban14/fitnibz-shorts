// 414 Times — shot plan (30 fps), day home set.
import { clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
import { PLATE } from './world.js';
export const TOTAL = 1020;
const JADE = { jacket: '#56a85e', pants: '#3b3f52', boots: '#f4f1ea', hat: 'pony', hair: '#2a1a12', skin: '#8d5a3b', collar: '#fff1d6' };
const BRAD = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#ffffff', hat: 'cap', cap: '#e8483f', skin: '#f1c9a5', bare: true, muscle: 0.6, build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 150 }, { id: 2, a: 151, b: 282 }, { id: 3, a: 283, b: 721 }, { id: 4, a: 722, b: 793 }, { id: 5, a: 794, b: 887 }, { id: 6, a: 888, b: 1019 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const JX = -2.4, JZ = -2.3, BX = -1.75, BZ = -2.05;        // kitchen two-shot
const SX = 0.55, SZ = -0.62, TX = 1.5, TZ = -0.3;         // Brad seated at the right chair, Jade standing at the table end
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', food: [], actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, wrap: null };
  const jade = (op, x = JX, z = JZ) => st.actors.push({ id: 'jade', o: JADE, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 2, blink: blinkAt(f, 1), ...op } });
  const brad = (op, x = BX, z = BZ) => st.actors.push({ id: 'brad', o: BRAD, view: 'front', x, y: 0, z, blob: 0.45, scale: 1.04, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 4), ...op } });
  const bradSit = (op) => st.actors.push({ id: 'brad', o: BRAD, view: 'front', x: SX, y: 0, z: SZ, blob: 0.4, scale: 1.04, op: { mode: 'sit', seat: 0.51 / 1.04, seed: 9, blink: blinkAt(f, 4), ...op } });
  const cam = (a, b, p0, p1, l, fov = 46) => camKeys([{ f: a, pos: p0, look: l, fov }, { f: b, pos: p1, look: l.clone().add(V(0, 0.005, 0)), fov }], f, 0);
  const tableCam = (a, b) => cam(a, b, V(1.02, 1.5, 3.0), V(1.02, 1.49, 2.85), V(1.02, 1.02, -0.5), 48);
  // Brad's hand target in world -> card units (scale 1.04)
  const bHand = (wx, wy) => handAt((wx - SX) / 1.04, wy / 1.04);
  switch (s.id) {
    case 1:
      st.cam = cam(0, 150, V(-2.08, 1.5, 0.85), V(-2.08, 1.49, 0.65), V(-2.08, 1.05, -2.2), 46);
      jade({ expr: f < 79 ? 'smile' : 'neutral', facing: 0.4, look: 0.5 });
      brad({ expr: 'neutral', facing: -0.5, look: -0.6 });
      st.focus = st.cam.pos.distanceTo(V(-2.08, 1.2, -2.2)); st.cInf = 3; break;
    case 2:
      st.cam = cam(151, 282, V(-2.08, 1.45, 0.8), V(-2.08, 1.44, 0.7), V(-2.08, 1.12, -2.2), 46);
      jade({ expr: f < 232 ? 'stern' : 'dazed', facing: 0.4, look: 0.5, headTilt: f >= 232 ? -4 : 0 });
      brad({ expr: 'onebrow', facing: -0.5, look: -0.6, hands: [handAt(-0.2, 1.0), handAt(0.2, 1.0)] });
      st.focus = st.cam.pos.distanceTo(V(-2.08, 1.3, -2.2)); st.cInf = 4; st.kick = jolt(f, 232, 5); break;
    case 3: // phone, seated at the middle chair
      st.cam = cam(283, 721, V(0.05, 1.45, 2.3), V(0.05, 1.44, 1.95), V(0, 1.0, -0.6), 45);
      st.actors.push({ id: 'jade', o: JADE, view: 'front', x: 0, y: 0, z: -0.62, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 2, blink: blinkAt(f, 1), prop: 'phone', expr: f > 670 ? 'grin' : 'smile', facing: 0, look: 0.1 } });
      st.wrap = [PLATE[0], PLATE[1] + 0.06, PLATE[2], 0, 0];
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.6)); st.cInf = f < 295 ? 4 : 4 + 12 * smooth((f - 295) / 12);
      st.flash = f < 289 ? 1 - (f - 283) / 6 : 0; if (f > 708) st.cInf = 16 - 12 * smooth((f - 708) / 10); break;
    case 4: { // Jade makes Brad a seitan wrap and hands it over
      st.cam = tableCam(722, 793);
      const lift = smooth((f - 752) / 8), pass = smooth((f - 760) / 14);
      const onPlate = [PLATE[0], PLATE[1] + 0.06, PLATE[2]], jh = [TX - 0.32, 0.95], bh = [SX + 0.22, 0.92];
      let wp;
      if (f < 752) wp = onPlate;
      else if (f < 760) wp = [onPlate[0] + (jh[0] - onPlate[0]) * lift, onPlate[1] + (jh[1] - onPlate[1]) * lift, onPlate[2] + (TZ + 0.1 - onPlate[2]) * lift];
      else wp = [jh[0] + (bh[0] - jh[0]) * pass, jh[1] + (bh[1] - jh[1]) * pass, TZ + 0.1 + (SZ + 0.12 - TZ - 0.1) * pass];
      st.wrap = [...wp, 0, 0];
      const roll = f < 752 ? 0.02 * Math.sin(f * 0.6) : 0;
      const jHands = f < 752 ? [handAt(-0.42 + roll, 0.86), handAt(-0.22 + roll, 0.86)] : f < 776 ? [null, handAt(wp[0] - TX + 0.04, wp[1] - 0.03)] : null;
      jade({ expr: 'smile', facing: -0.6, look: -0.6, hands: jHands }, TX, TZ);
      bradSit({ expr: f < 770 ? 'onebrow' : 'neutral', facing: 0.5, look: 0.6, hands: f >= 768 ? [null, bHand(wp[0] + 0.02, wp[1] - 0.03)] : null });
      st.focus = st.cam.pos.distanceTo(V(0.9, 1.0, -0.5)); st.cInf = 4; st.flash = f < 728 ? 1 - (f - 722) / 6 : 0; break;
    }
    case 5: { // Brad takes a bite. Then another.
      st.cam = cam(794, 887, V(1.02, 1.45, 2.6), V(1.02, 1.44, 2.5), V(1.02, 1.05, -0.5), 46);
      const B = [798, 840], k = biteK(f, B, 6, 6, 7);
      const rest = [SX + 0.22, 0.92], mouth = [SX + 0.13, 1.15];
      const wx = rest[0] + (mouth[0] - rest[0]) * k, wy = rest[1] + (mouth[1] - rest[1]) * k;
      st.wrap = [wx, wy, SZ + 0.12, 0, 0.25 * k, f > 812 ? 0.82 : 1 - 0.18 * clamp01((f - 806) / 4)];
      if (f > 852) st.wrap[5] = 0.64;
      bradSit({ expr: k > 0.6 ? 'shock' : chewing(f, B) ? 'smile_closed' : f > 812 ? 'grin' : 'neutral', overHead: k > 0.05, facing: 0, look: 0.2, hands: [null, bHand(wx + 0.02, wy - 0.03)] });
      jade({ expr: f > 812 ? 'grin' : 'smile', facing: -0.6, look: -0.6 }, TX, TZ);
      st.focus = st.cam.pos.distanceTo(V(0.75, 1.0, -0.55)); st.cInf = 5; break;
    }
    case 6: // 414: asking for seconds
      st.cam = tableCam(888, 1019);
      bradSit({ expr: f > 940 ? 'grin' : 'smile_closed', facing: 0.5, look: 0.6, hands: f > 940 ? [null, bHand(SX + 0.3, 1.25)] : null });
      jade({ expr: f > 960 ? 'laugh' : 'grin', facing: -0.6, look: -0.6 }, TX, TZ);
      st.focus = st.cam.pos.distanceTo(V(0.9, 1.0, -0.5)); st.cInf = 4; st.kick = jolt(f, 890, 5); break;
  }
  return st;
}
