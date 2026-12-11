// Before Nine A.M. — shot plan (30 fps). Day kitchen (x 0): Maya + roommate Gia; open fridge (x 100) for the grab and the hiding spot.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, biteHand, lerp } from './kit.js';
export const TOTAL = 978;
const MAYA = { jacket: '#c39be0', pants: '#5a4a7a', boots: '#f4f1ea', hat: 'pony', hair: '#1f140f', skin: '#d9a37a', collar: '#ffffff' };
const GIA = { jacket: '#f2c14e', pants: '#2f3448', boots: '#e8483f', hat: 'hair', hair: '#7a3b1f', skin: '#f1c9a5', collar: '#ffffff', glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 145 }, { id: 2, a: 146, b: 311 }, { id: 3, a: 312, b: 699 },
  { id: 4, a: 700, b: 839, set: 'fridge' }, { id: 5, a: 840, b: 897 }, { id: 6, a: 898, b: 977, set: 'fridge' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = -2.55, MZ = -2.2, GX = -1.85, GZ = -2.4, FX = 100, FMX = 99.32, FMZ = -2.05;
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set || 'home', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, food: [] };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: id.length * 3 + 1, blink: blinkAt(f, id.length), ...op } });
  const sip = (o, starts, prop, rest = [0.17, 0.84]) => { const k = biteK(f, starts, 6, 9, 7), ang = -1.0 * k;
    return { prop, propAng: ang, overHead: true, hands: [handAt(-0.14, 0.8), biteHand(o, { mode: 'stand', seed: 9, prop, propAng: ang }, k, rest, prop, ang)], expr: k > 0.5 ? 'shock' : 'smile', k }; };
  const kit = (z0, z1, x = MX + 0.1, fov = 47) => camKeys([{ f: s.a, pos: V(x, 1.5, z0), look: V(x, 1.1, -2.8), fov }, { f: s.b, pos: V(x, 1.5, z1), look: V(x, 1.11, -2.8), fov: fov - 1 }], f, 0);
  const fcam = () => camKeys([{ f: s.a, pos: V(FX - 0.42, 1.5, 0.9), look: V(FX - 0.42, 1.12, -2.6), fov: 48 }, { f: s.b, pos: V(FX - 0.42, 1.5, 0.75), look: V(FX - 0.42, 1.13, -2.6), fov: 47 }], f, 0);
  switch (s.id) {
    case 1: // Maya has PCOS; morning coffee comes in a bottle
      st.cam = kit(1.3, 1.1);
      put('maya', MAYA, MX, MZ, { prop: f > 100 ? 'frap' : null, overHead: true, expr: f > 100 ? 'grin' : 'smile', facing: 0, look: 0, hands: [handAt(-0.14, 0.82), handAt(0.2, f > 100 ? 1.0 : 0.82)] });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = 3; break;
    case 2: { // Frappuccino Mocha; 46 g sugar; before nine
      st.cam = kit(0.7, 0.55);
      const e = sip(MAYA, [158, 196], 'frap');
      put('maya', MAYA, MX, MZ, { ...e, expr: f > 226 ? 'nervous' : e.expr, facing: 0, look: 0.1, headTilt: f > 268 ? 4 * Math.sin((f - 268) / 6) : 0 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 4; st.flash = f < 151 ? 0.4 * (1 - (f - 146) / 5) : 0; st.kick = jolt(f, 228, 6); break;
    }
    case 3: // phone: Health PCOS, Low Glycemic, sort Protein
      st.cam = camKeys([{ f: 312, pos: V(MX + 0.1, 1.5, 0.8), look: V(MX + 0.1, 1.1, -2.8), fov: 47 }, { f: 699, pos: V(MX + 0.1, 1.5, 0.6), look: V(MX + 0.1, 1.11, -2.8), fov: 46 }], s.a, 0);
      put('maya', MAYA, MX, MZ, { prop: 'phone', expr: f > 640 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.2, MZ)); st.cInf = f < 324 ? 4 : 4 + 12 * smooth((f - 324) / 12); st.flash = f < 318 ? 1 - (f - 312) / 6 : 0;
      if (f > 684) st.cInf = 16 - 12 * smooth((f - 684) / 10); break;
    case 4: { // still coffee; still a cold bottle from the fridge (grab, then sip)
      st.cam = fcam(); st.hidden = 2;
      const shelf = [0.62, 1.12], out = [0.2, 0.92];
      const inn = smooth((f - 704) / 12), back = smooth((f - 726) / 12), h = lerp2(lerp2([0.17, 0.84], shelf, inn), out, back);
      if (f < 760) put('maya', MAYA, FMX, FMZ, { prop: f > 722 ? 'ppcafe' : null, overHead: true, expr: f > 730 ? 'grin' : 'smile', facing: 0.5, look: 0.5, hands: [handAt(-0.14, 0.8), handAt(h[0], h[1])] });
      else { const e = sip(MAYA, [774], 'ppcafe', [0.2, 0.92]); put('maya', MAYA, FMX, FMZ, { ...e, expr: f > 800 ? 'grin' : e.expr, facing: 0.2, look: 0.2 }); }
      st.focus = st.cam.pos.distanceTo(V(FMX, 1.2, FMZ)); st.cInf = 3; st.flash = f < 705 ? 0.5 * (1 - (f - 700) / 5) : 0; break;
    }
    case 5: { // then her roommate tried one
      st.cam = kit(1.6, 1.45, -2.25, 46);
      const e = sip(GIA, [848], 'ppcafe');
      put('gia', GIA, GX, GZ, { ...e, expr: f > 866 ? 'grin' : e.expr, facing: -0.2, look: -0.2 });
      put('maya', MAYA, MX - 0.25, MZ + 0.15, { expr: f > 866 ? 'shock' : 'neutral', facing: 0.5, look: 0.7, hands: [handAt(-0.14, 0.84), handAt(0.14, 0.84)] });
      st.focus = st.cam.pos.distanceTo(V(-2.2, 1.2, -2.3)); st.cInf = 3; st.flash = f < 845 ? 0.4 * (1 - (f - 840) / 5) : 0; st.kick = jolt(f, 868, 6); break;
    }
    case 6: { // now Maya hides them behind the broccoli
      st.cam = fcam();
      const reach = smooth((f - 902) / 14), back = smooth((f - 930) / 12), behind = [0.72, 1.18], rest = [0.17, 0.84];
      const h = lerp2(lerp2(rest, behind, reach), rest, back);
      st.hidden = f > 924 ? 3 : 2;
      put('maya', MAYA, FMX, FMZ, { prop: f <= 924 ? 'ppcafe' : null, overHead: true, expr: f > 940 ? 'grin' : 'stern', facing: f > 940 ? 0 : 0.5, look: f > 940 ? 0 : 0.6, hands: [handAt(-0.14, 0.82), handAt(h[0], h[1])] });
      st.focus = st.cam.pos.distanceTo(V(FMX, 1.2, FMZ)); st.cInf = 3; st.flash = f < 903 ? 0.5 * (1 - (f - 898) / 5) : 0; break;
    }
  }
  return st;
}
