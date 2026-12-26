// It's Hot Yoga — shot plan (30 fps). Menopause. Yoga studio (new set). Myth vs. fact list, told by Lauren.
// Denise (new, 50s, silver bun, glasses, lavender top) is in menopause; Bev (new, blonde ponytail, pink) hands out advice between
// poses; Theo (new) is on the third mat. Myth "skip snacks" → fact: hangry; myth "all in your head" → fact: her head is a sauna →
// Fitnibz: Health → Menopause, sort by Protein → Pure Protein Chocolate Mint Cookie bar (180 cal, 19 g protein) →
// twist (it was never what she thought): today it really wasn't menopause — the wall sign says HOT YOGA · 105°F.
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01 } from './kit.js';
import { SIGN } from './world.js';
export const TOTAL = 1005;
export const DENISE = { jacket: '#c39be0', pants: '#2a2a3a', boots: '#e0ac85', hat: 'hair', bun: true, hair: '#9a8c84', skin: '#e0ac85', collar: '#f4f1ea', glasses: true, nobuttons: true };
export const BEV = { jacket: '#f06ea9', pants: '#3b3f52', boots: '#f1c9a5', hat: 'pony', hair: '#f2c14e', skin: '#f1c9a5', collar: '#ffffff', nobuttons: true };
export const THEO = { jacket: '#2a9d8f', pants: '#3b3f52', boots: '#8a5a3c', hat: 'hair', hair: '#2a1a12', skin: '#8a5a3c', collar: '#ffffff', nobuttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 145 }, { id: 2, a: 146, b: 243 }, { id: 3, a: 244, b: 357 }, { id: 4, a: 358, b: 432 }, { id: 5, a: 433, b: 520 },
  { id: 6, a: 521, b: 845 }, { id: 7, a: 846, b: 958 }, { id: 8, a: 959, b: 1004 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const DX = 0, DZ = -0.6, BX = -1.4, BZ = -0.75, TX = 1.4, TZ = -0.9;
const mixH = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'studio', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, sweat: 0 };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  // yoga arms: 0 = rest, 1 = arms raised overhead (palms together above the head), 2 = arms out (warrior)
  const arms = (k, kind = 1) => { const up = kind === 1 ? [[-0.1, 2.02], [0.1, 2.02]] : [[-0.62, 1.42], [0.62, 1.42]]; return [handAt(...mixH([-0.2, 0.86], up[0], k)), handAt(...mixH([0.2, 0.86], up[1], k))]; };
  const flow = (f0, kind) => smooth((f - f0) / 14) * (1 - smooth((f - f0 - 70) / 14));   // raise, hold, lower
  const denise = (op = {}) => put('denise', DENISE, DX, DZ, { expr: 'neutral', hands: rest, ...op });
  const bev = (op = {}) => put('bev', BEV, BX, BZ, { expr: 'smile', facing: 0.4, look: 0.7, hands: rest, ...op });
  const theo = (op = {}) => put('theo', THEO, TX, TZ, { expr: 'neutral', hands: rest, ...op });
  const two = () => still(V(-0.7, 1.45, 3.3), V(-0.7, 1.44, 3.16), V(-0.7, 1.15, -0.7), 56);
  switch (s.id) {
    case 1: { // Denise is in menopause, and her yoga class is full of advice. (wide studio, the class in a raised-arms pose)
      st.cam = still(V(0.0, 1.65, 5.1), V(0.0, 1.64, 5.0), V(0.0, 1.15, -1.5), 58);
      const k = flow(10, 1);
      denise({ hands: arms(k), expr: 'neutral' }); theo({ hands: arms(flow(16, 1)) });
      bev({ hands: arms(flow(4, 1)), facing: 0.3, look: 0.5, expr: f > 90 ? 'grin' : 'smile' });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = 0.8; break;
    }
    case 2: { // Myth: "Skip snacks, you'll feel lighter." (Bev leans over, wagging a finger)
      st.cam = two();
      const wag = Math.sin(f * 0.5) * 0.05;
      bev({ expr: 'grin', facing: 0.5, look: 0.8, hands: [rest[0], handAt(0.34 + wag, 1.32)] });
      denise({ expr: 'neutral', facing: -0.4, look: -0.7, hands: arms(0.0) });
      st.focus = st.cam.pos.distanceTo(V(-0.7, 1.2, -0.7)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // Fact: she feels hangry by downward dog. (Denise in warrior arms, grumpy; stomach growl wobble)
      st.cam = still(V(0.15, 1.45, 2.6), V(0.15, 1.44, 2.45), V(0.0, 1.15, DZ), 50);
      const k = smooth((f - 250) / 12), growl = f >= 300 && f < 318 ? Math.sin((f - 300) * 1.2) * 0.02 : 0;
      denise({ expr: f > 290 ? 'stern' : 'neutral', facing: 0, look: 0, hands: arms(k, 2), headTilt: growl * 120 });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = 1.8; st.flash = fin(); break;
    }
    case 4: { // Myth: "It's all in your head." (Bev taps her temple)
      st.cam = two();
      const tap = 1.68 + 0.02 * Math.sin(f * 0.6);
      bev({ expr: 'grin', facing: 0.5, look: 0.8, hands: [rest[0], handAt(0.16, tap)] });
      denise({ expr: 'stern', facing: -0.4, look: -0.7 });
      st.focus = st.cam.pos.distanceTo(V(-0.7, 1.2, -0.7)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 5: { // Fact: her head is a sauna. (Denise fans her face with her hand; sweat drops + heat waves)
      st.cam = still(V(0.15, 1.5, 2.3), V(0.15, 1.49, 2.15), V(0.0, 1.2, DZ), 50);
      const fan = Math.sin(f * 0.7) * 0.06;
      denise({ expr: 'shock', facing: 0, look: 0, hands: [rest[0], handAt(0.24 + fan, 1.55)] });
      st.sweat = smooth((f - 440) / 10);
      st.focus = st.cam.pos.distanceTo(V(DX, 1.3, DZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 6: { // So, Fitnibz. Health: Menopause, sort by protein → Pure Protein Mint Cookie bar (phone left, Denise right)
      st.cam = still(V(-0.36, 1.5, 2.2), V(-0.36, 1.49, 2.1), V(-0.36, 1.2, DZ), 50);
      denise({ prop: 'phone', expr: f > 700 ? 'smile' : 'neutral', facing: -0.1, look: -0.3, hands: [rest[0], handAt(0.17, 1.08)] });
      bev({ expr: 'smile', facing: 0.5, look: 0.8 });
      st.sweat = 0.5;
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.flash = fin(0.4);
      st.cInf = 2 + 10 * smooth((f - 524) / 10) * (1 - smooth((f - 834) / 10)); break;
    }
    case 7: { // Final fact: today, it really wasn't menopause. (two-shot, Denise looks around; Bev and Theo are sweating too)
      st.cam = still(V(0.0, 1.6, 5.2), V(0.0, 1.59, 5.05), V(0.0, 1.15, -0.9), 62);
      const look = smooth((f - 900) / 10);
      denise({ expr: f > 905 ? 'shock' : 'neutral', facing: lerp(0, 0.6, look), look: lerp(0, 1, look), hands: [rest[0], handAt(0.26 + Math.sin(f * 0.75) * 0.05, 1.55)] });
      bev({ expr: 'nervous', facing: 0.3, look: 0.4, hands: [handAt(-0.26 + Math.sin(f * 0.7) * 0.05, 1.55), rest[1]] });
      theo({ expr: 'nervous', facing: -0.3, look: -0.4, hands: [handAt(-0.24 + Math.sin(f * 0.8) * 0.05, 1.55), rest[1]] });
      st.sweat = 1; st.sweatAll = true;
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 8: { // It's hot yoga. (the sign: HOT YOGA · 105°F, with Theo fanning himself beside it)
      st.cam = still(V(0.9, 1.7, 1.2), V(1.0, 1.7, 1.05), V(SIGN.x, 1.75, SIGN.z + 0.1), 50);
      st.focus = st.cam.pos.distanceTo(V(SIGN.x, SIGN.y, SIGN.z)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
