// Houston, We Have a Cookie Tin — shot plan (30 fps). Cutting. Office on cookie-exchange day (break-room shell + desks).
// Nadia (new, purple cardigan, dark ponytail) is cutting; her payload = a tin of frosted sugar cookies (180 cal each).
// Mission control = Dev at the next desk (new, teal shirt, glasses, headset). Fitnibz Goal Presets → Cutting, Sort by Protein →
// Quest Frosted Cookies (90 cal, 5 g protein; DB) → In stock, $9.72, Walmart Supercenter 13484 Northwest Fwy, Houston (DB WALMART:2257).
// Twist: four more boxes of the same cookies are already on the exchange table — Dev's among them.
import { clamp01, smooth, easeOut, V, camKeys, blinkAt, jolt, handAt, lerp } from './kit.js';
import { TIN, DPHONE, OTHERS, BOXH, BOXW } from './world.js';
export const TOTAL = 1026;
export const NADIA = { jacket: '#7b4fd6', pants: '#2f3448', boots: '#5a3b2a', hat: 'pony', hair: '#2a1a14', skin: '#b9784f', collar: '#ffffff', buttons: true };
export const DEV = { jacket: '#2a9d8f', pants: '#3b3f52', boots: '#3b2a24', hat: 'hair', hair: '#1a1a1a', skin: '#8d5a3b', glasses: true, collar: '#ffffff', headset: true };
export const SHOTS = [
  { id: 1, a: 0, b: 92 }, { id: 2, a: 93, b: 151 }, { id: 3, a: 152, b: 223 }, { id: 4, a: 224, b: 292 }, { id: 5, a: 293, b: 355 },
  { id: 6, a: 356, b: 435 }, { id: 7, a: 436, b: 728 }, { id: 8, a: 729, b: 862 }, { id: 9, a: 863, b: 896 }, { id: 10, a: 897, b: 975 }, { id: 11, a: 976, b: 1025 },
].map((s) => ({ ...s, set: 'office' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const NX = 2.6, DX = 4.2, SZ = -1.98, SEATH = 0.51; // desk sitters
export const TX = -0.55, TZ = -0.6; // Nadia at the exchange table
export const DTX = 0.45, DTZ = -0.62; // Dev at the exchange table (last shot)
export const LAUNCH = 835;
const REST = [handAt(-0.18, 0.8), handAt(0.18, 0.8)];
/** world position of a hand target (metres, card-relative) for a front card facing the camera */
function handWorld(cx, cz, cam, dx, dy) { const a = Math.atan2(cam.x - cx, cam.z - cz); return [cx + dx * Math.cos(a), dy, cz - dx * Math.sin(a)]; }
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, tin: true, dphone: f < 404, nbox: null, devBox: null };
  const actor = (id, o, x, z, op, y = 0) => st.actors.push({ id, o, view: 'front', x, y, z, blob: op.mode === 'sit' ? 0.0 : 0.45, op: { mode: 'stand', seed: id === 'nadia' ? 7 : 19, blink: blinkAt(f, id.length + 1), facing: 0, look: 0, expr: 'neutral', ...op } });
  const nadSit = (op) => actor('nadia', NADIA, NX, SZ, { mode: 'sit', seat: SEATH, hands: REST, ...op });
  const devSit = (op) => actor('dev', DEV, DX, SZ, { mode: 'sit', seat: SEATH, hands: REST, ...op });
  const still = (p0, l0, p1 = p0, l1 = l0, fov0 = 46, fov1 = fov0) => camKeys([{ f: s.a, pos: p0, look: l0, fov: fov0 }, { f: s.b, pos: p1, look: l1, fov: fov1 }], f, 0);
  const fin = (k = 0.4) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const talk = (f0, f1) => (f >= f0 && f <= f1 && Math.floor(f / 4) % 2 ? 'grin' : 'smile');
  const N_MED = [V(NX, 1.32, 0.45), V(NX, 1.12, SZ)], D_MED = [V(DX, 1.32, 0.45), V(DX, 1.12, SZ)];
  const TWO = [V(3.4, 1.45, 3.0), V(3.4, 1.0, SZ)];
  switch (s.id) {
    case 1: { // T-minus one hour to the office cookie exchange. (pan from the banner + exchange table to the two desks)
      st.cam = camKeys([{ f: 0, pos: V(0.3, 1.65, 3.4), look: V(0.0, 1.45, -2.5), fov: 50 }, { f: 18, pos: V(0.3, 1.65, 3.4), look: V(0.0, 1.45, -2.5), fov: 50 }, { f: 84, pos: TWO[0].clone(), look: TWO[1].clone(), fov: 50 }, { f: 92, pos: TWO[0].clone(), look: TWO[1].clone(), fov: 50 }], f, 0);
      nadSit({ expr: 'smile', look: 0.2 }); devSit({ expr: 'neutral', look: -0.2 });
      st.focus = st.cam.pos.distanceTo(V(3.4, 1.1, SZ)); st.cInf = 0.6; break;
    }
    case 2: { // Astronaut Nadia is cutting. (medium; she salutes)
      st.cam = still(N_MED[0], N_MED[1], V(NX, 1.3, 0.25), N_MED[1], 46);
      const sal = smooth((f - 104) / 7) * (1 - smooth((f - 138) / 8));
      nadSit({ expr: f > 104 ? 'grin' : 'smile', look: 0, hands: [REST[0], handAt(lerp(0.18, 0.11, sal), lerp(0.8, 1.29, sal))] });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.15, SZ)); st.cInf = 4; st.flash = fin(); break;
    }
    case 3: { // Her payload: frosted sugar cookies. (medium-wide; she presents the open tin with both palms)
      st.cam = still(V(2.55, 1.3, 0.9), V(2.55, 1.0, SZ), V(2.55, 1.28, 0.7), V(2.55, 1.0, SZ), 46);
      const pr = smooth((f - 160) / 8);
      nadSit({ expr: 'grin', look: -0.2, facing: -0.15, hands: [handAt(lerp(-0.18, -0.12, pr), lerp(0.8, 0.86, pr)), handAt(lerp(0.18, -0.02, pr), lerp(0.8, 0.88, pr))] });
      st.focus = st.cam.pos.distanceTo(V(TIN[0], 0.85, TIN[2])); st.cInf = 3; st.flash = fin(); break;
    }
    case 4: { // One hundred eighty calories each. (insert on the tin, Nadia soft behind)
      st.cam = still(V(TIN[0] + 0.02, 1.1, -0.55), V(TIN[0], 0.82, TIN[2]), V(TIN[0] + 0.02, 1.06, -0.68), V(TIN[0], 0.82, TIN[2]), 44);
      nadSit({ expr: f > 262 ? 'nervous' : 'smile', look: -0.2 });
      st.focus = st.cam.pos.distanceTo(V(TIN[0], 0.84, TIN[2])); st.cInf = 6; st.flash = fin(); break;
    }
    case 5: { // Houston, we have a problem. (Dev, hand to his headset, shocked)
      st.cam = still(D_MED[0], D_MED[1], V(DX, 1.3, 0.2), D_MED[1], 46);
      const ear = smooth((f - 298) / 6);
      devSit({ expr: f > 300 ? 'shock' : 'neutral', look: 0, hands: [handAt(lerp(-0.18, -0.2, ear), lerp(0.8, 1.27, ear)), REST[1]] });
      st.kick = jolt(f, 300, 7); st.focus = st.cam.pos.distanceTo(V(DX, 1.15, SZ)); st.cInf = 4; st.flash = fin(0.5); break;
    }
    case 6: { // Mission control says: open Fitnibz. (two-shot; Dev points at Nadia, she picks her phone up off the desk)
      st.cam = still(TWO[0], TWO[1], V(3.4, 1.44, 2.8), TWO[1], 50);
      const pt = smooth((f - 360) / 8);
      devSit({ expr: talk(356, 425), look: -0.5, facing: -0.35, hands: [handAt(lerp(-0.18, -0.44, pt), lerp(0.8, 1.05, pt)), handAt(0.18, 0.8)] });
      // reach to the phone (DPHONE is +0.32 m right of her, desk top 0.76), lift it from f404
      const reach = smooth((f - 388) / 9), lift = smooth((f - 406) / 10);
      const hx = lerp(lerp(0.18, DPHONE[0] - NX, reach), 0.27, lift), hy = lerp(lerp(0.8, 0.79, reach), 0.97, lift);
      nadSit({ prop: f >= 404 ? 'phone' : null, expr: f > 406 ? 'grin' : 'smile', look: f < 404 ? 0.4 : 0.15, facing: f < 404 ? 0.25 : 0, hands: [REST[0], handAt(hx, hy)] });
      st.focus = st.cam.pos.distanceTo(V(3.4, 1.1, SZ)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 7: { // Goal Presets … Northwest Freeway. (phone overlay over a soft medium of Nadia)
      st.cam = still(N_MED[0], N_MED[1], V(NX, 1.3, 0.3), N_MED[1], 46);
      nadSit({ prop: 'phone', expr: f > 610 ? 'grin' : 'neutral', look: 0.25, hands: [REST[0], handAt(0.27, 0.97)] });
      st.focus = st.cam.pos.distanceTo(V(NX, 1.15, SZ)); st.cInf = 4 + 9 * smooth((f - 440) / 10) * (1 - smooth((f - 712) / 12)); st.flash = fin(); break;
    }
    case 8: { // Payload swapped. Three, two, one. Launch. (at the exchange table: box held over the table, set down on "Launch")
      const cam = V(-0.5, 2.05, 2.5);
      st.cam = still(cam, V(-0.47, 1.16, -0.45), V(-0.5, 2.03, 2.38), V(-0.47, 1.16, -0.45), 46);
      const down = smooth((f - LAUNCH) / 9), up2 = smooth((f - 850) / 8);
      const bob = f < LAUNCH ? 0.012 * Math.sin((f - 729) * 0.18) : 0;
      // two hands under the box at chest height → lower it onto the table (top 0.92), then let go and cheer
      const hy = lerp(1.06 + bob, 0.92 + BOXH / 2, down), hdx = BOXW / 2 + 0.035;
      const bx = TX + 0.05, bzHeld = TZ + 0.07, bz = lerp(bzHeld, -0.38, down);
      const [wx, , wz] = handWorld(TX, TZ, cam, 0.05, 0);
      st.nbox = [lerp(wx, bx, down), hy - BOXH / 2, lerp(wz + 0.07, bz, down), 0];
      const hands = f < 850 ? [handAt(0.05 - hdx, hy), handAt(0.05 + hdx, hy)] : [handAt(lerp(0.05 - hdx, -0.3, up2), lerp(hy, 1.45, up2)), handAt(lerp(0.05 + hdx, 0.34, up2), lerp(hy, 1.5, up2))];
      actor('nadia', NADIA, TX, TZ, { expr: f > 830 ? 'grin' : 'smile', look: 0, hands, overHead: false });
      st.kick = jolt(f, LAUNCH + 8, 7); st.focus = st.cam.pos.distanceTo(V(TX, 1.2, TZ)); st.cInf = 3; st.flash = fin(); break;
    }
    case 9: { // Mission control reports … (Dev at his desk, finger on the ear cup, talking)
      st.cam = still(D_MED[0], D_MED[1], V(DX, 1.3, 0.25), D_MED[1], 46);
      st.nbox = [TX + 0.05, 0.92, -0.38, 0];
      devSit({ expr: talk(866, 893), look: 0, hands: [handAt(-0.2, 1.27), REST[1]] });
      st.focus = st.cam.pos.distanceTo(V(DX, 1.15, SZ)); st.cInf = 4; st.flash = fin(); break;
    }
    case 10: { // … four more boxes of Quest cookies on the table. (wide on the table: five identical boxes, Nadia stunned)
      st.cam = still(V(0.1, 1.5, 3.6), V(0.1, 1.0, -0.3), V(0.1, 1.47, 3.35), V(0.1, 1.0, -0.3), 49);
      st.nbox = [TX + 0.05, 0.92, -0.38, 0];
      actor('nadia', NADIA, TX, TZ, { expr: f > 900 ? 'shock' : 'smile', look: f > 900 ? 0.6 : 0, facing: f > 900 ? 0.35 : 0, hands: [handAt(-0.18, 0.95), handAt(0.18, 0.95)] });
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.0, -0.2)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 11: { // Everyone's cutting in December. (Dev beside her lifts his own box: he brought one too; both grin)
      const cam = V(-0.08, 1.48, 3.0);
      st.cam = still(cam, V(-0.08, 1.12, -0.6), V(-0.08, 1.46, 2.85), V(-0.08, 1.12, -0.6), 46);
      st.nbox = [TX + 0.05, 0.92, -0.38, 0];
      // Dev's box (OTHERS[1]) — both hands go to its sides on the table, then lift it to chest height toward him
      const box0 = [OTHERS[1][0], 0.92, OTHERS[1][1]], reach = smooth((f - 979) / 8), lift = smooth((f - 990) / 12);
      const cx = lerp(box0[0], DTX, lift), cy = lerp(0.92, 1.03, lift), cz = lerp(box0[2], DTZ + 0.08, lift);
      st.devBox = [cx, cy, cz];
      const hy = cy + BOXH / 2, sx = BOXW / 2 + 0.035, bx = cx - DTX;
      const hl = handAt(lerp(-0.18, bx - sx, reach), lerp(0.95, hy, reach)), hr = handAt(lerp(0.18, bx + sx, reach), lerp(0.95, hy, reach));
      actor('dev', DEV, DTX, DTZ, { expr: f > 995 ? 'grin' : 'smile', look: -0.3, facing: 0, hands: [hl, hr], overHead: false });
      actor('nadia', NADIA, TX, TZ - 0.22, { expr: f > 1000 ? 'grin' : 'shock', look: 0.5, facing: 0.3, hands: [handAt(-0.18, 0.95), handAt(0.18, 0.95)] });
      st.focus = st.cam.pos.distanceTo(V(0, 1.1, -0.6)); st.cInf = 1.5; st.flash = fin(); break;
    }
  }
  return st;
}
