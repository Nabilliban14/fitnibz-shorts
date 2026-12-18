// Pizza Night: Live — shot plan (30 fps). Keto · sports-commentary format. Family pizza night called like a big game: delivery is
// 12 minutes out, Renee (new, keto) has a play: the ThinSlim zero net carb crust she found Tuesday on Fitnibz (Dietary: Keto, Sort by
// carbs) → sauce, cheese, oven → delivery car turns the corner / 8 minutes on the timer → doorbell + oven beep → photo finish, both
// pizzas hit the table → the delivery guy wants a slice of hers.
import { smooth, V, camKeys, blinkAt, jolt, handAt, lerp, clamp01 } from './kit.js';
import { T } from './world.js';
export const TOTAL = 820;
export const RENEE = { jacket: '#c39be0', pants: '#2f3448', boots: '#f4f1ea', hat: 'pony', hair: '#5a3020', skin: '#c98a62', collar: '#ffffff', buttons: true };
export const DAD = { jacket: '#2a9d8f', pants: '#3b3f5a', boots: '#2b2e36', hat: 'hair', hair: '#1a1a1a', skin: '#7a4a2f', collar: '#ffffff' };
export const MIA = { jacket: '#f2c14e', pants: '#4f8fd6', boots: '#ffffff', hat: 'pony', hair: '#1a1a1a', skin: '#8a5a3a', collar: '#ffffff', build: 'kid' };
export const DRIVER = { jacket: '#e8483f', pants: '#2b2e36', boots: '#2b2e36', hat: 'cap', cap: '#e8483f', hair: '#3a2416', skin: '#e8b48f', collar: '#ffffff' };
export const SHOTS = [
  { id: 1, a: 0, b: 84 }, { id: 2, a: 85, b: 140 }, { id: 3, a: 141, b: 185 }, { id: 4, a: 186, b: 405 }, { id: 5, a: 406, b: 462 },
  { id: 6, a: 463, b: 485 }, { id: 7, a: 486, b: 535 }, { id: 8, a: 536, b: 578 }, { id: 9, a: 579, b: 626 }, { id: 10, a: 627, b: 705 }, { id: 11, a: 706, b: 819 },
];
export const shotAt = (f) => SHOTS.find((s) => f >= s.a && f <= s.b) ?? SHOTS[SHOTS.length - 1];
export const RX = -0.3, RZ = -0.6, OX = -0.3, OVZ = -2.75, RO = [0.32, -2.42], DOOR = [2.0, -3.05], DX = 0.52, DZ = -0.9;
export const PIZ = [RX, T, -0.3], BOXT = [0.5, T, -0.3];
const DADP = [-0.95, -0.62], MIAP = [0.92, -0.58];
export function frameState(f) {
  const s = shotAt(f);
  const st = { shot: s.id, set: 'home', actors: [], cInf: 0, focus: 3, kick: 0, flash: 0, tint: 0, cam: null, pizza: null, sauce: 1, cheese: 1, baked: false, dbox: null, slice: null, ovenOpen: 0, ovenOn: false, fdoor: 0 };
  const put = (id, o, x, z, op, extra = {}) => st.actors.push({ id, o, view: 'front', x, y: 0, z, blob: 0.45, op: { mode: 'stand', seed: id.length * 5 + 1, blink: blinkAt(f, id.length), facing: 0, look: 0, expr: 'smile', ...op }, ...extra });
  const still = (p0, p1, l0, fov = 46) => camKeys([{ f: s.a, pos: p0, look: l0, fov }, { f: s.b, pos: p1, look: l0.clone(), fov }], f, 0);
  const fin = (k = 0.45) => (s.a === 0 ? 0 : f < s.a + 5 ? k * (1 - (f - s.a) / 5) : 0);
  const rest = [handAt(-0.2, 0.86), handAt(0.2, 0.86)], kidRest = [handAt(-0.15, 0.6), handAt(0.15, 0.6)];
  const wide = () => still(V(0.0, 1.95, 4.6), V(0.0, 1.94, 4.4), V(0.0, 1.0, -0.9), 50);
  const cheer = (k) => [handAt(-0.22 - 0.1 * k, 0.86 + 0.7 * k), handAt(0.22 + 0.1 * k, 0.86 + 0.7 * k)];
  const fam = (k = 0, expr = 'grin') => { put('dad', DAD, DADP[0], DADP[1], { expr, facing: 0.3, look: 0.3, hands: cheer(k) }); put('mia', MIA, MIAP[0], MIAP[1], { expr, facing: -0.3, look: -0.3, hands: [handAt(-0.15 - 0.08 * k, 0.6 + 0.5 * k), handAt(0.15 + 0.08 * k, 0.6 + 0.5 * k)] }); };
  // carrying: tray held level in front of the body with both hands on its rim
  const carryTray = (x, z, y = 0.98) => { st.pizza = [x, y - 0.02, z + 0.08, 0]; return [handAt(-0.2, y), handAt(0.2, y)]; };
  const walkTo = (P0, P1, a, b) => { const w = smooth((f - a) / (b - a)); return { x: lerp(P0[0], P1[0], w), z: lerp(P0[1], P1[1], w), moving: f > a && f < b }; };
  if (f >= 486) st.ovenOn = true;
  switch (s.id) {
    case 1: { // Renee is keto, and it's family pizza night. (wide; family cheers, Renee behind the table)
      st.cam = wide(); fam(smooth((f - 40) / 8));
      put('renee', RENEE, RX, RZ, { expr: 'smile', hands: rest });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.3)); st.cInf = 0.8; break;
    }
    case 2: { // Delivery is twelve minutes out. (Dad on the delivery app)
      st.cam = still(V(DADP[0] + 0.1, 1.55, 3.9), V(DADP[0] + 0.1, 1.54, 3.7), V(DADP[0] + 0.05, 1.1, DADP[1]), 46);
      put('dad', DAD, DADP[0], DADP[1], { prop: 'phone', expr: 'grin', look: -0.1, hands: [handAt(-0.12, 0.92), handAt(0.16, 0.97)] });
      st.focus = st.cam.pos.distanceTo(V(DADP[0], 1.2, DADP[1])); st.cInf = 2; st.flash = fin(); break;
    }
    case 3: { // But Renee has a play. (Renee, determined; telestrator circle)
      st.cam = still(V(RX + 0.05, 1.5, 2.4), V(RX + 0.05, 1.49, 2.25), V(RX, 1.2, RZ), 46);
      put('renee', RENEE, RX, RZ, { expr: f > 150 ? 'stern' : 'smile', hands: [rest[0], handAt(0.2, 0.86 + 0.1 * smooth((f - 160) / 6))] });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.2, RZ)); st.cInf = 2; st.flash = fin(); break;
    }
    case 4: { // Tuesday, she opened Fitnibz. Dietary: Keto. Sort by carbs. ThinSlim zero net carb crust.
      st.cam = still(V(RX + 0.05, 1.5, 1.75), V(RX + 0.05, 1.49, 1.6), V(RX, 1.3, RZ), 46);
      put('renee', RENEE, RX, RZ, { prop: 'phone', expr: f > 350 ? 'grin' : 'smile', look: 0.1, hands: [handAt(-0.12, 1.12), handAt(0.16, 1.18)] });
      st.focus = st.cam.pos.distanceTo(V(RX, 1.25, RZ)); st.flash = fin(0.3);
      st.cInf = f < 192 ? 2 : 2 + 12 * smooth((f - 192) / 10) * (1 - smooth((f - 392) / 10)); break;
    }
    case 5: { // Sauce, cheese… (spoon spreads sauce, then cheese shreds fall from her hand onto the crust)
      st.cam = still(V(RX + 0.05, 1.5, 1.75), V(RX + 0.05, 1.49, 1.62), V(RX, 1.0, -0.45), 46);
      st.pizza = [PIZ[0], PIZ[1], PIZ[2], 0];
      st.sauce = smooth((f - 408) / 22); st.cheese = smooth((f - 436) / 22);
      const sp = f < 432, cx = 0.07 * Math.cos(f * 0.45), cz = 0.05 * Math.sin(f * 0.45);
      const hand = sp ? handAt(-0.01 + cx, 0.97) : handAt(0.05 + 0.04 * Math.sin(f * 0.6), 1.0);
      put('renee', RENEE, RX, RZ, { prop: sp ? 'spoon' : null, propAng: Math.PI, overHead: true, expr: 'grin', look: 0.1, hands: [rest[0], hand] });
      if (!sp && f < 458) st.shred = [RX + 0.05 + 0.04 * Math.sin(f * 0.6), 0.98, PIZ[2] - 0.08];
      st.focus = st.cam.pos.distanceTo(V(RX, 0.85, -0.35)); st.cInf = 2.5; st.flash = fin(); break;
    }
    case 6: { // …and she's in the oven! (she shuts the oven door by its handle; window lights up)
      st.cam = still(V(0.35, 1.45, 0.9), V(0.35, 1.44, 0.75), V(0.05, 0.95, -2.6), 46);
      const shut = smooth((f - 465) / 14); st.ovenOpen = 1 - shut; st.ovenOn = f > 479;
      const ang = st.ovenOpen * 1.45, hy = 0.12 + 0.56 * Math.cos(ang), hz = -2.72 + 0.56 * Math.sin(ang);
      put('renee', RENEE, RO[0], RO[1], { expr: 'grin', facing: -0.3, look: -0.4, hands: [handAt(OX - RO[0] + 0.05, hy), rest[1]] });
      st.focus = st.cam.pos.distanceTo(V(0, 0.8, -2.6)); st.cInf = 2; st.flash = fin(); break;
    }
    case 7: { // The delivery car turns the corner! (wide; family glued to Dad's phone tracker)
      st.cam = wide();
      put('dad', DAD, DADP[0], DADP[1], { prop: 'phone', expr: 'shock', facing: 0.2, look: -0.2, hands: [handAt(-0.12, 1.12), handAt(0.16, 1.2)] });
      put('mia', MIA, MIAP[0], MIAP[1], { expr: 'shock', facing: -0.3, look: -0.4, hands: kidRest });
      put('renee', RENEE, RO[0], RO[1], { expr: 'stern', facing: -0.2, look: -0.3, hands: rest });
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -1.0)); st.cInf = 0.8; st.flash = fin(); break;
    }
    case 8: { // Eight minutes on the timer! (oven close-up, window glowing)
      st.cam = still(V(-0.25, 0.8, -1.35), V(-0.25, 0.8, -1.5), V(-0.3, 0.5, -2.75), 42);
      st.focus = st.cam.pos.distanceTo(V(-0.3, 0.5, -2.75)); st.cInf = 2; st.flash = fin(); break;
    }
    case 9: { // Doorbell! Oven beeps! (door swings open on the driver with the box; Renee pulls the tray out)
      st.cam = still(V(0.95, 1.6, 3.4), V(0.95, 1.59, 3.25), V(0.95, 1.05, -2.8), 48);
      st.fdoor = smooth((f - 582) / 12);
      const dh = [handAt(-0.2, 1.0), handAt(0.2, 1.0)];
      if (st.fdoor > 0.35) { put('driver', DRIVER, DOOR[0], DOOR[1], { expr: 'grin', hands: dh }); st.dbox = [DOOR[0], 0.98, DOOR[1] + 0.08, 0]; }
      const op = smooth((f - 604) / 8) * (1 - smooth((f - 618) / 8)), pull = smooth((f - 610) / 10);
      st.ovenOpen = op;
      if (pull > 0) { const h = carryTray(RO[0], RO[1]); st.pizza = [lerp(OX, RO[0], pull), lerp(0.42, 0.96, pull), lerp(-2.95, RO[1] + 0.08, pull), 0]; st.baked = true;
        put('renee', RENEE, RO[0], RO[1], { expr: 'grin', facing: -0.2, look: -0.3, hands: pull > 0.95 ? h : [handAt(lerp(OX - RO[0], -0.2, pull), lerp(0.5, 0.98, pull)), rest[1]] }); }
      else put('renee', RENEE, RO[0], RO[1], { expr: 'shock', facing: -0.3, look: -0.4, hands: [handAt(OX - RO[0] + 0.05, 0.68 - 0.1 * op), rest[1]] });
      st.focus = st.cam.pos.distanceTo(V(1.0, 1.0, -2.7)); st.cInf = 1.5; st.flash = fin(); st.kick = jolt(f, 582, 5); break;
    }
    case 10: { // It's a photo finish! Both pizzas hit the table! (both race to the table; freeze on the line; set down together)
      st.cam = wide(); st.baked = true;
      const ff = f >= 641 && f < 661 ? 641 : f < 661 ? f : f - 20; // 20-frame freeze-frame for the photo finish
      const r = walkTo(RO, [RX, RZ], 629, 672 - 0), d = walkTo(DOOR, [DX, DZ], 629, 672);
      const rw = { x: lerp(RO[0], RX, smooth((ff - 629) / 23)), z: lerp(RO[1], RZ, smooth((ff - 629) / 23)), moving: ff > 629 && ff < 652 };
      const dw = { x: lerp(DOOR[0], DX, smooth((ff - 629) / 23)), z: lerp(DOOR[1], DZ, smooth((ff - 629) / 23)), moving: ff > 629 && ff < 652 };
      const down = smooth((ff - 656) / 10);
      if (down <= 0) { put('renee', RENEE, rw.x, rw.z, { mode: rw.moving ? 'march' : 'stand', phase: ff / 8, expr: 'grin', hands: carryTray(rw.x, rw.z) });
        put('driver', DRIVER, dw.x, dw.z, { mode: dw.moving ? 'march' : 'stand', phase: ff / 8 + 0.5, expr: 'grin', hands: [handAt(-0.2, 1.0), handAt(0.2, 1.0)] }); st.dbox = [dw.x, 0.98, dw.z + 0.08, 0]; }
      else { const y = lerp(0.98, T + 0.06, down);
        put('renee', RENEE, RX, RZ, { expr: 'grin', hands: [handAt(-0.2, y), handAt(0.2, y)] }); st.pizza = [RX, lerp(0.96, T, down), lerp(RZ + 0.08, PIZ[2], down), 0];
        put('driver', DRIVER, DX, DZ, { expr: 'grin', hands: [handAt(BOXT[0] - DX - 0.2, y), handAt(BOXT[0] - DX + 0.2, y)] }); st.dbox = [lerp(DX, BOXT[0], down), lerp(0.98, T, down), lerp(DZ + 0.08, BOXT[2], down), 0]; }
      fam(f > 680 ? 0.6 * smooth((f - 680) / 6) : 0, f < 641 ? 'shock' : 'grin');
      st.freeze = f >= 641 && f < 661;
      st.focus = st.cam.pos.distanceTo(V(0, 1.0, -0.5)); st.cInf = 0.8; st.flash = fin() + (f >= 641 && f < 645 ? 0.6 * (1 - (f - 641) / 4) : 0); break;
    }
    case 11: { // And the delivery guy? He wants a slice of hers. (two-shot; she hands him a slice)
      st.cam = still(V(0.1, 1.5, 3.2), V(0.1, 1.49, 3.05), V(0.1, 1.1, -0.7), 46); st.baked = true;
      st.pizza = [PIZ[0], PIZ[1], PIZ[2], 0]; st.dbox = [BOXT[0], BOXT[1], BOXT[2], 0];
      const offer = smooth((f - 752) / 10), hx = lerp(0.15, 0.42, offer), hy = lerp(0.95, 1.12, offer);
      const reach = smooth((f - 720) / 12), pickH = handAt(lerp(0.2, 0.12, reach), lerp(0.86, 0.88, reach));
      put('renee', RENEE, RX, RZ, { expr: 'grin', facing: 0.3, look: 0.5, hands: [rest[0], f < 735 ? pickH : handAt(f < 752 ? 0.12 : hx, f < 752 ? 0.88 + 0.07 * smooth((f - 735) / 12) : hy)] });
      if (f >= 735) { const sx = f < 752 ? 0.12 : hx, sy = f < 752 ? 0.88 + 0.07 * smooth((f - 735) / 12) : hy; st.slice = [RX + sx, sy - 0.02, RZ - 0.02, -0.5]; }
      const reach2 = smooth((f - 770) / 10);
      put('driver', DRIVER, DX, DZ, { expr: f > 712 ? 'grin' : 'smile', facing: -0.4, look: -0.6, hands: [f < 716 ? rest[0] : handAt(lerp(-0.3, -0.26, reach2), lerp(1.2, 1.1, reach2)), rest[1]] });
      st.focus = st.cam.pos.distanceTo(V(0.3, 1.1, -0.7)); st.cInf = 2; st.flash = fin(); break;
    }
  }
  return st;
}
