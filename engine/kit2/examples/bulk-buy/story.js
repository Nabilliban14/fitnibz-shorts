// Bought in Bulk — shot plan (30 fps). Bulking. Warehouse-club aisle (new set).
// Rafi (new: skinny, mustard hoodie) heard he should be bulking, so he bought in bulk: a 48-count case of rice cakes (35 cal each)
// → his buddy Dre (new: tank top, cap, big arms): "Bro. Bulking means eating more, not buying more." → Fitnibz Goal Presets → Bulking,
// sort by Calories → MET-Rx Big 100 (410 cal, 30 g protein) → twist (callback to the misunderstanding): he still bought the 48-pack. Of those.
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01, jolt, mouthAt } from './kit.js';
export const TOTAL = 860;
export const RAFI = { jacket: '#e9c46a', hoodie: true, pants: '#3b4256', boots: '#f4f1ea', hat: 'hair', hair: '#2a1a12', skin: '#c68a5e', collar: '#e9c46a' };
export const DRE = { jacket: '#e8483f', bare: true, muscle: 0.85, pants: '#1f2937', boots: '#f4f1ea', hat: 'cap', cap: '#1f2937', hair: '#1a1a1a', skin: '#6b4226', collar: '#e8483f' };
export const SHOTS = [
  { id: 1, a: 0, b: 114 }, { id: 2, a: 115, b: 200 }, { id: 3, a: 201, b: 305 }, { id: 4, a: 306, b: 462 }, { id: 5, a: 463, b: 745 }, { id: 6, a: 746, b: 859 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const RX = 0.2, RZ = -0.3, DX = -1.15, DZ = 0.0;
const CART_OFF = 0.62;   // cart centre in front of Rafi (handle bar 10 cm in front of his card)
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'aisle', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, cart: [RX, RZ + CART_OFF], caseKind: 'rice' };
  const put = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)], grip = [handAt(-0.2, 1.0), handAt(0.2, 1.0)];
  const rafi = (op = {}, z = RZ) => put('rafi', RAFI, RX, z, { expr: 'smile', hands: grip, ...op });
  const FACE = (() => { const m = mouthAt(DRE, { mode: 'stand', seed: 'dre'.length * 7 + 3, facing: 0.4 }); return [m.dx + 0.02, m.dy + 0.12]; })();
  const dre = (op = {}, x = DX, z = DZ) => put('dre', DRE, x, z, { expr: 'neutral', facing: 0.4, look: 0.7, hands: rest, ...op });
  switch (s.id) {
    case 1: { // Rafi heard he should be bulking, so he did what made sense. (wide aisle, Rafi with his flatbed at the far end)
      const z = -6.0; st.cart = [RX, z + CART_OFF];
      st.cam = still(V(0.4, 1.8, 2.2), V(0.4, 1.79, 2.0), V(0.15, 1.3, -8.0), 54);
      rafi({ expr: f > 60 ? 'grin' : 'smile', facing: 0, look: 0.1 }, z); st.caseKind = null;
      st.focus = st.cam.pos.distanceTo(V(RX, 1.1, z)); st.cInf = 0.8; break;
    }
    case 2: { // He went to the warehouse store and bought in bulk. (he pushes the loaded flatbed up the aisle toward us)
      const w = smooth((f - 118) / 72), z = lerp(-4.2, RZ, w); st.cart = [RX, z + CART_OFF];
      st.cam = still(V(0.55, 1.6, 3.6), V(0.55, 1.6, 3.5), V(0.15, 1.0, -2.0), 52);
      rafi({ mode: w > 0.01 && w < 0.99 ? 'march' : 'stand', phase: f / 10, expr: 'grin', facing: 0, look: 0 }, z);
      st.focus = st.cam.pos.distanceTo(V(RX, 1.0, z)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 3: { // Forty-eight rice cakes. Thirty-five calories each. (the case on the cart, Rafi proud behind it)
      st.cam = still(V(RX + 0.35, 1.3, RZ + 2.7), V(RX + 0.35, 1.3, RZ + 2.7), V(RX + 0.05, 0.95, RZ + 0.5), 50);
      rafi({ expr: 'grin', facing: 0, look: 0, hands: [grip[0], f > 220 && f < 290 ? handAt(0.32, 1.2) : grip[1]] });
      st.focus = st.cam.pos.distanceTo(V(RX, 0.6, RZ + 0.7)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 4: { // His buddy Dre: "Bro. Bulking means eating more, not buying more." (Dre walks in, facepalms, then explains)
      st.cam = still(V(-0.3, 1.45, 4.3), V(-0.3, 1.44, 4.18), V(-0.3, 1.0, -0.2), 56);
      const w = smooth((f - 306) / 26), x = DX, zz = lerp(-2.6, DZ, w);
      const palm = smooth((f - 348) / 6) * (1 - smooth((f - 372) / 8));
      const talk = f > 380 ? Math.sin(f * 0.35) * 0.06 : 0;
      dre({ mode: w > 0.01 && w < 0.99 ? 'stroll' : 'stand', phase: f / 10, expr: palm > 0.5 ? 'stern' : f > 380 ? 'smile' : 'neutral', facing: 0.4, look: 0.7,
        overHead: palm > 0, hands: [rest[0], palm > 0 ? handAt(lerp(0.2, FACE[0], palm), lerp(0.86, FACE[1], palm)) : handAt(0.34 + talk, 1.18)] }, x, zz);
      rafi({ expr: f > 360 ? 'nervous' : 'grin', facing: -0.3, look: -0.6 });
      st.focus = st.cam.pos.distanceTo(V(-0.4, 1.1, -0.1)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 5: { // Fitnibz: Goal Presets, Bulking, sort by calories → MET-Rx Big 100 (phone left, Rafi right)
      st.cam = still(V(0.5, 1.7, 2.4), V(0.5, 1.7, 2.4), V(-0.2, 0.9, -0.3), 50);
      rafi({ prop: 'phone', expr: f > 620 ? 'grin' : 'neutral', facing: -0.1, look: -0.3, hands: [grip[0], handAt(0.17, 1.08)] });
      dre({ expr: 'smile' });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.2, RZ)); st.flash = fin(0.4);
      st.cInf = 2 + 10 * smooth((f - 466) / 10) * (1 - smooth((f - 738) / 10)); break;
    }
    case 6: { // Rafi still bought the forty-eight pack. Of those. (cart now carries the protein-bar case; Dre facepalms)
      st.caseKind = 'bar';
      st.cam = still(V(-0.3, 1.45, 4.3), V(-0.3, 1.44, 4.18), V(-0.3, 1.0, -0.2), 56);
      const palm = smooth((f - 832) / 6);
      rafi({ expr: 'grin', facing: -0.2, look: -0.3, hands: [grip[0], f > 760 ? handAt(0.3, 1.25) : grip[1]] });
      dre({ expr: palm > 0.5 ? 'stern' : 'smile', facing: 0.4, look: 0.7, overHead: palm > 0, hands: [rest[0], handAt(lerp(0.2, FACE[0], palm), lerp(0.86, FACE[1], palm))] });
      st.kick = jolt(f, 830, 4); st.focus = st.cam.pos.distanceTo(V(-0.4, 1.1, -0.1)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
