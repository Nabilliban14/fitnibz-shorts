// Breaking: Local Man Has $14 — shot plan (30 fps). Budget · local-TV-news parody. FN 7 anchor (new: navy suit, red tie, side part)
// breaks the news: Jay (budget lead: orange hoodie, beanie, scruffy) spent everything on Christmas gifts and has $14 until payday →
// live shot from his kitchenette: reporter (new: red puffer coat, FN7 mic) + Jay at the open pantry, 12 ramen cups counted (6 g protein
// each) → Jay's Fitnibz: Filters → Macros → Lean Protein → Sort by Price → Hill Country Fare Tuna Pouch (16 g protein, $0.85, Kyle
// H-E-B plus!, Aisle 10, B4) → Jay shelves tuna pouches from a grocery bag next to the ramen → studio: net worth ▲ $0.40, anchor shrugs.
import { smooth, V, camKeys, blinkAt, handAt, lerp, clamp01, biteHand, BITE } from './kit.js';
import { CUPS, POUCH_AT, GBAG, CTR, CHAIR } from './world.js';
export const TOTAL = 830;
export const ANCHOR = { jacket: '#22305a', pants: '#22305a', boots: '#1d1b22', hat: 'hair', hair: '#2a1a12', skin: '#d9a17c', collar: '#ffffff', tie: '#d63a3a', lapel: true };
export const JAY = { jacket: '#f08a24', pants: '#3b3f52', boots: '#f4f1ea', hat: 'beanie', hatCol: '#3b4a6b', pom: '#e9e4d8', hair: '#2b1d16', skin: '#b9774a', hoodie: true, stubble: '#3a281c' };
export const REP = { jacket: '#d63a3a', pants: '#2b2e36', boots: '#2b2e36', hat: 'pony', hair: '#5a3020', skin: '#e8b48f', puffer: true };
export const SHOTS = [
  { id: 1, a: 0, b: 61 }, { id: 2, a: 62, b: 188 }, { id: 3, a: 189, b: 244 }, { id: 4, a: 245, b: 368 },
  { id: 5, a: 369, b: 639 }, { id: 6, a: 640, b: 704 }, { id: 7, a: 705, b: 829 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
BITE.micA = [-20, -50];
export const KX = 100;
export const JX = KX - 0.02, JZ = -1.39;              // Jay at the pantry/counter (card plane 3 cm in front of the counter front)
export const RX = KX + 0.95, RZ = -1.05;               // reporter
export const AZ = CHAIR.zf + 0.02;                    // anchor card (seated, just in front of the chair's front edge)
export const POUCH_T = [642, 661, 680];               // pouch cycles (21 frames each)
/** hand target (card units) so the hand, drawn on the card plane z = cz, sits over world point P as seen from the camera */
function planeHand(cam, cx, cz, px, py, pz) {
  const c = cam.pos, t = (cz - c.z) / (pz - c.z);
  return [c.x + (px - c.x) * t - cx, c.y + (py - c.y) * t];
}
const mixH = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export const liveCam = (s, f) => camKeys([{ f: s.a, pos: V(KX + 0.25, 1.5, 3.6), look: V(KX + 0.25, 1.08, -1.5), fov: 48 }, { f: s.b, pos: V(KX + 0.25, 1.5, 3.6), look: V(KX + 0.25, 1.08, -1.5), fov: 48 }], f, 0);
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'kitchen', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, pouches: 0, gbag: false };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const anchor = (op = {}) => put('anchor', ANCHOR, 0, AZ, { mode: 'sit', seat: 0.51, expr: 'smile', hands: [handAt(-0.24, 0.82), handAt(0.24, 0.82)], ...op }, { blob: 0 });
  const reporter = (op = {}) => { const o = { prop: 'mic', overHead: true, expr: 'smile', facing: -0.3, look: -0.4, ...op }; o.hands = [handAt(-0.2, 0.86), null]; o.hands[1] = biteHand(REP, o, 1, [0.2, 1.0], 'micA'); put('rep', REP, RX, RZ, o); };
  switch (s.id) {
    case 1: { // Breaking news. Local man Jay (studio wide; banner pops in)
      st.set = 'studio';
      st.cam = still(V(0, 1.25, 3.7), V(0, 1.245, 3.55), V(0, 0.76, -1.0), 40);
      anchor({ expr: f > 30 ? 'stern' : 'smile', headTilt: f > 34 && f < 50 ? -3 : 0 });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, AZ)); st.cInf = 1.0; break;
    }
    case 2: { // spent everything on Christmas gifts and has fourteen dollars until payday (Jay among his gifts, opens the wallet; moth)
      const cam = still(V(KX + 1.2, 1.42, 2.9), V(KX + 1.2, 1.42, 2.9), V(KX + 1.2, 1.0, -1.4), 48); st.cam = cam;
      const open = f >= 120, k = smooth((f - 112) / 8);
      const wal = mixH([0.2, 0.9], [0.22, 0.98], k);
      put('jay', JAY, KX + 1.18, -1.1, { prop: f >= 112 ? 'wallet' : null, bills: true, moth: open ? clamp01((f - 128) / 50) : -1,
        expr: f > 128 ? 'dazed' : f > 90 ? 'grin' : 'smile', look: f > 112 ? 0.2 : 0, facing: 0.1,
        hands: f >= 112 ? [handAt(-0.2, 0.86), handAt(...wal)] : [handAt(-0.24, 0.9 + 0.03 * Math.sin(f * 0.3)), handAt(0.24, 0.9 + 0.03 * Math.sin(f * 0.3 + 1))] });
      st.focus = cam.pos.distanceTo(V(KX + 1.18, 1.1, -1.1)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 3: { // We go live to his pantry. (live wide: Jay waves by the open pantry, reporter with the FN7 mic)
      st.cam = liveCam(s, f);
      const wv = f > 200 && f < 236 ? 0.05 * Math.sin((f - 200) * 0.5) : 0;
      put('jay', JAY, JX, JZ, { expr: 'nervous', facing: 0.15, look: 0.1, hands: f > 198 && f < 240 ? [handAt(-0.2, 0.86), handAt(0.26 + wv, 1.5)] : rest });
      reporter({ expr: 'grin', facing: -0.1, look: 0 });
      st.focus = st.cam.pos.distanceTo(V(KX + 0.3, 1.1, -1.2)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 4: { // Inventory: twelve ramen cups, six grams of protein each. (closer on the pantry; Jay presents the shelves)
      const cam = still(V(KX - 0.3, 1.4, 2.75), V(KX - 0.3, 1.4, 2.75), V(KX - 0.3, 1.02, -1.7), 44); st.cam = cam;
      const pt = planeHand(cam, JX, JZ, KX - 0.42, 1.12, -1.62), k = smooth((f - 250) / 10);
      put('jay', JAY, JX, JZ, { expr: f > 320 ? 'dazed' : 'smile', facing: -0.3, look: -0.6, hands: [handAt(...mixH([-0.2, 0.86], pt, k)), handAt(0.2, 0.86)] });
      st.focus = cam.pos.distanceTo(V(KX - 0.6, 1.0, -1.7)); st.cInf = 0.9; st.flash = fin(); break;
    }
    case 5: { // Jay opens Fitnibz … aisle ten. (Jay with his phone at the left; phone overlay on the right)
      st.cam = still(V(KX + 0.3, 1.45, 2.6), V(KX + 0.3, 1.44, 2.45), V(KX + 0.3, 1.1, -1.6), 46);
      const phoneUp = f >= 372;
      put('jay', JAY, KX - 0.15, -1.1, { prop: phoneUp ? 'phone' : null, expr: f > 560 ? 'grin' : f > 470 ? 'smile' : 'neutral', look: 0.15, facing: 0.1,
        hands: phoneUp ? [handAt(-0.2, 0.86), handAt(0.15, 0.98)] : rest });
      st.focus = st.cam.pos.distanceTo(V(KX - 0.15, 1.1, -1.1)); st.flash = fin();
      st.cInf = 1.0 + 3 * smooth((f - 378) / 10) * (1 - smooth((f - 612) / 10)); break;
    }
    case 6: { // The ramen stays. The protein's in. (live wide: Jay takes pouches from the grocery bag, shelves them beside the ramen)
      const cam = liveCam(s, f); st.cam = cam; st.gbag = true;
      const bagTop = planeHand(cam, JX, JZ, KX + GBAG.x - 0.02, CTR.top + GBAG.h + 0.02, GBAG.z1 + 0.005);
      const bagIn = planeHand(cam, JX, JZ, KX + GBAG.x - 0.02, CTR.top + GBAG.h - 0.13, GBAG.z1 + 0.005);
      const r1 = [0.2, 0.86];
      let h1 = r1, prop = null, n = 0;
      for (let i = 0; i < POUCH_T.length; i++) {
        const L = f - POUCH_T[i], P = POUCH_AT[i], shelf = planeHand(cam, JX, JZ, KX + P[0], P[1] + 0.005, P[2]);
        if (L >= 18) n = i + 1;
        if (L < 0 || L >= 21) continue;
        const from = i === 0 ? r1 : planeHand(cam, JX, JZ, KX + POUCH_AT[i - 1][0], POUCH_AT[i - 1][1] + 0.06, POUCH_AT[i - 1][2]);
        if (L < 5) h1 = mixH(i === 0 ? r1 : from, bagTop, smooth(L / 5));
        else if (L < 8) h1 = mixH(bagTop, bagIn, smooth((L - 5) / 3));
        else if (L < 11) h1 = mixH(bagIn, bagTop, smooth((L - 8) / 3));
        else if (L < 18) h1 = mixH(bagTop, shelf, smooth((L - 11) / 7));
        else h1 = mixH(shelf, [shelf[0], shelf[1] + 0.06], smooth((L - 18) / 3));
        if (L >= 8 && L < 18) prop = 'tpouch';
      }
      const last = POUCH_T[POUCH_T.length - 1];
      if (f >= last + 21) { const P = POUCH_AT[2]; h1 = mixH(planeHand(cam, JX, JZ, KX + P[0], P[1] + 0.06, P[2]), [-0.2, 0.86], smooth((f - last - 21) / 8)); }
      // hand index: reaching across uses hands[1] (prop hand); the free hand rests
      put('jay', JAY, JX, JZ, { prop, expr: f > 690 ? 'grin' : 'smile', facing: 0, look: h1[0] < 0 ? -0.5 : 0.4, hands: [handAt(-0.2, 0.86), handAt(...h1)] });
      st.pouches = n;
      reporter({ expr: f > 680 ? 'grin' : 'smile', facing: -0.3, look: -0.5 });
      st.focus = cam.pos.distanceTo(V(KX + 0.1, 1.1, -1.3)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 7: { // Jay's net worth tonight: up forty cents. We'll take it. (studio; anchor shrugs)
      st.set = 'studio';
      st.cam = still(V(0, 1.25, 3.5), V(0, 1.245, 3.35), V(0, 0.78, -1.0), 40);
      const sh = f >= 789 ? smooth((f - 789) / 7) * (1 - smooth((f - 818) / 8)) : 0;
      anchor({ expr: f > 789 ? 'grin' : f > 749 ? 'smile' : 'neutral', headTilt: 7 * sh, look: 0,
        hands: [handAt(lerp(-0.24, -0.42, sh), lerp(0.82, 1.2, sh)), handAt(lerp(0.24, 0.42, sh), lerp(0.82, 1.2, sh))] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.2, AZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
  }
  return st;
}
