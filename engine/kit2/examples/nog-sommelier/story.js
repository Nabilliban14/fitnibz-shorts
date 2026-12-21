// Notes of Nutmeg and Regret — shot plan (30 fps). Dairy-free. Holiday living room at night (new).
// Celeste (new: green sweater dress, dark ponytail) is lactose intolerant. The party's sommelier (new: black vest, white shirt,
// red bow tie, slick hair + moustache; card flipped so his glass hand faces her) describes the eggnog like wine. 210 cal per ½ cup.
// She passes; Fitnibz → Tags → Avoid allergens: Dairy → Califia Farms Holiday Nog (50 cal per ½ cup, $4.78 at Vintage Park Market H-E-B).
// She hands him a glass; he swirls, sniffs, swallows: "Magnificent." Twist: he leans in — lactose intolerant too. That's why sommeliers spit.
import * as THREE from 'three';
import { smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, biteK, biteHand, mouthAt, BITE } from './kit.js';
import { TABLE, BUCKET } from './world.js';
export const TOTAL = 1201;
export const CEL = { jacket: '#2f8f6a', dress: '#2f8f6a', pants: '#2f3448', boots: '#7a2632', hat: 'pony', hair: '#3b2216', skin: '#b07a52', collar: '#f4f1ea' };
export const SOM = { jacket: '#241c26', pants: '#241c26', boots: '#111114', hat: 'hair', hair: '#151217', skin: '#f1c9a5', moustache: '#151217', collar: '#ffffff', lapel: true, bowtie: '#b3263f', buttons: '#c9ccd2' };
const GUEST1 = { jacket: '#f2c14e', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#7a3b1f', skin: '#e8b892', collar: '#ffffff', glasses: true };
const GUEST2 = { jacket: '#4f8fd6', dress: '#4f8fd6', pants: '#3b3f52', boots: '#f4f1ea', hat: 'pony', hair: '#d9a05a', skin: '#f1c9a5', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 111 }, { id: 2, a: 112, b: 152 }, { id: 3, a: 153, b: 335 }, { id: 4, a: 336, b: 375 }, { id: 5, a: 376, b: 452 },
  { id: 6, a: 453, b: 495 }, { id: 7, a: 496, b: 797 }, { id: 8, a: 798, b: 855 }, { id: 9, a: 856, b: 1013 }, { id: 10, a: 1014, b: 1143 },
  { id: 11, a: 1144, b: 1170 }, { id: 12, a: 1171, b: 1200 },
].map((s) => ({ ...s, set: 'party' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const CX = -0.2, CZ = -1.35;      // Celeste: in front of the table's left end
export const SX = 0.3, SZ = -2.4;        // sommelier: behind the table
BITE.wglass = [-9, -44]; BITE.wglassN = [-9, -26]; // sniff: rim ~18 u above the mouth (under the nose)                 // near rim edge of the tasting glass, relative to the hand on the stem
const NOG = '#f3e3b8', CALI = '#efe2cf';
/** Where to put a hand on card B (plane z = zB) so it lines up on screen with world point p seen from the camera. */
function onPlane(cam, p, zB) { const t = (zB - cam.z) / (p.z - cam.z); return [cam.x + (p.x - cam.x) * t, cam.y + (p.y - cam.y) * t]; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, califia: f >= 798 };
  const cel = (op, x = CX, z = CZ) => st.actors.push({ id: 'cel', o: CEL, view: 'front', x, y: 0, z, blob: 0.4, op: { mode: 'stand', seed: 7, blink: blinkAt(f, 4), facing: 0.15, look: 0.2, expr: 'smile', hands: [handAt(-0.22, 0.92), handAt(0.22, 0.92)], ...op } });
  const som = (op, x = SX, z = SZ, flip = true) => st.actors.push({ id: 'som', o: SOM, view: 'front', flip, x, y: 0, z, blob: 0.4, op: { mode: 'stand', seed: 11, blink: blinkAt(f, 2), facing: 0.1, look: 0.15, expr: 'stern', hands: [handAt(-0.22, 0.95), handAt(0.2, 1.1)], ...op } });
  const sway = () => { const sa = st.actors.find((q) => q.id === 'som'); if (sa) sa.op.headTilt = (sa.op.headTilt || 0) + 2.5 * Math.sin(f * 0.13); }; // idle sway: nothing static for 4+ frames on the locked mediums
  const guests = () => {
    st.actors.push({ id: 'g1', o: GUEST1, view: 'front', x: 1.65, y: 0, z: -2.2, blob: 0.35, op: { mode: 'stand', seed: 3, blink: blinkAt(f, 5), facing: 0.4, look: 0.5, expr: Math.floor(f / 40) % 2 ? 'grin' : 'smile', prop: 'mug', hands: [handAt(-0.2, 0.92), handAt(0.14, 1.1)] } });
    st.actors.push({ id: 'g2', o: GUEST2, view: 'front', flip: true, x: 2.15, y: 0, z: -2.45, blob: 0.35, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 1), facing: 0.4, look: 0.5, expr: 'smile', hands: [handAt(-0.2, 0.9), handAt(0.2, 0.9)] } });
  };
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, s.id === 3 || s.id === 9 ? 0 : 0.0009); // locked camera on the striped-wallpaper mediums (no shimmer)
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 4 ? k * (1 - (f - s.a) / 4) : 0);
  const SOMMED = [V(0.2, 2.0, 1.25), V(0.25, 1.4, SZ)];
  const CELMED = [V(-0.3, 1.55, 1.55), V(-0.12, 1.25, CZ)];
  switch (s.id) {
    case 1: { // Celeste is lactose intolerant, and this holiday party hired a sommelier. (wide: the party, Celeste at the drinks table)
      st.cam = camKeys([{ f: 0, pos: V(0.1, 1.85, 4.1), look: V(0.15, 1.15, -2.3), fov: 54 }, { f: 111, pos: V(0.12, 1.8, 3.6), look: V(0.15, 1.15, -2.3), fov: 54 }], f, 0);
      cel({ expr: f > 60 ? 'smile' : 'neutral', look: f > 85 ? 0.5 : 0.1, facing: f > 85 ? 0.35 : 0.1 });
      som({ prop: 'wglass', glassFill: NOG, glassLevel: 0.7, expr: 'stern', look: -0.1 });
      guests();
      st.focus = st.cam.pos.distanceTo(V(CX, 1.5, CZ)); st.cInf = 0.6; break;
    }
    case 2: { // (sommelier reveal: little bow, glass up)
      st.cam = still(V(0.35, 1.6, 1.4), V(0.38, 1.38, SZ), 44);
      const bow = Math.sin(clamp01((f - 118) / 18) * Math.PI);
      som({ prop: 'wglass', glassFill: NOG, glassLevel: 0.7, expr: 'stern', headTilt: 10 * bow, tilt: 4 * bow, look: 0, hands: [handAt(-0.22, 0.95), handAt(0.22, lerp(1.1, 1.25, smooth((f - 130) / 10)))] });
      st.focus = st.cam.pos.distanceTo(V(SX, 1.6, SZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 3: { // "The eggnog. A bold vintage. Notes of nutmeg, vanilla... and dairy." (raises it, swirls, sniffs)
      st.cam = still(...SOMMED, 46);
      const up = smooth((f - 160) / 34);
      const sw = smooth((f - 196) / 8) * (1 - smooth((f - 245) / 6)), ph = (f - 196) * 0.5;
      const sn = smooth((f - 262) / 10) * (1 - smooth((f - 318) / 10));
      const op = { prop: 'wglass', glassFill: NOG, glassLevel: 0.7, expr: sn > 0.5 ? 'relief' : 'stern', look: 0.05, facing: 0.05 };
      const rest = [0.2 + 0.04 * up, lerp(1.1, 1.38, up)];
      const h = [rest[0] + 0.035 * sw * Math.cos(ph), rest[1] + 0.025 * sw * Math.sin(ph)];
      // sniff: biteHand puts the rim just under the nose (wglassN), glass upright
      op.hands = [handAt(-0.22, 0.95), biteHand(SOM, op, sn, h, 'wglassN', 0)];
      som(op); sway();
      st.focus = st.cam.pos.distanceTo(V(SX, 1.6, SZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 4: { // ...and dairy. (Celeste's reaction)
      st.cam = still(...CELMED, 46);
      st.kick = jolt(f, 343, 7);
      cel({ expr: f >= 342 ? 'shock' : 'smile', look: 0.35, facing: 0.25, hands: [handAt(-0.22, 0.92), f >= 344 ? handAt(lerp(0.22, 0.06, smooth((f - 344) / 6)), lerp(0.92, 1.28, smooth((f - 344) / 6))) : handAt(0.22, 0.92)] });
      st.focus = st.cam.pos.distanceTo(V(CX, 1.6, CZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 5: { // Two hundred ten calories a half cup. (insert: eggnog carton + punch bowl)
      st.cam = still(V(0.35, 1.45, 0.25), V(0.42, 1.05, -1.95), 44);
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.05, -1.95)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 6: { // Celeste passes. (he offers the glass, she raises a polite palm)
      st.cam = still(V(0.05, 1.6, 2.0), V(0.12, 1.25, -1.9), 48);
      const off = smooth((f - 455) / 10);
      som({ prop: 'wglass', glassFill: NOG, glassLevel: 0.7, expr: 'stern', look: 0.3, facing: 0.25, hands: [handAt(-0.22, 0.95), handAt(lerp(0.2, 0.38, off), lerp(1.1, 1.18, off))] });
      const palm = smooth((f - 463) / 7);
      cel({ expr: 'smile', look: 0.4, facing: 0.3, headTilt: -4 * palm, hands: [handAt(-0.22, 0.92), handAt(lerp(0.22, 0.3, palm), lerp(0.92, 1.3, palm))] });
      st.focus = st.cam.pos.distanceTo(V(CX, 1.5, CZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 7: { // Fitnibz ... four seventy-eight at H-E-B. (phone)
      st.cam = still(...CELMED, 46);
      const ph = smooth((f - 498) / 8);
      cel({ prop: ph > 0.5 ? 'phone' : null, expr: f > 700 ? 'grin' : 'neutral', look: 0.05, facing: 0.05, hands: [handAt(-0.22, 0.92), handAt(lerp(0.22, 0.16, ph), lerp(0.92, 1.15, ph))] });
      st.focus = st.cam.pos.distanceTo(V(CX, 1.6, CZ)); st.cInf = 1.2 + 10 * smooth((f - 500) / 10) * (1 - smooth((f - 786) / 10)); st.flash = fin(); break;
    }
    case 8: { // She hands him a glass. (Califia carton on the table now; hand-off across the table corner)
      const cam = V(0.45, 1.65, 1.85);
      st.cam = still(cam, V(0.12, 1.25, -1.9), 48);
      // hand-off: her hand holds the stem base; his hand arrives 2.6 cm higher on the same stem (glassGrip 12) by f818 and holds it
      // while hers is still on (f818–832); the glass moves to his card at f826; she lets go and lowers her hand from f832.
      // Her glass is drawn at 0.77 scale so it matches his on screen (her card is nearer the camera: 3.27 m vs 4.25 m).
      const reach = smooth((f - 800) / 12), give = 826, back = smooth((f - 832) / 12), his = smooth((f - 806) / 12);
      const meetW = new THREE.Vector3(CX + 0.34, 1.18, CZ);
      const [mx, my] = onPlane(cam, meetW, SZ);
      const GRIP = 12, gripM = GRIP * 0.00216;
      const hisDx = -(mx - SX); // flipped card: design dx mirrored
      const celH = [lerp(0.22, 0.34, reach * (1 - back)), lerp(1.08, 1.18, reach * (1 - back))];
      const somRest = [0.2, 1.12], tgt = [hisDx, my + gripM];
      const ret = smooth((f - 838) / 12);
      const somH = f < give ? [lerp(somRest[0], tgt[0], his), lerp(somRest[1], tgt[1], his)] : [lerp(tgt[0], somRest[0], ret), lerp(tgt[1], somRest[1], ret)];
      cel({ prop: f < give ? 'wglass' : null, glassFill: CALI, glassLevel: 0.7, glassScale: 0.77, expr: 'grin', look: 0.45, facing: 0.35, hands: [handAt(-0.22, 0.92), handAt(...celH)] });
      som({ prop: f >= give ? 'wglass' : null, glassFill: CALI, glassLevel: 0.7, glassGrip: GRIP, expr: f > 840 ? 'stern' : 'neutral', look: 0.3, facing: 0.25, hands: [handAt(-0.22, 0.95), handAt(...somH)] });
      st.tableGlass = NOG;
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.5, -1.9)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 9: { // He swirls. He sniffs. He swallows. "Magnificent." (medium on him)
      st.cam = still(V(0.28, 1.85, 1.1), V(0.28, 1.45, SZ), 46);
      const op = { prop: 'wglass', glassFill: CALI, glassLevel: f < 950 ? 0.7 : 0.45, expr: 'stern', look: 0.05, facing: 0.05 };
      const sw = smooth((f - 858) / 5) * (1 - smooth((f - 884) / 6)), ph = (f - 858) * 0.55;
      const sn = smooth((f - 895) / 8) * (1 - smooth((f - 922) / 8));
      const SIP = 934, k = biteK(f, [SIP], 7, 12, 8), up = smooth((f - 980) / 8);
      op.propAng = -0.55 * k;
      if (sn > 0.4) op.expr = 'relief';
      if (f >= SIP + 5 && f < SIP + 22) op.expr = 'whistle';
      if (f >= SIP + 22 && f < 975) op.expr = Math.floor((f - SIP) / 4) % 2 ? 'neutral' : 'relief'; // swallow
      if (f >= 975) op.expr = 'grin';
      const rest = [0.24, 1.12]; // glass rests at chest height beside the face (not over the hair)
      st.tableGlass = NOG;
      const h = [rest[0] + 0.035 * sw * Math.cos(ph), lerp(rest[1] + 0.025 * sw * Math.sin(ph), 1.45, up)];
      let hand = biteHand(SOM, op, sn, h, 'wglassN', 0);
      if (sn > 0.5) hand = [hand[0], hand[1] - 12 * sn * Math.abs(Math.sin((f - 895) * 0.5))]; // little sniff-sniff bobs
      if (k > 0) hand = biteHand(SOM, op, k, rest, 'wglass', op.propAng);
      op.hands = [handAt(-0.22, 0.95), hand];
      op.headTilt = f >= SIP && f < SIP + 24 ? -6 * k : f >= 975 ? -8 * up : 0;
      som(op); sway();
      st.focus = st.cam.pos.distanceTo(V(SX, 1.6, SZ)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 10: { // Then he leans in. "I'm lactose intolerant too." (two-shot)
      st.cam = still(V(0.55, 1.65, 2.4), V(0.08, 1.35, -1.9), 50); st.tableGlass = NOG;
      const lean = smooth((f - 1026) / 18);
      som({ prop: 'wglass', glassFill: CALI, glassLevel: 0.45, expr: f > 1080 ? 'nervous' : 'stern', look: 0.55, facing: 0.35, tilt: 10 * lean, headTilt: 8 * lean, hands: [handAt(-0.22, 0.95), handAt(0.3, 1.02)] }, SX - 0.12 * lean);
      cel({ expr: f > 1100 ? 'shock' : 'smile', look: 0.45, facing: 0.35, tilt: -6 * smooth((f - 1040) / 18), hands: [handAt(-0.22, 0.92), handAt(0.22, 0.92)] });
      st.focus = st.cam.pos.distanceTo(V(0.1, 1.6, -1.9)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 11: { // "That's why..." (her glass set down at his spot; he walks to the spit bucket with his own eggnog glass and takes a sip)
      st.cam = still(V(1.1, 1.6, 1.6), V(1.0, 1.3, -2.0), 48);
      st.tableGlass = CALI;                                   // he set her glass down where his eggnog glass stood
      const walk = smooth((f - 1144) / 13), x = lerp(0.35, 1.0, walk);
      const SIP2 = 1157, k = biteK(f, [SIP2], 5, 6, 5);
      const op = { prop: 'wglass', glassFill: NOG, glassLevel: f < SIP2 + 6 ? 0.5 : 0.3, propAng: -0.5 * k, look: -0.3, facing: -0.2,
        expr: f >= SIP2 + 5 && f < SIP2 + 11 ? 'whistle' : f >= SIP2 + 11 ? 'whistle' : 'stern', headTilt: 2 * Math.sin(f * 0.5) * (1 - walk) };
      op.hands = [handAt(-0.22, 0.95), biteHand(SOM, op, k, [0.24, 1.12], 'wglass', op.propAng)];
      som(op, x);
      st.focus = st.cam.pos.distanceTo(V(x, 1.5, SZ)); st.cInf = 1.0; st.flash = fin(); break;
    }
    case 12: { // "...sommeliers spit." (insert on the bucket: the eggnog arcs down from his lips above the frame into the bucket; splash)
      st.cam = still(V(1.22, 1.3, -0.85), V(1.22, 0.95, -1.86), 34);
      st.tableGlass = CALI;
      const op = { prop: 'wglass', glassFill: NOG, glassLevel: 0.3, look: -0.3, facing: -0.2, expr: f < 1190 ? 'whistle' : 'grin', headTilt: 6 * smooth((f - 1171) / 5),
        hands: [handAt(-0.22, 0.95), handAt(0.24, 1.12)] };
      som(op, 1.0);
      const mm = mouthAt(SOM, { mode: 'stand', seed: 11, flip: true, ...op }); st.mouthW = [1.0 - mm.dx, mm.dy, SZ];
      st.spit = f >= 1173 && f < 1189 ? (f - 1173) / 16 : -1;
      st.focus = st.cam.pos.distanceTo(V(1.22, 0.95, -1.86)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
