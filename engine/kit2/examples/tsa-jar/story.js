// TSA Took the Peanut Butter — shot plan (30 fps). Malik (bulking, new) packs calorie-dense travel food with Fitnibz
// instead of paying airport prices; security keeps the peanut butter (it counts as a liquid). Twist: honest anti-climax.
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { K, S, HX, ITEMS } from './world.js';
export const TOTAL = 906;
const MALIK = { jacket: '#e8483f', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#1f1410', skin: '#8a5a3c', bare: true, sleeve: true, muscle: 0.7, build: 'stout' };
const AGENT = { jacket: '#3b4a6b', pants: '#2a2f40', boots: '#1d2230', hat: 'cap', cap: '#3b4a6b', skin: '#e3b089', collar: '#ffffff', tie: '#1d2230', buttons: true };
export const SHOTS = [
  { id: 1, a: 0, b: 130 }, { id: 2, a: 131, b: 262 }, { id: 3, a: 263, b: 560 }, { id: 4, a: 561, b: 698 },
  { id: 5, a: 699, b: 798 }, { id: 6, a: 799, b: 848 }, { id: 7, a: 849, b: 905 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const POP = { bar: 561, jerky: 566, trail: 616, pb: 664 };
export const AGX = S + 0.35, AGZ = -2.35, MX = S + 0.95, MZ = -0.75;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'airport', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, items: null, jar: null, bin: false, trailSeat: false };
  const actor = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, op: { mode: 'stand', seed: id.length * 5 + 1, blink: blinkAt(f, id.length + 2), ...op }, ...extra });
  const still = (p0, p1, l0, l1, fov0, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const side = [handAt(-0.22, 0.86), handAt(0.22, 0.86)];
  switch (s.id) {
    case 1: { // Malik is bulking, and today he flies for five hours.
      st.cam = still(V(0.0, 1.55, 4.6), V(0.0, 1.55, 4.3), V(0.0, 1.45, -2.0), V(0.0, 1.45, -2.0), 46);
      const flex = f > 40 && f < 100 ? smooth((f - 40) / 8) * (1 - smooth((f - 92) / 8)) : 0;
      actor('malik', MALIK, 0.0, -0.5, { expr: f > 40 ? 'grin' : 'smile', facing: 0, look: 0, hands: [handAt(lerp(-0.22, -0.3, flex), lerp(0.86, 1.35, flex)), handAt(lerp(0.22, 0.3, flex), lerp(0.86, 1.35, flex))] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, -0.5)); st.cInf = 3; break;
    }
    case 2: { // Airport food? Nine dollars for six almonds. Not this time.
      st.cam = still(V(K, 1.6, 3.3), V(K, 1.6, 3.05), V(K, 1.3, -1.8), V(K, 1.31, -1.8), 46);
      const shake = f > 228 && f < 258 ? 8 * Math.sin((f - 228) * 0.45) : 0;
      actor('malik', MALIK, K - 0.4, -1.05, { expr: f > 228 ? 'stern' : f > 172 ? 'shock' : 'neutral', facing: 0.35, look: 0.45, headTilt: shake, hands: side });
      st.kick = jolt(f, 191, 6);
      st.focus = st.cam.pos.distanceTo(V(K, 1.2, -1.2)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 3: { // Last night, he opened Fitnibz. Goal Presets, Bulking. Sort by Calories. Clif Builders bar…
      st.set = 'home'; st.tint = 0.0;
      st.cam = still(V(HX, 1.55, 3.4), V(HX, 1.53, 3.1), V(HX, 1.15, -0.8), V(HX, 1.15, -0.8), 44);
      actor('malik', MALIK, HX, -0.66, { mode: 'sit', seat: 0.51, prop: f >= 284 ? 'phone' : null, expr: f > 480 ? 'grin' : 'neutral', facing: 0, look: 0.1,
        hands: f >= 284 ? [handAt(-0.2, 0.82), handAt(0.18, 1.0)] : [handAt(-0.2, 0.8), handAt(0.2, 0.8)] }, { blob: 0 });
      st.focus = st.cam.pos.distanceTo(V(HX, 1.0, -0.6)); st.flash = fin(0.6);
      st.cInf = f < 290 ? 3 : 3 + 12 * smooth((f - 290) / 12) * (1 - smooth((f - 536) / 12)); break;
    }
    case 4: { // …Jack Link's jerky. A big bag of trail mix. And a jar of peanut butter.
      st.set = 'home';
      st.cam = still(V(HX, 1.55, 3.4), V(HX, 1.53, 3.2), V(HX, 1.05, -0.4), V(HX, 1.05, -0.4), 44);
      st.items = {}; for (const k in ITEMS) if (f >= POP[k]) { const p = backPop(f - POP[k]); st.items[k] = [...ITEMS[k], p]; }
      actor('malik', MALIK, HX, -0.66, { mode: 'sit', seat: 0.51, expr: f > 664 ? 'grin' : 'smile', facing: 0, look: 0, headTilt: 3 * Math.sin(f * 0.18), hands: [handAt(-0.24, 0.8), handAt(0.24, 0.8)] }, { blob: 0 });
      st.focus = st.cam.pos.distanceTo(V(HX, 0.9, 0)); st.cInf = 2; st.flash = fin(0.4); break;
    }
    case 5: { // Then, security. Peanut butter counts as a liquid.
      st.cam = still(V(S + 0.55, 1.6, 3.4), V(S + 0.55, 1.6, 3.15), V(S + 0.55, 1.3, -1.6), V(S + 0.55, 1.31, -1.6), 46);
      st.bin = true;
      const lift = smooth((f - 744) / 10), hy = lerp(0.95, 1.32, lift), hx = lerp(0.1, 0.24, lift);
      if (f < 744) st.jar = [S + 0.6, 0.88, -1.6]; else st.jar = [AGX + hx, hy - 0.06, AGZ + 0.12];
      actor('agent', AGENT, AGX, AGZ, { expr: f > 760 ? 'stern' : 'neutral', facing: 0.2, look: 0.3, hands: [handAt(-0.18, 0.95), f < 736 ? handAt(0.18, 0.95) : handAt(hx, hy)] });
      actor('malik', MALIK, MX, MZ, { expr: f > 776 ? 'shock' : 'smile', facing: -0.35, look: -0.45, hands: side });
      st.kick = jolt(f, 778, 6);
      st.focus = st.cam.pos.distanceTo(V(S + 0.6, 1.2, -1.4)); st.cInf = 3; st.flash = fin(0.4); break;
    }
    case 6: { // The jar stays in Texas.
      st.cam = still(V(S + 1.2, 1.6, 3.2), V(S + 1.25, 1.6, 3.0), V(S + 1.2, 1.25, -1.4), V(S + 1.25, 1.26, -1.4), 46);
      st.bin = true;
      const k = smooth((f - 803) / 14), drop = clamp01((f - 817) / 8);
      const jx = lerp(AGX + 0.24, S + 1.74, k), jy = lerp(1.26, 1.1, k) - 0.3 * drop * drop, jz = lerp(AGZ + 0.12, -1.16, k);
      st.jar = [jx, Math.max(0.82, jy), jz];
      actor('agent', AGENT, AGX, AGZ, { expr: 'neutral', facing: 0.3, look: 0.4, hands: [handAt(-0.18, 0.95), k < 1 ? handAt(lerp(0.24, 0.55, k), lerp(1.32, 1.2, k)) : handAt(0.18, 0.95)] });
      const wave = f > 826 ? 0.05 * Math.sin((f - 826) * 0.6) : 0;
      actor('malik', MALIK, MX + 0.25, MZ, { expr: 'nervous', facing: 0.2, look: 0.4, headTilt: -4, hands: [handAt(-0.22, 0.86), f > 822 ? handAt(0.32 + wave, 1.4) : handAt(0.22, 0.86)] });
      st.focus = st.cam.pos.distanceTo(V(S + 1.4, 1.1, -1.2)); st.cInf = 3; st.flash = fin(0.3); break;
    }
    case 7: { // Malik flies with everything else.
      st.cam = still(V(1.2, 1.35, 3.2), V(1.2, 1.35, 2.95), V(1.2, 1.0, -1.5), V(1.2, 1.0, -1.5), 44);
      st.trailSeat = true;
      actor('malik', MALIK, 0.6 + 0.62 + 0.28, -0.98, { mode: 'sit', seat: 0.47, prop: 'jerky', expr: 'grin', facing: 0, look: 0, headTilt: 3 * Math.sin(f * 0.2),
        hands: [handAt(-0.22, 0.62), handAt(0.2, 1.0 + 0.03 * Math.sin(f * 0.25))] }, { blob: 0 });
      st.focus = st.cam.pos.distanceTo(V(1.5, 0.9, -1.0)); st.cInf = 3; st.flash = fin(0.4); break;
    }
  }
  return st;
}
function backPop(t) { const x = clamp01(t / 8) - 1; return Math.max(0.01, 1 + x * x * (2.7 * x + 1.7)); }
