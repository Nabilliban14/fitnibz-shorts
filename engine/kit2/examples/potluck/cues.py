import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [149, 246, 316, 636, 766, 885]: ONE.append((whoosh(0.35, True), F(f)))
for f in [354, 366, 428, 546]: ONE.append((tap(), F(f)))
for f in [8, 66, 172, 776, 919]: ONE.append((pop() * 0.7, F(f)))
for i in range(3): ONE.append((pop() * 0.5, F(252 + i * 7)))
for i in range(6): ONE.append((tick() * 0.6, F(677 + i * 4)))
for i in range(4): ONE.append((tick() * 0.35, F(100 + i * 12)))
ONE.append((ting(2600, 0.6), F(520))); ONE.append((ding(), F(584))); ONE.append((ting(2000, 0.5), F(734)))
ONE.append((thump(80, 0.25), F(850)))
for f in [889, 909, 929]: ONE.append((clink() * 0.25, F(f + 5)))
N = 954
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
