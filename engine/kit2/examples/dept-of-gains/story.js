// Department of Gains — shot plan (30 fps). Bulking, DMV parody. Government office (new set).
// Darnell (new, skinny, orange hoodie) is called up (NOW SERVING 48). The clerk (new: grey bob, purple cardigan, glasses)
// reads his Form 27-B: breakfast one rice cake, 35 cal → DENIED (stamp on the form); lunch another rice cake → DENIED.
// "Sir, please step aside and open Fitnibz": Goal Presets → Bulking, Sort by Calories → Clif Builders Bar (290 cal, 20 g
// protein, real DB numbers) → APPROVED. Twist: the receipt prints "PROCESSING — PLEASE ALLOW 6-8 WEEKS"; he waits in the
// plastic chair eating the bar.
import { smooth, easeOut, backOut, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01, biteK, chewing, biteHand, EAT_ANG } from './kit.js';
import { CHAIRS, SEATH, CZ, TOP, FORM, STAMP_GRIP, PRINTER } from './world.js';
export const TOTAL = 890;
export const DARNELL = { jacket: '#e8833a', pants: '#3b3f52', boots: '#f4f1ea', hat: 'hair', hair: '#1a1a1a', skin: '#7a4a2f', muscle: 0, collar: '#e8833a' };
export const CLERK = { jacket: '#7b5ea7', pants: '#4a4f5c', boots: '#2b2e36', hat: 'hair', hair: '#b8bcc4', skin: '#e2b08c', glasses: true, buttons: true, collar: '#f4f1ea', muscle: 0 };
const W1 = { jacket: '#56a85e', pants: '#3b3f52', boots: '#2b2e36', hat: 'cap', cap: '#2f4f7a', skin: '#c98a5a', muscle: 0.1, collar: '#56a85e', moustache: '#d9d9de' };
const W2 = { jacket: '#d6577a', pants: '#2b2e36', boots: '#2b2e36', hat: 'pony', hair: '#5a3a24', skin: '#f1c9a5', muscle: 0, collar: '#d6577a' };
export const SHOTS = [
  { id: 1, a: 0, b: 44 }, { id: 2, a: 45, b: 76 }, { id: 3, a: 77, b: 142 }, { id: 4, a: 143, b: 196 }, { id: 5, a: 197, b: 292 },
  { id: 6, a: 293, b: 330 }, { id: 7, a: 331, b: 384 }, { id: 8, a: 385, b: 418 }, { id: 9, a: 419, b: 500 }, { id: 10, a: 501, b: 744 },
  { id: 11, a: 745, b: 775 }, { id: 12, a: 776, b: 827 }, { id: 13, a: 828, b: 889 },
].map((s) => ({ ...s, set: 'office' }));
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const CX = 0.0, CZ_ = -2.45;          // clerk behind window 2
export const DX = 0.62, DZ = -1.15;          // Darnell at the window (customer side)
export const AX = 1.25;
export const AX10 = 2.1;                     // shot 10 mark (plain wall + flag behind him)                       // Darnell's "step aside" mark
const FWD = FORM.z - CZ_;                     // stamp/form depth in front of the clerk card
/** stamp strike: 0 = raised, 1 = rubber on the form; a strike starting at s: 4 up-wind, 3 down, 4 hold, 8 lift */
const strikeK = (f, s) => { const L = f - s; if (L < 0 || L >= 19) return { k: 0, up: 0 }; if (L < 4) return { k: 0, up: smooth(L / 4) }; if (L < 7) return { k: smooth((L - 4) / 3), up: 1 - smooth((L - 4) / 3) }; if (L < 11) return { k: 1, up: 0 }; return { k: 1 - smooth((L - 11) / 8), up: 0 }; };
export const BITES = [842, 866];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: s.set, actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, serve: 48, formState: 0, formHeld: null, stamp: null, rcpt: 0 };
  const put = (id, o, x, z, op, blob = 0.45, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob, ...extra, op: { mode: 'stand', seed: id.length * 7 + 3, blink: blinkAt(f, id.length + 2), facing: 0, look: 0, expr: 'neutral', ...op } });
  const still = (p0, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p0.clone(), look: l0.clone(), fov }], f, 0);
  const glide = (p0, l0, p1, l1, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l1, fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const lap = [handAt(-0.14, 0.62), handAt(0.14, 0.62)];
  const sitAt = (id, o, i, op) => put(id, o, CHAIRS[i], CZ + 0.03, { mode: 'sit', seat: SEATH, hands: lap, ...op }, 0.35);
  const waiters = (op1 = {}, op2 = {}) => { sitAt('w2', W2, 1, { expr: 'neutral', look: 0.2, ...op2 }); };
  // form state by frame (stamps land at 300, 391, 752)
  st.formState = f >= 748 ? 3 : f >= 391 ? 2 : f >= 300 ? 1 : 0;
  // clerk: stampHand = right hand holding the stamp; strike starting frame (rubber lands at start + 7)
  // stamp path around a contact frame C: lift in place (-16..-10), carry over the form (-10..-4), press down (-4..0, lands ON C),
  // hold (0..5), lift (5..10), carry back (10..16), set down on its rest spot (16..20). xk 0 = rest spot, 1 = over the form; yk = lift
  const stampPath = (C) => { if (C === null) return { xk: 0, yk: 0 }; const L = f - C;
    if (L < -16 || L >= 20) return { xk: 0, yk: 0 };
    if (L < -10) return { xk: 0, yk: smooth((L + 16) / 6) }; if (L < -4) return { xk: smooth((L + 10) / 6), yk: 1 };
    if (L < 0) return { xk: 1, yk: 1 - (clamp01((L + 4) / 4)) ** 2 }; if (L < 5) return { xk: 1, yk: 0 };
    if (L < 10) return { xk: 1, yk: smooth((L - 5) / 5) }; if (L < 16) return { xk: 1 - smooth((L - 10) / 6), yk: 1 };
    return { xk: 0, yk: 1 - smooth((L - 16) / 4) }; };
  const REST = [-0.32, FORM.z], LIFT = 0.065, OFF = 0.03;   // OFF: knob sits just right of the drawn hand dot
  const clerk = (op = {}, contact = null, free = handAt(0.2, 1.0), tgt = [0.04, -0.047]) => {
    const { xk, yk } = stampPath(contact);
    const sx = lerp(REST[0], FORM.x + tgt[0], xk), sz = lerp(REST[1], FORM.z + tgt[1], xk), sy = TOP + 0.003 + LIFT * yk;
    put('clerk', CLERK, CX, CZ_, { expr: 'stern', look: 0.25, facing: 0.15, hands: [handAt(sx - OFF - CX, sy + STAMP_GRIP), free], overHead: true, ...op });
    st.stamp = [sx, sy, sz, 0];
  };
  const darnell = (op = {}, x = DX, z = DZ) => put('darnell', DARNELL, x, z, { expr: 'smile', look: -0.4, facing: -0.25, hands: [handAt(-0.2, 0.86), handAt(0.2, 0.86)], ...op });
  const twoShot = () => still(V(0.32, 1.5, 2.7), V(0.22, 1.38, -2.0), 44);
  switch (s.id) {
    case 1: { // Department of Gains. (wide: counter, header sign, waiting chairs; NOW SERVING 47)
      st.serve = 47;
      st.cam = glide(V(-0.55, 1.75, 4.35), V(-0.5, 1.5, -1.9), V(-0.55, 1.74, 4.15), V(-0.5, 1.5, -1.9), 52);
      waiters(); sitAt('darnell', DARNELL, 2, { expr: 'neutral', look: 0.3 });
      clerk({ expr: 'neutral', look: 0 });
      st.focus = st.cam.pos.distanceTo(V(-0.4, 1.2, -1.0)); st.cInf = 0.6; break;
    }
    case 2: { // Now serving: (insert on the NOW SERVING display, 47 flips to 48)
      st.serve = f < 53 ? 47 : 48; st.serveBump = f >= 53 && f < 59 ? 0.012 * Math.sin((f - 53) * 1.6) : 0;
      st.cam = still(V(0.0, 2.15, 1.9), V(0, 2.33, -1.9), 36);
      st.focus = st.cam.pos.distanceTo(V(0, 2.6, -1.9)); st.cInf = 2; st.flash = fin(); break;
    }
    case 3: { // Darnell. He's bulking. (medium on the chairs: he springs up, waves; skinny)
      st.cam = glide(V(-0.6, 2.45, 3.3), V(-0.6, 1.05, -0.4), V(-0.5, 2.45, 3.3), V(-0.5, 1.05, -0.4), 52);
      const up = f >= 84;
      waiters({ look: 0.5, facing: 0.2, expr: f > 100 ? 'stern' : 'neutral' }, { look: 0.4 });
      if (!up) sitAt('darnell', DARNELL, 2, { expr: 'shock', look: 0.1 });
      else { const hop = f < 90 ? 0.05 * Math.sin((f - 84) / 6 * Math.PI) : 0; const wave = Math.sin((f - 84) * 0.5);
        st.actors.push({ id: 'darnell', o: DARNELL, view: 'front', x: CHAIRS[2], y: hop, z: CZ + 0.12, blob: 0.45, op: { mode: 'stand', seed: 9, blink: blinkAt(f, 9), expr: 'grin', look: 0, facing: 0, hands: [handAt(-0.2, 0.86), f < 116 ? handAt(0.34 + 0.05 * wave, 1.55) : (() => { const k = smooth((f - 116) / 6), pump = 0.04 * Math.sin((f - 122) * 0.45) * (f > 122 ? 1 : 0); return handAt(lerp(0.34, 0.3, k), lerp(1.55, 1.3, k) + pump); })()] } }); }
      st.focus = st.cam.pos.distanceTo(V(CHAIRS[2], 1.2, CZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 4: { // The clerk reads his form. (two-shot at window 2: she holds the form up and reads; lowers it at the end)
      st.cam = twoShot();
      const low = smooth((f - 184) / 12);
      const fy = lerp(1.12, TOP + 0.003, low), fz = lerp(CZ_ + 0.14, FORM.z, low), fx = lerp(CX, FORM.x, low);
      st.formHeld = [fx, fy, fz, 0, lerp(-0.25, -Math.PI / 2, low)];
      const hy = fy + 0.02;
      clerk({ expr: 'stern', look: 0.0, headTilt: -6 * (1 - low), hands: [handAt(fx - CX - 0.11, hy), handAt(fx - CX + 0.11, hy)] });
      st.stamp = [REST[0], TOP + 0.003, REST[1], 0];
      darnell({ expr: 'smile' });
      st.focus = st.cam.pos.distanceTo(V(0.25, 1.4, -1.6)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 5: case 7: { // Breakfast: one rice cake. Thirty-five calories. / Lunch: another rice cake. (insert on the form on the counter)
      st.cam = still(V(FORM.x, TOP + 0.74, FORM.z + 0.5), V(FORM.x, TOP, FORM.z + 0.06), 34);
      st.stamp = [REST[0], TOP + 0.003, REST[1], 0]; // the stamp rests in her hand, above the counter (out of frame top)
      st.focus = st.cam.pos.distanceTo(V(FORM.x, TOP, FORM.z)); st.cInf = 1.5; st.flash = fin(); break;
    }
    case 6: case 8: { // Denied. (two-shot: the stamp comes down on the form)
      st.cam = twoShot();
      const hitF = s.id === 6 ? 300 : 391;
      clerk({ expr: 'stern', look: 0.0 }, hitF, handAt(0.2, 1.0), s.id === 6 ? [0.04, -0.047] : [0.04, 0.025]);
      darnell({ expr: f >= hitF ? 'shock' : 'smile', headTilt: f >= hitF ? 4 : 0 });
      st.kick = jolt(f, hitF, 6);
      st.focus = st.cam.pos.distanceTo(V(0.25, 1.4, -1.6)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 9: { // Sir, please step aside and open Fitnibz. (she points right; he side-steps to x AX and pulls out his phone)
      st.cam = still(V(0.65, 1.5, 2.9), V(0.65, 1.35, -2.0), 58);
      const point = smooth((f - 422) / 6) * (1 - smooth((f - 476) / 10));
      const sweep = f > 484 ? Math.sin((f - 484) / 16 * Math.PI) : 0;
      clerk({ expr: f > 486 ? 'neutral' : 'stern', look: 0.4 - 0.6 * sweep, facing: 0.3 - 0.35 * sweep, headTilt: 4 * sweep }, null, handAt(lerp(0.2, 0.36, point), lerp(1.0, 1.4, point)));
      const w0 = 436, w1 = 472;
      if (f < w0) darnell({ expr: 'nervous' });
      else if (f < w1) { const k = (f - w0) / (w1 - w0); st.actors.push({ id: 'darnellS', o: DARNELL, view: 'side', dir: [1, 0], x: lerp(DX, AX, smooth(k)), y: 0, z: DZ, blob: 0.4, op: { mode: 'march', phase: (f - w0) / 15, stride: 0.45, seed: 9, expr: 'nervous', blink: blinkAt(f, 9) } }); }
      else { const pull = smooth((f - 474) / 8), lift = smooth((f - 484) / 8);
        const h1 = f < 474 ? [0.2, 0.86] : f < 484 ? [lerp(0.2, 0.22, pull), lerp(0.86, 0.8, pull)] : [lerp(0.22, 0.16, lift), lerp(0.8, 1.12, lift)];
        darnell({ prop: f >= 482 ? 'phone' : null, expr: f > 490 ? 'smile' : 'nervous', look: -0.1, facing: 0, hands: [handAt(-0.2, 0.86), handAt(...h1)] }, AX, DZ); }
      st.focus = st.cam.pos.distanceTo(V(0.8, 1.4, -1.6)); st.cInf = 1.2; st.flash = fin(); break;
    }
    case 10: { // Goal presets: Bulking … twenty grams of protein. (phone overlay)
      const AX = AX10; st.cam = still(V(AX - 0.33, 1.45, 2.1), V(AX - 0.33, 1.3, -2.0), 46);
      { const dn = smooth((f - 726) / 7), up = smooth((f - 737) / 7);
        const h1 = f < 733 ? [0.2, lerp(1.0, 0.8, dn)] : f < 737 ? [0.22, 0.8] : [lerp(0.22, 0.2, up), lerp(0.8, 0.95, up)];
        darnell({ prop: f < 733 ? 'phone' : f >= 736 ? 'clif' : null, expr: f > 660 ? 'grin' : 'neutral', look: 0.1, facing: 0, hands: [handAt(-0.2, 0.86), handAt(...h1)] }, AX, DZ); }
      st.focus = st.cam.pos.distanceTo(V(AX, 1.3, DZ)); st.cInf = 1.5 + 11 * (1 - smooth((f - 726) / 10)); break;
    }
    case 11: { // Approved. (two-shot: he holds up the Clif bar; the stamp lands APPROVED)
      st.cam = twoShot();
      clerk({ expr: f >= 748 ? 'smile' : 'stern', look: 0.0 }, 748, handAt(0.2, 1.0), [0.0, 0.1]);
      const up = smooth((f - 745) / 5);
      darnell({ prop: 'clif', expr: 'grin', look: -0.4, facing: -0.25, hands: [handAt(-0.2, 0.86), handAt(lerp(0.2, -0.22, up), lerp(0.9, 1.0, up))] });
      st.kick = jolt(f, 748, 6);
      st.focus = st.cam.pos.distanceTo(V(0.25, 1.4, -1.6)); st.cInf = 1.4; st.flash = fin(); break;
    }
    case 12: { // Your gains are now processing. (insert: the receipt prints out of the counter printer)
      st.cam = still(V(PRINTER.x + 0.048, TOP + 0.9, PRINTER.z - 0.02), V(PRINTER.x + 0.048, TOP, PRINTER.z + 0.18), 40);
      st.rcpt = smooth((f - 780) / 34);
      st.stamp = null;
      st.focus = st.cam.pos.distanceTo(V(PRINTER.x, TOP, PRINTER.z + 0.25)); st.cInf = 1.6; st.flash = fin(); break;
    }
    case 13: { // Please allow six to eight weeks. (back in the plastic chair, eating the bar while he waits)
      st.cam = still(V(-0.5, 2.15, 3.5), V(-0.5, 1.05, -0.4), 52);
      st.rcpt = 1; st.formState = 3;
      waiters({ look: 0.4, facing: 0.2, expr: 'neutral' }, { look: 0.3, expr: f > 860 ? 'smile' : 'neutral' });
      const op = { mode: 'sit', seat: SEATH, seed: 9, prop: 'clif', propAng: EAT_ANG };
      const k = biteK(f, BITES, 6, 5, 6);
      const left = f >= BITES[1] + 6 ? 0.5 : f >= BITES[0] + 6 ? 0.75 : 1;
      sitAt('darnell', DARNELL, 2, { ...op, barLeft: left, overHead: true, expr: k > 0.6 ? 'shock' : chewing(f, BITES) ? 'smile' : 'relief', look: 0, hands: [handAt(-0.14, 0.62), biteHand(DARNELL, op, k, [0.16, 0.72], 'clif', EAT_ANG)] });
      st.focus = st.cam.pos.distanceTo(V(CHAIRS[2], 1.0, CZ)); st.cInf = 1.2; st.flash = fin(); break;
    }
  }
  return st;
}
