// Big Bowls, Small Bar (Jan 3, 2027, bulking, Type B) — shot plan (30 fps, voice 32.03 s → N = 966). See PLAN.md.
// 1 medium-wide: night pottery studio, Kai (apron) pulls a chewy granola bar out of his apron pocket and peels it (BULKING) ·
// 2 MCU: two computed bites (CHEWY GRANOLA BAR · 100 CAL · 1g PROTEIN) · 3 seated at wheel A, hands on the clay, the clay rises into
// a bowl, clock + timestamp 7:00 → 9:00 PM · 4 hard cut: he holds up a big finished bowl with both hands (BIG BOWLS) ·
// 5 wide on the shelf wall of his 23 empty bowls (BOWLS MADE 23 · BOWLS FILLED 0) · 6 on the break, seated at wheel B: wipes his hands
// on the apron, picks his phone up off the tool tray, Fitnibz (search "chewy bars" → Filters → Macros → Goal Presets → Bulking → Done →
// Sort by Protein → Nature Valley Protein → Meets every filter + Clear Lake H-E-B row) · 7 next class: hand into the same apron pocket,
// out with the thicker layered bar, peel, two computed bites (PER BAR 100 → 220 CAL · 1 → 16g PROTEIN) · 8 he holds tonight's new
// bowl, looks into it, nods and smiles.
import { smooth, V, camKeys, handAt, lerp, chewing, biteK, biteHand } from './kit.js';
import { WA, WB, stoolOf, STOOL_H, clayEdge, PHONE_AT } from './world.js';
import { apronPocket } from './lib/toon.js';
export const TOTAL = 966;
export const KAI = { jacket: '#e0a526', pants: '#1d1d22', boots: '#2b2b30', hat: 'hair', style: 'topknot', hair: '#16141a', tie2: '#3a2a22', skin: '#d9a47e', collar: '#c98f1c',
  apron: '#4a6f9c', smudge: '#a9836a', pocket: true };
