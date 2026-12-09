import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [83, 211, 292, 583, 633, 712]: ONE.append((whoosh(0.35, True), F(f)))
for f in [334, 356, 404, 532]: ONE.append((tap(), F(f)))
for f in [12, 57, 100, 139, 220, 600, 636, 692, 728]: ONE.append((pop() * 0.7, F(f)))
for f in range(362, 398, 4): ONE.append((tick() * 0.5, F(f)))
ONE.append((thump(60, 0.3), F(268))); ONE.append((ding(), F(422))); ONE.append((rattle(0.6), F(678)))
for f in [150, 176, 664, 690, 654, 680, 722, 730, 744]: ONE.append((pop() * 0.3, F(f + 5)))
N = 760
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
