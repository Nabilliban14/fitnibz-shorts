import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# She Bakes When She's Nervous (Dec 30): oven timer ding, cut whooshes, chip pops, cookie bites + chew, phone taps + verdict ding,
# stamp thumps, celebration sparkle
ONE.append((ding() * 0.5, F(3)))
for f in [110, 238, 304, 320, 335, 349, 454, 750, 821]: ONE.append((whoosh(0.3, True) * 0.45, F(f)))
for f in [6, 62, 142, 190, 241, 286, 356, 821]: ONE.append((pop() * 0.5, F(f)))
ONE.append((lib('ui-pop', 'a') * 0.35, F(126)))
for i, b in enumerate([277, 312, 328, 343, 765, 787]): ONE.append((lib('crunch-bite', 'abcd'[i % 4]) * 0.45, F(b))); ONE.append((lib('chew', 'ab'[i % 2], 0.3, 0.6), F(b + 6)))
for f in [492, 546, 562, 580, 638]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b') * 0.35, F(640)))
ONE.append((lib('ding-correct', 'a') * 0.4, F(700)))
for f in [410, 798, 866]: ONE.append((lib('stamp-thump', 'ab'[f % 2]) * 0.5, F(f)))
ONE.append((lib('sparkle', 'a') * 0.3, F(868)))
N = 920
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
