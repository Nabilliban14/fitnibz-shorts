// Tiny Lunch, Mighty Protein — shot plan.
import { clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
export const TOTAL = 1005;
const ROSA = { jacket: '#e07a9a', pants: '#3b3f52', boots: '#5a3b2a', hat: 'pony', hair: '#3a2418', skin: '#e0b088', collar: '#fff1d6' };
const DOC = { jacket: '#ffffff', pants: '#4a5568', boots: '#2b2e36', hat: 'hair', hair: '#7a7a82', skin: '#c99067', collar: '#9fd4ff', tie: '#4f8fd6', lapel: true, glasses: true };
const HUB = { jacket: '#56a85e', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#3a2418', skin: '#d9a37a', build: 'stout', moustache: '#3a2418' };
const H = 100;
export const SHOTS = [
  { id: 1, a: 0, b: 100, set: 'home', food: ['meal'] }, { id: 2, a: 101, b: 165, set: 'home', food: ['meal'] },
  { id: 3, a: 166, b: 254, set: 'clinic' }, { id: 4, a: 255, b: 375, set: 'clinic' },
  { id: 5, a: 376, b: 679, set: 'home', food: [] }, { id: 6, a: 680, b: 752, set: 'home', food: ['protein'] },
  { id: 7, a: 753, b: 841, set: 'home', food: ['protein'] }, { id: 8, a: 842, b: 1004, set: 'home', food: ['protein', 'protein3'] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, food: s.food, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const rosa = (op, x = H, z = -0.62) => st.actors.push({ id: 'rosa', o: ROSA, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 6, blink: blinkAt(f, 3), overHead: !!op.hands, ...op } });
  const eat = (k, lift = 0.11, dx = 0.02) => [null, handAt(0.2 - (0.2 - dx) * k, 0.8 + (1.07 - lift - 0.8) * k)];
  const tcam = (a, b, z0, z1, fov = 44, lx = H) => camKeys([{ f: a, pos: V(lx + 0.12, 1.5, z0), look: V(lx, 1.0, -0.6), fov }, { f: b, pos: V(lx + 0.1, 1.48, z1), look: V(lx, 1.02, -0.6), fov: fov - 1 }], f, 0.0003);
  switch (s.id) {
    case 1: st.cam = tcam(0, 100, 2.6, 2.2); rosa({ expr: 'neutral', look: 0.1, prop: 'fork', hands: eat(0) }); st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.6)); st.cInf = 4; break;
    case 2: st.cam = tcam(101, 165, 2.6, 2.35); { const B = [108, 116, 124]; rosa({ expr: f < 139 ? (chewing(f, B) ? 'smile_closed' : 'smile') : 'relief', look: 0.1, prop: 'fork', hands: eat(biteK(f, B, 3, 2, 3)) }); } st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.6)); st.cInf = 6; st.kick = jolt(f, 139); break;
    case 3:
      st.cam = camKeys([{ f: 166, pos: V(0.1, 1.5, 3.2), look: V(0.08, 1.0, -1.1), fov: 50 }, { f: 254, pos: V(0.12, 1.48, 2.9), look: V(0.1, 1.02, -1.1), fov: 49 }], f, 0.0002);
      st.actors.push({ id: 'rosa', o: ROSA, view: 'front', x: -0.4, y: 0, z: -0.52, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 6, expr: f > 203 ? 'neutral' : 'smile', facing: 1, look: 0.5, blink: blinkAt(f, 3) } });
      st.actors.push({ id: 'doc', o: DOC, view: 'front', x: 0.8, y: 0, z: -1.3, op: { mode: 'stand', seed: 12, expr: 'smile', facing: -1, look: -0.5, blink: blinkAt(f, 5) } });
      st.focus = st.cam.pos.distanceTo(V(0.35, 1.2, -1.1)); st.cInf = 3; st.flash = f < 172 ? 1 - (f - 166) / 6 : 0; break;
    case 4:
      st.cam = camKeys([{ f: 255, pos: V(0.75, 1.5, 1.4), look: V(1.05, 1.15, -1.3), fov: 46 }, { f: 375, pos: V(0.78, 1.48, 1.05), look: V(1.05, 1.18, -1.3), fov: 45 }], f, 0);
      st.actors.push({ id: 'doc', o: DOC, view: 'front', x: 1.05, y: 0, z: -1.3, op: { mode: 'stand', seed: 12, expr: Math.floor(f / 7) % 2 ? 'smile' : 'grin', facing: 0, look: 0, blink: blinkAt(f, 5), wave: f > 340 ? 1 : 0, headTilt: f > 340 ? 4 : 0 } });
      st.focus = st.cam.pos.distanceTo(V(1.05, 1.4, -1.3)); st.cInf = 7; break;
    case 5: st.cam = tcam(376, 679, 2.3, 1.7); rosa({ prop: 'phone', expr: f > 560 ? 'grin' : 'smile', look: 0.2 }); st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.6)); st.cInf = f < 395 ? 5 : 5 + 12 * smooth((f - 395) / 12); st.flash = f < 382 ? 1 - (f - 376) / 6 : 0; break;
    case 6:
      st.cam = camKeys([{ f: 680, pos: V(H + 0.1, 1.38, 2.0), look: V(H, 0.98, -0.5), fov: 46 }, { f: 752, pos: V(H + 0.12, 1.4, 2.25), look: V(H, 1.0, -0.5), fov: 46 }], f, 0);
      rosa({ expr: 'smile', look: 0.1 }); st.focus = st.cam.pos.distanceTo(V(H, 0.8, -0.05)); st.cInf = 7; break;
    case 7: st.cam = tcam(753, 841, 2.2, 1.9); { const B = [766, 790]; rosa({ expr: f > 810 ? 'laugh' : chewing(f, B) ? 'smile_closed' : 'grin', look: 0.1, prop: 'fork', hands: eat(biteK(f, B)) }); } st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.6)); st.cInf = 5; st.kick = jolt(f, 812); break;
    case 8:
      st.cam = camKeys([{ f: 842, pos: V(H + 0.1, 1.55, 2.9), look: V(H + 0.05, 1.0, -0.6), fov: 48 }, { f: 1004, pos: V(H + 0.15, 1.52, 2.4), look: V(H + 0.1, 1.02, -0.6), fov: 47, roll: 2 }], f, 0);
      rosa({ expr: f > 960 ? 'shock' : 'smile', facing: 1, look: 0.6 }, H - 0.55);
      { const B = [900, 928, 956, 984]; st.actors.push({ id: 'hub', o: HUB, view: 'front', x: H + 0.55, y: 0, z: -0.62, blob: 0.4, op: { mode: 'sit', seat: 0.51, seed: 14, expr: f < 875 ? 'shock' : chewing(f, B) ? 'smile_closed' : 'grin', facing: -1, look: -0.4, blink: blinkAt(f, 6), prop: f >= 890 ? 'fork' : null, hands: f >= 890 ? [null, handAt(0.2 - 0.18 * biteK(f, B), 0.8 + (1.08 - 0.11 - 0.8) * biteK(f, B))] : null, overHead: true } }); }
      st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.7)); st.cInf = 4; st.flash = f < 848 ? 1 - (f - 842) / 6 : 0; st.kick = jolt(f, 966); break;
  }
  return st;
}
