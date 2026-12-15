import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [148, 269, 351, 404, 761, 816, 898]: ONE.append((whoosh(0.35, True), F(f)))
for f in [24, 150, 212, 312, 362, 930]: ONE.append((pop() * 0.6, F(f)))
for f in [430, 566, 580, 592, 618, 650]: ONE.append((tap(), F(f)))
for f in [498, 716]: ONE.append((ding(), F(f)))
for f in [360]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((beep(2600, 0.12), F(462))); ONE.append((beep(2600, 0.12), F(905)))
N = 980
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
