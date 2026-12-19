// Madame Zora Sees Shrimp — shot plan (30 fps). Shellfish allergy. Owen (new) brings his lunch noodle cup to Madame Zora (new),
// a fortune teller who reads it like tea leaves: "I see shrimp." "It's chicken." "The spirits say: scan it." → Fitnibz Scan tab:
// Maruchan Lime Chili Chicken — "Contains Shellfish, which you avoid" → Owen goes pale → Tags → Avoid allergens: Shellfish →
// Maruchan Hot & Spicy Chicken (no shellfish listed) → "Still read the label" → next customer: a lobster. "I see butter."
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01 } from './kit.js';
import { TOP, OX, OZ, ZX, ZZ, BALL } from './world.js';
export const TOTAL = 911;
export const OWEN = { jacket: '#5b8fc9', pants: '#3b3f52', boots: '#2a1d14', hat: 'hair', hair: '#6b3e22', skin: '#f1c9a5', collar: '#ffffff', tie: '#e8833a' };
export const ZORA = { jacket: '#6a2c70', pants: '#3b1f4a', boots: '#2a1630', hat: 'bonnet', hatCol: '#e8833a', hatCol2: '#f2c14e', hair: '#2a1a12', skin: '#a86a45', collar: '#f2c14e', sash: '#2a9d8f' };
export const SHOTS = [
  { id: 1, a: 0, b: 91 }, { id: 2, a: 92, b: 142 }, { id: 3, a: 143, b: 196 }, { id: 4, a: 197, b: 238 }, { id: 5, a: 239, b: 277 }, { id: 6, a: 278, b: 345 },
  { id: 7, a: 346, b: 465 }, { id: 8, a: 466, b: 515 }, { id: 9, a: 516, b: 672 }, { id: 10, a: 673, b: 747 }, { id: 11, a: 748, b: 809 }, { id: 12, a: 810, b: 910 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const CUP0 = [0.0, TOP, -1.78];
const HOTT = [-0.3, TOP, -1.55];                 // the new hot & spicy cup on the table in front of Owen
const ZDOWN = [0.08, TOP, -1.5];                 // where Zora sets the cup back down, in front of her           // the noodle cup's spot on the table, between them
const ZHOLD = [ZX, 0.93, ZZ + 0.08];               // Zora holding a cup in front of her chest (base position)
const OHOLD = [OX, 0.9, OZ + 0.08];                // Owen holding his cup in front of his chest
const SIT = { mode: 'sit', seat: 0.52 };
const cupHands = (cx, cy, base) => [handAt(cx - base - 0.075, cy + 0.05), handAt(cx - base + 0.075, cy + 0.05)];
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'parlor', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, glow: 0, lime: s.id >= 7 ? ZDOWN : CUP0, hot: null, tea: null };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0, op: { ...SIT, seed: id.length * 9 + 2, blink: blinkAt(f, id.length + 3), facing: 0, look: 0, expr: 'smile', ...op }, ...extra });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.22) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.8), handAt(0.2, 0.8)];
  const owen = (op = {}, extra) => put('owen', OWEN, OX, OZ, { facing: 0.15, look: 0.3, hands: rest, ...op }, extra);
  const zora = (op = {}) => put('zora', ZORA, ZX, ZZ, { facing: -0.15, look: -0.3, hands: rest, ...op });
  const wide = () => still(V(0, 1.65, 2.7), V(0, 1.64, 2.5), V(0, 1.12, -1.9), 52);
  const two = () => still(V(0, 1.55, 1.75), V(0, 1.54, 1.6), V(0, 1.1, -1.95), 50);
  const zMed = () => still(V(ZX + 0.02, 1.42, 0.95), V(ZX + 0.02, 1.41, 0.8), V(ZX, 1.0, ZZ), 40);
  const oMed = () => still(V(OX - 0.02, 1.42, 1.15), V(OX - 0.02, 1.41, 1.0), V(OX, 1.0, OZ), 40);
  const foc = (x, z) => st.cam.pos.distanceTo(V(x, 1.1, z));
  switch (s.id) {
    case 1: { // Owen has a shellfish allergy, so before lunch… (Owen at the table holding his noodle cup)
      st.cam = oMed(); st.lime = OHOLD;
      owen({ expr: 'smile', look: 0.1, headTilt: -4, hands: cupHands(OHOLD[0], OHOLD[1], OX) });
      st.focus = foc(OX, OZ); st.cInf = 2; break;
    }
    case 2: { // …he visits Madame Zora. (wide reveal; he sets the cup down in the middle of the table)
      st.cam = wide();
      const k = smooth((f - 96) / 16); st.lime = mix3(OHOLD, CUP0, k);
      owen({ expr: 'smile', facing: 0.3, look: 0.5, hands: f < 116 ? cupHands(st.lime[0], st.lime[1], OX) : rest });
      zora({ expr: f > 106 ? 'grin' : 'smile', hands: [rest[0], f > 106 && f < 132 ? handAt(0.24, 1.3) : rest[1]] });
      st.focus = foc(0, -1.7); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 3: { // She reads his noodle cup. (Zora reaches across, lifts it to her chest, peers in)
      st.cam = two(); owen({ expr: 'smile', facing: 0.3, look: 0.6 });
      const reach = smooth((f - 146) / 10), lift = smooth((f - 160) / 14);
      st.lime = mix3(CUP0, ZHOLD, lift);
      const hc = cupHands(st.lime[0], st.lime[1], ZX), hr = [[lerp(rest[0][0], hc[0][0], reach), lerp(rest[0][1], hc[0][1], reach)], [lerp(rest[1][0], hc[1][0], reach), lerp(rest[1][1], hc[1][1], reach)]];
      zora({ expr: 'neutral', facing: -0.1, look: -0.2, headTilt: 6 * lift, hands: hr });
      st.focus = foc(0, -1.95); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 4: { // "I see shrimp." (glow over the cup, a shrimp vision rises from the steam)
      st.cam = still(V(ZX + 0.02, 1.4, 0.6), V(ZX + 0.02, 1.39, 0.45), V(ZX, 1.02, ZZ), 40);
      st.lime = ZHOLD; st.glow = smooth((f - 199) / 8);
      zora({ expr: f > 207 ? 'shock' : 'neutral', facing: 0, look: 0, headTilt: 8, hands: cupHands(ZHOLD[0], ZHOLD[1], ZX) });
      st.focus = foc(ZX, ZZ); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 5: { // "It's chicken." (Owen protests, palm up; Zora still holding the cup)
      st.cam = two(); st.lime = ZHOLD;
      const up = smooth((f - 241) / 6);
      owen({ expr: f > 243 ? 'stern' : 'neutral', facing: 0.3, look: 0.6, headTilt: -5 * up, hands: [rest[0], [lerp(rest[1][0], handAt(0.34, 1.02)[0], up), lerp(rest[1][1], handAt(0.34, 1.02)[1], up)]] });
      zora({ expr: 'neutral', facing: -0.25, look: -0.5, hands: cupHands(ZHOLD[0], ZHOLD[1], ZX) });
      st.focus = foc(0, -1.75); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 6: { // "The spirits say: scan it." (she sets the cup down, hands over the glowing crystal ball)
      st.cam = two(); owen({ expr: f > 300 ? 'nervous' : 'neutral', facing: 0.3, look: 0.6 });
      const down = smooth((f - 279) / 12); st.lime = mix3(ZHOLD, ZDOWN, down);
      const up = smooth((f - 294) / 9), sw = Math.sin((f - 294) * 2 * Math.PI / 30) * 0.03 * up;
      const hc = cupHands(st.lime[0], st.lime[1], ZX), hu = [handAt(-0.34 + sw, 1.32 - sw), handAt(0.34 + sw, 1.32 + sw)];
      const hands = f < 292 ? hc : [[lerp(rest[0][0], hu[0][0], up), lerp(rest[0][1], hu[0][1], up)], [lerp(rest[1][0], hu[1][0], up), lerp(rest[1][1], hu[1][1], up)]];
      st.glow = smooth((f - 296) / 10);
      zora({ expr: f > 310 ? 'grin' : 'neutral', facing: -0.05, look: -0.1, hands });
      st.focus = foc(0, -1.95); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 7: case 9: { // phone: Scan tab → Lime Chili Chicken: Contains Shellfish (7); Avoid allergens: Shellfish → Hot & Spicy Chicken (9)
      st.cam = still(V(OX - 0.02, 1.47, 0.95), V(OX - 0.02, 1.46, 0.8), V(OX + 0.04, 1.1, OZ), 40);
      owen({ prop: 'phone', expr: s.id === 7 ? (f > 400 ? 'shock' : 'neutral') : (f > 630 ? 'smile' : 'neutral'), look: 0.1, hands: [handAt(-0.12, 0.98), handAt(0.16, 1.04)] });
      st.focus = foc(OX, OZ); st.flash = fin(0.3);
      const a = s.id === 7 ? 348 : 518, b = s.id === 7 ? 440 : 650; if (s.id === 9) st.hot = HOTT;
      st.cInf = f < a ? 2 : 2 + 12 * smooth((f - a) / 10) * (1 - smooth((f - b) / 10)); break;
    }
    case 8: { // Owen goes pale.
      st.cam = oMed();
      const pale = smooth((f - 478) / 12);
      owen({ prop: 'phone', expr: 'nervous', look: 0.2, headTilt: -3, hands: [handAt(-0.12, 0.92), handAt(0.16, 0.98)] }, { tint: pale > 0.02 ? mixHex('#ffffff', '#9fd8b8', pale) : undefined });
      st.focus = foc(OX, OZ); st.cInf = 2; st.flash = fin(); break;
    }
    case 10: { // "Still read the label," says Zora. (Owen reads the hot & spicy cup's label; Zora raises a finger)
      st.cam = two(); st.lime = ZDOWN;
      const hold = [OX + 0.03, 0.9, OZ + 0.08];
      const reach = smooth((f - 674) / 7), lift = smooth((f - 681) / 10); st.hot = mix3(HOTT, hold, lift);
      const hc = cupHands(st.hot[0], st.hot[1], OX), hr = [[lerp(rest[0][0], hc[0][0], reach), lerp(rest[0][1], hc[0][1], reach)], [lerp(rest[1][0], hc[1][0], reach), lerp(rest[1][1], hc[1][1], reach)]];
      owen({ expr: 'neutral', facing: 0.1, look: 0.0, headTilt: 8 * lift, hands: hr });
      const fu = smooth((f - 676) / 7);
      zora({ expr: 'stern', facing: -0.2, look: -0.5, hands: [rest[0], [lerp(rest[1][0], handAt(0.22, 1.42)[0], fu), lerp(rest[1][1], handAt(0.22, 1.42)[1], fu)]] });
      st.focus = foc(0, -1.75); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 11: { // Her next customer is a lobster. (wide: a lobster in Owen's chair, teacup on the table)
      st.cam = wide(); st.lime = null; st.tea = CUP0;
      st.actors.push({ id: 'lobster', o: {}, view: 'lobster', x: OX, y: 0, z: OZ, blob: 0, op: { t: f, blink: blinkAt(f, 4) } });
      zora({ expr: f > 782 ? 'shock' : 'smile', facing: -0.2, look: -0.5 });
      st.focus = foc(0, -1.7); st.cInf = 0.8; st.flash = fin(0.6); break;
    }
    case 12: { // She gazes into the cup. "I see butter." (lifts the teacup, glow, butter vision; the lobster panics)
      st.cam = two(); st.lime = null;
      const reach = smooth((f - 812) / 9), lift = smooth((f - 822) / 12);
      st.tea = mix3(CUP0, [ZX, 0.95, ZZ + 0.08], lift);
      const hc = cupHands(st.tea[0], st.tea[1] - 0.02, ZX), hr = [[lerp(rest[0][0], hc[0][0], reach), lerp(rest[0][1], hc[0][1], reach)], [lerp(rest[1][0], hc[1][0], reach), lerp(rest[1][1], hc[1][1], reach)]];
      st.glow = smooth((f - 840) / 10);
      st.actors.push({ id: 'lobster', o: {}, view: 'lobster', x: OX, y: 0, z: OZ, blob: 0, op: { t: f, blink: f < 880 && blinkAt(f, 4), shock: f >= 882 } });
      zora({ expr: f > 866 ? 'grin' : 'neutral', facing: -0.1, look: -0.2, headTilt: 7 * lift, hands: hr });
      st.kick = f >= 884 && f < 890 ? f - 883 : 0;
      st.focus = foc(0, -1.75); st.cInf = 1.5; st.flash = fin(); break;
    }
  }
  return st;
}
function mixHex(a, b, t) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
