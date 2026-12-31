import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# Day One (Jan 1): stomach growl, cup lifted, chip grabs + crunches (one per bowl) + chews, step shuffles, phone taps/pops/ding,
# stamp, spoon clinks on the cup + soft bites, light party-room bed.
N = 940
CHIPS = [352 + 15 * i for i in range(9)]
for f in [148, 295, 494, 751, 840]: ONE.append((whoosh(0.3, True) * 0.35, F(f)))
for f, t in [(6, 'a'), (42, 'b'), (222, 'a'), (272, 'b'), (320, 'a'), (802, 'b')]: ONE.append((lib('ui-pop', t, 0.38), F(f)))
ONE.append((lib('stomach-growl', 'a', 0.55, 1.4), F(108)))
ONE.append((flap() * 0.25, F(162)))                                   # cup lifted toward us
for i, b in enumerate(CHIPS):
    ONE.append((lib('bag-crinkle', 'ab'[i % 2], 0.12, 0.25), F(b - 6)))     # fingers in the bowl
    ONE.append((lib('crunch-bite', 'abcd'[i % 4], 0.32, 0.35), F(b + 4)))
    ONE.append((lib('ui-pop', 'ab'[i % 2], 0.22), F(b + 6)))               # counter pip
    if i < 8: ONE.append((step(i % 2 == 0) * 0.15, F(b + 6)))
ONE.append((lib('chew', 'a', 0.22, 1.0), F(CHIPS[8] + 10)))
ONE.append((lib('ui-pop', 'a', 0.4), F(499)))
ONE.append((lib('phone-typing', 'a', 0.3, 0.6), F(512)))
for f in [509, 534, 546, 560, 576, 594, 640]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(646)))
ONE.append((lib('ding-correct', 'a', 0.45), F(700)))
ONE.append((sparkle(0.6, 6) * 0.4, F(702)))
ONE.append((lib('stamp-thump', 'a', 0.5), F(787)))
for b in [866, 906]:
    ONE.append((clink() * 0.22, F(b - 7)))
    ONE.append((lib('chew', 'ab'[b % 2], 0.2, 0.5), F(b + 9)))
ONE.append((pop() * 0.35, F(910)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
