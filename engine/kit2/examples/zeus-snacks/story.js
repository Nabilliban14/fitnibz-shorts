// Zeus Is Snacking Again — shot plan (30 fps). Mediterranean. Mount Olympus (new) + a Greek coast town 14 m below (new).
// Zeus (new: white beard + hair, laurel wreath, white toga with gold sash, sandals) wants to eat Mediterranean like the
// mortals below. Small problem: his ambrosia is a party-size bag of cheese puffs (he eats from it: hand into the bag,
// puff to the mouth, chew). His wife Hera (new: blue toga, gold diadem) walks in and hands him her phone. Fitnibz →
// Nibz chat: "What does a Greek mortal snack on?" → Lindsay Kalamata Olives (35 cal) + Triscuit Thin Crisps (130 cal).
// Zeus is shaken (thunder jolt). The mortals (taverna below) had it all along. Twist: to this day the cheese puffs
// light the Olympic flame (Zeus zaps the bag in the bronze bowl).
import { smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, biteK, chewing, biteHand } from './kit.js';
import { TTOP, COL, BOWL_Y, TY, TAV } from './world.js';
export const TOTAL = 1069;
export const ZEUS = { jacket: '#f8f4ea', pants: '#f8f4ea', boots: '#b07a3a', dress: '#f8f4ea', sash: '#e8b730', hat: 'hair', hair: '#f4f4f6', beard: '#f4f4f6', wreath: true, skin: '#e8b48e', bare: true, sleeve: true, collar: '#e8b730' };
export const HERA = { jacket: '#8fb3e0', pants: '#8fb3e0', boots: '#e8b730', dress: '#8fb3e0', sash: '#ffffff', hat: 'pony', hair: '#3a2418', diadem: true, skin: '#d9a07a', bare: true, sleeve: true, collar: '#ffffff' };
const M1 = { jacket: '#2f6fb3', pants: '#f4efe4', boots: '#6b4a2e', hat: 'cap', cap: '#1f3f6f', hair: '#2a1a14', skin: '#c98d68', moustache: '#2a1a14', collar: '#ffffff' };
const M2 = { jacket: '#e8483f', pants: '#3b3f52', boots: '#3b2a24', dress: '#f4efe4', hat: 'pony', hair: '#5a3a24', skin: '#e2b08c', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 58, set: 'olympus' }, { id: 2, a: 59, b: 178, set: 'olympus' }, { id: 3, a: 179, b: 243, set: 'olympus' },
  { id: 4, a: 244, b: 410, set: 'olympus' }, { id: 5, a: 411, b: 508, set: 'olympus' }, { id: 6, a: 509, b: 795, set: 'olympus' },
  { id: 7, a: 796, b: 852, set: 'olympus' }, { id: 8, a: 853, b: 925, set: 'town' }, { id: 9, a: 926, b: 1068, set: 'olympus' },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const ZX = 0.04, ZZ = -0.95;           // Zeus's mark (the marble table + bag on his right)
