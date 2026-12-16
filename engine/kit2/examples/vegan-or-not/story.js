// Vegan or Not! — shot plan (30 fps). Game-show format. Vegan.
// June (new, vegan) has ten seconds: gummy bears (gelatin) → not vegan; Caesar dressing (anchovies) → not vegan; final round: a protein
// cookie (most hide butter and eggs) → Fitnibz barcode scanner, Dietary: Vegan → Lenny & Larry's Complete Cookie, Meets every filter
// → Correct! → twist: the grand prize is a lifetime supply of gummy bears.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
import { PODIUM, BUZZER, PED } from './world.js';
export const TOTAL = 938;
export const JUNE = { jacket: '#56a85e', pants: '#3b3f52', boots: '#f4f1ea', hat: 'pony', hair: '#d9a05a', skin: '#f1c9a5', collar: '#fff1d6', glasses: true };
export const HOST = { jacket: '#c9a227', pants: '#2a1630', boots: '#2a1630', hat: 'hair', hair: '#2a1a12', skin: '#8a5a3c', collar: '#ffffff', tie: '#e8483f', moustache: '#2a1a12', lapel: true };
export const SHOTS = [
  { id: 1, a: 0, b: 62 }, { id: 2, a: 63, b: 150 }, { id: 3, a: 151, b: 239 }, { id: 4, a: 240, b: 343 },
  { id: 5, a: 344, b: 478 }, { id: 6, a: 479, b: 769 }, { id: 7, a: 770, b: 860 }, { id: 8, a: 861, b: 937 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
const JX = PODIUM.x, JZ = PODIUM.z - 0.12, // June stands right at the podium; the buzzer sits just behind her hand plane so the hand is drawn ON it
      HX = 0.95, HZ = -1.45;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'studio', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, item: null, spin: true, prize: 0, press: 0 };
  const actor = (id, o, x, z, op) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 4 + 1, blink: blinkAt(f, id.length + 1), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.9), handAt(0.2, 0.9)];
  // buzzer press: right hand comes down on the buzzer at frame b (world → card units)
  const buzz = (b) => { const k = f >= b - 6 && f < b + 10 ? (f < b ? smooth((f - b + 6) / 6) : 1 - smooth((f - b - 4) / 6)) : 0; st.press = Math.max(st.press, f >= b && f < b + 6 ? 1 : 0); st.lit = st.lit || (f >= b && f < b + 26);
    return handAt(BUZZER[0] - JX, PODIUM.top + 0.03 + (1 - k) * 0.16); }; // hand lands ON the dome top (projected)
  const host = (op) => actor('host', HOST, HX, HZ, { facing: -0.35, look: -0.5, ...op });
  const june = (op) => actor('june', JUNE, JX, JZ, { facing: 0.3, look: 0.4, ...op });
  const wide = () => still(V(0.0, 1.75, 3.3), V(0.0, 1.74, 3.15), V(0.0, 1.45, -1.9), 60);
  if ([2, 3, 4, 6].includes(s.id) || (s.id === 5 && f >= 379)) st.sign = false;
  switch (s.id) {
    case 1: { // Welcome back to Vegan or Not!
      st.cam = camKeys([{ f: 0, pos: V(0, 2.2, 5.2), look: V(0, 2.0, -3), fov: 52 }, { f: 62, pos: V(0.0, 1.75, 3.3), look: V(0.0, 1.5, -1.9), fov: 60 }], f, 0);
      const up = 0.5 + 0.5 * Math.sin(f * 0.35);
      host({ expr: 'grin', hands: [handAt(-0.32, 1.35 + 0.05 * up), handAt(0.32, 1.35 + 0.05 * (1 - up))] });
      june({ expr: 'grin', hands: rest });
      st.focus = 4.5; st.cInf = 1.5; break;
    }
    case 2: { // June is vegan, and she has ten seconds.
      st.cam = still(V(-0.75, 1.6, 1.45), V(-0.75, 1.59, 1.3), V(-0.8, 1.3, -1.3), 48);
      june({ expr: f > 105 ? 'stern' : 'grin', facing: 0.1, look: 0.2, hands: [handAt(-0.18, 1.06), handAt(0.18, 1.06)] });
      st.focus = st.cam.pos.distanceTo(V(JX, 1.3, JZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: case 4: { // round items: gummy bears / Caesar dressing
      st.item = s.id === 3 ? 'gummy' : 'caesar';
      const b = s.id === 3 ? 200 : 296;
      st.cam = still(V(-0.4, 1.6, 1.25), V(-0.4, 1.59, 1.12), V(-0.4, 1.15, -1.5), 58); // June + pedestal both in frame for the whole round
      june({ expr: f > b ? 'grin' : 'stern', facing: 0.4, look: 0.6, hands: [handAt(-0.18, 1.06), buzz(b)] });
      host({ expr: f > b + 6 ? 'shock' : 'smile' });
      st.kick = jolt(f, b, 6); st.focus = st.cam.pos.distanceTo(V(-0.4, 1.2, -1.5)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 5: { // Final round: a protein cookie. Most of them hide butter and eggs.
      st.item = 'cookie';
      st.cam = camKeys([{ f: 344, pos: V(0.0, 1.75, 3.3), look: V(0.0, 1.5, -1.9), fov: 60 }, { f: 378, pos: V(0.0, 1.74, 3.2), look: V(0.0, 1.5, -1.9), fov: 60 }, { f: 379, pos: V(0.05, 1.35, 0.35), look: V(PED[0], 1.1, PED[2]), fov: 44 }, { f: 410, pos: V(0.05, 1.35, 0.3), look: V(PED[0], 1.1, PED[2]), fov: 44 }, { f: 425, pos: V(-0.75, 1.6, 1.45), look: V(-0.8, 1.3, -1.3), fov: 48 }, { f: 478, pos: V(-0.75, 1.59, 1.35), look: V(-0.8, 1.3, -1.3), fov: 48 }], f, 0);
      june({ expr: 'nervous', facing: 0.4, look: 0.5, hands: [handAt(-0.18, 1.06), handAt(0.18, 1.06)] });
      host({ expr: 'grin' });
      const tgt = f < 379 ? V(0, 1.3, -1.5) : f < 420 ? V(PED[0], 1.2, PED[2]) : V(JX, 1.3, JZ); st.focus = st.cam.pos.distanceTo(tgt); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 6: { // phone: Scan → Dietary: Vegan → Lenny & Larry's → Meets every filter
      st.item = 'cookie'; st.spin = false;
      st.cam = still(V(-0.75, 1.6, 1.4), V(-0.75, 1.59, 1.2), V(-0.8, 1.3, -1.3), 48);
      june({ prop: 'phone', expr: f > 735 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(JX, 1.3, JZ)); st.flash = fin(0.6);
      st.cInf = f < 486 ? 3 : 3 + 12 * smooth((f - 486) / 12) * (1 - smooth((f - 755) / 12)); break;
    }
    case 7: { // Correct! June wins tonight's grand prize:
      st.item = 'cookie';
      st.cam = wide();
      const j = Math.abs(Math.sin(f * 0.3));
      june({ expr: 'grin', hands: [handAt(-0.3, 1.45 + 0.08 * j), handAt(0.3, 1.45 + 0.08 * j)] });
      host({ expr: 'grin', hands: [handAt(-0.2, 0.9), handAt(-0.42, 1.25)] });
      st.focus = 4.5; st.cInf = 1.5; st.flash = f < 776 ? 0.5 * (1 - (f - 770) / 6) : 0; st.kick = jolt(f, 771, 6); break;
    }
    case 8: { // a lifetime supply of gummy bears. (the tower rises; June's smile drops)
      st.prize = easeOut((f - 866) / 22);
      st.cam = still(V(0.0, 1.75, 3.3), V(0.0, 1.74, 3.15), V(0.0, 1.5, -1.9), 60);
      june({ expr: f > 896 ? 'dazed' : 'grin', facing: 0.4, look: 0.6, hands: f > 896 ? [handAt(-0.18, 1.06), handAt(0.18, 1.06)] : [handAt(-0.3, 1.4), handAt(0.3, 1.4)] });
      host({ expr: 'grin', hands: [handAt(-0.2, 0.9), handAt(-0.42, 1.25)] });
      st.focus = st.cam.pos.distanceTo(V(-0.4, 1.4, -1.6)); st.cInf = 2; st.flash = fin(); break;
    }
  }
  return st;
}
