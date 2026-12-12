import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [138, 185, 232, 294, 476, 548, 673]: ONE.append((whoosh(0.35, True), F(f)))
for f in [163, 206, 258]: ONE.append((thump(80, 0.25), F(f)))
for f in [312, 564, 584, 598, 612]: ONE.append((tap(), F(f)))
ONE.append((beep(1800, 0.12), F(360)))
ONE.append((thump(60, 0.35), F(412))); ONE.append((thump(55, 0.4), F(503)))
ONE.append((ting(2600, 0.6), F(635))); ONE.append((ding(), F(677)))
for f in [14, 79, 477, 730]: ONE.append((pop() * 0.7, F(f)))
N = 784
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
