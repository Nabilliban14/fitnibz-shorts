// Tonight's Forecast: Hot Flashes — shot plan (30 fps). TV weather studio (new set). Menopause.
// Denise (new, weather presenter, 50s) is in menopause → live: a hot front slides in right behind her own face
// → commercial break: Health → Menopause, Sort Protein → wild sockeye salmon (24 g) + steamable edamame
// → back on air → twist: tomorrow's forecast, "another hot front at six, with a ninety percent chance of salmon".
import { clamp01, smooth, V, camKeys, blinkAt, jolt, handAt } from './kit.js';
export const TOTAL = 915;
export const DENISE = { jacket: '#d6336c', pants: '#2b2e36', boots: '#2b2e36', hat: 'pony', hair: '#b5651d', skin: '#f1c9a5', collar: '#ffffff', lapel: true };
export const SHOTS = [
  { id: 1, a: 0, b: 93 }, { id: 2, a: 94, b: 150 }, { id: 3, a: 151, b: 318 }, { id: 4, a: 319, b: 404 },
  { id: 5, a: 405, b: 738 }, { id: 6, a: 739, b: 770 }, { id: 7, a: 771, b: 914 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const DX = -0.2, DZ = -1.9;
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'studio', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, front: null, tomorrow: false, onair: true };
  const den = (op, extra = {}) => st.actors.push({ id: 'denise', o: DENISE, view: 'front', x: DX, y: 0, z: DZ, blob: 0.45, ...extra, op: { mode: 'stand', seed: 7, blink: blinkAt(f, 7), ...op } });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.82), handAt(0.2, 0.82)];
  const point = (dy) => handAt(0.42, dy);
  switch (s.id) {
    case 1: { // Denise does the weather on Channel Five,
      st.cam = still(V(0.45, 1.5, 2.6), V(0.45, 1.5, 2.4), V(0.45, 1.35, -2.7), 50);
      den({ expr: 'grin', facing: 0.2, look: 0.3, hands: [rest[0], f > 12 ? point(1.32 + 0.03 * Math.sin(f * 0.2)) : rest[1]] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.3, DZ)); st.cInf = 2.5; break;
    }
    case 2: { // and Denise is in menopause.
      st.cam = still(V(-0.05, 1.55, 0.8), V(-0.05, 1.55, 0.65), V(-0.1, 1.38, -2.7), 46);
      den({ expr: 'smile', facing: 0, look: 0, hands: [handAt(-0.12, 1.02), handAt(0.12, 1.02)] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.4, DZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 3: { // Tonight's forecast: a hot front moving in, live, right behind her own face.
      st.cam = still(V(0.28, 1.5, 1.75), V(0.26, 1.5, 1.6), V(0.22, 1.42, -2.7), 48);
      st.front = 2.0 - 2.2 * smooth((f - 168) / 125);
      const hot = f > 262, fan = hot ? Math.sin(f * 0.9) : 0;
      den({ expr: hot ? 'nervous' : 'smile', facing: hot ? 0 : 0.3, look: hot ? 0 : 0.5, headTilt: hot ? 2 * Math.sin(f * 0.3) : 0,
        hands: [rest[0], hot ? handAt(0.3 + 0.04 * fan, 1.42 + 0.03 * fan) : point(1.3)] }, { tint: hot ? '#ffd6cc' : undefined });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.4, DZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 4: { // Commercial break. Two minutes to plan dinner.
      st.cam = still(V(0.35, 1.6, 2.9), V(0.35, 1.6, 2.75), V(0.35, 1.3, -2.6), 52);
      st.onair = f < 326;
      den({ expr: f > 340 ? 'neutral' : 'nervous', facing: 0, look: 0, hands: rest }, { tint: f < 360 ? '#ffd6cc' : undefined });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.3, DZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 5: { // She opens Fitnibz ... and steamable edamame on the side.
      st.onair = false;
      st.cam = camKeys([{ f: 405, pos: V(-0.15, 1.45, 1.0), look: V(-0.2, 1.12, -1.9), fov: 46 }, { f: 738, pos: V(-0.15, 1.44, 0.85), look: V(-0.2, 1.13, -1.9), fov: 46 }], f, 0);
      den({ prop: 'phone', expr: f > 650 ? 'grin' : 'smile', facing: 0, look: 0.1 });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.1, DZ)); st.flash = fin(0.6);
      st.cInf = f < 414 ? 3 : 3 + 12 * smooth((f - 414) / 12) * (1 - smooth((f - 722) / 12)); break;
    }
    case 6: { // Back on air.
      st.cam = still(V(-0.05, 1.55, 0.8), V(-0.05, 1.55, 0.7), V(-0.1, 1.38, -2.7), 46);
      st.onair = f >= 744;
      den({ expr: 'grin', facing: 0, look: 0, hands: [handAt(-0.12, 1.02), handAt(0.12, 1.02)] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.4, DZ)); st.cInf = 3; st.flash = fin(); st.kick = jolt(f, 744, 4); break;
    }
    case 7: { // Tomorrow: another hot front at six, with a ninety percent chance of salmon.
      st.cam = still(V(0.52, 1.5, 2.6), V(0.52, 1.5, 2.45), V(0.52, 1.35, -2.7), 50);
      st.tomorrow = true;
      const salmon = f > 850;
      den({ expr: salmon ? 'grin' : 'smile', facing: 0.25, look: 0.35, hands: [rest[0], point(salmon ? 1.05 : 1.45)] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.3, DZ)); st.cInf = 2.5; st.flash = fin(); break;
    }
  }
  return st;
}
