// The People vs. the Cookie Tin — shot plan (30 fps). Courtroom (examples/courtroom set, holiday garland). Gut health.
// Judge (new: older woman, short grey natural hair, glasses, black robe) bangs the gavel → Imani (new lead, prosecutor; braids,
// mustard sweater) has a gut that's been a mess all week → the holiday cookie tin on trial at the defense table (Uncle Dre, new:
// round build, red holiday sweater, bow tie) → Exhibit A: Mini Frosted Sugar Cookies box → Scan tab (Health: Gut) → "Fits 0 of
// your 1 needs / Misses: Gut" → Dre objects → "Overruled" → new witness: Alyssa's Chocobites on the witness stand → product
// sheet (100 cal · 8g fiber · 2g sugar, Prebiotic, "A good fit for you") → twist: Dre walks over to the prosecution side and
// borrows a Chocobite (computed bite); the judge shrugs.
import { smooth, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, biteK, chewing, biteHand } from './kit.js';
import { STAND } from './world.js';
import * as THREE from 'three';
export const TOTAL = 1035;
export const JUDGE = { jacket: '#1d1d22', pants: '#1d1d22', boots: '#1d1d22', hat: 'hair', curly: true, hair: '#c9c9cc', skin: '#7a4b2e', glasses: true, collar: '#f4f1ea', nobuttons: true };
export const IMANI = { jacket: '#d9a21f', pants: '#3b3f52', boots: '#2a1a12', hat: 'hair', hair: '#1c120d', braids: true, beadCol: '#e9c46a', skin: '#8a5636', collar: '#d9a21f', nobuttons: true };
export const DRE = { jacket: '#c0262d', pants: '#2b2e36', boots: '#2a1a12', hat: 'hair', hair: '#16110e', skin: '#5e3a24', bowtie: '#1f6b3d', collar: '#ffffff', build: 'stout', moustache: '#16110e' };
export const SHOTS = [
  { id: 1, a: 0, b: 46 },      // judge: Order in the court (2 gavel bangs)
  { id: 2, a: 47, b: 148 },    // Imani at the prosecution table, hand on her stomach (gurgle)
  { id: 3, a: 149, b: 232 },   // the cookie tin on trial at the defense table, Uncle Dre beside it
  { id: 4, a: 233, b: 345 },   // Exhibit A: Imani holds up the box
  { id: 5, a: 346, b: 552 },   // the prosecution scans the evidence (phone overlay)
  { id: 6, a: 553, b: 600 },   // the defense objects
  { id: 7, a: 601, b: 636 },   // judge: Overruled
  { id: 8, a: 637, b: 749 },   // new witness: Imani sets Alyssa's Chocobites on the witness stand
  { id: 9, a: 750, b: 882 },   // product sheet: A good fit for you
  { id: 10, a: 883, b: 947 },  // Dre changes sides: walks behind the tables to the prosecution side
  { id: 11, a: 948, b: 1034 }, // Dre borrows a Chocobite from the box Imani holds out; the judge shrugs behind them
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const JX = 0.12, JY = 0.35, JZ = -3.35;   // judge behind the bench (on the platform)
export const DX = -1.1, DZ = -1.25;              // Dre behind the defense table
export const IX = 1.05, IZ = -1.2;                // Imani behind the prosecution table
export const SX = 1.1, SZ = -2.0;               // Imani beside the witness stand
export const EX = 0.4, EZ = -1.8;               // Dre's end mark: 0.2 m IN FRONT of Imani so his reaching/biting arm is never behind her               // Dre's end mark (0.2 m behind Imani)
export const TIN = [-0.68, 0.77, -0.7];
export const STANDBOX = [1.72, STAND.top + 0.1, -2.5];   // box half-height 0.1 (scaled 1.25)   // Chocobites box resting on the stand ledge (box half-height 0.08)
const BOXOUT = [-0.22, 1.15];                     // box held out to Dre (card metres relative to Imani)
// Dre's walk: behind the defense table, along the aisle in front of the bench, to his mark beside Imani
const PATH = [[DX, DZ], [-0.95, -1.66], [0.1, -1.76], [EX, EZ]];
const segL = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1])), PLEN = segL.reduce((a, b) => a + b, 0);
function pathAt(d) { d = Math.max(0, Math.min(PLEN, d)); for (let i = 0; i < segL.length; i++) { if (d <= segL[i] || i === segL.length - 1) { const k = segL[i] ? d / segL[i] : 0, a = PATH[i], b = PATH[i + 1]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), (b[0] - a[0]) / segL[i], (b[1] - a[1]) / segL[i]]; } d -= segL[i]; } }
const W0 = 892, W1 = 946;                        // walk frames
/** gavel strike: 0 up, 1 head on the block; strikes start at the given frames (4 down, 2 hold, 8 up) */
const strikeK = (f, starts) => { for (const s of starts) { const L = f - s; if (L >= 0 && L < 14) return L < 4 ? smooth(L / 4) : L < 6 ? 1 : 1 - smooth((L - 6) / 8); } return 0; };
export const STRIKES = [4, 22, 604];             // gavel contact = start + 4
export const BITES = [968];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'court', actors: [], cInf: 2, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, gavel: null, exA: null, choco: null };
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  // camera-right (horizontal) for placing 3D held props at a card's hand
  let R = [1, 0], T = [0, 1];
  const setCam = (c) => { st.cam = c; const d = c.look.clone().sub(c.pos); d.y = 0; d.normalize(); R = [-d.z, d.x]; T = [-d.x, -d.z]; };
  /** world point of a card hand at (dx, dy) metres, pushed `fwd` m toward the camera so the prop renders in front of the card */
  const handW = (x, y0, z, dx, dy, fwd = 0.08) => [x + R[0] * dx + T[0] * fwd, y0 + dy, z + R[1] * dx + T[1] * fwd];
  const actor = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: extra.y ?? 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 3 + 1, blink: blinkAt(f, id.length * 3 + 1), ...op } });
  const rest = [handAt(-0.2, 0.82), handAt(0.2, 0.82)];
  const onTable = [handAt(-0.22, 0.8), handAt(0.22, 0.8)];
  const judge = (op, strikes = [], shrug = 0) => { const k = strikeK(f, strikes), dx = 0.36, dy = 1.18 - 0.3 * k, hold = !!strikes.length;
    const sh = smooth(shrug);
    const hands = shrug > 0 ? [handAt(-0.22 - 0.16 * sh, 0.95 + 0.68 * sh), handAt(0.22 + 0.16 * sh, 0.95 + 0.68 * sh)] : [handAt(-0.22, 0.95), hold ? handAt(dx, dy) : handAt(0.22, 0.95)];
    actor('judge', JUDGE, JX, JZ, { expr: 'stern', facing: 0, look: 0, ...op, hands }, { y: JY });
    if (hold) st.gavel = [JX + dx + 0.02, JY + dy + 0.2, JZ + 0.42, -0.15 * (1 - k)];
    return k; };
  const dre = (op, extra) => actor('dre', DRE, DX, DZ, { expr: 'smile', facing: 0.15, look: 0.2, hands: rest, ...op }, extra);
  const imani = (x, z, op) => actor('imani', IMANI, x, z, { expr: 'neutral', facing: -0.1, look: -0.1, hands: rest, ...op });
  switch (s.id) {
    case 1: case 7: { // Order in the court. / Overruled.
      setCam(still(V(0.12, 1.62, 0.7), V(0.12, 1.58, -3.3), 46));
      judge({ expr: 'stern' }, s.id === 1 ? [STRIKES[0], STRIKES[1]] : [STRIKES[2]]);
      st.kick = s.id === 1 ? (jolt(f, STRIKES[0] + 4, 5) || jolt(f, STRIKES[1] + 4, 5)) : jolt(f, STRIKES[2] + 4, 5);
      st.focus = st.cam.pos.distanceTo(V(JX, 1.9, JZ)); st.flash = fin(); break;
    }
    case 2: { // Imani's gut has been a mess all week
      setCam(still(V(0.8, 1.45, 2.4), V(0.8, 1.2, -1.2), 46));
      const k = smooth((f - 58) / 10);
      imani(IX, IZ, { expr: f < 62 ? 'neutral' : 'nervous', facing: 0, look: 0, headTilt: f > 100 ? -4 : 0,
        hands: [handAt(lerp(-0.22, -0.04, k), lerp(0.8, 1.02, k)), onTable[1]] });
      st.focus = st.cam.pos.distanceTo(V(IX, 1.3, IZ)); st.flash = fin(); break;
    }
    case 3: case 6: { // the holiday cookie tin is on trial / the defense objects
      setCam(still(V(-0.62, 1.45, 2.45), V(-0.62, 1.2, -1.2), 46));
      if (s.id === 3) {
        const pat = Math.sin((f - 160) * 0.35) * 0.02 * clamp01((f - 200) / 4) * (1 - clamp01((f - 226) / 4));
        dre({ expr: f > 192 ? 'stern' : 'smile', facing: 0.25, look: 0.35, hands: [handAt(-0.32, 1.25), handAt(TIN[0] - DX + 0.02, 0.93 + pat)] });
      } else { // leaps up, finger raised
        const hop = Math.sin(Math.PI * clamp01((f - 556) / 12)) * 0.16, up = smooth((f - 555) / 6);
        dre({ expr: f < 556 ? 'smile' : 'shock', facing: 0.1, look: 0.0, hands: [handAt(-0.3, lerp(0.82, 1.05, up)), handAt(lerp(0.2, 0.26, up), lerp(0.82, 1.98, up))] }, { y: hop });
        st.kick = jolt(f, 566, 4);
      }
      st.focus = st.cam.pos.distanceTo(V(-1.2, 1.1, -1.0)); st.flash = fin(); break;
    }
    case 4: { // Exhibit A: mini frosted sugar cookies
      setCam(still(V(0.82, 1.48, 2.3), V(0.82, 1.25, -1.2), 46));
      const up = smooth((f - 238) / 10), by = lerp(0.95, 1.12, up), bx = 0.0;
      imani(IX, IZ, { expr: f > 240 ? 'stern' : 'neutral', facing: 0, look: 0, hands: [handAt(bx - 0.21, by - 0.03), handAt(bx + 0.21, by - 0.03)] });
      st.exA = [...handW(IX, 0, IZ, bx, by), 0, 0, f > 250 ? 0.04 * Math.sin((f - 250) * 0.12) : 0];
      st.focus = st.cam.pos.distanceTo(V(IX, 1.3, IZ)); st.flash = fin(); break;
    }
    case 5: { // The prosecution scans the evidence. Health, Gut. Fits zero of your one needs.
      setCam(still(V(0.8, 1.62, 2.4), V(0.8, 1.82, -1.2), 46));
      st.exA = [IX - 0.25, 0.77 + 0.106, -0.62, 0.15];
      const ph = smooth((f - 350) / 10);
      imani(IX, IZ, { prop: 'phone', expr: f >= 478 ? 'grin' : 'stern', facing: -0.15, look: f < 470 ? -0.3 : 0, headTilt: f < 470 ? -4 : 0,
        hands: [handAt(-0.22, 0.8), handAt(lerp(0.22, 0.06, ph), lerp(0.84, 1.0, ph))] });
      st.focus = st.cam.pos.distanceTo(V(IX, 1.2, IZ)); st.flash = fin(); break;
    }
    case 8: { // The court calls a new witness: Alyssa's Chocobites.
      setCam(still(V(1.0, 1.5, 2.4), V(1.0, 1.3, -2.3), 46));
      const mv = smooth((f - 684) / 14), mvz = smooth((f - 694) / 8), rel = smooth((f - 708) / 10);
      const held = [0.0, 1.1], onStand = [STANDBOX[0] - SX, STANDBOX[1]];
      const b = [lerp(held[0], onStand[0], mv), lerp(held[1], onStand[1], mv)];
      const hands = [handAt(b[0] - 0.17, b[1] - 0.02), handAt(b[0] + 0.17, b[1] - 0.02)];
      if (rel > 0) { hands[0] = handAt(lerp(b[0] - 0.17, -0.22, rel), lerp(b[1] - 0.02, 0.82, rel)); hands[1] = handAt(lerp(b[0] + 0.17, 0.24, rel), lerp(b[1] - 0.02, 1.2, rel)); } // right hand ends presenting the witness
      imani(SX, SZ, { expr: f > 700 ? 'smile' : 'neutral', facing: 0.2, look: 0.35, hands });
      const p0 = handW(SX, 0, SZ, held[0], held[1]);
      st.choco = [lerp(p0[0], STANDBOX[0], mv), lerp(p0[1], STANDBOX[1], mv), lerp(p0[2], STANDBOX[2], mvz), -0.1 * mvz];   // slides right in front of her, then back onto the ledge
      st.focus = st.cam.pos.distanceTo(V(1.4, 1.2, -2.2)); st.flash = fin(); break;
    }
    case 9: { // Eight grams of fiber. Prebiotic. A good fit for you.
      setCam(still(V(0.95, 1.62, 2.0), V(0.95, 1.86, -2.3), 46));
      st.choco = [...STANDBOX, -0.1];
      const ph = smooth((f - 752) / 10);
      imani(SX, SZ, { prop: 'phone', expr: f >= 838 ? 'grin' : 'smile', facing: 0.1, look: f < 836 ? -0.25 : 0.1, headTilt: f < 836 ? -3 : 0,
        hands: [handAt(-0.22, 0.82), handAt(lerp(0.24, 0.08, ph), lerp(0.84, 1.0, ph))] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.2, SZ)); st.flash = fin(); break;
    }
    case 10: case 11: { // The defense would like to change sides. And borrow a Chocobite.
      if (s.id === 10) setCam(still(V(0.14, 1.35, 5.0), V(0.14, 1.6, -2.0), 52));
      else setCam(still(V(0.78, 2.15, 1.8), V(0.78, 1.6, -2.3), 46));   // high enough that the judge's face clears Dre's head
      judge({ expr: f > 1004 ? 'smile' : 'neutral', look: f > 960 ? 0.3 : 0, facing: f > 960 ? 0.2 : 0, headTilt: f > 1004 ? 6 * smooth((f - 1004) / 8) : 0 }, [], f > 1000 ? clamp01((f - 1000) / 10) : 0);
      // tin stays on the defense table
      // Imani: reaches for the box on the stand (884-896), lifts it to her chest (898-910), holds it out to Dre (918-932)
      const reach = smooth((f - 884) / 12), lift = smooth((f - 898) / 12), out = smooth((f - 918) / 14);
      const onS = [STANDBOX[0] - SX, STANDBOX[1]], chest = [0.05, 1.12];
      const kz = smooth(clamp01(lift * 2)), kx = smooth(clamp01((lift - 0.3) / 0.7));   // off the ledge toward her first, then across in front of her
      let b = [lerp(onS[0], chest[0], kx), lerp(onS[1], chest[1], kx)]; b = [lerp(b[0], BOXOUT[0], out), lerp(b[1], BOXOUT[1], out)];
      const boxH = (c) => [[c[0] - 0.17, c[1] - 0.02], [c[0] + 0.17, c[1] - 0.02]];
      const hands = lift > 0 ? boxH(b) : boxH(onS).map((h, i) => [lerp(i ? 0.22 : -0.22, h[0], reach), lerp(i ? 0.84 : 0.82, h[1], reach)]);
      imani(SX, SZ, { expr: f > 990 ? 'grin' : 'smile', facing: -0.25, look: f > 884 && f < 912 ? 0.4 : -0.4, hands: hands.map((h) => handAt(...h)) });
      const hw = handW(SX, 0, SZ, b[0], b[1], 0.1);
      st.choco = lift < 1 ? [hw[0], hw[1], lerp(STANDBOX[2], hw[2], kz), -0.1 * (1 - kz)] : [...hw, 0];
      // Dre: walks over, reaches into the box, takes one, bites
      if (f < W1) {
        const d = PLEN * smooth(clamp01((f - W0) / (W1 - W0))), [x, z, dx, dz] = pathAt(d);
        if (f < W0) dre({ expr: 'nervous', facing: 0.4, look: 0.5, hands: rest });
        else st.actors.push({ id: 'dreS', o: DRE, view: 'side', dir: [dx, dz], x, y: 0, z, blob: 0.4, op: { mode: 'march', stride: 0.5, phase: (f - W0) / 16, seed: 7, expr: 'smile', blink: blinkAt(f, 7) } });
      } else {
        const boxW = st.choco, into = [boxW[0] - EX, BOXOUT[1] + 0.09];
        const reach = smooth((f - 950) / 8), back = smooth((f - 960) / 6), restR = [0.22, 1.05];
        st.taken = f >= 958; const k = biteK(f, BITES); const has = f >= 958 && f < BITES[0] + 8; // picked up at 958, eaten whole at the bite peak
        const op = { mode: 'stand', seed: 7, facing: 0.35, look: f < 966 ? 0.5 : 0.1, propAng: 0, overHead: true, prop: has ? 'chocob' : null };
        let hand = handAt(lerp(0.2, into[0], reach), lerp(0.84, into[1], reach));
        if (f >= 960) hand = handAt(lerp(into[0], restR[0], back), lerp(into[1], restR[1], back));
        if (f >= BITES[0]) hand = biteHand(DRE, { ...op, prop: 'chocob' }, k, restR, 'chocob', 0);
        const expr = f > 990 ? 'grin' : chewing(f, BITES) ? 'smile' : f > 976 && f < 984 ? 'relief' : 'smile';
        actor('dre', DRE, EX, EZ, { ...op, expr, blink: f > 972 && f < 980 ? 0 : blinkAt(f, 7), hands: [handAt(-0.24, 0.84), hand] });
      }
      st.focus = st.cam.pos.distanceTo(V(0.7, 1.4, -2.1)); st.flash = fin(); break;
    }
  }
  st.tin = true;
  if (!st.gavel) st.gavel = [0.68, 1.36, -2.88, 0, -Math.PI / 2];   // resting on the bench beside the sound block
  return st;
}
