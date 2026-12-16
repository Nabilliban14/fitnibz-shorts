import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [70, 173, 330, 410, 808, 868, 925]: ONE.append((whoosh(0.35, True), F(f)))
for f in [16, 104, 236, 362, 892]: ONE.append((pop() * 0.6, F(f)))
for f in [72, 332, 810]: ONE.append((thump(90, 0.25), F(f)))
for f in [444, 484, 498, 509, 606]: ONE.append((tap(), F(f)))
for f in [700, 750]: ONE.append((ding(), F(f)))
ONE.append((growl(0.5) * 0.3, F(846)))
ONE.append((flap() * 0.6, F(870)))
N = 986
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
