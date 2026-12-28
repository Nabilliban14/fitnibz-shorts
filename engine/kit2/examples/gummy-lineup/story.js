// The Gummy Bears Did It (Dec 29, vegan) — shot plan (30 fps), police lineup room (world.js).
// Imani (new: tall, braids, olive-green jacket, deep skin tone; calm) and the Sergeant (new: stout, navy uniform jacket with gold
// buttons, grey moustache, short grey hair; very confident) watch the lineup through the one-way window. Suspects: #1 a giant
// dark-chocolate bar, #2 a giant bag of gummy bears (+ three gummy bears). The Sergeant is sure it's the chocolate; it's dairy-free.
// The gummies are made with gelatin. Imani opens Fitnibz: Tags → Dietary → Vegan, search "gummies" → Annie's Bunny Fruit Snacks
// → "Meets every filter". The bears get booked (mugshot flash + BOOKED), Imani holds up her box of bunnies, and the Sergeant
// still side-eyes the chocolate.
import { smooth, V, camKeys, handAt, lerp, clamp01 } from './kit.js';
import { TEXTPROPS, SUS, PHONE_REST, BUNNY_REST, LEDGE } from './world.js';
export const TOTAL = 1178;
export const IMANI = { jacket: '#6b7a3a', pants: '#2f3448', boots: '#2a1a12', hat: 'hair', style: 'braids', hair: '#17100c', tie2: '#e9c46a', skin: '#5a3622', collar: '#7d8c46' };
export const SARGE = { jacket: '#1f2d4f', pants: '#1f2d4f', boots: '#16171c', hat: 'hair', hair: '#a3a8b2', skin: '#e3b08a', moustache: '#8d929c', buttons: '#e8c45a', build: 'stout', collar: '#cfd6e4' };
export const IS = 1.05, SS = 0.95;
export const SHOTS = [
  { id: 1, a: 0, b: 78, k: 'two' },      // Imani is vegan, and one snack in her lineup
  { id: 2, a: 79, b: 137, k: 'line' },   // ...is a fake. (lineup reveal)
  { id: 3, a: 138, b: 209, k: 'line' },  // Number one: dark chocolate. (spotlight #1)
  { id: 4, a: 210, b: 347, k: 'two' },   // The sergeant points. "It's always the chocolate." Nope.
  { id: 5, a: 348, b: 412, k: 'line' },  // Dairy-free. Clean. (stamps by #1)
  { id: 6, a: 413, b: 547, k: 'line' },  // Number two: gummy bears. Sweet. Innocent. (spotlight #2)
  { id: 7, a: 548, b: 634, k: 'line' },  // Made with gelatin, from animal bones. (GELATIN callout)
  { id: 8, a: 635, b: 692, k: 'two' },   // The sergeant gasps. (Imani picks up her phone)
  { id: 9, a: 693, b: 987, k: 'one' },   // Imani opens Fitnibz ... Seventy calories, zero gelatin. (phone)
  { id: 10, a: 988, b: 1030, k: 'line' },// The bears get booked. (mugshot flash, BOOKED)
  { id: 11, a: 1031, b: 1081, k: 'two' },// The bunnies walk free. (Imani lifts her box of Bunny Fruit Snacks)
  { id: 12, a: 1082, b: 1139, k: 'two' },// And the sergeant? Still suspects... (stern side-eye toward the lineup)
  { id: 13, a: 1140, b: 1177, k: 'line' },// ...the chocolate. (#1 under the spotlight)
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const IX = 0.3, IZ = 0.55, SX = -0.36, SZ = 0.8;
// the chocolate label faces the window: from the over-the-bar shots only its plain back is seen, so it is checked in lineup shots only
for (const t of TEXTPROPS) if (['chocLabel', 'bagLabel', 'ruler', 'placard1', 'placard2'].includes(t.name)) t.shots = SHOTS.filter((s) => s.k === 'line').map((s) => s.id);
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** world point of a card-relative point: dx to the card's screen-right, dy up, depth toward the camera */
export function handWorld(cam, cx, cz, dx, dy, depth = 0) { const { r, n } = basis(cam, cx, cz); return [cx + r.x * dx + n.x * depth, dy, cz + r.z * dx + n.z * depth]; }
const cardDx = (cam, cx, cz, p) => { const { r } = basis(cam, cx, cz); return (p[0] - cx) * r.x + (p[2] - cz) * r.z; };
export const SPOT = { c: [SUS.c[0], 0.65, SUS.c[1]], g: [SUS.g[0] + 0.1, 0.55, SUS.g[1]] };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, kind: s.k, set: 'lineup', actors: [], cInf: 1.0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, spot: null };
  const still = (p0, p1, l0, fov = 50) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.3) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const imani = (op) => st.actors.push({ id: 'imani', o: IMANI, view: 'front', x: IX, y: 0, z: IZ, blob: 0.4, scale: IS, op: { mode: 'stand', seed: 5, expr: 'smile', facing: 0, ...op } });
  const sarge = (op) => st.actors.push({ id: 'sarge', o: SARGE, view: 'front', x: SX, y: 0, z: SZ, blob: 0.45, scale: SS, op: { mode: 'stand', seed: 17, expr: 'grin', facing: 0, ...op } });
  const ledgeH = (dx) => handAt(dx / IS, (LEDGE.top + 0.03) / IS);
  const IL = -0.04; // Imani's left hand rest on the ledge (clear of the bunny box)
  const crossed = [handAt(0.1, 1.0), handAt(-0.1, 0.96)];
  const twoCam = () => still(V(0.0, 1.8, -2.85), V(0.0, 1.79, -2.7), V(0.0, 1.66, 0.7), 48);
  const otsCam = () => still(V(-0.45, 1.36, -3.7), V(-0.44, 1.36, -3.66), V(-0.05, 1.3, 0.7), 32);
  const holdBunny = (k) => { // Imani's left (screen-left) hand from the ledge box up to her shoulder; returns the hand + the box pose
    const rest = cardDx(st.cam, IX, IZ, BUNNY_REST) / IS, up = [-0.3, 1.18];
    const hx = lerp(rest, up[0], k), hy = lerp((BUNNY_REST[1] + 0.06) / IS, up[1], k);
    const w = handWorld(st.cam, IX, IZ, hx * IS + 0.06 * k, hy * IS + 0.045 * k, 0.07 * k); let th = basis(st.cam, IX, IZ).th; while (th - (Math.PI + 0.15) > Math.PI) th -= 2 * Math.PI; while ((Math.PI + 0.15) - th > Math.PI) th += 2 * Math.PI; // shortest turn: an upright lift, no tumble
    const ry = lerp(Math.PI + 0.15, th, k);
    st.bunnyAt = { p: w.map((v, i) => lerp(BUNNY_REST[i], v, k)), ry }; return handAt(hx, hy); };
  switch (s.k) {
    case 'two': st.cam = twoCam(); st.focus = st.cam.pos.distanceTo(V(0, 1.4, 0.65)); break;
    case 'ots': st.cam = otsCam(); st.focus = st.cam.pos.distanceTo(V(0, 1.4, 0.65)); break;
  }
  switch (s.id) {
    case 1: {
      imani({ expr: 'smile', hands: [ledgeH(IL), ledgeH(0.16)], look: f > 40 ? -0.2 : 0.1 });
      sarge({ expr: 'grin', hands: crossed, look: 0.2 }); break;
    }
    case 2: case 3: case 5: case 6: case 7: case 10: case 13: {
      // level cameras at lens height 0.75 (frame top ~2.0 m: placards + ruler fully in; captions fall on the floor below the labels)
      const C1 = [V(-0.5, 0.56, -0.15), V(-0.5, 0.56, -0.3), V(-0.5, 0.56, -3.25)], C2 = [V(0.6, 0.56, -0.15), V(0.6, 0.56, -0.3), V(0.6, 0.56, -3.25)];
      const W = { 2: [V(0.12, 0.7, -0.12), V(0.12, 0.7, -0.2), V(0.12, 0.7, -3.25), 74], 3: [...C1, 52], 5: [C1[1], C1[1].clone().setZ(-0.38), C1[2], 52], 13: [...C1, 52],
        6: [...C2, 52], 7: [C2[1], C2[1].clone().setZ(-0.38), C2[2], 52], 10: [C2[1], C2[1].clone().setZ(-0.36), C2[2], 52] }[s.id];
      st.cam = still(W[1], W[1], W[2], W[3]); // static: a creeping camera makes the thin height-chart lines shimmer st.focus = st.cam.pos.distanceTo(V(0, 1, -3.25)); st.phoneGone = s.id === 10;
      if (s.id === 3) st.spot = { at: SPOT.c, k: smooth((f - 140) / 10) };
      if (s.id === 5 || s.id === 13) st.spot = { at: SPOT.c, k: 1 };
      if (s.id === 6) st.spot = { at: SPOT.g, k: smooth((f - 416) / 10) };
      if (s.id === 7) st.spot = { at: SPOT.g, k: 1 };
      if (s.id === 10) { st.spot = { at: SPOT.g, k: 1 }; for (const t of [1008, 1018]) if (f >= t && f < t + 6) st.flash = 0.9 * (1 - (f - t) / 6); }
      if (s.id === 2) st.flash = 0; else if (!st.flash) st.flash = fin();
      break;
    }
    case 4: { // the sergeant points at the bar (raise 222..232, hold to 318); "Nope." Imani shakes her head 324..346
      const pk = smooth((f - 220) / 10) * (1 - smooth((f - 318) / 10));
      sarge({ expr: f > 255 && f < 322 ? 'grin' : 'smile', look: f < 322 ? 0.5 : -0.4, hands: [handAt(-0.12, 0.96), handAt(lerp(0.12, 0.5, pk), lerp(0.96, 1.08, pk))] });
      const shake = f >= 324 && f <= 346 ? Math.sin((f - 324) / 22 * Math.PI * 3) * smooth((346 - f) / 6) : 0;
      imani({ expr: 'smile', facing: 0.35 * shake, look: f < 322 ? 0.4 : 0.1 + 0.3 * shake, headTilt: 0, hands: [ledgeH(IL), ledgeH(0.16)] });
      st.flash = fin(); break;
    }
    case 8: { // the sergeant gasps (657); Imani picks her phone up off the ledge (666..690)
      sarge({ expr: f >= 656 ? 'shock' : 'grin', still: f >= 656 && f < 672, hands: f >= 656 ? [handAt(-0.2, 1.42), handAt(0.2, 1.42)] : crossed, look: 0.4 });
      const ph = cardDx(st.cam, IX, IZ, PHONE_REST) / IS, k1 = smooth((f - 664) / 10), k2 = smooth((f - 675) / 14);
      const hp = f < 675 ? [lerp(0.16, ph, k1), lerp((LEDGE.top + 0.03) / IS, (LEDGE.top + 0.02) / IS, k1)] : [lerp(ph, 0.12, k2), lerp((LEDGE.top + 0.02) / IS, 1.04, k2)];
      imani({ expr: 'smile', look: f < 670 ? 0.6 : 0.3, prop: f >= 689 ? 'phone' : null, hands: [ledgeH(IL), handAt(...hp)] });
      if (f >= 675 && f < 689) { const up = smooth((f - 675) / 14), w = handWorld(st.cam, IX, IZ, hp[0] * IS, hp[1] * IS + 0.012 + 0.04 * up, 0.05);
        st.phoneAt = { p: w.map((v, i) => lerp(PHONE_REST[i], v, up)), rx: -(Math.PI / 2) * up, ry: basis(st.cam, IX, IZ).th, sc: 1 + 0.3 * up }; }
      st.phoneGone = f >= 689; st.flash = fin(); break;
    }
    case 9: { // Fitnibz on the phone (overlay left), Imani on the right holding the phone
      st.cam = still(V(0.62, 1.75, -2.95), V(0.62, 1.75, -2.95), V(0.62, 1.68, 0.6), 40);
      st.focus = st.cam.pos.distanceTo(V(IX, 1.5, IZ)); st.phoneGone = true;
      imani({ expr: f > 940 ? 'grin' : 'smile', look: -0.35, prop: 'phone', hands: [handAt(-0.14, 0.98), handAt(0.12, 1.04)] });
      st.flash = fin(); st.cInf = 1.0 + 6 * smooth((f - 700) / 10) * (1 - smooth((f - 975) / 10)); break;
    }
    case 11: { // the bunnies walk free: Imani lifts her box of Bunny Fruit Snacks off the ledge (1034..1052)
      const k = smooth((f - 1036) / 16), reach = smooth((f - 1031) / 6);
      const hb = holdBunny(k), rest = ledgeH(IL), hL = f < 1036 ? [lerp(rest[0], hb[0], reach), lerp(rest[1], hb[1], reach)] : hb;
      imani({ expr: f > 1050 ? 'grin' : 'smile', look: -0.2, hands: [hL, ledgeH(0.16)] });
      sarge({ expr: 'neutral', hands: crossed, look: 0.5 }); st.flash = fin(); break;
    }
    case 12: { // still suspects the chocolate: stern side-eye toward the lineup
      const hb = holdBunny(1);
      imani({ expr: 'smile', look: 0.5, hands: [hb, ledgeH(0.16)] });
      sarge({ expr: f > 1112 ? 'stern' : 'neutral', look: f > 1110 ? 0.8 : 0.3, facing: f > 1110 ? 0.25 : 0, hands: crossed });
      st.flash = fin(); break;
    }
  }
  return st;
}
