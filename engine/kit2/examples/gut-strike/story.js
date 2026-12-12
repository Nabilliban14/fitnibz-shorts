// Thirty-Eight Trillion on Strike — shot plan (30 fps). Leo (new) at his standing desk (x 0) + the gut city of microbe workers (x 100).
import { clamp01, smooth, backOut, V, camKeys, blinkAt, handAt, biteK, biteHand } from './kit.js';
import { LINEX, LINEZ } from './world.js';
export const TOTAL = 1072;
export const LEO = { jacket: '#2a9d8f', pants: '#3b3f52', boots: '#ffffff', hat: 'cap', cap: '#e8483f', hair: '#1f1410', skin: '#8a5a3a', collar: '#ffd84a', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 64 }, { id: 2, a: 65, b: 118 }, { id: 3, a: 119, b: 219 }, { id: 4, a: 220, b: 317 }, { id: 5, a: 318, b: 416 },
  { id: 6, a: 417, b: 792 }, { id: 7, a: 793, b: 831 }, { id: 8, a: 832, b: 897 }, { id: 9, a: 898, b: 973 }, { id: 10, a: 974, b: 1071 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const LX = 0.2, LZ = -1.15; // Leo standing at the right end of his standing desk
export const CANF = [360, 374, 387], SIPS = [802];
const GX = 100; // gut set offset
const hopAt = (f, i, speed = 0.28, amp = 1) => amp * Math.max(0, Math.sin(f * speed + i * 1.9));
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'desk', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cans: null, kefirDesk: false, kimDesk: false, gut: null };
  const leo = (op) => st.actors.push({ id: 'leo', o: LEO, view: 'front', x: LX, y: 0, z: LZ, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 4), ...op } });
  const typing = () => [handAt(-0.42, 1.04 + 0.025 * Math.max(0, Math.sin(f * 0.9))), handAt(-0.24, 1.04 + 0.025 * Math.max(0, Math.sin(f * 0.9 + 2)))];
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const deskWide = () => still(V(-0.25, 1.6, 2.6), V(-0.25, 1.58, 2.4), V(-0.3, 1.05, -1.2), V(-0.3, 1.06, -1.2), 44);
  const deskFocus = () => { st.focus = st.cam.pos.distanceTo(V(LX, 1.25, LZ)); st.cInf = 3; };
  // gut-city helpers (local x/z, the set lives at x 100)
  const gutCam = (p0, p1, l0, l1, fov0, fov1 = fov0) => still(V(GX + p0[0], p0[1], p0[2]), V(GX + p1[0], p1[1], p1[2]), V(GX + l0[0], l0[1], l0[2]), V(GX + l1[0], l1[1], l1[2]), fov0, fov1);
  const gutFocus = (z = LINEZ) => { st.focus = st.cam.pos.distanceTo(V(GX, 0.5, z)); st.cInf = 2; };
  switch (s.id) {
    case 1: // Leo is working on his gut health
      st.cam = deskWide(); leo({ expr: 'smile', facing: 0, look: 0.1, hands: typing() }); deskFocus(); break;
    case 2: { // and thirty-eight trillion tiny workers… (push in on his stomach)
      const k = smooth((f - 65) / 50);
      st.cam = camKeys([{ f: 65, pos: V(-0.2, 1.55, 2.3), look: V(-0.2, 1.05, -1.2), fov: 44 }, { f: 118, pos: V(LX, 1.05, 0.4), look: V(LX, 0.92, -1.15), fov: 28 }], f, 0);
      leo({ expr: f > 80 ? 'shock' : 'smile', facing: 0, look: 0, headTilt: f > 80 ? -6 : 0, hands: [handAt(-0.15, 0.82), handAt(0.15, 0.82)] });
      st.focus = st.cam.pos.distanceTo(V(LX, 0.95, LZ)); st.cInf = 3 + 4 * k; st.flash = f > 112 ? (f - 112) / 6 : 0; break;
    }
    case 3: { // …in his stomach just went on strike
      st.set = 'gut';
      const strike = f >= 189, up = smooth((f - 189) / 8);
      st.cam = gutCam([0.2, 1.25, 3.1], [0.2, 1.22, 2.85], [0.2, 0.42, -2.2], [0.2, 0.42, -2.2], 46);
      st.gut = { fsign: true, line: (i) => strike ? { x: LINEX[i], z: LINEZ, hop: hopAt(f, i, 0.42, 0.9), mood: 'angry', sign: 0, signUp: up } : { x: LINEX[i] + 0.06 * Math.sin(f * 0.1 + i), z: LINEZ + 0.05 * Math.cos(f * 0.08 + i * 2), hop: hopAt(f, i, 0.25, 0.5), mood: 'calm', sign: -1 } };
      gutFocus(); st.flash = f < 125 ? 1 - (f - 119) / 6 : 0; st.kick = f >= 189 && f < 196 ? f - 189 : 0; break;
    }
    case 4: // their signs say: send reinforcements
      st.set = 'gut';
      st.cam = gutCam([0.21, 1.0, 1.6], [0.21, 0.98, 1.45], [0.21, 0.48, -1.6], [0.21, 0.49, -1.6], 44);
      st.gut = { line: (i) => ({ vis: i >= 1 && i <= 3, x: LINEX[i], z: LINEZ, hop: hopAt(f, i, 0.42, 0.9), mood: 'angry', sign: 0, signUp: 1 }) };
      gutFocus(); st.cInf = 3; st.flash = fin(0.4); break;
    case 5: // Leo's lunch says: three energy drinks
      st.cam = deskWide(); st.cans = CANF;
      leo({ expr: f > 392 ? 'nervous' : 'grin', facing: -0.5, look: -0.7, headTilt: f > 392 ? 3 * Math.sin(f * 1.3) : 0, hands: [handAt(-0.3, 1.04), handAt(0.17, 0.85)] });
      deskFocus(); st.flash = fin(0.5); break;
    case 6: // asks Nibz: kefir + kimchi
      st.cam = camKeys([{ f: 417, pos: V(-0.25, 1.6, 2.5), look: V(-0.3, 1.05, -1.2), fov: 44 }, { f: 792, pos: V(-0.25, 1.58, 2.2), look: V(-0.3, 1.06, -1.2), fov: 43 }], f, 0);
      st.cans = [0, 0, 0];
      leo({ prop: 'phone', expr: f > 700 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      deskFocus(); st.cInf = f < 425 ? 3 : f < 778 ? 3 + 12 * smooth((f - 425) / 12) : 15 - 12 * smooth((f - 778) / 12); st.flash = fin(0.4); break;
    case 7: { // Day one (Leo sips kefir at his desk; kimchi jar beside the laptop)
      st.cam = still(V(-0.05, 1.55, 1.9), V(-0.05, 1.54, 1.75), V(-0.05, 1.15, -1.2), V(-0.05, 1.16, -1.2), 42);
      st.kimDesk = true;
      const k = biteK(f, SIPS, 6, 9, 7), ang = -1.0 * k, op = { mode: 'stand', seed: 9, prop: 'fshake', propAng: ang };
      leo({ prop: 'fshake', propAng: ang, overHead: true, expr: k > 0.5 ? 'shock' : 'smile', facing: 0, look: 0.1, hands: [handAt(0.17, 0.85), biteHand(LEO, op, k, [-0.3, 1.1], 'fshake', ang)] });
      deskFocus(); st.flash = fin(0.4); break;
    }
    case 8: { // the picket line goes quiet; the reinforcements arrive
      st.set = 'gut';
      st.cam = gutCam([0.2, 1.25, 3.0], [0.2, 1.23, 2.85], [0.2, 0.42, -2.0], [0.2, 0.42, -2.0], 46);
      const down = smooth((f - 838) / 12), welc = smooth((f - 866) / 8);
      st.gut = { fsign: true,
        line: (i) => { const w = (i === 0 || i === 4) && f >= 860;
          return { x: LINEX[i], z: LINEZ, hop: hopAt(f, i, 0.3, f > 866 ? 0.6 : 0.15), mood: f > 852 ? 'happy' : 'calm', sign: w ? 1 : 0, signUp: w ? welc : 1 - down }; },
        rein: (i) => { const t0 = 834 + i * 7, k = smooth((f - t0) / 22), tx = [-0.75, -0.25, 0.25, 0.75][i];
          return { vis: f >= t0, x: tx + (1 - k) * (2.6 - tx), z: -0.95, hop: hopAt(f, i, 0.5, 1), mood: 'happy', sign: i === 3 ? 0 : -1 }; },
      };
      gutFocus(-1.3); st.flash = fin(0.4); break;
    }
    case 9: { // Day three: there's a parade
      st.set = 'gut';
      st.cam = gutCam([0.1, 1.35, 3.3], [0.1, 1.35, 3.3], [0.1, 0.5, -2.0], [0.1, 0.5, -2.0], 46);
      const fx = -2.4 + 4.8 * clamp01((f - 898) / 75);
      st.gut = { parade: true, bunting: true, float: [GX - 100 + fx, 0, -0.75],
        line: (i) => ({ x: LINEX[i], z: LINEZ, hop: hopAt(f, i, 0.45, 0.9), mood: 'happy', sign: i === 0 || i === 4 ? 1 : -1 }),
        rein: (i) => ({ x: fx - 0.85 - i * 0.38, z: -0.75, hop: hopAt(f, i, 0.55, 1), mood: 'happy', sign: i === 3 ? 0 : -1 }) };
      gutFocus(-1.2); st.flash = fin(0.4); break;
    }
    case 10: { // Their next demand? Sauerkraut on Fridays.
      st.set = 'gut';
      st.cam = gutCam([0.2, 1.25, 3.0], [0.24, 1.08, 2.05], [0.2, 0.42, -1.8], [0.24, 0.55, -1.8], 46, 44);
      const up = smooth((f - 1004) / 9);
      st.gut = { bunting: true, parade: true,
        line: (i) => i === 2 ? { x: LINEX[i], z: LINEZ, hop: f > 1013 ? hopAt(f, i, 0.5, 0.8) : 0, mood: f > 1004 ? 'happy' : 'calm', sign: f >= 1000 ? 1 : -1, signUp: up }
          : { x: LINEX[i], z: LINEZ, hop: f > 1040 ? hopAt(f, i, 0.5, 0.8) : 0.15 * hopAt(f, i, 0.3), mood: f > 1040 ? 'happy' : 'calm', sign: -1 },
        rein: (i) => ({ x: [-0.75, -0.25, 0.25, 0.75][i], z: -0.95, hop: f > 1040 ? hopAt(f, i, 0.55, 0.8) : 0, mood: 'happy', sign: -1 }) };
      gutFocus(LINEZ); st.flash = fin(0.4); break;
    }
  }
  return st;
}
