// Breathe In. Smell That? — shot plan (30 fps). Cutting, guided-meditation parody. City park plaza at lunch.
// Keisha (new lead: mint athleisure, high puff, earbuds) meditates on a park bench, eyes closed. The calm guide voice keeps steering
// her toward the donut truck across the plaza. She opens her eyes, opens Fitnibz (Goal Presets → Cutting, Sort by Protein →
// Legendary Pastry, 180 cal / 20 g protein), stands and walks off toward the H-E-B at the plaza edge. Reveal: the voice was the
// donut-truck guy all along, on a headset mic. "Fine. Session over. Donuts, half off." — he spins the counter sign to HALF OFF.
import { smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { BENCH, SIGN, DBOX } from './world.js';
export const TOTAL = 868;
export const KEISHA = { jacket: '#7fd1b9', pants: '#3b3f52', boots: '#f4f1ea', skin: '#7a4a32', hair: '#2a1d17', hat: 'hair', puff: true, puffBand: '#e0457b', earbuds: true, collar: '#e9f7f1' };
export const VENDOR = { jacket: '#e86a92', collar: '#fbe3ec', pants: '#4a4f5c', boots: '#3b2a24', hat: 'cap', cap: '#c2185b', skin: '#d9a07a', hair: '#4a3426', moustache: '#4a3426', headset: true, build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 88 }, { id: 2, a: 89, b: 176 }, { id: 3, a: 177, b: 264 }, { id: 4, a: 265, b: 352 }, { id: 5, a: 353, b: 412 },
  { id: 6, a: 413, b: 688 }, { id: 7, a: 689, b: 766 }, { id: 8, a: 767, b: 867 },
].map((s) => ({ ...s, set: 'plaza' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const KX = BENCH.x, KZ = BENCH.front + 0.05;   // Keisha's seated mark (card on the paving just in front of the seat edge)
export const VX = -2.0, VY = 0.8, VZ = -4.85;          // vendor stands on the truck floor behind the serving window
const PATH = [[KX, 0.45], [2.1, 1.5], [3.3, 0.6], [5.8, -8.7]];
function pathAt(d) { // distance along PATH -> [x, z, dirx, dirz]
  for (let i = 0; i < PATH.length - 1; i++) {
    const [x0, z0] = PATH[i], [x1, z1] = PATH[i + 1], L = Math.hypot(x1 - x0, z1 - z0);
    if (d <= L || i === PATH.length - 2) { const k = Math.min(1, d / L); return [lerp(x0, x1, k), lerp(z0, z1, k), (x1 - x0) / L, (z1 - z0) / L]; }
    d -= L;
  }
}
// breathing: in 147-170, out 271-294 (also a smaller one at 734-760 that she ignores)
const breath = (f) => smooth((f - 147) / 22) * (1 - smooth((f - 271) / 22));
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, signFlip: 0 };
  const still = (p0, l0, fov = 46, creep = 0.0006) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, creep);
  const REST = [handAt(-0.2, 0.56), handAt(0.2, 0.56)]; // palms resting on the knees
  const keisha = (op, extra = {}) => st.actors.push({ id: 'keisha', o: KEISHA, view: 'front', x: KX, y: 0, z: KZ, blob: 0.4, scale: 1 + 0.018 * breath(f), ...extra,
    op: { mode: 'sit', seat: BENCH.seat, seed: 3, blink: 1, expr: 'smile_closed', look: 0, facing: 0, hands: REST, ...op } });
  const vendor = (op) => st.actors.push({ id: 'vendor', o: VENDOR, view: 'front', x: VX, y: VY, z: VZ, blob: 0, op: { mode: 'stand', seed: 9, overHead: true, blink: blinkAt(f, 4), expr: 'smile', hands: [handAt(-0.18, 0.85), handAt(0.18, 0.85)], ...op } });
  const fin = (k = 0.35) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  switch (s.id) {
    case 1: { // Welcome to your lunch break meditation. (wide: Keisha on the bench right, the donut truck across the plaza)
      st.cam = still(V(3.0, 3.1, 6.6), V(-0.7, 1.2, -3.0), 50);
      keisha({}); vendor({ expr: 'smile' });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.0, KZ)); st.cInf = 0.8; break;
    }
    case 2: { // Keisha is on a cut. Breathe in. (medium on Keisha, eyes closed, inhale)
      st.cam = still(V(1.3, 1.2, 3.0), V(1.42, 1.0, 0.2), 48);
      keisha({ headTilt: -6 * breath(f) });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 2.0; st.flash = fin(); break;
    }
    case 3: { // Notice the warm, glazed donuts. (the open box on the truck counter; scent wisps drift toward the bench)
      st.cam = still(V(-2.2, 2.45, -2.75), V(-2.45, 1.82, -4.5), 50, 0.0009);
      st.focus = st.cam.pos.distanceTo(V(...DBOX)); st.cInf = 3.0; st.flash = fin(); break;
    }
    case 4: { // Breathe out. Walk toward the truck. (Keisha in the foreground, truck behind; she sways toward it, eyes still closed)
      st.cam = still(V(2.3, 1.6, 5.0), V(-0.75, 1.4, -2.8), 50);
      const lean = smooth((f - 305) / 24) * (0.8 + 0.2 * Math.sin((f - 305) * 0.12));
      keisha({ tilt: -14 * lean, headTilt: -8 * lean, expr: f > 300 ? 'smile' : 'smile_closed' }); vendor({ expr: 'smile' });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.1, KZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 5: { // Keisha opens one eye. (closer: eyes open, side glance at the truck, suspicious)
      st.cam = still(V(1.3, 1.3, 3.2), V(1.4, 1.12, 0.2), 48);
      const open = f >= 372;
      keisha({ blink: open ? blinkAt(f, 3) * 0 : 1, expr: open ? (f > 392 ? 'stern' : 'neutral') : 'smile_closed', look: open ? -0.7 : 0, facing: open ? -0.2 : 0, tilt: open ? 0 : -8, headTilt: open ? 4 : -5 });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.3, KZ)); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 6: { // And Fitnibz… One hundred eighty calories. (Keisha on the left, the overlay phone on the right)
      st.cam = still(V(1.62, 1.25, 3.4), V(1.62, 1.08, 0.2), 48, 0.0003);
      const L = f - 413, HIP = [0.2, 0.58], CH = [0.2, 0.84];
      let h1 = [0.2, 0.56];
      if (L < 9) h1 = [lerp(0.2, 0.31, smooth(L / 9)), lerp(0.56, 0.47, smooth(L / 9))];   // hand down to the hip pocket
      else if (L < 12) h1 = [0.31, 0.47];
      else if (L < 24) h1 = [lerp(0.31, CH[0], smooth((L - 12) / 12)), lerp(0.47, CH[1], smooth((L - 12) / 12))];
      else h1 = CH;
      keisha({ blink: blinkAt(f, 3), expr: f > 600 ? 'smile' : 'neutral', look: 0.15, prop: L >= 11 ? 'phone' : null, hands: [handAt(-0.2, 0.56), handAt(...h1)] });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.2, KZ)); st.cInf = 1.6 + 6 * smooth((f - 422) / 10) * (1 - smooth((f - 668) / 10)); st.flash = fin(); break;
    }
    case 7: { // Keisha? Where are you going? Breathe in… (she stands and walks off toward the H-E-B, phone in hand)
      const dd = 1.5 * Math.max(0, f - 700) / 30 + 0.12, P7 = f < 700 ? [KX, KZ] : pathAt(dd);
      const DOOR = [5.8, -9.0], kk = smooth((f - 700) / 50), lx = lerp(KX + 0.9, lerp(P7[0], DOOR[0], 0.12), kk), lz = lerp(KZ - 2.5, lerp(P7[1], DOOR[1], 0.12), kk);
      st.cam = { pos: V(0.4 + 1.2 * kk, 2.45, 4.6 + 0.4 * kk), look: V(lx, 1.05, lz), fov: 50, roll: 0 };
      if (f < 700) {
        const k = smooth((f - 689) / 10);
        st.actors.push({ id: 'keisha', o: KEISHA, view: 'front', x: KX, y: 0, z: KZ + 0.15 * k, blob: 0.4,
          op: { mode: k < 0.5 ? 'sit' : 'stand', seat: BENCH.seat, seed: 3, blink: blinkAt(f, 3), expr: 'smile', prop: f < 696 ? 'phone' : null,
            hands: [handAt(-0.22, 0.6 + 0.3 * k), f < 696 ? handAt(lerp(0.2, 0.3, smooth((f - 689) / 7)), lerp(0.84, 0.62 + 0.3 * k, smooth((f - 689) / 7))) : handAt(0.26, 0.62 + 0.3 * k)] } }); // phone slides into the hip pocket
      } else {
        const d = 1.5 * (f - 700) / 30 + 0.12, [x, z, dx, dz] = pathAt(d);
        st.actors.push({ id: 'keishaS', o: KEISHA, view: 'side', dir: [dx, dz], x, y: 0, z, blob: 0.4,
          op: { mode: 'march', stride: 0.55, stomp: 0.3, phase: (f - 700) / 20, seed: 3, expr: 'smile', blink: blinkAt(f, 3) } });
      }
            st.focus = st.cam.pos.distanceTo(V(KX + 1.2, 1.0, 0)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 8: { // Fine. Session over. Donuts, half off. (reveal: the truck guy on a headset mic; he spins the counter sign)
      st.cam = still(V(-1.9, 2.6, -2.5), V(-1.9, 1.92, -4.7), 46, 0.0008);
      const SX = SIGN[0] + 0.15 - VX, SY = 1.1;   // hand on the sign card's right edge       // the sign's right edge / frame post, card-relative (m)
      const R0 = [0.18, 0.85], R1 = [SX, SY], R2 = [SX - 0.1, SY + 0.02];
      let h1 = R0;
      if (f >= 828 && f < 840) h1 = [lerp(R0[0], R1[0], smooth((f - 828) / 12)), lerp(R0[1], R1[1], smooth((f - 828) / 12))];
      else if (f >= 840 && f < 850) h1 = [lerp(R1[0], R2[0], smooth((f - 840) / 10)), lerp(R1[1], R2[1], smooth((f - 840) / 10))];
      else if (f >= 850 && f < 862) h1 = [lerp(R2[0], R0[0], smooth((f - 850) / 12)), lerp(R2[1], R0[1], smooth((f - 850) / 12))];
      else if (f >= 862) h1 = R0;
      st.signFlip = smooth((f - 841) / 10);
      const expr = f < 790 ? 'nervous' : f < 822 ? 'stern' : 'grin';
      vendor({ expr, look: f < 790 ? 0.4 : 0, headTilt: f < 790 ? 5 : 0, hands: [handAt(-0.18, 0.85), handAt(...h1)] });
      st.focus = st.cam.pos.distanceTo(V(VX, 2.3, VZ)); st.cInf = 1.2; st.flash = fin(0.5); break;
    }
  }
  return st;
}
