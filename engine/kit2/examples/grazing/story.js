// He's Not Bulking, He's Grazing — shot plan.
import { clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, biteK, chewing } from './kit.js';
export const TOTAL = 943;
const MARCUS0 = { jacket: '#4f8fd6', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#c99067', bare: true, sleeve: true, muscle: 0 };
export const MARCUS = (m = 0) => ({ ...MARCUS0, muscle: m, build: m > 0.5 ? 'stout' : 'adult' });
const TANK = { jacket: '#e8483f', pants: '#2b2e36', boots: '#ffffff', hat: 'cap', cap: '#2b2e36', skin: '#f1c9a5', bare: true, muscle: 1, build: 'stout' };
const H = 100;
export const SHOTS = [
  { id: 1, a: 0, b: 63, set: 'gym' }, { id: 2, a: 64, b: 128, set: 'gym' },
  { id: 3, a: 129, b: 190, set: 'home', food: ['ricecakes'] }, { id: 4, a: 191, b: 240, set: 'home', food: ['saladS'] }, { id: 5, a: 241, b: 300, set: 'home', food: ['saladL'] },
  { id: 6, a: 301, b: 375, set: 'home', food: ['saladL'] }, { id: 7, a: 376, b: 440, set: 'gym' }, { id: 8, a: 441, b: 693, set: 'gym' },
  { id: 9, a: 694, b: 752, set: 'home', food: ['feast'] }, { id: 10, a: 753, b: 860, set: 'gym' }, { id: 11, a: 861, b: 942, set: 'home', food: ['feast', 'saladTiny'] },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const MX = 2.0, MZ = -1.75; // Marcus at the rack
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, food: s.food, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const marcus = (op, m = 0, x = MX, z = MZ, extra = { scale: 1 + 0.1 * Math.max(0, m - 0.15) / 0.85 }) => st.actors.push({ id: 'marcus', o: MARCUS(m), view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 5, blink: blinkAt(f, 2), ...op }, ...extra });
  const seated = (op, m = 0) => st.actors.push({ id: 'marcus', o: MARCUS(m), view: 'front', x: H + 0, y: 0, z: -0.62, blob: 0.4, scale: m > 0.5 ? 1.1 : 1, op: { mode: 'sit', seat: 0.51 / (m > 0.5 ? 1.1 : 1), seed: 5, blink: blinkAt(f, 2), overHead: !!op.hands, ...op } });
  // press: bar from the front-rack (chin) to overhead; hands stay on the bar
  const press = (k, sc = 1, heavy = false, x = MX, z = MZ) => { const y = 1.22 * sc + 0.85 * sc * k; st.bar = { x, y, z: z + 0.07, heavy }; return [handAt(-0.27, y / sc), handAt(0.27, y / sc)]; };
  // eating from the plate: hand from the table to the mouth (fork tip / bagel bite at the mouth)
  const eat = (k, sc = 1, lift = 0.11, dx = 0.02) => [null, handAt((0.2 - (0.2 - dx) * k) / sc, (0.8 + (1.07 * sc - lift - 0.8) * k) / sc)];
  const tableCam = (a, b, z0 = 2.4, z1 = 2.0, fov = 44) => camKeys([{ f: a, pos: V(H + 0.15, 1.45, z0), look: V(H, 0.95, -0.6), fov }, { f: b, pos: V(H + 0.12, 1.43, z1), look: V(H, 0.97, -0.6), fov: fov - 1 }], f, 0.0004);
  switch (s.id) {
    case 1:
      st.cam = camKeys([{ f: 0, pos: V(0.7, 1.5, 2.6), look: V(1.8, 1.1, -2.0), fov: 48 }, { f: 63, pos: V(0.85, 1.48, 2.2), look: V(1.85, 1.12, -2.0), fov: 47 }], f, 0.0004);
      { const k = 0.5 - 0.5 * Math.cos((2 * Math.PI * f) / 32); marcus({ expr: k > 0.6 ? 'pained' : 'stern', look: 0.2, hands: press(k) }); }
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 3; break;
    case 2:
      st.cam = camKeys([{ f: 64, pos: V(1.8, 1.4, 1.5), look: V(MX, 0.95, MZ), fov: 46 }, { f: 128, pos: V(1.82, 1.4, 1.2), look: V(MX, 0.97, MZ), fov: 45 }], f, 0, easeOut);
      marcus({ expr: f < 90 ? 'neutral' : 'dazed', look: -0.2, headTilt: f > 90 ? -5 : 0 });
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 8; break;
    case 3: st.cam = tableCam(129, 190); seated({ expr: 'neutral', look: 0.1 }); st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.6)); st.cInf = 5; st.flash = f < 135 ? 1 - (f - 129) / 6 : 0; break;
    case 4: { const B = [200, 224]; st.cam = tableCam(191, 240, 2.3, 1.95); seated({ expr: chewing(f, B) ? 'smile_closed' : 'smile', prop: 'fork', hands: eat(biteK(f, B)), look: 0.1 }); } st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.6)); st.cInf = 5; break;
    case 5: st.cam = tableCam(241, 300, 2.5, 2.2, 46); seated({ expr: f > 262 ? 'shock' : 'neutral', look: 0 }); st.focus = st.cam.pos.distanceTo(V(H, 1.0, -0.6)); st.cInf = 5; st.kick = jolt(f, 262); break;
    case 6:
      st.cam = camKeys([{ f: 301, pos: V(H + 0.1, 1.5, 2.1), look: V(H, 1.0, -0.8), fov: 44 }, { f: 375, pos: V(H + 0.08, 1.5, 1.7), look: V(H, 1.03, -0.8), fov: 43, roll: 3 }], f, 0);
      { const B = [304, 326, 348]; seated({ expr: chewing(f, B) ? 'smile_closed' : 'neutral', prop: 'fork', hands: eat(biteK(f, B)), look: 0, headTilt: 3 * Math.sin(f * 0.6) }); }
      st.focus = st.cam.pos.distanceTo(V(H, 1.15, -0.85)); st.cInf = 8; st.kick = jolt(f, 346); break;
    case 7:
      st.cam = camKeys([{ f: 376, pos: V(1.2, 1.45, 2.3), look: V(1.65, 1.1, -1.8), fov: 48 }, { f: 440, pos: V(1.25, 1.44, 1.9), look: V(1.65, 1.12, -1.8), fov: 47 }], f, 0);
      marcus({ expr: f > 404 ? 'shock' : 'neutral', facing: -1, look: -0.5 }, 0, 2.15, -1.8);
      st.actors.push({ id: 'tank', o: TANK, view: 'front', x: 1.2, y: 0, z: -1.6, op: { mode: 'stand', prop: f > 404 ? 'phone' : null, expr: 'grin', seed: 9, facing: 1, look: 0.5, blink: blinkAt(f, 4) } });
      st.focus = st.cam.pos.distanceTo(V(1.65, 1.3, -1.7)); st.cInf = 3; st.kick = jolt(f, 404); break;
    case 8:
      st.cam = camKeys([{ f: 441, pos: V(1.25, 1.44, 1.85), look: V(1.65, 1.12, -1.8), fov: 47 }, { f: 693, pos: V(1.3, 1.42, 1.3), look: V(1.65, 1.14, -1.8), fov: 45 }], f, 0);
      marcus({ expr: 'smile', facing: -1, look: -0.5 }, 0, 2.15, -1.8);
      st.actors.push({ id: 'tank', o: TANK, view: 'front', x: 1.2, y: 0, z: -1.6, op: { mode: 'stand', prop: 'phone', expr: 'grin', seed: 9, facing: 1, look: 0.5, blink: blinkAt(f, 4) } });
      st.focus = st.cam.pos.distanceTo(V(1.65, 1.3, -1.7)); st.cInf = 3 + 13 * smooth((f - 445) / 12); break;
    case 9:
      st.cam = tableCam(694, 752, 2.2, 1.85);
      { const B = [698, 724]; seated({ expr: chewing(f, B) ? 'smile_closed' : 'grin', prop: 'bagel', hands: eat(biteK(f, B), 1, 0.035, 0.07), look: 0.1 }); }
      st.focus = st.cam.pos.distanceTo(V(H, 1.05, -0.7)); st.cInf = 6; st.flash = f < 700 ? 1 - (f - 694) / 6 : 0; break;
    case 10: {
      const grow = smooth((f - 770) / 40);
      st.cam = camKeys([{ f: 753, pos: V(1.0, 1.5, 2.8), look: V(1.8, 1.2, -2.0), fov: 50 }, { f: 860, pos: V(1.25, 1.48, 2.2), look: V(1.85, 1.25, -2.0), fov: 49 }], f, 0);
      { const m = 0.15 + 0.85 * grow, sc = 1 + 0.1 * Math.max(0, m - 0.15) / 0.85, k = 0.5 - 0.5 * Math.cos((2 * Math.PI * (f - 753)) / 40); marcus({ expr: f > 832 ? 'laugh' : 'grin', look: 0.1, headTilt: f > 832 ? 4 * Math.sin(f * 0.5) : 0, hands: press(k, sc, true) }, m); }
      st.focus = st.cam.pos.distanceTo(V(MX, 1.3, MZ)); st.cInf = 4; st.flash = f < 759 ? 1 - (f - 753) / 6 : 0; st.kick = jolt(f, 836); break;
    }
    case 11:
      st.cam = camKeys([{ f: 861, pos: V(H + 0.25, 1.55, 2.7), look: V(H + 0.1, 1.05, -0.5), fov: 46 }, { f: 942, pos: V(H + 0.3, 1.52, 2.25), look: V(H + 0.15, 1.07, -0.5), fov: 45 }], f, 0.0002);
      { const B = [870, 920]; seated({ expr: chewing(f, B) ? 'smile_closed' : 'grin', prop: 'bagel', hands: eat(biteK(f, B), 1.1, 0.035, 0.07), look: 0.3 }, 1); }
      st.focus = st.cam.pos.distanceTo(V(H + 0.3, 0.9, 0)); st.cInf = 5; st.flash = f < 867 ? 1 - (f - 861) / 6 : 0; break;
  }
  return st;
}
