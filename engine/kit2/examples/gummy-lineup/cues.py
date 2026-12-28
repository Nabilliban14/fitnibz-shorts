import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# The Gummy Bears Did It (Dec 29): cut whooshes, chip/bubble pops, spotlight pops, stamps, sparkles, gasp, phone taps + typing +
# ding, mugshot camera shutters, a rimshot on the last line.
for f in [79, 138, 210, 348, 413, 548, 635, 693, 988, 1031, 1082, 1140]: ONE.append((whoosh(0.3, True) * 0.4, F(f)))
for f in [22, 100, 258, 563, 592, 1122]: ONE.append((pop() * 0.5, F(f)))
for f in [140, 416]: ONE.append((lib('ui-pop', 'a') * 0.3, F(f)))
ONE.append((lib('stamp-thump', 'a') * 0.5, F(350)))
ONE.append((lib('stamp-thump', 'b') * 0.5, F(382)))
ONE.append((lib('sparkle', 'a') * 0.35, F(518)))
ONE.append((lib('crowd-gasp', 'a') * 0.3, F(656)))
ONE.append((lib('ui-pop', 'b') * 0.4, F(700)))
for f in [714, 744, 781, 797, 806, 860]: ONE.append((tap(), F(f)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.7), F(810)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(864)))
ONE.append((lib('ding-correct', 'a') * 0.45, F(948)))
for f, t in [(1008, 'b'), (1018, 'b')]: ONE.append((lib('camera-shutter', t) * 0.45, F(f)))
ONE.append((lib('stamp-thump', 'a') * 0.55, F(1010)))
ONE.append((lib('bag-crinkle', 'b', 0.3, 0.6), F(1040)))
ONE.append((lib('sparkle', 'b') * 0.35, F(1057)))
ONE.append((lib('rimshot', 'a') * 0.35, F(1158)))
N = 1178
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
