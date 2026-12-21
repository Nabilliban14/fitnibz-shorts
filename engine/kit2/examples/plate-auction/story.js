// Going Once, Going Twice — shot plan (30 fps). GLP-1. Holiday party living room (new) turned auction.
// Gloria (new, 50s, silver pony, glasses, green holiday cardigan) is on a GLP-1: tiny appetite, a small plate, room for four bites.
// The auctioneer (new: burgundy blazer, gold tie, moustache) auctions the space: buttery crackers (80 cal, 1 g protein) bid.
// Going once, going twice — "Wait." Nibz chat → Milton's Protein Crackers (140 cal, 10 g protein, 3 g fiber, at H-E-B).
// SOLD (gavel lands on the block). Twist: the buttery crackers filed a complaint with management.
import { smooth, easeOut, backOut, V, camKeys, blinkAt, handAt, lerp, clamp01, biteK, chewing, biteHand, BITE } from './kit.js';
import { TOP, BTRAY, BLOCK } from './world.js';
export const TOTAL = 1031;
export const GLORIA = { jacket: '#2f7d5b', pants: '#3b2f4a', boots: '#7a2f3a', hat: 'pony', hair: '#d6cfc6', skin: '#b7835c', glasses: true, collar: '#f6e7c8', buttons: '#f2c14e' };
export const AUCT = { jacket: '#7a2232', pants: '#2b2e36', boots: '#1b1b22', hat: 'hair', hair: '#2a2a2a', skin: '#e2b08c', moustache: '#2a2a2a', collar: '#ffffff', tie: '#f2c14e', lapel: true };
const UNCLE = { jacket: '#4f8fd6', pants: '#3b3f52', boots: '#3b2a24', hat: 'bald', hair: '#8a8a90', skin: '#8a5a3c', collar: '#ffffff', build: 'stout' };
const AUNT = { jacket: '#e9a23b', pants: '#2f3448', boots: '#7a4a2f', hat: 'pony', hair: '#1a1a1a', skin: '#d9a07a', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 138 }, { id: 2, a: 139, b: 220 }, { id: 3, a: 221, b: 320 }, { id: 4, a: 321, b: 452 }, { id: 5, a: 453, b: 533 },
  { id: 6, a: 534, b: 559 }, { id: 7, a: 560, b: 840 }, { id: 8, a: 841, b: 873 }, { id: 9, a: 874, b: 927 }, { id: 10, a: 928, b: 1030 },
].map((s) => ({ ...s, set: 'party' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const GX = -0.35, GZ = -0.85;          // Gloria
export const AX = 1.12, AZ = -1.97;           // auctioneer (behind the podium)
export const STRIKES = [262, 842];            // gavel strikes (contact 4 frames later)
const BITES = [888];
/** gavel: 0 = handle level with the head on the block, 1 = raised; strikes 4 down, 2 hold, 8 up */
const strikeK = (f, r) => { for (const s of STRIKES) { const L = f - s; if (L >= 0 && L < 14) return L < 4 ? r * (1 - smooth(L / 4)) : L < 6 ? 0 : smooth((L - 6) / 8) * r; } return r; };
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, gavel: null, plate: null, tent: false };
  const still = (p0, l0, fov = 46, creep = 0.0008) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, creep);
  const fin = (k = 0.25) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  // camera-facing right vector for a card at (x, z)
  const right = (x, z) => { const dx = st.cam.pos.x - x, dz = st.cam.pos.z - z, n = Math.hypot(dx, dz) || 1; return [dz / n, -dx / n, dx / n, dz / n]; };
  const gloria = (op, nOnPlate = 0, lift = 0) => {
    const [rx, rz, fx, fz] = right(GX, GZ), py = 0.955 + lift;
    st.plate = [GX + rx * -0.12 + fx * 0.05, py, GZ + rz * -0.12 + fz * 0.05, nOnPlate];
    st.actors.push({ id: 'gloria', o: GLORIA, view: 'front', x: GX, y: 0, z: GZ, blob: 0.45, op: { mode: 'stand', seed: 7, blink: blinkAt(f, 7), facing: 0, look: 0, expr: 'smile', overHead: true, ...op, hands: [handAt(-0.22, py + 0.01), ...(op.hands || [handAt(0.22, 0.92)])] } });
  };
  const auct = (op, raise = 0) => {
    const up = strikeK(f, raise);           // up: 0 level (on the block) .. 1 raised
    const [rx, rz] = right(AX, AZ), hy = 1.2 + 0.12 * up;
    const grip = [BLOCK[0] - 0.2, hy, BLOCK[2]];
    const hdx = (grip[0] - AX) / (rx || 1);
    st.gavel = [grip[0], grip[1], grip[2], 0.95 * up, 0];
    st.actors.push({ id: 'auct', o: AUCT, view: 'front', x: AX, y: 0, z: AZ, blob: 0.45, op: { mode: 'stand', seed: 4, blink: blinkAt(f, 4), facing: 0, look: 0, expr: 'grin', ...op, hands: [handAt(-0.22, 1.17), handAt(hdx, hy)] } });
  };
  const guests = () => {
    st.actors.push({ id: 'uncle', o: UNCLE, view: 'front', x: -1.05, y: 0, z: -2.55, blob: 0.45, op: { mode: 'stand', seed: 11, blink: blinkAt(f, 11), facing: 0.4, look: 0.5, expr: 'grin', prop: 'cup', hands: [handAt(-0.2, 0.9), handAt(0.2, 1.1)] } });
    st.actors.push({ id: 'aunt', o: AUNT, view: 'front', x: 0.2, y: 0, z: -2.85, blob: 0.45, op: { mode: 'stand', seed: 12, blink: blinkAt(f, 12), facing: -0.4, look: -0.5, expr: 'smile', prop: 'cup', hands: [handAt(-0.2, 0.9), handAt(0.2, 1.1)] } });
  };
  const GMED = [V(GX + 0.04, 1.5, 1.45), V(GX - 0.02, 1.22, GZ)];
  const AMED = [V(AX + 0.08, 1.58, 0.75), V(AX + 0.08, 1.4, AZ)];
  switch (s.id) {
    case 1: { // Gloria's on a GLP-1, so her appetite is tiny, (wide: the party; Gloria front with her small, empty plate)
      st.cam = still(V(-0.4, 1.55, 2.1), V(-0.38, 1.2, -1.6), 50);
      guests(); auct({ expr: 'neutral' }, 0.25);
      gloria({ expr: f > 70 ? 'smile' : 'neutral', look: f > 70 ? -0.2 : 0 }, 0);
      st.focus = st.cam.pos.distanceTo(V(GX, 1.5, GZ)); st.cInf = 0.8; break;
    }
    case 2: { // and space on her plate is precious. (closer: she lifts the little plate, it sparkles)
      st.cam = still(V(GX + 0.05, 1.42, 1.25), V(GX - 0.05, 1.15, GZ), 46);
      guests();
      const lift = 0.1 + 0.22 * smooth((f - 146) / 14);
      gloria({ expr: 'smile', look: -0.2 }, 0, lift);
      st.focus = st.cam.pos.distanceTo(V(GX, 1.3, GZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // So tonight, it's up for auction. Four bites. (auctioneer bangs the gavel on "auction")
      st.cam = still(AMED[0], AMED[1], 46);
      auct({ expr: f > 266 ? 'grin' : 'smile', look: 0 }, f < 270 ? smooth((f - 236) / 14) : 1 - 0.7 * smooth((f - 278) / 12));
      st.kick = f >= 266 && f < 273 ? f - 266 : 0;
      st.focus = st.cam.pos.distanceTo(V(AX, 1.6, AZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 4: { // Do I hear crackers? Buttery crackers, one gram of protein. (insert: the buttery tray with its bid paddle)
      st.cam = still(V(BTRAY[0] - 0.02, 1.28, -0.7), V(BTRAY[0], TOP + 0.05, BTRAY[1]), 44, 0.0006);
      st.focus = st.cam.pos.distanceTo(V(BTRAY[0], TOP + 0.1, BTRAY[1])); st.cInf = 1.6; st.flash = fin(); break;
    }
    case 5: { // Going once! Going twice! (gavel raised, higher, poised)
      st.cam = still(V(AX + 0.08, 1.55, 0.6), V(AX + 0.08, 1.42, AZ), 46);
      const r = 0.45 + 0.3 * smooth((f - 456) / 8) + 0.25 * smooth((f - 490) / 8);
      auct({ expr: f > 488 ? 'grin' : 'smile', look: f > 488 ? 0.15 : 0 }, r);
      st.focus = st.cam.pos.distanceTo(V(AX, 1.6, AZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 6: { // Wait. (Gloria's free hand shoots up)
      st.cam = still(GMED[0], GMED[1], 46);
      const up = backOut((f - 534) / 6, 1.6);
      gloria({ expr: 'shock', look: 0.1, hands: [handAt(lerp(0.22, 0.32, up), lerp(0.92, 1.72, up))] }, 0);
      st.focus = st.cam.pos.distanceTo(V(GX, 1.55, GZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 7: { // Gloria asks Nibz … at H-E-B. (phone)
      st.cam = still(GMED[0], GMED[1], 46);
      const ph = smooth((f - 560) / 8);
      gloria({ expr: f > 690 ? 'smile' : 'neutral', look: 0.05, hands: [handAt(lerp(0.32, 0.22, ph), lerp(1.72, 0.92, ph))] }, 0);
      st.focus = st.cam.pos.distanceTo(V(GX, 1.55, GZ)); st.cInf = 1.2 + 11 * smooth((f - 560) / 10) * (1 - smooth((f - 822) / 10)); break;
    }
    case 8: { // Sold! (the gavel lands on the block)
      st.cam = still(AMED[0], AMED[1], 46);
      auct({ expr: 'grin', look: 0 }, 1);
      st.kick = f >= 846 && f < 853 ? f - 846 : 0;
      st.focus = st.cam.pos.distanceTo(V(AX, 1.6, AZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 9: { // To the protein crackers. (Gloria, two protein crackers on her plate, takes a bite of the third)
      st.cam = still(V(GX + 0.04, 1.5, 1.35), V(GX - 0.02, 1.25, GZ), 46);
      guests();
      const k = biteK(f, BITES), left = f < BITES[0] + 5 ? 1 : 0.55;
      BITE.pcrackS = [0, -(4 + 26 * left) - 7];
      const op = { mode: 'stand', seed: 7, prop: 'pcrack', barLeft: left, expr: k > 0.5 ? 'grin' : chewing(f, BITES) ? (Math.floor(f / 3) % 2 ? 'grin' : 'smile') : 'smile', look: 0.05 };
      op.hands = [biteHand(GLORIA, op, k, [0.22, 1.0], 'pcrackS')];
      gloria(op, 2);
      st.focus = st.cam.pos.distanceTo(V(GX, 1.5, GZ)); st.cInf = 1.3; st.flash = fin(); break;
    }
    case 10: { // The buttery crackers have filed a complaint with management. (tray + the tent card "COMPLAINT")
      st.cam = still(V(-0.52, 1.42, -0.1), V(-0.52, TOP + 0.09, -1.5), 50, 0.0006);
      st.tent = true;
      st.focus = st.cam.pos.distanceTo(V(-0.5, TOP + 0.08, -1.52)); st.cInf = 1.6; st.flash = fin(); break;
    }
  }
  return st;
}
