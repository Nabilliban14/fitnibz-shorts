// The Wild Mediterranean — shot plan (30 fps). Wild-doc format (Romeo). Snack aisle; Nico (new lead) observed like wildlife.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, biteK, chewing, biteHand, EAT_ANG, lerp } from './kit.js';
export const TOTAL = 1214;
const NICO = { jacket: '#6b8f3a', pants: '#2f3448', boots: '#3b2a24', hat: 'hair', hair: '#2a1a12', skin: '#d9a37a', collar: '#f4f1ea', moustache: '#2a1a12', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 168 }, { id: 2, a: 169, b: 300 }, { id: 3, a: 301, b: 390 }, { id: 4, a: 391, b: 450 }, { id: 5, a: 451, b: 505 },
  { id: 6, a: 506, b: 610 }, { id: 7, a: 611, b: 1015 }, { id: 8, a: 1016, b: 1066 }, { id: 9, a: 1067, b: 1105 }, { id: 10, a: 1106, b: 1213 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const KX = -0.5, KZ = -3.0;
export const B8 = [1026, 1046], B10 = [1150, 1180];
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, cartPos: [0.6, 3.5] };
  const nico = (op, x, z, extra = {}) => st.actors.push({ id: 'nico', o: NICO, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: 8, blink: blinkAt(f, 4), ...op }, ...extra });
  const pushHands = [handAt(-0.22, 0.91), handAt(0.22, 0.91)];
  const cut = (n = 5, a = 0.4) => (f < s.a + n ? a * (1 - (f - s.a) / n) : 0);
  const shelfCam = () => { st.hideSign = true; return camKeys([{ f: s.a, pos: V(0.55, 1.5, 0.35), look: V(-0.5, 1.1, -3.2), fov: 48 }, { f: s.b, pos: V(0.55, 1.5, 0.35), look: V(-0.55, 1.15, -3.2), fov: 48 }], f, 0); };
  const read = (prop, a, b, react) => { const shelf = [-0.45, 1.27], face = [-0.36, 1.12];
    const up = smooth((f - a - 3) / 10), dn = smooth((f - (b - 12)) / 9); const h = lerp2(lerp2(shelf, face, up), shelf, dn);
    return { overHead: true, prop: f > a + 3 && f < b - 4 ? prop : null, hands: [handAt(0.13, 0.86), handAt(-h[0], h[1])], facing: 0.6, look: 0.4, expr: f > react ? 'shock' : 'neutral' }; };
  switch (s.id) {
    case 1: { // in the snack aisle, a rare creature (static "telephoto" wide)
      const cz = -6.2 + 1.6 * smooth(f / 168);
      st.cam = camKeys([{ f: 0, pos: V(0.1, 1.6, 1.4), look: V(0.0, 1.1, -5.0), fov: 40 }, { f: 168, pos: V(0.1, 1.6, 1.4), look: V(0.0, 1.1, -5.0), fov: 40 }], f, 0);
      st.cartPos = [0.0, cz]; nico({ hands: pushHands, mode: 'stroll', phase: f / 30, expr: 'neutral', facing: Math.sin(f * 0.05) * 0.6, look: Math.sin(f * 0.05) * 0.7 }, 0.0, cz - 0.62);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, cz - 0.6)); st.cInf = 2; break;
    }
    case 2: // lives on olive oil, fish and vegetables
      st.cam = camKeys([{ f: 169, pos: V(0.1, 1.5, 1.0), look: V(0.0, 1.1, -3.0), fov: 48 }, { f: 300, pos: V(0.1, 1.5, 0.8), look: V(0.0, 1.12, -3.0), fov: 47 }], f, 0);
      st.cartPos = [0.0, -1.4]; st.hideSign = true;
      nico({ hands: pushHands, expr: 'smile', facing: 0, look: 0.1 }, 0.0, -2.02);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = 4; st.flash = cut(); break;
    case 3: // but tonight he craves crunch
      st.cam = camKeys([{ f: 301, pos: V(0.1, 1.5, 0.8), look: V(0.0, 1.12, -3.0), fov: 47 }, { f: 390, pos: V(0.1, 1.5, 0.55), look: V(0.0, 1.14, -3.0), fov: 46 }], f, 0);
      st.cartPos = [0.0, -1.4];
      nico({ hands: pushHands, expr: f > 350 ? 'grin' : 'neutral', facing: 0, look: f > 350 ? -0.6 : 0, headTilt: f > 350 ? 4 * Math.sin(f * 0.2) : 0 }, 0.0, -2.02);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = 4; st.flash = cut(); break;
    case 4: st.cam = shelfCam(); nico(read('chips', 391, 450, 408), KX, KZ, { flip: true }); st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; st.flash = cut(); break;
    case 5: st.cam = shelfCam(); nico(read('chips', 451, 505, 462), KX, KZ, { flip: true }); st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 4; st.flash = cut(); break;
    case 6: { // circles, sniffs, retreats
      st.hideSign = true;
      st.cam = camKeys([{ f: 506, pos: V(0.4, 1.5, 0.9), look: V(-0.3, 1.1, -3.2), fov: 48 }, { f: 610, pos: V(0.4, 1.5, 0.9), look: V(-0.3, 1.1, -3.2), fov: 48 }], f, 0);
      let x = -0.45, z = -2.9, op = { expr: 'nervous', facing: -0.4, look: -0.6 };
      if (f < 552) { const a = (f - 506) / 46 * Math.PI * 2; x = -0.2 + 0.25 * Math.cos(a); z = -2.9 + 0.35 * Math.sin(a); op = { mode: 'stroll', phase: f / 18, expr: 'nervous', facing: -Math.sin(a), look: -Math.sin(a) }; }
      else if (f < 585) { x = -0.55; op = { expr: 'smile', facing: -0.8, look: -0.9, headTilt: -10 * smooth((f - 552) / 8) + 3 * Math.sin(f * 0.9) }; }
      else { const k = smooth((f - 588) / 14); x = -0.55 + 0.7 * k; z = -2.9 + 0.4 * k; op = { mode: k > 0 && k < 1 ? 'stroll' : 'stand', phase: f / 16, expr: 'shock', facing: -0.6, look: -0.7 }; }
      nico({ hands: [handAt(-0.13, 0.86), handAt(0.13, 0.86)], ...op }, x, z);
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.2, -2.9)); st.cInf = 3; st.flash = cut(); break;
    }
    case 7: // phone
      st.cam = camKeys([{ f: 611, pos: V(0.1, 1.55, 0.6), look: V(0.0, 1.12, -3.0), fov: 48 }, { f: 1015, pos: V(0.1, 1.53, 0.3), look: V(0.0, 1.13, -3.0), fov: 47 }], s.a, 0);
      st.cartPos = [0.6, 3.5]; st.hideSign = true;
      nico({ prop: 'phone', expr: f > 965 ? 'grin' : 'smile', facing: 0, look: 0.1 }, 0.0, -2.0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = f < 640 ? 4 : 4 + 12 * smooth((f - 640) / 12); st.flash = f < 617 ? 1 - (f - 611) / 6 : 0;
      if (f > 1000) st.cInf = 16 - 12 * smooth((f - 1000) / 10); break;
    case 8: { // the creature feeds
      st.cam = camKeys([{ f: 1016, pos: V(0.1, 1.5, 0.55), look: V(0.0, 1.14, -3.0), fov: 47 }, { f: 1066, pos: V(0.1, 1.5, 0.4), look: V(0.0, 1.15, -3.0), fov: 46 }], f, 0);
      st.cartPos = [0.6, 3.5]; st.hideSign = true;
      const k = biteK(f, B8, 6, 4, 6), o = { mode: 'stand', seed: 8, prop: 'crisp', propAng: EAT_ANG };
      nico({ prop: 'crisp', propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, B8) ? 'smile' : 'grin', facing: 0, look: 0, hands: [handAt(-0.13, 0.86), biteHand(NICO, o, k, [0.18, 1.0], 'crisp', EAT_ANG)] }, 0.0, -2.0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = 4; st.flash = cut(); break;
    }
    case 9: { // remarkable (wide, slow push, munching)
      st.cam = camKeys([{ f: 1067, pos: V(0.1, 1.6, 1.6), look: V(0.0, 1.1, -3.0), fov: 44 }, { f: 1105, pos: V(0.1, 1.6, 1.4), look: V(0.0, 1.11, -3.0), fov: 44 }], f, 0);
      st.cartPos = [0.6, 3.5];
      nico({ prop: 'crisp', propAng: EAT_ANG, overHead: true, expr: Math.floor(f / 3) % 2 ? 'smile' : 'grin', facing: 0, look: 0, hands: [handAt(-0.13, 0.86), handAt(0.2, 1.0)] }, 0.0, -2.0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = 2; st.flash = cut(); break;
    }
    case 10: { // hummus: dips the crisp in an open tub and eats
      st.cam = camKeys([{ f: 1106, pos: V(0.1, 1.5, 0.6), look: V(0.0, 1.14, -3.0), fov: 47 }, { f: 1213, pos: V(0.1, 1.5, 0.45), look: V(0.0, 1.15, -3.0), fov: 46 }], f, 0);
      st.cartPos = [0.6, 3.5]; st.hideSign = true;
      st.tub = [-0.2, 0.86, -1.97];
      const k = biteK(f, B10, 7, 4, 7), o = { mode: 'stand', seed: 8, prop: 'crisp', propAng: EAT_ANG };
      nico({ prop: 'crisp', propAng: EAT_ANG, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, B10) ? 'smile' : 'grin', facing: 0, look: k < 0.2 ? -0.4 : 0, hands: [handAt(-0.27, 0.9), biteHand(NICO, o, k, [-0.12, 1.02], 'crisp', EAT_ANG)] }, 0.0, -2.0);
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -2.0)); st.cInf = 4; st.flash = cut(); break;
    }
  }
  return st;
}
