// Cookies and Cream, Demoted — shot plan (30 fps). Freezer aisle; Teresa (new lead) at the doors, cart beside her.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { HERO, CC_HOME } from './world.js';
export const TOTAL = 882;
// Teresa: 60s, silver hair, glasses, berry cardigan
export const TERESA = { jacket: '#b8467a', pants: '#3b3f5a', boots: '#f4f1ea', hat: 'hair', hair: '#cfd2d8', skin: '#c98f6a', collar: '#f6e7c8', glasses: true, buttons: true };
export const TX = 0.1, TZ = -1.55;
export const SHOTS = [
  { id: 1, a: 0, b: 100 }, { id: 2, a: 101, b: 207 }, { id: 3, a: 208, b: 296 }, { id: 4, a: 297, b: 372 },
  { id: 5, a: 373, b: 676 }, { id: 6, a: 677, b: 725 }, { id: 7, a: 726, b: 795 }, { id: 8, a: 796, b: 881 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cc: CC_HOME, br: null, cartPos: null, fog: {} };
  const teresa = (op, x = TX, z = TZ) => st.actors.push({ id: 'teresa', o: TERESA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 5, blink: blinkAt(f, 2), ...op } });
  const cam = (p0, l, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l, fov }, { f: s.b, pos: p0.clone(), look: l.clone(), fov }], f, 0); // static: shelves shimmer under any push
  const hold = (dx, dy) => { st.cc = [TX + dx, dy - 0.07, TZ + 0.1]; return handAt(dx, dy); };
  const pf = () => st.cam.pos.distanceTo(V(TX, 1.2, TZ));
  switch (s.id) {
    case 1: // prediabetes; freezer aisle
      st.cam = cam(V(0.0, 1.5, 2.1), V(0.1, 1.15, -2.4), 52);
      teresa({ expr: f < 55 ? 'smile' : 'neutral', facing: 0.3, look: f < 60 ? 0.1 : 0.6, hands: [handAt(-0.12, 0.85), handAt(0.12, 0.85)] }, -0.35, TZ);
      st.focus = st.cam.pos.distanceTo(V(-0.2, 1.2, TZ)); st.cInf = 3; break;
    case 2: // face to face with her old friend
      st.cam = cam(V(0.05, 1.45, 0.75), V(0.2, 1.22, -2.3), 46);
      teresa({ expr: f < 160 ? 'smile' : 'grin', facing: 0.9, look: 0.9, hands: [handAt(-0.12, 0.85), handAt(0.12, 0.85)] }, HERO[0] - 0.4, -1.75);
      st.focus = st.cam.pos.distanceTo(V(HERO[0] - 0.2, 1.3, -2.2)); st.cInf = 5; break;
    case 3: { // holds it: 23 g sugar per serving
      st.cam = cam(V(0.15, 1.45, 1.4), V(0.12, 1.12, -1.8), 48);
      const up = smooth((f - 212) / 12);
      teresa({ expr: f > 262 ? 'shock' : 'smile', facing: 0.2, look: 0.5, hands: [handAt(-0.12, 0.85), hold(0.2, 0.95 + 0.17 * up)] });
      st.focus = pf(); st.cInf = 4; st.kick = jolt(f, 262, 5); break;
    }
    case 4: // her serving is the whole carton: hugs it
      st.cam = cam(V(-0.25, 1.45, 1.35), V(0.12, 1.12, -1.8), 48);
      { const k = smooth((f - 300) / 10); teresa({ expr: f > 340 ? 'grin' : 'smile', facing: 0, look: 0.1, headTilt: 6 * k, hands: [handAt(-0.12 + 0.05 * k, 0.85 + 0.25 * k), hold(0.2 - 0.17 * k, 1.12)] }); }
      st.focus = pf(); st.cInf = 4; break;
    case 5: // the phone
      st.cam = cam(V(0.1, 1.5, 1.35), V(0.1, 1.15, -1.8), 48);
      st.cc = CC_HOME;
      teresa({ prop: 'phone', expr: f > 610 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = pf(); st.cInf = f < 386 ? 4 : 4 + 12 * smooth((f - 386) / 12);
      st.flash = f < 379 ? 1 - (f - 373) / 6 : 0; if (f > 664) st.cInf = 16 - 12 * smooth((f - 664) / 10); break;
    case 6: { // into the cart it goes
      st.cam = cam(V(-0.2, 1.5, 1.55), V(-0.15, 1.0, -1.4), 52);
      st.cartPos = [TX - 0.55, TZ + 0.6];
      const k = smooth((f - 680) / 16), drop = smooth((f - 696) / 8);
      const hx = lerp(0.2, -0.42, k), hy = lerp(1.12, 1.0, k);
      const handOn = f < 706;
      st.br = handOn ? [TX + hx, hy - 0.08, TZ + 0.1 + 0.25 * k] : [TX - 0.55, 0.72, TZ + 0.6 - 0.05];
      if (handOn && drop > 0) st.br = [TX + hx, hy - 0.08 - 0.3 * drop, TZ + 0.1 + 0.25 * k];
      const hand = handOn ? handAt(hx, hy - 0.3 * drop) : handAt(-0.3, 0.9);
      teresa({ expr: 'grin', facing: -0.4, look: -0.5, hands: [hand, handAt(0.14, 0.86)] });
      st.focus = pf(); st.cInf = 4; st.flash = f < 682 ? 0.5 * (1 - (f - 677) / 5) : 0; break;
    }
    case 7: { // cookies and cream watches her leave
      st.cam = cam(V(0.05, 1.5, 1.6), V(0.2, 1.22, -2.6), 48);
      const k = smooth((f - 730) / 50), cz = lerp(-1.9, 0.6, k), tx = lerp(-0.28, -1.6, k * k);
      st.cartPos = [tx, cz + 0.62];
      teresa({ mode: 'stroll', phase: f / 24, expr: 'grin', facing: 0, look: 0, hands: [handAt(-0.22, 0.97), handAt(0.22, 0.97)] }, tx, cz);
      st.br = [tx, 0.72, cz + 0.62 - 0.05];
      st.focus = st.cam.pos.distanceTo(V(...HERO)); st.cInf = 7; break;
    }
    case 8: // not mad; just disappointed
      st.cam = cam(V(HERO[0] + 0.05, 1.37, -1.55), V(HERO[0], 1.36, HERO[2]), 40);
      st.cartPos = null;
      st.fog = { 4: 0.25 * smooth((f - 830) / 30) };
      st.focus = st.cam.pos.distanceTo(V(...HERO)); st.cInf = 8; st.flash = f < 801 ? 0.4 * (1 - (f - 796) / 5) : 0; break;
  }
  return st;
}
