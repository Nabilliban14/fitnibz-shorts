// Operation: Break Room Donuts — shot plan. Every number is a frame at 30 fps (word starts from work/words.json).
import * as THREE from 'three';

export const FPS = 30, TOTAL = 920;
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const smooth = (x) => { const u = clamp01(x); return u * u * u * (u * (u * 6 - 15) + 10); };
export const easeOut = (x) => 1 - (1 - clamp01(x)) ** 3;
export const backOut = (x, s = 1.7) => { const t = clamp01(x) - 1; return t * t * ((s + 1) * t + s) + 1; };

export const DANA = { jacket: '#2a9d8f', pants: '#2f3448', boots: '#3b2a24', hat: 'pony', hair: '#4a2c20', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
export const GREG = { jacket: '#e0e3e8', pants: '#4a5568', boots: '#3b2a24', hat: 'hair', hair: '#c9853a', skin: '#ffe2c2', collar: '#ffffff', tie: '#d64545' };
export const BOSS = { jacket: '#3c4a6b', pants: '#2b3245', boots: '#1f1a1a', hat: 'bald', hair: '#8a7a6a', skin: '#e8b98f', collar: '#ffffff', tie: '#c0392b', lapel: true, build: 'stout', moustache: '#5a4030', glasses: true };

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const N = 100; // night set x offset
const BOXP = V(-0.05, 0.97, -0.02);

/** camera from keys [{f, pos, look, fov, roll}] with smootherstep glides between keys + creeping push toward look */
function camKeys(keys, f, creep = 0.0025, ease = smooth) {
  let a = keys[0], b = keys[0], t = 0;
  for (let i = 0; i < keys.length - 1; i++) if (f >= keys[i].f) { a = keys[i]; b = keys[i + 1]; t = (f - a.f) / Math.max(1, b.f - a.f); }
  if (f >= keys[keys.length - 1].f) { a = b = keys[keys.length - 1]; t = 0; }
  const e = (b.ease ?? ease)(t);
  const pos = a.pos.clone().lerp(b.pos, e), look = a.look.clone().lerp(b.look, e);
  const fov = a.fov + (b.fov - a.fov) * e, roll = (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * e;
  const k = (f - keys[0].f) * creep;
  pos.lerp(look, Math.min(0.25, k));
  return { pos, look, fov, roll };
}

// walk helper: x0 -> x1 between frames a..b
const walkX = (f, a, b, x0, x1) => x0 + (x1 - x0) * clamp01((f - a) / (b - a));

/** SHOTS: a..b inclusive frames; set: office | night */
export const SHOTS = [
  { id: 1, a: 0, b: 62, set: 'office', clock: 8 },
  { id: 2, a: 63, b: 170, set: 'office', clock: 8 },
  { id: 3, a: 171, b: 239, set: 'office', clock: 9 },
  { id: 4, a: 240, b: 295, set: 'office', clock: 9 },
  { id: 5, a: 296, b: 374, set: 'office', clock: 11 },
  { id: 6, a: 375, b: 457, set: 'office', clock: 11 },
  { id: 7, a: 458, b: 559, set: 'office', clock: 2 },
  { id: 8, a: 560, b: 611, set: 'office', clock: 2 },
  { id: 9, a: 612, b: 786, set: 'night', clock: 11 },
  { id: 10, a: 787, b: 828, set: 'office', clock: 3 },
  { id: 11, a: 829, b: 894, set: 'office', clock: 3 },
  { id: 12, a: 895, b: 919, set: 'office', clock: 3 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];

/** everything the frame needs: camera, lens, world, actors, grade */
export function frameState(f) {
  const s = shotAt(f), L = f - s.a;
  const st = { shot: s.id, set: s.set, clock: s.clock, lid: 0.22, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null };
  const blink = (seed) => { const p = (f + seed * 37) % (45 + seed * 7); return p < 4 ? 1 : 0; };
  switch (s.id) {
    case 1: { // hook: the box on the island, lid ajar, glowing
      st.cam = camKeys([{ f: 0, pos: V(0.55, 1.58, 1.3), look: V(-0.05, 0.96, -0.05), fov: 36 }, { f: 62, pos: V(0.42, 1.46, 1.0), look: V(-0.05, 0.97, -0.05), fov: 35 }], f, 0.0012);
      st.focus = st.cam.pos.distanceTo(BOXP) * 0.97; st.cInf = 11; st.lid = 0.22;
      break;
    }
    case 2: { // wide: Dana walks past the island; "eleven times"
      const x = walkX(f, 63, 168, 1.55, -1.75);
      st.cam = camKeys([{ f: 63, pos: V(3.6, 1.72, 4.3), look: V(0.7, 1.05, 0.2), fov: 46 }, { f: 170, pos: V(3.3, 1.72, 4.3), look: V(-0.9, 1.05, -0.2), fov: 44 }], f, 0.0008);
      st.actors.push({ id: 'dana', o: DANA, view: 'side', x, y: 0, z: 0.95, vx: -1, op: { mode: 'march', phase: (f / FPS) * 0.92, stride: 0.75, expr: f >= 110 ? 'stern' : 'neutral', seed: 3, blink: blink(1) } });
      st.focus = st.cam.pos.distanceTo(V(x, 1.2, 0.95)); st.cInf = 4;
      break;
    }
    case 3: { // 9 a.m. coffee run
      st.cam = camKeys([{ f: 171, pos: V(-1.6, 1.5, 0.9), look: V(-2.72, 1.2, -2.4), fov: 40 }, { f: 239, pos: V(-1.7, 1.48, 0.45), look: V(-2.74, 1.2, -2.4), fov: 39 }], f, 0.001);
      st.actors.push({ id: 'dana', o: DANA, view: 'front', x: -2.62, y: 0, z: -2.3, op: { mode: 'stand', prop: 'mug', expr: f > 207 ? 'smile_closed' : 'smile', seed: 3, facing: -1, blink: blink(1), look: -0.4 } });
      st.focus = st.cam.pos.distanceTo(V(-2.62, 1.4, -2.3)); st.cInf = 9;
      break;
    }
    case 4: { // she doesn't even look: behind the box, Dana passes, eyes closed, chin up
      const x = walkX(f, 238, 297, -0.75, 0.6);
      st.cam = camKeys([{ f: 240, pos: V(0.2, 1.55, -1.8), look: V(-0.2, 1.12, 1.3), fov: 46 }, { f: 295, pos: V(0.18, 1.55, -1.76), look: V(0.3, 1.12, 1.3), fov: 45 }], f, 0.0006);
      st.actors.push({ id: 'dana', o: DANA, view: 'side', x, y: 0, z: 1.05, vx: 1, op: { mode: 'march', phase: (f / FPS) * 0.95, stride: 0.75, expr: 'smile_closed', seed: 3 } });
      st.focus = st.cam.pos.distanceTo(V(x, 1.3, 1.05)); st.cInf = 10; st.lid = 0.22;
      break;
    }
    case 5: { // 11:00 the box opens
      st.cam = camKeys([{ f: 296, pos: V(0.42, 1.34, 0.85), look: V(-0.05, 1.0, -0.05), fov: 35 }, { f: 374, pos: V(0.3, 1.27, 0.6), look: V(-0.05, 1.02, -0.06), fov: 34 }], f, 0.0012);
      st.lid = 0.22 + 1.33 * backOut((f - 345) / 12, 1.3);
      st.kick = f >= 347 && f < 354 ? (f - 347) : 0;
      st.focus = st.cam.pos.distanceTo(BOXP); st.cInf = 11;
      break;
    }
    case 6: { // "Just one won't hurt." Greg offers, Dana refuses
      st.cam = camKeys([{ f: 375, pos: V(0.0, 1.5, 2.6), look: V(0.0, 1.33, -0.85), fov: 48 }, { f: 457, pos: V(0.0, 1.49, 2.4), look: V(0.0, 1.34, -0.85), fov: 47 }], f, 0.0005);
      st.lid = 9;
      st.actors.push({ id: 'dana', o: DANA, view: 'front', x: -0.4, y: 0, z: -0.95, op: { mode: 'stand', expr: f > 410 ? 'stern' : 'neutral', seed: 3, facing: 1, blink: blink(1), look: 0.5 } });
      st.actors.push({ id: 'greg', o: GREG, view: 'front', x: 0.46, y: 0, z: -0.66, flip: true, op: { mode: 'stand', prop: 'offer', expr: f > 405 ? 'grin' : 'smile', seed: 8, facing: 1, blink: blink(2), headTilt: f > 405 ? 4 : 0 } });
      st.focus = st.cam.pos.distanceTo(V(-0.05, 1.35, -0.85)); st.cInf = 6;
      break;
    }
    case 7: { // 2 p.m.: the glaze is calling her name — donuts close, Dana at her desk behind
      st.cam = camKeys([{ f: 458, pos: V(0.22, 1.24, -0.98), look: V(-0.42, 1.0, 3.4), fov: 40 }, { f: 559, pos: V(0.2, 1.24, -0.86), look: V(-0.45, 1.03, 3.4), fov: 38 }], f, 0.0004);
      st.lid = 1.55;
      st.actors.push({ id: 'dana', o: DANA, view: 'front', x: -0.55, y: 0.43, z: 3.42, blobY: 0.43, blob: 0, op: { mode: 'sit', expr: f > 517 ? 'nervous' : 'neutral', seed: 3, blink: blink(1), look: 0.3 } });
      const rack = smooth((f - 512) / 14);
      const dBox = st.cam.pos.distanceTo(V(-0.05, 0.98, 0.1)), dDana = st.cam.pos.distanceTo(V(-0.55, 1.3, 3.42));
      st.focus = dBox + (dDana - dBox) * rack; st.cInf = 13;
      break;
    }
    case 8: { // but Dana came prepared: smirk push-in
      st.cam = camKeys([{ f: 560, pos: V(-0.4, 1.36, 0.95), look: V(-0.55, 1.18, 3.42), fov: 38, roll: 0 }, { f: 611, pos: V(-0.46, 1.34, 1.4), look: V(-0.55, 1.2, 3.42), fov: 37, roll: 3 }], f, 0, easeOut);
      st.actors.push({ id: 'dana', o: DANA, view: 'front', x: -0.55, y: 0.43, z: 3.42, blob: 0, op: { mode: 'sit', expr: 'smile', seed: 3, blink: f > 600 ? 0 : blink(1), look: 0.15 } });
      st.focus = st.cam.pos.distanceTo(V(-0.55, 1.3, 3.42)); st.cInf = 12;
      break;
    }
    case 9: { // last night: couch, phone (overlay carries the app)
      st.cam = camKeys([{ f: 612, pos: V(N - 0.2, 1.2, 0.55), look: V(N - 0.45, 0.92, -2.0), fov: 40 }, { f: 786, pos: V(N - 0.25, 1.18, 0.15), look: V(N - 0.45, 0.92, -2.0), fov: 39 }], f, 0.0002);
      st.actors.push({ id: 'dana', o: DANA, view: 'front', x: N - 0.45, y: 0.374, z: -1.95, blob: 0, tint: '#cbbfe0', op: { mode: 'sit', prop: 'phone', expr: 'smile', seed: 3, blink: blink(1), look: 0.6 } });
      st.focus = st.cam.pos.distanceTo(V(N - 0.45, 1.05, -1.95)); st.cInf = f < 640 ? 6 : 6 + 12 * smooth((f - 640) / 12);
      st.flash = f < 618 ? 1 - (f - 612) / 6 : 0;
      break;
    }
    case 10: { // mission complete: yogurt at the desk
      st.cam = camKeys([{ f: 787, pos: V(-0.38, 1.4, 0.95), look: V(-0.55, 1.12, 3.42), fov: 40 }, { f: 828, pos: V(-0.42, 1.38, 1.25), look: V(-0.55, 1.13, 3.42), fov: 39 }], f, 0.0005);
      st.actors.push({ id: 'dana', o: DANA, view: 'front', x: -0.55, y: 0.43, z: 3.42, blob: 0, op: { mode: 'sit', prop: 'cup', expr: 'smile_closed', seed: 3 } });
      st.focus = st.cam.pos.distanceTo(V(-0.55, 1.2, 3.42)); st.cInf = 9; st.lid = 1.55;
      st.flash = f < 793 ? 1 - (f - 787) / 6 : 0;
      break;
    }
    case 11: { // the one caught with frosting on his face: whip to the boss at the box, alarm
      st.cam = camKeys([{ f: 829, pos: V(1.6, 1.55, 2.7), look: V(1.4, 1.2, 0), fov: 42, ease: easeOut }, { f: 841, pos: V(0.1, 1.5, 2.5), look: V(0, 1.3, -0.75), fov: 40 }, { f: 894, pos: V(0.08, 1.48, 2.1), look: V(0, 1.32, -0.75), fov: 39 }], f, 0.0004);
      st.lid = 9;
      st.actors.push({ id: 'boss', o: { ...BOSS, frost: true }, view: 'front', x: 0.02, y: 0, z: -0.78, op: { mode: 'stand', prop: 'donut', expr: f < 841 ? 'lick' : 'shock', seed: 11, blink: 0, look: 0 } });
      st.kick = f >= 841 && f < 848 ? f - 841 : 0;
      st.focus = st.cam.pos.distanceTo(V(0, 1.35, -0.78)); st.cInf = 6;
      st.tint = f >= 841 ? 0.5 + 0.5 * Math.sin((f - 841) * 0.42) : 0;
      break;
    }
    case 12: { // the boss: push-in, roll
      st.cam = camKeys([{ f: 895, pos: V(0.06, 1.5, 1.4), look: V(0.0, 1.43, -0.78), fov: 33, roll: 0 }, { f: 919, pos: V(0.04, 1.48, 0.95), look: V(0.0, 1.43, -0.78), fov: 32, roll: 4 }], f, 0, easeOut);
      st.lid = 9;
      st.actors.push({ id: 'boss', o: { ...BOSS, frost: true }, view: 'front', x: 0.02, y: 0, z: -0.78, op: { mode: 'stand', prop: 'donut', expr: 'nervous', seed: 11, blink: 0 } });
      st.focus = st.cam.pos.distanceTo(V(0, 1.4, -0.78)); st.cInf = 10;
      st.tint = 0.5 + 0.5 * Math.sin((f - 841) * 0.42);
      st.kick = f >= 899 && f < 905 ? f - 899 : 0;
      break;
    }
  }
  return st;
}
