import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [96, 225, 335, 374, 695, 770, 851]: ONE.append((whoosh(0.35, True), F(f)))
for f in [434, 469, 488, 508, 556]: ONE.append((tap(), F(f)))
for f in [6, 111, 228, 275]: ONE.append((pop() * 0.7, F(f)))
for f in [180, 735, 815, 866]: ONE.append((thump(70, 0.3), F(f)))
ONE.append((ding(), F(640)))
for f in [345, 357]: ONE.append((pop() * 0.3, F(f)))
N = 892
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
