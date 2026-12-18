// The Museum of Snack Ingredients — shot plan (30 fps). Whole food. A museum audio guide (Evan) tours Greta's (new) granola bar
// as Exhibit A: a four-foot ingredient scroll, ingredient #14 nobody can pronounce → she scans it with Fitnibz: "Misses: Whole
// Food" → Tags → Attributes: Whole Food → Exhibit B: Larabar Cashew Cookie (cashews, dates; tagged whole food) → she eats the
// whole exhibit → Exhibit A stays in the museum, permanently.
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01, mouthAt } from './kit.js';
import { PTOP, AX, AZ, BX, BZ, BAR0, SX0 } from './world.js';
export const TOTAL = 945;
export const GRETA = { jacket: '#2a9d8f', pants: '#3b3f5a', boots: '#f4f1ea', hat: 'pony', hair: '#c0562a', skin: '#f1c9a5', collar: '#ffd84a', buttons: true, glasses: true };
export const SHOTS = [
  { id: 1, a: 0, b: 80 }, { id: 2, a: 81, b: 168 }, { id: 3, a: 169, b: 234 }, { id: 4, a: 235, b: 310 }, { id: 5, a: 311, b: 410 },
  { id: 6, a: 411, b: 605 }, { id: 7, a: 606, b: 760 }, { id: 8, a: 761, b: 815 }, { id: 9, a: 816, b: 944 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const GA = [-0.12, -0.95], GB = [0.28, -0.95];
export const BITES = [790, 812];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'museum', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, scroll: 2.2, bar: null, barGone: false };
  const put = (x, z, op) => st.actors.push({ id: 'greta', o: GRETA, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 21, blink: blinkAt(f, 5), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const wide = () => still(V(0.02, 1.65, 3.55), V(0.02, 1.64, 3.35), V(0.02, 1.15, -1.3), 50);
  const atA = () => still(V(AX + 0.35, 1.45, 1.6), V(AX + 0.35, 1.44, 1.45), V(AX + 0.32, 1.12, AZ), 46);
  const atB = () => still(V(0.55, 1.45, 1.6), V(0.55, 1.44, 1.45), V(0.52, 1.12, BZ), 46);
  if (f < 235) st.scroll = 0.12; else if (f < 311) st.scroll = 0.12 + 2.08 * smooth((f - 240) / 50);
  if (f >= 800) st.barGone = false;
  switch (s.id) {
    case 1: { // Welcome to the Museum of Snack Ingredients. (wide gallery, empty)
      st.cam = wide(); st.focus = st.cam.pos.distanceTo(V(0, 1.1, -1.4)); st.cInf = 0.8; break;
    }
    case 2: { // Our visitor, Greta, wants to eat more whole foods. (she strolls in to Exhibit A)
      st.cam = wide();
      const w1 = smooth((f - 81) / 48), w2 = smooth((f - 129) / 24), x = lerp(lerp(-1.55, -0.05, w1), GA[0], w2), z = lerp(-0.12, GA[1], w2);
      put(x, z, { mode: (w1 > 0.02 && w2 < 0.98) ? 'stroll' : 'stand', phase: f / 9, expr: 'smile', facing: w2 < 0.98 ? 0.4 : -0.3, look: 0.3, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(-0.5, 1.1, -1.0)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 3: { // Exhibit A: her granola bar.
      st.cam = atA();
      put(GA[0], GA[1], { expr: 'smile', facing: -0.4, look: -0.6, hands: [handAt(-0.28, 1.0), rest[1]] });
      st.focus = st.cam.pos.distanceTo(V(AX, 1.1, AZ)); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 4: { // Ingredient list: four feet long. (the scroll unrolls down the pedestal and along the floor; camera tilts down with it)
      st.cam = still(V(AX + 0.25, 1.35, 2.4), V(AX + 0.25, 1.34, 2.25), V(AX + 0.25, 0.75, -0.9), 50);
      put(GA[0], GA[1], { expr: f > 262 ? 'shock' : 'smile', facing: -0.4, look: -0.6, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(AX, 0.5, -0.8)); st.cInf = 2; st.flash = fin(); break;
    }
    case 5: { // Ingredient number fourteen: nobody can pronounce it. (she crouches in with a magnifier)
      st.cam = still(V(AX + 0.32, 1.3, 1.6), V(AX + 0.32, 1.29, 1.5), V(AX + 0.27, 0.7, -0.9), 50);
      const lean = smooth((f - 318) / 10);
      put(GA[0], GA[1] + 0.05, { prop: 'magnifier', overHead: true, expr: f > 372 ? 'nervous' : 'stern', facing: -0.5, look: -0.7, headTilt: 10 * lean, hands: [rest[0], handAt(-0.26, lerp(0.86, 0.95, lean))] });
      st.focus = st.cam.pos.distanceTo(V(SX0, 0.6, -0.94)); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 6: { // phone: scan → Misses: Whole Food → Tags → Attributes: Whole Food → Larabar Cashew Cookie
      st.cam = still(V(AX + 0.45, 1.5, 1.45), V(AX + 0.45, 1.49, 1.32), V(AX + 0.4, 1.25, AZ), 46);
      put(GA[0], GA[1], { prop: 'phone', expr: f > 470 && f < 530 ? 'stern' : 'smile', facing: -0.4, look: -0.6, hands: [handAt(-0.14, 0.98), handAt(-0.26, 1.06)] });
      st.focus = st.cam.pos.distanceTo(V(GA[0], 1.2, GA[1])); st.flash = fin(0.3);
      st.cInf = f < 418 ? 2 : 2 + 12 * smooth((f - 418) / 10) * (1 - smooth((f - 594) / 10)); break;
    }
    case 7: { // Exhibit B: Larabar Cashew Cookie. Ingredients: cashews, dates. (Greta at the open pedestal)
      st.cam = atB();
      put(GB[0], GB[1], { expr: 'grin', facing: 0.4, look: 0.6, hands: [rest[0], handAt(0.28, 1.0)] });
      st.focus = st.cam.pos.distanceTo(V(BX, 1.1, BZ)); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 8: { // That's it. That's the whole exhibit. (she picks the bar up and eats it — computed to her mouth)
      st.cam = atB();
      const o = GRETA, op = { mode: 'stand', seed: 21 }, m = mouthAt(o, op);
      const pick = smooth((f - 764) / 10), k = BITES.map((b) => { const L = f - b; return L < 0 || L > 15 ? 0 : L < 5 ? smooth(L / 5) : L < 9 ? 1 : 1 - smooth((L - 9) / 6); }).reduce((a, b) => Math.max(a, b), 0);
      const held = [0.18, 1.08], bx = lerp(lerp(BAR0[0] - GB[0], held[0], pick), m.dx - 0.027, k), by = lerp(lerp(BAR0[1], held[1], pick), m.dy - 0.081, k);
      st.bar = [GB[0] + bx, by, lerp(BAR0[2], GB[1] + 0.04, pick), lerp(0, 1.25, pick)];
      put(GB[0], GB[1], { overHead: true, expr: k > 0.6 ? 'shock' : f > 800 ? 'grin' : 'smile', facing: 0.1, look: 0.2, hands: [rest[0], handAt(bx - 0.01, by - 0.03)] });
      st.focus = st.cam.pos.distanceTo(V(GB[0], 1.2, GB[1])); st.cInf = 2.2; st.flash = fin(); break;
    }
    case 9: { // Exhibit A will now remain in the museum. Permanently. (wide; she strolls out chewing, the scroll stays)
      st.cam = wide();
      const w = smooth((f - 840) / 70), x = lerp(GB[0], 2.3, w), z = lerp(GB[1], -0.5, w);
      put(x, z, { overHead: true, mode: w > 0.02 && w < 0.98 ? 'stroll' : 'stand', phase: f / 9, expr: 'grin', facing: 0.5, look: 0.4, hands: [rest[0], handAt(0.18, 1.0)] });
      st.bar = [x + 0.17, 1.03, z + 0.04, 1.25];
      st.focus = st.cam.pos.distanceTo(V(AX, 1.0, AZ)); st.cInf = 0.8; st.flash = fin(); break;
    }
  }
  return st;
}