export const HX = -0.78, HZ = -1.1;           // Hera's mark (left of Zeus), after she walks in
export const BAGP = [0.6, TTOP, -0.9];        // bag front face (z -0.815) in front of Zeus's card plane, so a hand below the rim is hidden inside the bag       // bag on the table (bottom centre); opening at y TTOP + 0.52
export const ZX9 = -1.0, ZZ9 = -1.6, HX9 = -0.22, HZ9 = -1.95;   // flame shot marks
const BITES = [282, 326, 368];
export const ZAP = 1008;                      // lightning from Zeus's finger to the bowl ("light" 33.83 s)
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, bag: [BAGP[0], BAGP[1], BAGP[2], -0.08], flame: 0, showTown: false };
  const still = (p0, l0, fov = 46, creep = 0.0008) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, creep);
  const fin = () => 0;   // plain cuts (reviewer: flashes on cuts read as strobing)
  const zeus = (op, x = ZX, z = ZZ, extra = {}) => st.actors.push({ id: 'zeus', o: ZEUS, view: 'front', x, y: 0, z, blob: 0.5, ...extra, op: { mode: 'stand', seed: 3, blink: blinkAt(f, 3), facing: 0, look: 0, expr: 'neutral', ...op } });
  const hera = (op, x = HX, z = HZ, extra = {}) => st.actors.push({ id: 'hera', o: HERA, view: 'front', x, y: 0, z, blob: 0.5, ...extra, op: { mode: 'stand', seed: 8, blink: blinkAt(f, 8), facing: 0, look: 0, expr: 'smile', ...op } });
  const HIPS = [handAt(-0.2, 0.92), handAt(0.2, 0.92)];
  const OPEN = [BAGP[0] - ZX, TTOP + 0.5];      // the bag opening, card space (camera looks down -z, right = +x)
  switch (s.id) {
    case 1: { // Mount Olympus. (crane down over the clouds to the temple plaza; Zeus small on his mark)
      st.cam = camKeys([{ f: 0, pos: V(0.5, 3.7, 10.8), look: V(0.0, 2.35, -3.5), fov: 50 }, { f: 58, pos: V(0.35, 3.1, 9.4), look: V(0.0, 2.15, -3.5), fov: 50 }], f, 0);   // whole temple, pediment included
      zeus({ hands: HIPS, expr: 'neutral' });
      st.focus = st.cam.pos.distanceTo(V(ZX, 1.4, ZZ)); st.cInf = 0.5; break;
    }
    case 2: { // Zeus, king of the gods, wants to eat Mediterranean, like the mortals below. (medium-wide; grand gesture)
      st.cam = still(V(0.3, 1.5, 3.1), V(0.3, 1.2, -1.2), 46);
      const g = smooth((f - 136) / 10) * (1 - smooth((f - 166) / 10));
      zeus({ expr: f > 132 ? 'grin' : 'neutral', look: f > 160 ? 0.3 : 0, hands: [handAt(-0.2, 0.92), handAt(lerp(0.2, 0.42, g), lerp(0.92, 1.62, g))] });
      st.focus = st.cam.pos.distanceTo(V(ZX, 1.5, ZZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 3: { // (peek down from the plaza rim through the clouds at the little coast town)
      st.showTown = true;
      for (const [id, o, dx, sd] of [['m1', M1, -0.75, 21], ['m2', M2, 0.75, 22]]) st.actors.push({ id, o, view: 'front', x: TAV[0] + dx, y: TY, z: TAV[1], blob: 0.4, op: { mode: 'sit', seat: 0.46, seed: sd, blink: blinkAt(f, sd), expr: 'smile', look: 0, hands: [handAt(-0.2, 0.7), handAt(0.2, 0.7)] } });
      st.cam = camKeys([{ f: 179, pos: V(0.0, -10.4, 18.6), look: V(0.0, -13.8, 12.7), fov: 50 }, { f: 243, pos: V(0.0, -10.8, 18.2), look: V(0.0, -13.8, 12.8), fov: 50 }], f, 0);
      st.focus = st.cam.pos.distanceTo(V(0, TY, 13)); st.cInf = 0.4; st.flash = fin(); break;
    }
    case 4: { // Small problem. His ambrosia is a party-size bag of cheese puffs. (hand dips into the bag, comes out with a puff, puff onto the mouth)
      st.cam = camKeys([{ f: 244, pos: V(0.45, 1.5, 2.85), look: V(0.38, 1.2, -1.0), fov: 46 }, { f: 410, pos: V(0.43, 1.48, 2.55), look: V(0.38, 1.2, -1.0), fov: 46 }], f, 0);
      const k = biteK(f, BITES, 7, 6, 8);
      const RIM = [BAGP[0] - ZX + 0.1, TTOP + 0.72], DEEP = [BAGP[0] - ZX + 0.1, TTOP + 0.4];
      const held = BITES.some((b) => f >= b - 6 && f < b + 13);   // puff picked up inside the bag (hidden), held until the bite lands
      const expr = k > 0.6 ? 'shock' : chewing(f, BITES) ? 'smile' : f > 250 ? 'grin' : 'neutral';
      const fop = { mode: 'stand', seed: 3, facing: 0, look: k > 0.2 ? 0 : 0.25, expr, prop: 'puff1', propAng: 0 };
      let hand;
      const dip = BITES.map((b) => f - (b - 14)).find((L) => L >= 0 && L < 14);
      if (f < 268) { const r = smooth((f - 256) / 12); hand = [lerp(HIPS[1][0], handAt(...RIM)[0], r), lerp(HIPS[1][1], handAt(...RIM)[1], r)]; }
      else if (dip !== undefined) { const d = dip < 4 ? smooth(dip / 4) : dip < 11 ? 1 : 1 - smooth((dip - 11) / 3); hand = handAt(RIM[0], lerp(RIM[1], DEEP[1], d)); }
      else hand = biteHand(ZEUS, fop, k, RIM, 'puff1', 0);
      zeus({ prop: held ? 'puff1' : null, overHead: true, propAng: 0, expr, look: fop.look, hands: [handAt(-0.2, 0.92), hand] });
      st.focus = st.cam.pos.distanceTo(V(ZX + 0.2, 1.4, ZZ)); st.cInf = 1.2; break;
    }
    case 5: { // His wife, Hera, hands him her phone. (Hera walks in from the left; hand-to-hand handoff at 470; Zeus mirrored so his prop hand faces her)
      st.cam = still(V(0.0, 1.5, 3.4), V(0.0, 1.2, -1.1), 46);
      const L = f - 411, walkK = clamp01(L / 30);
      const xH = lerp(-2.0, HX, smooth(walkK));
      const meet = [-0.36, 1.22];                                // world x/y where the phone changes hands
      const hk = smooth((f - 446) / 16), back = smooth((f - 478) / 14);
      const hPhone = [meet[0] - HX, meet[1]];                    // Hera's right hand (screen right) at the meeting point
      const zMeet = [ZX - meet[0], meet[1]];                     // Zeus mirrored: design +dx shows on screen left
      const zeusHas = f >= 472;
      if (L < 30) hera({ mode: 'march', phase: L / 18, prop: 'phone', expr: 'smile', look: 0.4, facing: 0.3, hands: [handAt(-0.2, 0.92), handAt(0.22, 1.08)] }, xH, HZ);
      else hera({ prop: zeusHas ? null : 'phone', expr: 'smile', look: 0.4, facing: 0.3, hands: [handAt(-0.2, 0.92), zeusHas ? handAt(lerp(hPhone[0], 0.2, back), lerp(hPhone[1], 0.92, back)) : handAt(lerp(0.22, hPhone[0], hk), lerp(1.08, hPhone[1], hk))] });
      const zr = smooth((f - 452) / 16), zb = smooth((f - 478) / 14);
      const zHand = zeusHas ? handAt(lerp(zMeet[0], 0.2, zb), lerp(zMeet[1], 1.15, zb)) : handAt(lerp(0.2, zMeet[0], zr), lerp(0.92, zMeet[1], zr));
      zeus({ prop: zeusHas ? 'phone' : null, expr: f > 440 ? 'smile' : 'neutral', look: f > 425 ? 0.45 : 0, facing: f > 425 ? 0.25 : 0, hands: [handAt(-0.2, 0.92), zHand] }, ZX, ZZ, { flip: true });
      st.focus = st.cam.pos.distanceTo(V(-0.3, 1.4, -1.0)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 6: { // Fitnibz. Zeus asks Nibz… Kalamata olives. Triscuit Thin Crisps. (phone overlay; Zeus + Hera soft behind it)
      st.cam = still(V(-0.08, 1.45, 3.75), V(-0.08, 1.32, -1.1), 46, 0.0003);   // Zeus + the whole bag right of the phone overlay (phone on the left)
      zeus({ prop: 'phone', expr: f > 690 ? 'grin' : 'neutral', look: -0.1, hands: [handAt(-0.2, 0.92), handAt(0.2, 1.15)] }, ZX, ZZ, { flip: true });
      hera({ expr: 'smile', look: 0.4, facing: 0.3, hands: [handAt(-0.2, 0.92), handAt(0.2, 0.92)] });
      st.focus = st.cam.pos.distanceTo(V(ZX, 1.4, ZZ));
      st.cInf = 1.2 + 7 * smooth((f - 509) / 10) * (1 - smooth((f - 772) / 10)); break;
    }
    case 7: { // Zeus is shaken. (closer two-shot; thunder jolt, sky flicker at 'shaken')
      st.cam = still(V(0.0, 1.55, 3.25), V(0.0, 1.35, -1.1), 46);
      const sh = f >= 814;
      zeus({ prop: 'phone', expr: sh ? 'shock' : 'neutral', look: sh ? 0 : -0.1, hands: [handAt(-0.2, 0.92), handAt(0.2, sh ? 1.05 : 1.15)] }, ZX, ZZ, { flip: true });
      hera({ expr: sh ? 'grin' : 'smile', look: 0.4, facing: 0.3, hands: [handAt(-0.2, 0.92), handAt(0.2, 0.92)] });
      st.kick = jolt(f, 816, 7);
      st.flash = 0;
      st.focus = st.cam.pos.distanceTo(V(ZX, 1.5, ZZ)); st.cInf = 1.5; break;
    }
    case 8: { // The mortals had it all along. (down at the taverna: two mortals with olives + crackers, smiling up)
      st.cam = still(V(0.0, TY + 1.6, TAV[1] + 4.6), V(0.0, TY + 0.9, TAV[1]), 48, 0.001);
      const wave = Math.sin((f - 853) * 0.3);
      st.actors.push({ id: 'm1', o: M1, view: 'front', x: TAV[0] - 0.75, y: TY, z: TAV[1] + 0.0, blob: 0.4, op: { mode: 'sit', seat: 0.46, seed: 21, blink: blinkAt(f, 21), expr: 'grin', look: 0.3, facing: 0.3, prop: 'olive1', hands: [handAt(-0.2, 0.7), handAt(0.3, 1.2 + (f > 870 ? 0.04 * wave : 0))] } });
      st.actors.push({ id: 'm2', o: M2, view: 'front', x: TAV[0] + 0.75, y: TY, z: TAV[1] + 0.0, blob: 0.4, op: { mode: 'sit', seat: 0.46, seed: 22, blink: blinkAt(f, 22), expr: 'smile', look: -0.3, facing: -0.3, prop: 'crisp', hands: [handAt(-0.2, 0.7), handAt(0.18, 0.95)] } });
      st.focus = st.cam.pos.distanceTo(V(0, TY + 0.9, TAV[1])); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 9: { // And the cheese puffs? To this day, they light the Olympic flame. (Zeus tosses the bag into the bronze bowl, points: bolt from his hand hits it, it burns down, flame)
      st.cam = camKeys([{ f: 926, pos: V(-1.0, 1.6, 3.1), look: V(-1.02, 1.3, -1.9), fov: 46 }, { f: 1000, pos: V(-1.0, 1.6, 2.95), look: V(-1.02, 1.3, -1.9), fov: 46 },
        { f: 1030, pos: V(-1.02, 1.8, 3.1), look: V(-1.05, 1.55, -1.9), fov: 48 }, { f: 1068, pos: V(-1.02, 1.82, 3.0), look: V(-1.05, 1.6, -1.9), fov: 48 }], f, 0);
      // toss: bag held by its side in Zeus's left hand (screen left), swung up and dropped into the bowl
      const HOLD = [-0.34, 1.12], TOP = [-0.5, 1.5], tk = smooth((f - 934) / 8), rel = 942, land = 954;
      let lh = HOLD;
      if (f < rel) lh = [lerp(HOLD[0], TOP[0], tk), lerp(HOLD[1], TOP[1], tk)];
      else lh = [lerp(TOP[0], -0.2, smooth((f - rel) / 10)), lerp(TOP[1], 0.92, smooth((f - rel) / 10))];
      const handW = (h) => [ZX9 + h[0], h[1], ZZ9 + 0.06];
      const IN = [COL[0], BOWL_Y - 0.12, COL[1]];
      const burn = 1 - 0.75 * smooth((f - ZAP - 4) / 26);
      if (f < rel) { const w = handW(lh); st.bag = [w[0] - 0.2, w[1] - 0.3, w[2], 0.2, 0, 0.1]; }
      else if (f < land) { const w0 = handW(TOP), t = (f - rel) / (land - rel), x = lerp(w0[0] - 0.2, IN[0], t), z = lerp(w0[2], IN[2], t), y = lerp(w0[1] - 0.3, IN[1], t) + 0.2 * Math.sin(Math.PI * t); st.bag = [x, y, z, 0.2, 0, 0.1 + 0.08 * Math.sin(Math.PI * t)]; }
      else st.bag = [IN[0], IN[1] + (f < land + 4 ? 0.03 * Math.sin((f - land) * 1.6) : 0), IN[2], 0.2, 0, 0.12, burn];
      const up = smooth((f - 990) / 10) * (1 - smooth((f - 1040) / 12));
      const point = [lerp(-0.2, -0.42, up), lerp(0.92, 1.78, up)];
      zeus({ expr: f > ZAP ? 'grin' : f > 960 ? 'stern' : 'neutral', look: -0.4, facing: -0.25, hands: [f < 960 ? handAt(...lh) : handAt(...point), handAt(0.2, 0.92)] }, ZX9, ZZ9);
      hera({ expr: f > ZAP + 8 ? 'grin' : 'smile', look: -0.4, facing: -0.2, hands: [handAt(-0.2, 0.92), handAt(0.2, 0.92)] }, HX9, HZ9);
      st.flame = smooth((f - ZAP - 1) / 12);
      st.zap = f >= ZAP - 2 && f < ZAP + 10;
      st.kick = jolt(f, ZAP + 1, 6);
      st.flash = f >= ZAP + 1 && f < ZAP + 11 ? 0.25 * (1 - (f - ZAP - 1) / 10) : 0;   // flash on the frame the bolt touches the bag
      st.focus = st.cam.pos.distanceTo(V(-1.5, 1.4, -1.9)); st.cInf = 1.0; break;
    }
  }
  return st;
}
