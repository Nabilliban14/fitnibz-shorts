import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# Garage Mac (Jan 1): sanding strokes, cut whooshes, chip/card pops, fork clinks + chews, box flap, phone taps/typing/ding,
# stamp, the bowl set down on the side table and its wobble knocks, a little boing on the shrug, end card.
N = 944
def sand(d=0.42):
    x = bp(rng.standard_normal(int(d * SR)), 1800, 6500); e = np.sin(np.linspace(0, np.pi, len(x))) ** 1.5
    return x * e * 0.5
for f in range(4, 132, 15): ONE.append((sand() * 0.55, F(f)))
for f in [137, 317, 422, 725, 782, 840]: ONE.append((whoosh(0.3, True) * 0.35, F(f)))
for f in [6, 106, 140, 226, 274, 336, 733, 762, 790, 806]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.4), F(f)))
for b in [160, 188, 248, 292, 748, 796]:
    ONE.append((clink() * 0.3, F(b - 7)))
    ONE.append((lib('chew', 'ab'[b % 2], 0.3, 0.6), F(b + 12)))
ONE.append((flap() * 0.4, F(323)))
ONE.append((lib('ui-pop', 'a', 0.4), F(434)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.6), F(455)))
for f in [452, 476, 490, 514, 530, 550, 580]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(584)))
ONE.append((lib('ding-correct', 'a', 0.45), F(640))); ONE.append((sparkle(0.6, 6) * 0.4, F(642)))
ONE.append((lib('stamp-thump', 'a', 0.5), F(788)))
ONE.append((thump(160, 0.18) * 0.5, F(861)))                                   # bowl lands on the table
for f in [871, 881, 893, 903, 913]: ONE.append((thump(320, 0.08) * 0.45, F(f)))  # wobble knocks
ONE.append((lib('boing', 'a', 0.3, 0.7), F(912)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