export const SHOTS = [
  { id: 1, a: 0, b: 158 }, { id: 2, a: 159, b: 244 }, { id: 3, a: 245, b: 312 }, { id: 4, a: 313, b: 352 }, { id: 5, a: 353, b: 418 },
  { id: 6, a: 419, b: 757 }, { id: 7, a: 758, b: 843 }, { id: 8, a: 844, b: 965 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const basis = (cam, cx, cz) => { const th = Math.atan2(cam.pos.x - cx, cam.pos.z - cz); return { r: V(Math.cos(th), 0, -Math.sin(th)), n: V(Math.sin(th), 0, Math.cos(th)), th }; };
/** world point P → [dx, dy] metres on the card plane at (cx, cz) along the camera ray (so a hand drawn there covers P on screen) */
export function cardPt(cam, cx, cz, P) { const { r, n } = basis(cam, cx, cz), C = V(cx, 0, cz), d = P.clone().sub(cam.pos), t = n.dot(C.clone().sub(cam.pos)) / n.dot(d);
  const X = cam.pos.clone().addScaledVector(d, t); return [r.dot(X.clone().sub(C)), X.y]; }
const H = (p) => handAt(p[0], p[1]);
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// ---- positions ----
export const KX = 0.0, KZ = -0.15;                      // standing spot: between the wheels, shelf wall behind
export const SA = stoolOf(WA), SB = stoolOf(WB);        // seated: card on the floor at the stool's front edge, op.seat = STOOL_H
export const BITES2 = [172, 206], BITES7 = [806, 826];
const clayK = (f) => smooth((f - 250) / 55);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'studio', actors: [], cInf: 0, focus: 3, flash: 0, tint: 0, cam: null, clay: null, spin: 0, clock: 55, clockH: 6, big: null, newb: null, phoneOnTray: true };
  const still = (p0, l0, fov = 46, p1 = p0, l1 = l0) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const kai = (x, z, op) => st.actors.push({ id: 'kai', o: KAI, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: 4, expr: 'smile', facing: 0, ...op } });
  const onCard = (P, cx, cz) => cardPt(st.cam, cx, cz, P instanceof Array ? V(...P) : P);
  // apron pocket in card units: above the mouth / inside (hand hidden under the pocket patch)
  const pocket = (op) => { const pk = apronPocket(KAI, op); return { above: [pk.cx, pk.y0 - 8 * pk.u], inside: [pk.cx, pk.y0 + 10 * pk.u], u: pk.u }; };
  // pull a bar out of the apron pocket and peel it: t0 = hand starts toward the pocket
  const pull = (op, t0, prop, restR, restL, D = [10, 10, 12, 10, 8, 10]) => {
    const P = pocket(op), hold = H(restR), lrest = H(restL), top = [hold[0] - 2 * P.u, hold[1] - 40 * P.u];
    let hR = hold, hL = lrest, bar = false, inP = false, peel = false;
    const a = t0, b = a + D[0], c = b + D[1], d = c + D[2], e = d + D[3], g1 = e + D[4], g2 = g1 + D[5];
    if (f < a) hR = H([0.2, 0.93]);
    else if (f < b) hR = lerp2(H([0.2, 0.93]), P.above, smooth((f - a) / D[0]));
    else if (f < c) { hR = lerp2(P.above, P.inside, smooth((f - b) / (D[1] * 0.6))); inP = f >= b + 3; }
    else if (f < d) { hR = lerp2(P.inside, P.above, smooth((f - c) / (D[2] * 0.7))); bar = true; inP = f < c + Math.round(D[2] / 2); }
    else if (f < e) { hR = lerp2(P.above, hold, smooth((f - d) / D[3])); bar = true; }
    else { hR = hold; bar = true; }
    if (f >= e && f < g1) hL = lerp2(lrest, top, smooth((f - e) / D[4]));
    else if (f >= g1 && f < g2) { hL = lerp2(top, lrest, smooth((f - g1) / D[5])); }
    peel = f >= g1;
    return { hands: [hL, hR], prop: bar ? prop : null, peel, pocketHand: inP };
  };
  const eat = (op, bites, rest) => { const k = biteK(f, bites); return { k, hand: biteHand(KAI, op, k, rest, op.prop, op.propAng) }; };
  switch (s.id) {
    case 1: { // Kai is bulking, and his dinner before pottery class is one chewy granola bar.  (apron pocket → chewy bar → peel)
      st.cam = still(V(0.11, 1.42, 2.6), V(0.02, 1.0, -1.5), 50);   // static: no creep on the busy shelf (flicker audit)
      const op = { mode: 'stand', seed: 4 };
      const p = pull(op, 86, 'gchewy', [0.17, 1.12], [-0.2, 0.93]);
      kai(KX, KZ, { ...op, prop: p.prop, peel: p.peel, pocketHand: p.pocketHand, propAng: -0.15, overHead: true, expr: 'smile',
        look: f > 84 && f < 112 ? 0.25 : 0, headTilt: f > 84 && f < 112 ? -3 : f < 60 ? 5 * Math.sin((f - 6) / 54 * Math.PI) : 0,
        nod: f > 14 && f < 50 ? 5 * Math.sin((f - 14) / 18 * Math.PI) ** 2 : 0, hands: p.hands });   // a nod on "Kai is bulking" (no 0.6 s freeze on the static wide)
      st.focus = st.cam.pos.distanceTo(V(KX, 1.3, KZ)); st.cInf = 0.9; break;
    }
    case 2: { // A hundred calories, one gram of protein.  (MCU, two computed bites)
      st.cam = still(V(0.08, 1.48, 1.62), V(0.0, 1.3, -1.5), 44, V(0.08, 1.48, 1.52));
      const op = { mode: 'stand', seed: 4, prop: 'gchewy', peel: true, propAng: -0.15, overHead: true };
      const n = BITES2.filter((b) => f >= b + 5).length; op.barLeft = 1 - 0.2 * n;
      const { k, hand } = eat(op, BITES2, [0.17, 1.12]);
      kai(KX, KZ, { ...op, expr: k > 0.6 ? 'shock' : chewing(f, BITES2) ? 'grin' : 'smile', look: 0, hands: [H([-0.2, 0.93]), hand] });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.5, KZ)); st.cInf = 1.4; break;
    }
    case 3: { // He spends two hours making bowls.  (side view: seated on the stool at wheel A, both hands on the clay as it rises into a bowl; 7:00 → 9:00)
      // reviewer fix (Jan 3): the front view hid the hands behind the clay and the stool behind the wheel. Now the camera looks along +x from the
      // left: Kai in profile (toon.js bodySide mode 'sit') on the stool, card 0.26 m toward the camera so his hands are drawn in front of the clay.
      const cz = (WA.z + SA.z) / 2 - 0.04, KXs = WA.x - 0.26;
      st.cam = still(V(-3.25, 1.0, cz), V(WA.x, 0.84, cz), 56, V(-3.12, 0.99, cz));
      const k = clayK(f); st.clay = k; st.spin = f * 0.9;
      const hrs = 2 * smooth((f - 250) / 56); st.clockH = 7 + Math.floor(hrs); st.clock = (hrs % 1) * 60; if (f < 250) { st.clockH = 7; st.clock = 0; }
      const rAt = (hy) => { const e = clayEdge(k, hy, 1); return [e[0] - WA.x, e[1]]; };
      const wob = 0.45 + 0.15 * Math.sin(f * 0.35);
      const [rN, yN] = rAt(wob), [rT, yT] = rAt(1);
      const near = [WA.x, yN, WA.z - rN - 0.012];                                                   // near hand cups the outside wall facing Kai
      const far = k < 0.45 ? (() => { const [r9, y9] = rAt(0.92); return [WA.x, y9, WA.z - r9 * 0.55]; })()  // mound / cylinder: over the top, pressing down
        : [WA.x, yT - 0.025, WA.z - rT * (0.2 + 0.15 * Math.sin(f * 0.35))];                           // open bowl: fingers inside the wall
      const hN = onCard(near, KXs, SA.z), hF = onCard(far, KXs, SA.z);
      st.actors.push({ id: 'kai', o: KAI, view: 'side', dir: [0, 1], x: KXs, y: 0, z: SA.z, blob: 0.4,
        op: { mode: 'sit', seat: STOOL_H, seed: 4, expr: 'smile', lean: 10, hand: H(hN), hand2: H(hF) } });
      st.focus = st.cam.pos.distanceTo(V(WA.x, 0.7, WA.z)); st.cInf = 1.0; break;
    }
    case 4: { // Big bowls.  (hard cut: holds up a big finished bowl with both hands)
      st.cam = still(V(0.1, 1.42, 1.9), V(0.0, 1.15, -1.5), 46, V(0.1, 1.42, 1.75));
      st.clay = 1; st.clockH = 9; st.clock = 0;
      const lift = smooth((f - 313) / 12), by = 0.84 + 0.12 * lift, bz = KZ + 0.2, R = 0.215;
      st.big = { p: [KX, by, bz], rx: 0.32 };
      const hL = onCard([KX - R - 0.012, by + 0.06, bz], KX, KZ), hR = onCard([KX + R + 0.012, by + 0.06, bz], KX, KZ);
      kai(KX, KZ, { mode: 'stand', seed: 4, expr: f > 322 ? 'grin' : 'smile', look: 0, headTilt: f > 322 ? 4 : 0, hands: [H(hL), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.3, KZ)); st.cInf = 1.0; break;
    }
    case 5: { // He has never once filled one.  (wide on the shelf wall of empty bowls; Kai beside it, looking at them)
      st.cam = still(V(0.45, 1.5, 1.7), V(0.42, 1.1, -2.8), 54, V(0.43, 1.48, 1.5));
      st.clay = 1; st.clockH = 9; st.clock = 2;
      kai(1.0, -2.25, { mode: 'stand', seed: 4, expr: f > 395 ? 'nervous' : 'smile', look: -0.45, headTilt: f > 395 ? -5 : 0, hands: [H([-0.2, 0.93]), H([0.2, 0.93])] });
      st.focus = 4.2; st.cInf = 0; break;
    }
    case 6: { // So on the break, he opens Fitnibz ... sixteen grams of protein.  (seated at wheel B: wipe hands on the apron, phone off the tray)
      st.cam = still(V(WB.x + 0.36, 1.3, WB.z + 3.0), V(WB.x + 0.36, 0.95, WB.z - 1.5), 46, V(WB.x + 0.36, 1.3, WB.z + 2.85));
      st.clay = 1; st.clockH = 9; st.clock = 4;
      const sit = { mode: 'sit', seat: STOOL_H, seed: 4 };
      const lapL = [-0.13, STOOL_H + 0.07], lapR = [0.13, STOOL_H + 0.07], holdL = [-0.09, 0.84], holdR = [0.09, 0.86];
      const tray = onCard(PHONE_AT, SB.x, SB.zf);
      let hL = lapL, hR = lapR, ph = false;
      if (f < 438) { const w = Math.sin((f - 419) / 19 * Math.PI * 3) * 0.045; hL = [lapL[0] + w, lapL[1]]; hR = [lapR[0] - w, lapR[1]]; }   // wipe the hands on the apron
      else if (f < 447) { hR = lerp2(lapR, tray, smooth((f - 438) / 9)); }
      else if (f < 450) { hR = tray; ph = f >= 448; }
      else if (f < 462) { const t = smooth((f - 450) / 12); hR = lerp2(tray, holdR, t); hL = lerp2(lapL, holdL, t); ph = true; }
      else { hL = holdL; hR = holdR; ph = true; }
      st.phoneOnTray = !ph;
      kai(SB.x, SB.zf, { ...sit, prop: ph ? 'phone' : null, overHead: true, expr: f > 700 ? 'grin' : 'smile', look: f > 438 && f < 452 ? 0.35 : 0.05,
        headTilt: f > 438 && f < 452 ? -4 : 0, hands: [H(hL), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(SB.x, 1.1, SB.zf)); st.cInf = f < 456 ? 1.0 : 1.0 + 8 * smooth((f - 456) / 12) * (1 - smooth((f - 744) / 10)); break;
    }
    case 7: { // Same chewy bar. Same apron pocket.  (next class: hand into the pocket, out with the layered bar, peel, two bites)
      st.cam = still(V(-0.22, 1.48, 1.85), V(0.0, 1.12, -1.5), 46, V(-0.2, 1.48, 1.7));
      st.clay = 0; st.clockH = 7; st.clock = 0;
      const op = { mode: 'stand', seed: 4, propAng: -0.15, overHead: true };
      const p = pull(op, 758, 'nvlayer', [0.17, 1.12], [-0.2, 0.93], [6, 6, 8, 6, 6, 8]);
      const n = BITES7.filter((b) => f >= b + 5).length;
      const eo = { ...op, prop: 'nvlayer', peel: true, barLeft: 1 - 0.2 * n };
      const { k, hand } = eat(eo, BITES7, [0.17, 1.12]);
      const eating = f >= BITES7[0];
      kai(KX, KZ, { ...op, prop: eating ? 'nvlayer' : p.prop, peel: eating || p.peel, barLeft: eating ? eo.barLeft : 1, pocketHand: p.pocketHand,
        expr: k > 0.6 ? 'shock' : chewing(f, BITES7) ? 'smile' : f > 790 ? 'grin' : 'smile', look: f < 784 ? 0.25 : 0,
        hands: eating ? [H([-0.2, 0.93]), hand] : p.hands });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.4, KZ)); st.cInf = 1.2; break;
    }
    case 8: { // Tonight he made another bowl. He's starting to see the point of them.  (holds the new bowl, looks into it, nods, smiles)
      st.cam = still(V(0.12, 1.45, 2.05), V(0.0, 1.08, -1.5), 46);   // static: no push on the busy shelf (flicker audit)
      st.clay = 1; st.clockH = 9; st.clock = 0;
      const by = 1.0, bz = KZ + 0.18, R = 0.18;
      st.newb = { p: [KX, by, bz], rx: 0.45 };
      const hL = onCard([KX - R - 0.01, by + 0.05, bz], KX, KZ), hR = onCard([KX + R + 0.01, by + 0.05, bz], KX, KZ);
      const nod = f > 928 && f < 946 ? Math.sin((f - 928) / 18 * Math.PI) * 6 : 0;
      kai(KX, KZ, { mode: 'stand', seed: 4, expr: f > 926 ? 'grin' : 'smile', look: 0, headTilt: f < 920 ? -6 : 0, nod, hands: [H(hL), H(hR)] });
      st.focus = st.cam.pos.distanceTo(V(KX, 1.3, KZ)); st.cInf = 0.9; break;
    }
  }
  return st;
}
