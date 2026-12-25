// Reason for Return: Beef — shot plan (30 fps). Vegetarian. Day after Christmas at the H-E-B returns desk.
// Lila (new: yellow raincoat-style jacket, short black bob) has been vegetarian six years; her uncle gave her a 9-flavor beef jerky
// gift tower → Dec 26, returns desk: "Reason for return?" "It's… beef." → store credit $24.00 printed and handed over →
// Nibz chat: "Jerky with no meat? I'm vegetarian" → It's Jerky Y'all plant-based jerky (140 cal, 7 g protein) → SoCo H-E-B, Aisle 5, B18
// (aisle 5 is right behind the desk) → she turns around: Uncle Gus (new: moustache, plaid flannel, cap) is next in line returning the
// veggie cookbook she gave him. Clerk (new: H-E-B red polo, name tag, glasses, grey bun).
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { CTR, PRN, SIGN5 } from './world.js';
import { TOWER, SLIP } from './art.js';
export const TOTAL = 992;
export const LILA = { jacket: '#f2c14e', pants: '#3b3f52', boots: '#f4f1ea', hat: 'hair', hair: '#16131a', bob: true, skin: '#c98e62', hoodie: true, collar: '#f2c14e' };
export const CLERK = { jacket: '#d63a3a', pants: '#2f3448', boots: '#2b2e36', hat: 'hair', hair: '#a7adb5', bun: true, skin: '#e8b48f', glasses: true, collar: '#d63a3a', tag: '#d63a3a' };
export const GUS = { jacket: '#b5462b', plaid: 'rgba(42,22,30,0.38)', pants: '#3b4a6b', boots: '#5a3a24', hat: 'cap', cap: '#3b5b8a', hair: '#6b4a2f', skin: '#e2b08c', moustache: '#5a3a24', build: 'stout' };
export const SHOTS = [
  { id: 1, a: 0, b: 174 }, { id: 2, a: 175, b: 249 }, { id: 3, a: 250, b: 340 }, { id: 4, a: 341, b: 445 },
  { id: 5, a: 446, b: 522 }, { id: 6, a: 523, b: 815 }, { id: 7, a: 816, b: 991 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const QX = -1.5, QZ = -0.9;        // Lila waiting in line (shots 1-2)
export const LX = -0.1, LZ = -0.8;        // Lila at the counter (20 cm in front of the counter front + garland)
export const CX = 0.9, CZ = -1.95;        // clerk behind the counter
export const GX = -1.15, GZ = -0.52;       // Uncle Gus, next in line (shot 7)
export const TX = 0.38, TZ = -1.12;      // tower set on the counter toward the clerk; the clerk lifts it (f356) and stows it behind the counter (f394)
export const PICK = 356, STOW = 396;
export const HOLD = [0.215, 1.02];        // tower held at the chest: hands at ±x, y
export const MEET = [0.36, 1.2, -1.3];   // slip hand-off point over the counter
const mixH = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
/** hand target (card units) so a hand drawn on the card plane z = cz sits over world point P as seen from the camera */
export function planeHand(cam, cx, cz, px, py, pz) { const c = cam.pos, t = (cz - c.z) / (pz - c.z); return [c.x + (px - c.x) * t - cx, c.y + (py - c.y) * t]; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'desk', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, towerAt: f >= 296 && f < PICK ? [TX, CTR.top, TZ] : null, strip: 0 };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)];
  const holdT = [handAt(-HOLD[0], HOLD[1]), handAt(HOLD[0], HOLD[1])];
  const clerk = (op = {}, x = CX) => put('clerk', CLERK, x, CZ, { expr: 'smile', facing: -0.25, look: -0.4, hands: [handAt(-0.2, 1.08), handAt(0.2, 1.08)], ...op });
  switch (s.id) {
    case 1: { // Lila has been vegetarian for six years. So her uncle got her a beef jerky gift tower. (WIDE: the returns line)
      st.cam = still(V(-0.7, 1.6, 4.4), V(-0.7, 1.59, 4.25), V(-0.7, 1.12, -1.4), 52);
      put('lila', LILA, QX, QZ, { prop: 'tower', expr: f > 95 ? 'stern' : 'smile', facing: 0.15, look: f > 95 ? 0.2 : 0, hands: holdT });
      clerk({ expr: 'smile', look: -0.5 }, 0.42);
      st.focus = st.cam.pos.distanceTo(V(QX, 1.1, QZ)); st.cInf = 0.9; break;
    }
    case 2: { // Nine flavors. All beef. (push in on the tower; packs pop one by one)
      st.cam = camKeys([{ f: 175, pos: V(QX - 0.2, 1.36, 1.9), look: V(QX - 0.2, 1.22, QZ), fov: 42 }, { f: 249, pos: V(QX - 0.2, 1.34, 1.55), look: V(QX - 0.2, 1.22, QZ), fov: 42 }], f, 0);
      put('lila', LILA, QX, QZ, { prop: 'tower', expr: f > 220 ? 'dazed' : 'stern', facing: 0, look: 0, headTilt: f > 222 ? -4 : 0, hands: holdT });
      st.focus = st.cam.pos.distanceTo(V(QX, 1.1, QZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // December twenty-sixth, the returns desk. (she sets the tower on the counter, hands on it)
      const cam = still(V(0.23, 1.55, 3.4), V(0.23, 1.54, 3.2), V(0.23, 1.18, -1.3), 48); st.cam = cam;
      const yC = CTR.top + TOWER.h / 2 - TOWER.h * 0.08;   // hand height that puts the card-drawn tower centre on the billboard centre
      const tL = planeHand(cam, LX, LZ, TX - TOWER.w / 2 - 0.005, yC, TZ), tR = planeHand(cam, LX, LZ, TX + TOWER.w / 2 + 0.005, yC, TZ);
      const k = smooth((f - 268) / 27), held = f < 296;
      const off = smooth((f - 318) / 10);
      const hands = held ? [handAt(...mixH([-HOLD[0], HOLD[1]], tL, k)), handAt(...mixH([HOLD[0], HOLD[1]], tR, k))]
        : [handAt(...mixH(tL, [-0.2, 0.86], off)), handAt(...mixH(tR, [0.2, 0.86], off))];
      put('lila', LILA, LX, LZ, { prop: held ? 'tower' : null, expr: 'stern', facing: 0.2, look: 0.3, hands });
      clerk({ expr: f > 300 ? 'smile' : 'neutral' });
      st.focus = cam.pos.distanceTo(V(LX, 1.1, LZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 4: { // "Reason for return?" "It's… beef." (two-shot over the counter, deadpan)
      st.cam = still(V(0.2, 1.5, 3.2), V(0.2, 1.495, 3.05), V(0.2, 1.25, -1.3), 46);
      const ans = f >= 388;
      put('lila', LILA, LX, LZ, { expr: ans ? 'stern' : 'neutral', facing: 0.3, look: 0.45, headTilt: f > 420 ? -3 : 0, hands: f >= 410 && f < 440 ? [handAt(-0.2, 0.86), handAt(0.26, 1.06)] : rest });
      const cam4 = st.cam, sc = cam4.pos.distanceTo(V(CX, 1.2, CZ)) / cam4.pos.distanceTo(V(TX, 1.2, TZ)), yC = CTR.top + TOWER.h * (0.5 - 0.08);
      const gL = planeHand(cam4, CX, CZ, TX - TOWER.w / 2 - 0.005, yC, TZ), gR = planeHand(cam4, CX, CZ, TX + TOWER.w / 2 + 0.005, yC, TZ);
      const cr0 = [-0.2, 1.08], cr1 = [0.2, 1.08], hold = [[-0.25, 0.98], [0.25, 0.98]], down = [[-0.25, 0.7], [0.25, 0.7]];
      let c0 = cr0, c1 = cr1, cprop = null;
      if (f >= 344 && f < PICK) { const k = smooth((f - 344) / 12); c0 = mixH(cr0, gL, k); c1 = mixH(cr1, gR, k); }
      else if (f >= PICK && f < 380) { const k = smooth((f - PICK - 4) / 14); c0 = mixH(gL, hold[0], k); c1 = mixH(gR, hold[1], k); cprop = 'tower'; }
      else if (f >= 380 && f < STOW) { const k = smooth((f - 380) / 14); c0 = mixH(hold[0], down[0], k); c1 = mixH(hold[1], down[1], k); cprop = 'tower'; }
      else if (f >= STOW) { const k = smooth((f - STOW) / 10); c0 = mixH(down[0], cr0, k); c1 = mixH(down[1], cr1, k); }
      put('clerk', CLERK, CX, CZ, { prop: cprop, propScale: sc, expr: f < 388 ? 'smile' : f > 430 ? 'dazed' : 'neutral', facing: -0.25, look: f < 380 ? -0.2 : -0.5, headTilt: f > 352 && f < 382 ? 5 : 0, hands: [handAt(...c0), handAt(...c1)] });
      st.focus = st.cam.pos.distanceTo(V(0.35, 1.2, -1.4)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 5: { // Store credit: twenty-four dollars. (printer prints the slip; clerk tears it and hands it over, hand to hand)
      const cam = still(V(0.22, 1.4, 2.5), V(0.22, 1.395, 2.47), V(0.22, 0.9, -1.4), 46); st.cam = cam;
      st.strip = f < 482 ? smooth((f - 452) / 26) : 0;
      const top = planeHand(cam, CX, CZ, PRN.x, PRN.top + SLIP.h * 0.85, PRN.z);
      const slipH = (p) => [p[0] + SLIP.w * 0.15, p[1] - SLIP.h * 0.38];   // hand under the card-drawn slip centre p
      const meetC = planeHand(cam, CX, CZ, ...MEET), meetL = planeHand(cam, LX, LZ, MEET[0] - 0.03, MEET[1] - 0.02, MEET[2]);
      const cRest = [-0.2, 1.08];
      let ch = cRest, cprop = null, lprop = null, lh = [0.2, 0.86];
      if (f >= 466 && f < 482) ch = mixH(cRest, top, smooth((f - 466) / 10));
      else if (f >= 482 && f < 503) { ch = mixH(top, meetC, smooth((f - 484) / 12)); cprop = 'slip'; }
      else if (f >= 503) ch = mixH(meetC, cRest, smooth((f - 506) / 10));
      if (f >= 486) lh = mixH([0.2, 0.86], meetL, smooth((f - 486) / 12));
      let lh0 = [-0.2, 0.86], slipL = null;
      if (f >= 503) { lprop = 'slip'; lh = mixH(meetL, [0.04, 1.02], smooth((f - 505) / 8)); }
      if (f >= 506) lh0 = mixH([-0.2, 0.86], [-0.06, 1.0], smooth((f - 506) / 8));
      if (f >= 515) { lprop = null; slipL = 'slip'; lh = mixH([0.04, 1.02], [0.2, 0.86], smooth((f - 515) / 7)); lh0 = mixH([-0.06, 1.0], [-0.22, 0.9], smooth((f - 515) / 7)); }   // slip passed to the left hand
      // clerk is mirrored (flip) so the prop hand (hands[1]) reaches toward Lila on the left: card x is mirrored → negate
      put('clerk', CLERK, CX, CZ, { prop: cprop, expr: 'smile', facing: 0.25, look: f < 486 ? 0.5 : 0.4, hands: [handAt(0.2, 1.08), handAt(-ch[0], ch[1])] }, { flip: true });
      put('lila', LILA, LX, LZ, { prop: lprop, slipL, expr: f > 506 ? 'smile' : 'neutral', facing: 0.3, look: f > 480 ? 0.3 : 0.5, hands: [handAt(...lh0), handAt(...lh)] });
      st.focus = cam.pos.distanceTo(V(0.35, 1.15, -1.4)); st.cInf = 1.1; st.flash = fin(); break;
    }
    case 6: { // She asks Nibz … Aisle five, right here. (Lila with her phone at the counter; phone docked right; aisle 5 behind her)
      st.cam = still(V(0.05, 1.5, 2.45), V(0.05, 1.495, 2.4), V(0.05, 1.28, -1.3), 48);
      const point = f >= 768 && f < 812 ? smooth((f - 768) / 8) * (1 - smooth((f - 804) / 8)) : 0;
      const ph = f < 534 ? mixH([0.2, 0.86], [0.04, 0.8], smooth((f - 523) / 8)) : mixH([0.04, 0.8], [0.15, 0.98], smooth((f - 534) / 10));
      put('lila', LILA, LX, LZ, { prop: f >= 534 ? 'phone' : null, slipL: 'slip', expr: f > 700 ? 'grin' : f > 620 ? 'smile' : 'neutral', facing: point > 0.3 ? -0.3 : 0.1, look: point > 0.3 ? -0.6 : 0.15,
        hands: [handAt(...mixH([-0.22, 0.9], [-0.42, 1.62], point)), handAt(...ph)] });
      clerk({ expr: 'smile', look: 0.5, facing: 0.25 }, -0.71);   // clerk tidying the left end of the counter (clear of the phone box)
      st.focus = st.cam.pos.distanceTo(V(LX, 1.1, LZ)); st.flash = fin();
      st.cInf = 1.0 + 3 * smooth((f - 550) / 10) * (1 - smooth((f - 798) / 10)); break;
    }
    case 7: { // She turns around. Her uncle is next in line… returning the veggie cookbook she got him. (WIDE)
      st.cam = still(V(-0.27, 1.58, 4.3), V(-0.27, 1.57, 4.0), V(-0.27, 1.1, -1.3), 54);
      const turn = smooth((f - 818) / 12), frz = f >= 858;
      if (f >= 822 && f < 856) put('lila', LILA, LX, LZ, { expr: f > 846 ? 'shock' : 'smile', look: 0, hands: [handAt(-0.12, 0.95), handAt(0.1, 0.9)] }, { view: 'side', dir: [-1, 0] });
      else put('lila', LILA, LX, LZ, { prop: null, slipL: 'slip', expr: frz ? (f > 940 ? 'stern' : 'shock') : 'smile', facing: lerp(0.3, -0.45, turn), look: lerp(0.4, -0.7, turn),
        hands: [handAt(-0.24, frz ? 1.08 : 0.95), handAt(0.2, 0.86)] });
      const wave = f >= 884 && f < 922 ? smooth((f - 884) / 5) * (1 - smooth((f - 916) / 6)) : 0, wv = 0.05 * Math.sin((f - 884) * 0.7) * wave;
      put('gus', GUS, GX, GZ, { prop: 'book', slipL: 'receipt', expr: f < 870 ? 'smile' : f < 935 ? 'nervous' : 'grin', facing: 0.35, look: 0.5,
        hands: [handAt(lerp(-0.22, -0.3, wave) + wv, lerp(0.9, 1.55, wave)), handAt(0.2, 0.98)] });
      const lk = f < 935 ? -0.5 : (Math.floor((f - 935) / 14) % 2 ? -0.95 : -0.35);
      clerk({ expr: f > 935 ? 'dazed' : 'smile', look: lk, facing: -0.3 });
      st.kick = jolt(f, 858, 7); st.focus = st.cam.pos.distanceTo(V(-0.55, 1.1, -0.8)); st.cInf = 0.9; st.flash = fin(); break;
    }
  }
  return st;
}
