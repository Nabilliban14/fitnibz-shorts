import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# Palmini (Dec 31): freewheel ticks while the truing wheel spins, wrench/knob clinks, container lids snapping on, stamp thumps,
# fuel-gauge + stomach growl, phone taps + pops + ding, fork dips + bites + chews, a register beep at the counter.
N = 1079
# freewheel ticks: one tick each time the wheel turns 0.32 rad (S1 flick, S5 lazy pushes, S6 coasting)
def coast(f, f0, w0, tau): return 0 if f < f0 else w0 * tau * (1 - math.exp(-(f - f0) / tau))
def smooth(x): x = max(0, min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10)
def spin5(f):
    a = 0.004 * (f - 425)
    for p0, p1 in [(433, 455), (467, 490)]: a += 0.9 * smooth((f - p0) / (p1 - p0))
    return a
def ticks(fa, fb, ang, g):
    last = math.floor(ang(fa) / 0.32)
    for k in range((fb - fa) * 4):
        f = fa + k / 4; c = math.floor(ang(f) / 0.32)
        if c != last: ONE.append((tick() * g, F(f))); last = c
ticks(16, 99, lambda f: coast(f, 16, 0.16, 90), 0.28)
ticks(425, 522, spin5, 0.24)
ONE.append((clink() * 0.35, F(36))); ONE.append((clink() * 0.3, F(508)))   # hand lands on the metal caliper knob
ONE.append((lib('whoosh', 'a', 0.25, 0.5), F(16)))                         # the flick
# cuts
for f in [100, 250, 336, 425, 523, 831, 906, 965]: ONE.append((whoosh(0.3, True) * 0.4, F(f)))
# chips, callouts, cards
for f in [6, 104, 206, 252, 296, 429, 834, 841, 872, 918, 932]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.4), F(f)))
# lids: picked up from the stack (soft flap), snapped on (click)
for starts, dur in [([104, 130, 156, 182, 208], 26), ([836, 850, 864, 878, 892], 14)]:
    for a in starts:
        ONE.append((flap() * 0.3, F(a + 0.22 * dur)))
        ONE.append((tick() * 0.6, F(a + 0.78 * dur))); ONE.append((pop() * 0.35, F(a + 0.78 * dur + 0.5)))
ONE.append((flap() * 0.35, F(344)))                                         # container lifted
# stamps
for f, t in [(348, 'a'), (394, 'b'), (908, 'a')]: ONE.append((lib('stamp-thump', t, 0.5), F(f + 2)))
# empty tank
ONE.append((lib('clock-tick', 'a', 0.3, 1.2), F(429)))
ONE.append((whoosh(0.5, False, 200, 1500) * 0.35, F(490)))                  # gauge needle falls
ONE.append((lib('stomach-growl', 'a', 0.55, 1.4), F(500)))
# phone
ONE.append((lib('ui-pop', 'a', 0.4), F(529)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.6), F(541)))
for f in [539, 564, 580, 600, 618, 644, 688]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(692)))
ONE.append((lib('ding-correct', 'a', 0.45), F(748)))
ONE.append((sparkle(0.6, 6) * 0.4, F(750)))
# counter: register beep, fork dips (clink on the container), bites + chews
ONE.append((beep(1700, 0.08) * 0.2, F(968)))
for b in [974, 998, 1058]:
    ONE.append((clink() * 0.25, F(b - 7)))
    ONE.append((lib('crunch-bite', 'abc'[b % 3], 0.3, 0.4), F(b + 5)))
    ONE.append((lib('chew', 'ab'[b % 2], 0.25, 0.6), F(b + 12)))
ONE.append((pop() * 0.4, F(1018)))                                          # SALAD? bubble
# end card
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
