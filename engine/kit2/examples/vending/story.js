// Dana vs. the Vending Machine — shot plan (frames at 30 fps, word starts from words.json).
import { FPS, clamp01, smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
export const TOTAL = 958;
export const DANA = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
export const GREG = { jacket: '#e0e3e8', pants: '#4a5568', boots: '#3b2a24', hat: 'hair', hair: '#c9853a', skin: '#ffe2c2', collar: '#ffffff', tie: '#d64545' };
const N = 100;
export const CANDY = V(5.54, 1.364, -1.985), CHIPS = V(5.334, 1.141, -1.985), MFACE = V(5.53, 1.25, -2.0);
const DX = 4.4, DZ = -1.05; // Dana's mark in front of the machine
export const SHOTS = [
  { id: 1, a: 0, b: 100, set: 'office' },     // Three p.m. Dana versus the vending machine
  { id: 2, a: 101, b: 247, set: 'office' },   // Round one: king-size candy bar, 440 cal
  { id: 3, a: 248, b: 300, set: 'office' },   // Dana doesn't blink
  { id: 4, a: 301, b: 370, set: 'office' },   // Round two: cheesy chips
  { id: 5, a: 371, b: 452, set: 'office' },   // stomach growls, wobbling
  { id: 6, a: 453, b: 759, set: 'night' },    // Sunday: Fitnibz on the couch
  { id: 7, a: 760, b: 811, set: 'office' },   // it's in her desk drawer
  { id: 8, a: 812, b: 846, set: 'office' },   // Knockout
  { id: 9, a: 847, b: 957, set: 'office' },   // Greg shaking the machine
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, shakeM: 0, clock: 3 };
  const dana = (op, extra = {}) => st.actors.push({ id: 'dana', o: DANA, view: 'front', x: DX, y: 0, z: DZ, op: { mode: 'stand', seed: 3, facing: 1, look: 0.6, ...op }, ...extra });
  switch (s.id) {
    case 1: {
      st.cam = camKeys([{ f: 0, pos: V(4.85, 1.45, 2.9), look: V(5.0, 1.05, -1.6), fov: 50 }, { f: 100, pos: V(4.9, 1.44, 2.5), look: V(5.0, 1.07, -1.6), fov: 49 }], f, 0.0005);
      dana({ expr: f > 45 ? 'stern' : 'neutral', blink: blinkAt(f, 1) });
      st.focus = st.cam.pos.distanceTo(V(4.8, 1.3, -1.4)); st.cInf = 2;
      break;
    }
    case 2: { // the machine's glass, candy bar spotlighted
      st.cam = camKeys([{ f: 101, pos: V(5.05, 1.42, -0.55), look: V(5.5, 1.3, -2.0), fov: 44 }, { f: 247, pos: V(5.25, 1.4, -0.95), look: V(5.53, 1.33, -2.0), fov: 40 }], f, 0.0004);
      st.focus = st.cam.pos.distanceTo(CANDY); st.cInf = 7;
      st.kick = jolt(f, 184);
      break;
    }
    case 3: { // Dana stares, no blink
      st.cam = camKeys([{ f: 248, pos: V(5.2, 1.45, 1.55), look: V(DX + 0.25, 1.15, DZ), fov: 44 }, { f: 300, pos: V(5.12, 1.45, 1.2), look: V(DX + 0.25, 1.18, DZ), fov: 43 }], f, 0, easeOut);
      dana({ expr: 'stern', blink: 0, facing: 1, look: 0.2 });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.4, DZ)); st.cInf = 9;
      break;
    }
    case 4: {
      st.cam = camKeys([{ f: 301, pos: V(5.0, 1.3, -0.6), look: V(5.32, 1.18, -2.0), fov: 44 }, { f: 370, pos: V(5.1, 1.27, -0.95), look: V(5.33, 1.16, -2.0), fov: 40 }], f, 0.0004);
      st.focus = st.cam.pos.distanceTo(CHIPS); st.cInf = 7;
      st.kick = jolt(f, 333);
      break;
    }
    case 5: { // growl + wobble
      const wob = f >= 422 ? Math.sin((f - 422) * 0.32) * 0.09 * clamp01((f - 422) / 8) : 0;
      st.cam = camKeys([{ f: 371, pos: V(5.35, 1.4, 1.9), look: V(DX + 0.35, 1.0, DZ), fov: 46, roll: 0 }, { f: 452, pos: V(5.3, 1.4, 1.5), look: V(DX + 0.35, 1.02, DZ), fov: 45, roll: -3 }], f, 0);
      dana({ expr: f < 386 ? 'neutral' : f < 420 ? 'pained' : 'nervous', blink: blinkAt(f, 1), facing: 1, look: 0.5, headTilt: f >= 422 ? 6 * Math.sin((f - 422) * 0.32) : 0 }, { rz: wob });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.2, DZ)); st.cInf = 7;
      st.kick = jolt(f, 387);
      break;
    }
    case 6: { // Sunday on the couch
      st.cam = camKeys([{ f: 453, pos: V(N - 0.15, 1.25, 0.9), look: V(N - 0.45, 0.95, -2.0), fov: 42 }, { f: 759, pos: V(N - 0.25, 1.22, 0.75), look: V(N - 0.45, 0.93, -2.0), fov: 41 }], f, 0.0002);
      st.actors.push({ id: 'dana', o: DANA, view: 'front', x: N - 0.45, y: 0, z: -1.95, blob: 0.4, op: { mode: 'sit', seat: 0.47, prop: 'phone', expr: f > 640 ? 'grin' : 'smile', seed: 3, blink: blinkAt(f, 1), look: 0.6 } });
      st.focus = st.cam.pos.distanceTo(V(N - 0.45, 1.05, -1.95)); st.cInf = f < 470 ? 5 : 5 + 12 * smooth((f - 470) / 12);
      st.flash = f < 459 ? 1 - (f - 453) / 6 : 0;
      break;
    }
    case 7: { // desk drawer: Dana at her desk, jerky up
      st.cam = camKeys([{ f: 760, pos: V(-0.4, 1.5, 0.45), look: V(-0.55, 1.15, 3.42), fov: 44 }, { f: 811, pos: V(-0.42, 1.48, 0.8), look: V(-0.55, 1.17, 3.42), fov: 43 }], f, 0.0004);
      { // reaches down into the drawer behind the desk, comes back up with the jerky
        const dn = smooth((f - 768) / 10) * (1 - smooth((f - 782) / 9)), got = f >= 781;
        const hand = handAt(0.24 - 0.06 * (1 - dn), 1.05 - 0.55 * dn);
        st.actors.push({ id: 'dana', o: DANA, view: 'front', x: -0.55, y: 0, z: 3.42, blob: 0, op: { mode: 'stand', prop: got ? 'jerky' : null, hands: f >= 766 ? [null, hand] : null, expr: f >= 790 ? 'grin' : 'smile', seed: 3, blink: blinkAt(f, 1), look: f < 786 ? -0.2 : 0.2 } }); }
      st.focus = st.cam.pos.distanceTo(V(-0.55, 1.2, 3.42)); st.cInf = 9;
      st.flash = f < 766 ? 1 - (f - 760) / 6 : 0; st.clock = 3;
      break;
    }
    case 8: { // Knockout: Dana triumphant, machine behind
      st.cam = camKeys([{ f: 812, pos: V(4.5, 1.4, 2.3), look: V(4.85, 1.05, -1.6), fov: 48, ease: easeOut }, { f: 846, pos: V(4.55, 1.4, 1.95), look: V(4.85, 1.07, -1.6), fov: 47 }], f, 0);
      dana({ prop: 'jerky', expr: 'laugh', blink: 0, facing: -1, look: -0.3, headTilt: 5 * Math.sin(f * 0.5) });
      st.kick = jolt(f, 813);
      st.focus = st.cam.pos.distanceTo(V(DX, 1.35, DZ)); st.cInf = 6;
      break;
    }
    case 9: { // Greg shaking the machine: side view, both hands on the machine's front edge, pushing and pulling
      const ph = Math.sin(f * 1.0), sh = ph * 0.016 * (f < 950 ? 1 : 0);
      st.shakeM = sh;
      st.cam = camKeys([{ f: 847, pos: V(3.55, 1.5, 1.7), look: V(5.3, 1.08, -1.95), fov: 46, roll: 0 }, { f: 957, pos: V(3.75, 1.48, 1.15), look: V(5.33, 1.12, -1.95), fov: 45, roll: 3 }], f, 0);
      st.actors.push({ id: 'greg', o: GREG, view: 'side', dir: [0, -1], x: 5.58 + sh * 0.6, y: 0, z: -1.6, op: { mode: 'push', pose: 0.8 + 0.12 * ph, expr: f % 40 < 20 ? 'pained' : 'shock', seed: 8, blink: 0 } }); st.kick = 0;
      st.focus = st.cam.pos.distanceTo(V(5.3, 1.3, -1.8)); st.cInf = 5;
      break;
    }
  }
  return st;
}
