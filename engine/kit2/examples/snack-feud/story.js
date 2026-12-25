// Snack Feud: "Survey Says: Too Small" — shot plan (30 fps). Bulking · game-show format.
// Host (new: tall, silver pompadour, sparkly purple jacket, stick mic) welcomes us back; Devon (new: early 20s, very skinny, oversized
// red tank top, white headband, long thin arms) is one answer from the prize. Survey: 100 gym bros, "name something too small for a
// bulk". Devon buzzes: "A rice cake!" → #2 RICE CAKE 23. Fitnibz lifeline: Devon pulls his phone from his pocket → Goal Presets →
// Bulking → Sort by Calories → Power Crunch Pro (330 cal, 20 g protein) → Meets every filter → Manvel H-E-B, Aisle 4, A13, $6.98.
// "And the number one answer…" → #1 DEVON 41 → wide: Devon looks down at his own arms, host shrugs, confetti.
import { smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, biteHand, BITE, clamp01, lerp } from './kit.js';
import { PODIUM, BUZZER } from './world.js';
export const TOTAL = 960;
export const DEVON = { jacket: '#e8483f', pants: '#2f3448', boots: '#f4f1ea', hat: 'hair', hair: '#3a2418', skin: '#c98d5e', bare: true, muscle: -0.5, build: 'skinny', headband: '#ffffff', headband2: '#e8483f' };
export const HOST = { jacket: '#7b3fb5', pants: '#2a1630', boots: '#1d1b22', hat: 'hair', hair: '#d4d8e0', pomp: true, skin: '#e8b48f', collar: '#ffffff', tie: '#ffd84a', lapel: true, sparkle: true };
BITE.smic = [-14, -62];
export const SHOTS = [
  { id: 1, a: 0, b: 64 }, { id: 2, a: 65, b: 168 }, { id: 3, a: 169, b: 305 }, { id: 4, a: 306, b: 365 },
  { id: 5, a: 366, b: 436 }, { id: 6, a: 437, b: 798 }, { id: 7, a: 799, b: 883 }, { id: 8, a: 884, b: 959 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const DX = PODIUM.x, DZ = PODIUM.z - 0.12, HX = 0.75, HZ = -0.5;
export const FLIP2 = 404, FLIP1 = 866, BUZZF = 314;
export const PH = { pocket: 449, out: 459, up: 472, back: 780, gone: 793 }; // phone: hand to pocket, phone out, at chest; back into the pocket
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'studio', actors: [], cInf: 0, focus: 4, kick: 0, flash: 0, tint: 0, cam: null, press: 0, lit: false, flip: {} };
  st.flip[2] = smooth((f - FLIP2) / 9); st.flip[1] = smooth((f - FLIP1) / 9);
  const actor = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, ...extra, op: { mode: 'stand', seed: id.length * 4 + 1, blink: blinkAt(f, id.length + 1), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.92), handAt(0.2, 0.92)];
  const onPod = [handAt(-0.2, PODIUM.top + 0.02), handAt(0.17, PODIUM.top + 0.02)];
  // buzzer slam: right hand comes down on the dome at frame b and stays on it a beat
  const buzz = (b) => { const k = f >= b - 6 && f < b + 16 ? (f < b ? smooth((f - b + 6) / 6) : 1 - smooth((f - b - 10) / 6)) : 0; st.press = Math.max(st.press, f >= b && f < b + 12 ? 1 : 0); st.lit = st.lit || (f >= b && f < b + 40);
    return handAt(BUZZER[0] - DX, PODIUM.top + 0.035 + (1 - k) * 0.18); };
  const host = (op = {}, x = HX, z = HZ) => { const o = { prop: 'smic', overHead: true, expr: 'grin', facing: -0.3, look: -0.4, ...op }; const free = o.hands ? o.hands[0] : handAt(-0.22, 0.95);
    o.hands = [free, biteHand(HOST, o, 1, [0.2, 1.0], 'smic')]; actor('host', HOST, x, z, o, { scale: 1.06 }); };
  const devon = (op = {}) => actor('devon', DEVON, DX, DZ, { facing: 0.3, look: 0.4, expr: 'grin', hands: onPod, ...op });
  const devCam = (p0 = V(0.9, 1.55, 2.6), p1 = V(0.86, 1.54, 2.4)) => still(p0, p1, V(DX - 0.05, 1.12, DZ), 44);
  const midCam = () => still(V(-0.05, 2.35, 3.9), V(-0.05, 2.35, 3.7), V(-0.05, 2.6, -3.0), 60);
  switch (s.id) {
    case 1: { // Welcome back to Snack Feud! (wide studio, host centre, bulbs chase)
      st.cam = camKeys([{ f: 0, pos: V(-0.1, 3.2, 8.4), look: V(-0.1, 2.9, -3), fov: 56 }, { f: 64, pos: V(-0.05, 2.45, 4.7), look: V(-0.05, 2.65, -3), fov: 58 }], f, 0);
      const up = 0.5 + 0.5 * Math.sin(f * 0.3);
      host({ expr: 'grin', facing: 0, look: 0, hands: [handAt(-0.36, 1.32 + 0.06 * up)] }, 0.1, 0.1);
      devon({ expr: 'grin', facing: 0.4, look: 0.5 });
      st.focus = 7; st.cInf = 1.2; break;
    }
    case 2: { // Devon is bulking, and he's one answer from the prize.
      st.cam = devCam();
      devon({ expr: f > 118 ? 'nervous' : 'grin', facing: 0.15, look: 0.3 });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.3, DZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 3: { // We asked a hundred gym bros: name something too small for a bulk. (host reads the card; board with hidden slots)
      st.cam = midCam();
      const read = f < 262;
      host({ lprop: 'qcard', expr: read ? 'smile' : 'grin', facing: read ? -0.1 : -0.3, look: read ? -0.6 : -0.4, hands: [handAt(-0.24, 1.12)] });
      devon({ expr: 'nervous', facing: 0.4, look: 0.6 });
      st.focus = 5; st.cInf = 1.5; st.flash = fin(); break;
    }
    case 4: { // Devon: "A rice cake!" (slams the buzzer)
      st.cam = devCam(V(0.86, 1.54, 2.45), V(0.78, 1.52, 2.15));
      devon({ expr: f >= BUZZF ? 'shout' : 'stern', facing: 0.25, look: 0.4, hands: [handAt(-0.2, PODIUM.top + 0.02), buzz(BUZZF)] });
      st.kick = jolt(f, BUZZF, 6); st.focus = st.cam.pos.distanceTo(V(DX, 1.3, DZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 5: { // Survey says... number two! (slot #2 flips; Devon pumps his fist)
      st.cam = midCam();
      const pump = f >= 414 ? Math.abs(Math.sin((f - 414) * 0.32)) : 0;
      devon({ expr: f >= 412 ? 'grin' : 'nervous', facing: 0.4, look: 0.7, hands: f >= 412 ? [handAt(-0.2, PODIUM.top + 0.02), handAt(0.3, 1.5 + 0.12 * pump)] : onPod });
      host({ expr: f >= 412 ? 'grin' : 'smile', facing: -0.2, look: -0.8, hands: [handAt(-0.42, 1.3)] });
      st.kick = jolt(f, FLIP2 + 8, 5); st.focus = 5; st.cInf = 1.5; st.flash = fin(); break;
    }
    case 6: { // Fitnibz lifeline: Devon steps out beside his podium, pulls the phone from his pocket → Goal Presets → Bulking → Sort by Calories → Power Crunch Pro → aisle
      st.cam = still(V(1.3, 1.6, 2.6), V(1.27, 1.6, 2.5), V(-0.55, 1.75, 0.24), 50);
      const pk = (a, b) => smooth((f - a) / (b - a));
      const sx = DX + 0.5 * pk(437, 449), walking = f >= 437 && f < 449;
      let hand, prop = null;
      const side = [0.24, 0.86], pocket = [0.22, 0.62], chest = [0.24, 0.9];
      if (f < 449) hand = handAt(...side);
      else if (f < PH.out) hand = handAt(...lerpP(side, pocket, pk(449, PH.out - 2)));              // hand goes down into the pocket
      else if (f < PH.out + 3) { hand = handAt(...pocket); prop = 'phone'; }                         // grabs the phone
      else if (f < PH.back) { hand = handAt(...lerpP(pocket, chest, pk(PH.out + 3, PH.up))); prop = 'phone'; }
      else if (f < PH.gone) { hand = handAt(...lerpP(chest, pocket, pk(PH.back, PH.gone - 2))); prop = 'phone'; } // back into the pocket
      else hand = handAt(...lerpP(pocket, side, pk(PH.gone + 1, 798)));
      st.actors.push({ id: 'devon', o: DEVON, view: 'front', x: sx, y: 0, z: DZ, blob: 0.45, op: { mode: walking ? 'march' : 'stand', phase: walking ? (f - 437) * 0.5 : 0, seed: 21, blink: blinkAt(f, 6),
        prop, overHead: true, expr: f > 640 ? 'grin' : 'smile', facing: walking ? 0.5 : 0.05, look: 0.1, hands: [handAt(-0.22, 0.86), hand] } });
      st.focus = st.cam.pos.distanceTo(V(sx, 1.2, DZ)); st.cInf = f < 470 ? 2.5 : 2.5 + 10 * smooth((f - 470) / 12) * (1 - smooth((f - 776) / 12)); st.flash = fin(); break;
    }
    case 7: { // And the number one answer... (drumroll; slot #1 flips: DEVON 41)
      st.cam = still(V(-0.05, 3.55, 2.3), V(-0.05, 3.55, 2.0), V(-0.05, 3.6, -3.9), 50);
      const drum = f < FLIP1 ? 0.012 * Math.sin(f * 1.7) : 0;
      devon({ expr: f >= FLIP1 + 8 ? 'shock' : 'nervous', facing: 0.4, look: 0.7, hands: f < FLIP1 ? [handAt(-0.12, 1.32 + drum), handAt(0.12, 1.32 - drum)] : onPod });
      host({ expr: f >= FLIP1 + 4 ? 'shock' : 'smile', facing: -0.2, look: -0.8, hands: [handAt(-0.4, 1.28)] });
      st.kick = jolt(f, FLIP1 + 8, 6); st.focus = 6; st.cInf = 1.5; st.flash = fin(); break;
    }
    case 8: { // Devon. (wide: Devon looks down at his own skinny arms; host shrugs; confetti)
      st.cam = still(V(-0.05, 2.35, 3.7), V(-0.05, 2.33, 3.5), V(-0.05, 2.55, -3.0), 60);
      const lift = smooth((f - 890) / 10);
      devon({ expr: f > 892 ? 'downcast' : 'shock', facing: 0.1, look: 0, headTilt: f > 892 ? 4 : 0, hands: [handAt(lerp(-0.2, -0.3, lift), lerp(PODIUM.top + 0.02, 1.3, lift)), handAt(lerp(0.17, 0.3, lift), lerp(PODIUM.top + 0.02, 1.3, lift))] });
      const sh = smooth((f - 900) / 8);
      host({ expr: f > 900 ? 'smile' : 'shock', facing: -0.25, look: -0.6, hands: [handAt(lerp(-0.4, -0.46, sh), lerp(1.28, 1.42, sh))] });
      st.focus = 6.5; st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
const lerpP = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
