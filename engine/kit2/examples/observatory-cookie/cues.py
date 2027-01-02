import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# Faint Stars, Faint Snack (Jan 3): sleeve crinkle + film peel, thin-cookie crunches + chews, numbers-card pops, tour murmur-free wide
# (soft sparkle on "stars"), flashlight click, crumbs insert, phone taps/typing/ding, verdict sparkle, big-cookie bites, end card.
N = 970
for f in [113, 259, 401, 439, 845]: ONE.append((whoosh(0.3, True) * 0.3, F(f)))
ONE.append((lib('ui-pop', 'a', 0.36), F(6))); ONE.append((tick() * 0.3, F(12)))
ONE.append((lib('bag-crinkle', 'a', 0.2, 0.6), F(28)))          # film peels back
ONE.append((lib('bag-crinkle', 'b', 0.14, 0.35), F(66)))         # cookie out of the sleeve
ONE.append((lib('bag-crinkle', 'a', 0.13, 0.35), F(174)))        # cookie two
for b in [122, 150, 206, 234]:
    ONE.append((lib('crunch-bite', 'abcd'[b % 4], 0.2, 0.3), F(b + 5)))
    ONE.append((lib('chew', 'ab'[b % 2], 0.16, 0.5), F(b + 11)))
ONE.append((lib('ui-pop', 'b', 0.38), F(174))); ONE.append((lib('ui-pop', 'a', 0.34), F(212)))
ONE.append((tick() * 0.35, F(268)))                               # flashlight click on
ONE.append((lib('sparkle', 'a', 0.22, 1.2), F(314)))              # "stars"
ONE.append((sparkle(0.5, 4) * 0.2, F(340)))                       # "faint"
ONE.append((lib('ui-pop', 'b', 0.38), F(405)))
ONE.append((lib('ui-pop', 'a', 0.38), F(444)))
ONE.append((lib('phone-typing', 'a', 0.28, 0.5), F(452)))
for f in [448, 488, 502, 530, 548, 568, 612]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.36), F(618)))
ONE.append((lib('ding-correct', 'a', 0.42), F(736))); ONE.append((sparkle(0.6, 6) * 0.35, F(738)))
ONE.append((lib('ui-pop', 'a', 0.34), F(788)))
ONE.append((lib('ui-pop', 'b', 0.36), F(850))); ONE.append((lib('ui-pop', 'a', 0.36), F(882)))
for b in [858, 922, 938]:
    ONE.append((lib('crunch-bite', 'abcd'[b % 4], 0.22, 0.3), F(b + 5)))
    ONE.append((lib('chew', 'ab'[b % 2], 0.16, 0.5), F(b + 11)))
ONE.append((sparkle(0.7, 6) * 0.25, F(886)))                      # glance at the clear sky
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
