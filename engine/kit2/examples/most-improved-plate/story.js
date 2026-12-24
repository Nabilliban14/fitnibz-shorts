// Most Improved Plate — shot plan (30 fps). Bulking. Awards-ceremony parody at a family Christmas lunch.
// Malik (new lead, ~22, skinny, short twists, forest-green holiday sweater), Grandma (new: silver bun, glasses, cardigan + pearls,
// presents a homemade trophy = foil-wrapped mug on a wooden block), Aunt Denise (new, seated). Flashback: last Christmas, one dinner
// roll on a huge empty plate. Speech: thanks grandma / his fork / Fitnibz (phone) → Goal Presets → Bulking, Sort by Calories →
// Gatorade Protein Bar 360 cal 20 g protein → one between every meal (bar out of his pocket) → thanks the mashed potatoes, the gravy →
// grandma plays him off (music from her phone), the aunt claps, he sits back down and keeps eating his FULL plate (real bites).
import { smooth, V, camKeys, blinkAt, handAt, lerp, jolt, biteK, chewing, biteHand, mouthAt, BITE, EAT_ANG } from './kit.js';
import { T, SEAT, SZ, MX, AX, GX, GZ, MFORK, TROPHY_TABLE, POTATO, GRAVY } from './world.js';
export const TOTAL = 912;
export const MALIK = { jacket: '#2f6b3f', pants: '#3b3f52', boots: '#2a1a14', hat: 'hair', hair: '#140e0a', twists: true, skin: '#7a4a2e', collar: '#e8483f', buttons: '#f4f1ea' };
export const GRANDMA = { jacket: '#b8577a', dress: '#4a4f7a', pants: '#4a4f7a', boots: '#3a2418', hat: 'hair', hair: '#d9dbe0', bun: true, bunTie: '#c0392b', glasses: true, pearls: true, skin: '#9a6444', collar: '#f4f1ea' };
export const AUNT = { jacket: '#8a2232', pants: '#2b2b3a', boots: '#3a2418', hat: 'pony', hair: '#22140e', skin: '#8d5a3b', collar: '#f2c14e', buttons: '#f2c14e' };
export const SHOTS = [
  { id: 1, a: 0, b: 129 },      // the award: grandma presents, "...goes to... Malik!" — he stands up
  { id: 2, a: 130, b: 237 },    // flashback: last Christmas, one dinner roll on a huge empty plate
  { id: 3, a: 238, b: 280 },    // "Speech!" — grandma hands him the trophy, the aunt chants
  { id: 4, a: 281, b: 372 },    // thanks grandma, his fork, Fitnibz (phone out of his pocket)
  { id: 5, a: 373, b: 640 },    // phone insert over the feast: Goal Presets → Bulking, Sort by Calories, Gatorade Protein Bar
  { id: 9, a: 641, b: 690 },    // one between every meal: the bar out of his pocket
  { id: 6, a: 691, b: 805 },    // thanks the mashed potatoes, the gravy, the...
  { id: 7, a: 806, b: 845 },    // played off: grandma's phone plays the music, aunt claps, he sets the trophy down and sits
  { id: 8, a: 846, b: 911 },    // he is still eating (closer on Malik, real bites)
].map((s) => ({ ...s, set: 'home' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const lerp2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
export const BITES = [858, 886, 914];   // the third dip starts as the video ends (he is still eating)
// food each bite takes (world point on the plate, fork food colour): mash + gravy, green beans, turkey slice
const FOOD = [[[-0.61, 0.835, -0.38], '#f6efd9'], [[-0.53, 0.795, -0.31], '#56a85e'], [[-0.47, 0.815, -0.41], '#c98a4a']];
export const PHONE_UP = 368;
/** world position of a 3D prop held by a front card's hand (bottom-centre just above the palm, a bit in front of the card) */
const held = (cx, cz, h, dz = 0.07) => [cx + h[0], h[1] + 0.03, cz + dz];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', actors: [], cInf: 0, focus: 3, cam: null, trophy: null, mfork: true, afork: true, flashback: false, eaten: 0, kick: 0, notes: null, phoneAt: null };
  const sit = (id, o, x, op) => { const a = { id, o, view: 'front', x, y: 0, z: SZ, blob: 0.4, op: { mode: 'sit', seat: SEAT, seed: id.length * 3 + 1, blink: blinkAt(f, id.length + 2), ...op } }; st.actors.push(a); return a; };
  const stand = (id, o, x, z, op) => { const a = { id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 3 + 1, blink: blinkAt(f, id.length + 2), ...op } }; st.actors.push(a); return a; };
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const restS = [handAt(-0.2, 0.84), handAt(0.2, 0.84)], restG = [handAt(-0.2, 0.88), handAt(0.2, 0.88)];
  const clap = (k) => { const o = Math.abs(Math.sin(f * 0.55)) * k; return [handAt(-0.05 - 0.09 * o, 1.0), handAt(0.05 + 0.09 * o, 1.0)]; };
  const WIDE0 = V(-0.35, 1.5, 5.4), WIDE_L = V(-0.35, 1.02, -0.5);
  switch (s.id) {
    case 1: {
      st.cam = still(WIDE0, V(-0.35, 1.49, 5.15), WIDE_L, 50);
      // aunt taps her glass with her fork (clink clink clink), then lays the fork back down
      const tap = f < 36 ? Math.abs(Math.sin(f * Math.PI / 8)) : 0, down = smooth((f - 38) / 10);
      const aH = f < 38 ? handAt(0.17 - 0.03 * tap, 0.9) : handAt(...lerp2([0.2, 0.95], [0.24, 0.8], down));
      st.afork = f >= 48;
      sit('aunt', AUNT, AX, { prop: f < 48 ? 'fork' : null, forkFood: false, propAng: f < 48 ? 1.15 : 0, expr: f > 100 ? 'grin' : 'smile', facing: -0.25, look: -0.5, hands: [restS[0], f < 48 ? aH : handAt(...lerp2([0.24, 0.8], [0.2, 0.84], smooth((f - 48) / 8)))] });
      // grandma presents, trophy raised in her right hand; at "Malik!" she points it toward him
      const toM = smooth((f - 100) / 10), gh = lerp2([0.34, 1.2], [0.34, 1.12], toM);
      stand('grandma', GRANDMA, GX, GZ, { expr: f > 98 ? 'grin' : 'smile', facing: 0.3, look: f > 98 ? 0.6 : 0.1, hands: [handAt(-0.2, 0.95), handAt(...gh)] });
      st.trophy = held(GX, GZ, gh);
      if (f < 104) sit('malik', MALIK, MX, { expr: f > 98 ? 'shock' : 'smile', facing: -0.2, look: -0.5, hands: restS });
      else stand('malik', MALIK, MX, SZ, { expr: f < 116 ? 'shock' : 'grin', facing: -0.2, look: -0.5, hands: [handAt(-0.28, 1.25), handAt(0.28, 1.25)] });
      st.kick = jolt(f, 104);
      st.focus = 5; st.cInf = 1.5; break;
    }
    case 2: { // flashback (sepia in the overlay)
      st.flashback = true;
      st.cam = still(V(-0.3, 1.38, 2.6), V(-0.3, 1.37, 2.35), V(-0.3, 1.0, -0.5), 46);
      sit('malik', MALIK, MX, { expr: f < 190 ? 'smile' : 'nervous', facing: 0, look: 0.1, hands: [handAt(-0.22, 0.82), handAt(0.22, 0.82)] });
      sit('grandma', GRANDMA, 0, { expr: 'stern', facing: -0.3, look: -0.6, hands: restS });
      st.focus = 3; st.cInf = 1.5; break;
    }
    case 3: { // "Speech!" — handover
      st.cam = still(V(-0.35, 1.5, 5.2), V(-0.35, 1.49, 5.0), WIDE_L, 50);
      sit('aunt', AUNT, AX, { expr: 'grin', facing: -0.25, look: -0.5, hands: f < 270 ? clap(1) : restS });
      // hands meet at x -0.87 (grandma's right hand, Malik's left hand)
      const out = smooth((f - 238) / 10), give = smooth((f - 258) / 10);
      const gPath = lerp2([0.34, 1.12], [0.32, 1.05], out), gh = give > 0 ? lerp2(gPath, [0.2, 0.88], give) : gPath;
      stand('grandma', GRANDMA, GX, GZ, { expr: 'grin', facing: 0.3, look: 0.6, hands: [handAt(-0.2, 0.95), handAt(...gh)] });
      const reach = smooth((f - 244) / 10), keep = smooth((f - 258) / 12);
      const meet = [GX + 0.32 - MX, 1.05], mh = lerp2(lerp2([-0.28, 1.25], meet, reach), [-0.2, 1.0], keep);
      stand('malik', MALIK, MX, SZ, { expr: f < 262 ? 'shock' : 'grin', facing: -0.2, look: -0.5, hands: [handAt(...mh), handAt(0.2, 0.9)] });
      if (f < 254) st.trophy = held(GX, GZ, gPath);
      else { const z = lerp(GZ + 0.07, SZ + 0.07, smooth((f - 254) / 8)); st.trophy = [MX + mh[0], mh[1] + 0.03, z]; }
      st.focus = 4.5; st.cInf = 1.5; break;
    }
    case 4: { // thanks grandma / fork / Fitnibz
      st.cam = still(V(-0.85, 1.42, 2.75), V(-0.85, 1.41, 2.55), V(-0.85, 1.12, -0.5), 46);
      stand('grandma', GRANDMA, GX, GZ, { expr: f > 290 && f < 330 ? 'grin' : 'smile', facing: 0.3, look: 0.6, hands: f > 292 && f < 330 ? [handAt(-0.06, 1.12), handAt(0.06, 1.1)] : [handAt(-0.2, 0.95), handAt(0.2, 0.88)] });
      // left hand: trophy, raised toward grandma at "thank his grandma"
      const up = smooth((f - 284) / 10) * (1 - smooth((f - 312) / 10)), lh = lerp2([-0.2, 1.0], [-0.3, 1.32], up);
      // right hand: fork from the table (314-320), held up (320-340), laid back (340-348); then into the pocket (348-355), phone up (355-368)
      const FK = [0.26, 0.785], RR = [0.2, 0.9], HIP = [0.16, 0.86], PH = [0.12, 1.06];
      let rh = RR, prop = null, propAng = 0; const UPF = [0.26, 1.36], LY = Math.PI / 2;
      // hand down to the fork lying at the table's back edge (306-314), grips it (315), lifts it while turning it upright (318-328)
      if (f < 315) rh = lerp2(RR, FK, smooth((f - 306) / 8));
      else if (f < 338) { const k = smooth((f - 318) / 10); rh = lerp2(FK, UPF, k); prop = 'fork'; propAng = lerp(LY, 0.15, k); st.mfork = false; }
      // lays it back down flat (338-346), lets go (347), hand away to the pocket (349-355)
      else if (f < 347) { const k = smooth((f - 338) / 8); rh = lerp2(UPF, FK, k); prop = 'fork'; propAng = lerp(0.15, LY, k); st.mfork = false; }
      else if (f < 355) rh = lerp2(FK, HIP, smooth((f - 349) / 6));
      else { rh = lerp2(HIP, PH, smooth((f - 355) / 12)); prop = 'phone'; }
      stand('malik', MALIK, MX, SZ, { prop, propAng, forkFood: false, expr: f > 316 && f < 345 ? 'grin' : 'smile', facing: f < 314 ? -0.3 : 0, look: f < 314 ? -0.6 : f < 355 ? 0.3 : 0, hands: [handAt(...lh), handAt(...rh)] });
      st.trophy = [MX + lh[0], lh[1] + 0.03, SZ + 0.07];
      st.focus = 3; st.cInf = 1.5; break;
    }
    case 5: case 9: { // phone insert (overlay over the feast), then the bar from his pocket
      st.cam = s.id === 5 ? still(V(0.0, 1.3, 1.15), V(0.0, 1.29, 1.08), V(0.0, 0.74, -0.2), 46) : still(V(-0.3, 1.42, 2.55), V(-0.3, 1.41, 2.45), V(-0.3, 1.12, -0.5), 46);
      const lh = [-0.2, 0.98], HIP = [0.16, 0.86], PH = [0.12, 1.06], UP = [0.22, 1.36];
      let rh = PH, prop = 'phone';
      if (f >= 641 && f < 653) { rh = HIP; prop = null; }
      else if (f >= 653 && f < 678) { rh = lerp2(HIP, UP, smooth((f - 653) / 10)); prop = 'gtbar'; }
      else if (f >= 678) { rh = lerp2(lerp2(UP, HIP, smooth((f - 678) / 8)), [0.15, 0.79], smooth((f - 685) / 5)); prop = 'gtbar'; }
      const barLeft = 1 - 0.85 * smooth((f - 684) / 6);   // slides down into the pocket (hand end stays put)
      stand('malik', MALIK, MX, SZ, { prop, barLeft, tuck: true, expr: f > 655 ? 'grin' : 'smile', facing: 0, look: prop === 'phone' ? 0.1 : 0.2, hands: [handAt(...lh), handAt(...rh)] });
      st.trophy = [MX + lh[0], lh[1] + 0.03, SZ + 0.07];
      st.focus = 3; st.cInf = 1.5; break;
    }
    case 6: { // thanks the mashed potatoes, the gravy, the...
      st.cam = still(V(-0.46, 1.42, 1.5), V(-0.46, 1.41, 1.4), V(-0.46, 1.1, -0.5), 46);
      const lh = [-0.15, 0.98];
      const toP = smooth((f - 718) / 10) * (1 - smooth((f - 752) / 8)), toG = smooth((f - 752) / 8) * (1 - smooth((f - 778) / 8)), toR = smooth((f - 778) / 10);
      let rh = [0.2, 0.92]; rh = lerp2(rh, [POTATO[0] - MX, 0.86], toP); rh = lerp2(rh, [GRAVY[0] - MX + 0.06, 0.86], toG); rh = lerp2(rh, [0.36, 0.9], toR);
      const m = stand('malik', MALIK, MX, SZ, { expr: f > 712 ? 'grin' : 'smile', facing: toP > 0.5 ? 0.3 : 0, look: toP > 0.5 ? 0.6 : toG > 0.5 ? 0.2 : 0.4, headTilt: 8 * toP - 6 * toG, hands: [handAt(...lh), handAt(...rh)] });
      m.rz = -0.1 * toP + 0.05 * toG;
      st.trophy = [MX + lh[0], lh[1] + 0.03, SZ + 0.07];
      sit('aunt', AUNT, AX, { expr: 'smile', facing: -0.25, look: -0.6, hands: restS });
      stand('grandma', GRANDMA, GX, GZ, { expr: 'smile', facing: 0.3, look: 0.5, hands: [handAt(-0.2, 0.95), handAt(0.2, 0.88)] });
      st.focus = 3; st.cInf = 1.5; break;
    }
    case 7: case 8: { // played off; still eating
      st.cam = still(V(-0.35, 1.5, 5.3), V(-0.35, 1.49, 5.1), WIDE_L, 50);
      // grandma: phone out of her cardigan pocket (806-816), held up high playing the music
      const gUp = smooth((f - 808) / 10), gh = lerp2([0.16, 0.88], [0.3, 1.62], gUp);
      stand('grandma', GRANDMA, GX, GZ, { prop: f >= 808 ? 'phone' : null, expr: 'grin', facing: 0.3, look: 0.5, hands: [handAt(-0.2, 0.95), handAt(...gh)] });
      if (f >= 816) st.notes = { x: GX + gh[0], y: gh[1] + 0.12, z: GZ, f0: 816 };
      sit('aunt', AUNT, AX, { expr: 'grin', facing: -0.25, look: -0.5, hands: f > 814 && f < 864 ? clap(1) : restS });
      // Malik: sets the trophy on the table (818-830), sits (836), fork (840-846), bites with dips into his full plate
      if (f < 836) {
        const lh = lerp2([-0.2, 0.98], [TROPHY_TABLE[0] - MX, 0.8], smooth((f - 818) / 10));
        stand('malik', MALIK, MX, SZ, { expr: f < 818 ? 'shock' : 'smile', facing: -0.3, look: -0.6, hands: [handAt(...lh), handAt(0.2, 0.9)] });
        st.trophy = f < 830 ? [MX + lh[0], lh[1] + 0.03, f < 820 ? SZ + 0.07 : lerp(SZ + 0.07, TROPHY_TABLE[2], smooth((f - 820) / 10))] : TROPHY_TABLE;
      } else {
        st.trophy = TROPHY_TABLE;
        const FK = [0.23, 0.79], REST = [0.2, 0.86], LY = Math.PI / 2;
        const op = { mode: 'sit', seat: SEAT, seed: 'malik'.length * 3 + 1, prop: f >= 842 ? 'fork' : null, propAng: EAT_ANG, overHead: true, forkFood: false };
        let rh;
        if (f < 842) rh = handAt(...lerp2([0.2, 0.84], FK, smooth((f - 836) / 6)));
        else if (f < 846) { const k = smooth((f - 842) / 4); op.propAng = lerp(LY, EAT_ANG, k); rh = handAt(...lerp2(FK, REST, k)); }
        else {
          // each bite: the fork (now a 3D fork held at his hand) tips forward and its tines go into the food on the plate (b-12..b-8), stay in it
          // (b-8..b-4; food on the tines from b-6), come back to the upright rest pose (b-4..b), where it hands over to the card fork for the
          // computed up-stroke to the mouth (biteHand, EAT_ANG, overHead) and back down empty
          const i = BITES.findIndex((b) => f >= b - 12 && f < b), b = BITES[i];
          if (i >= 0) {
            const [P, col] = FOOD[i], um = mouthAt(MALIK, op).u, b0 = BITE.fork, c = Math.cos(EAT_ANG), sn = Math.sin(EAT_ANG);
            const rx = (b0[0] * c - b0[1] * sn) * um, ry = -(b0[0] * sn + b0[1] * c) * um;   // card fork vector (m, y up) at rest
            const HD = [P[0] - MX - 0.03, 0.86], kin = smooth((f - (b - 12)) / 4), kout = smooth((f - (b - 4)) / 4), press = f >= b - 8 && f < b - 4 ? 0.006 * Math.sin((f - b + 8) / 4 * Math.PI) : 0;
            const h = lerp2(lerp2(REST, HD, kin), REST, kout), hw = [MX + h[0], h[1], SZ + 0.01];
            const restTip = [hw[0] + rx, hw[1] + ry, SZ + 0.01], food = [P[0], P[1] - 0.012 - press, P[2]], kt = kin * (1 - kout);
            const tip = [lerp(hw[0] + rx, food[0], kt), lerp(hw[1] + ry, food[1], kt), lerp(restTip[2], food[2], kt)];
            st.hfork = [hw, tip, f >= b - 6 ? col : null];
            op.prop = null; rh = handAt(...h);
          } else {
            const j = BITES.findIndex((bb) => f >= bb && f < bb + 16);
            if (j >= 0) { op.forkFood = f < BITES[j] + 7; op.forkFoodColor = FOOD[j][1]; }
            rh = biteHand(MALIK, op, biteK(f, BITES), REST, 'fork', EAT_ANG);
          }
        }
        st.mfork = f < 842; st.eaten = BITES.filter((b) => f >= b + 7).length;
        const k = biteK(f, BITES);
        sit('malik', MALIK, MX, { ...op, expr: k > 0.6 ? 'shock' : chewing(f, BITES) ? 'grin' : 'smile', facing: 0, look: 0.1, hands: [handAt(-0.2, 0.84), rh] });
      }
      st.kick = jolt(f, 836, 5);
      if (s.id === 8) { st.cam = still(V(-0.45, 1.62, 1.45), V(-0.45, 1.61, 1.33), V(-0.5, 0.98, -0.5), 46); st.focus = 2.2; break; }
      st.focus = 4.5; st.cInf = 1.5; break;
    }
  }
  return st;
}
