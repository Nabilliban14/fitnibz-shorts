import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [104, 199, 325, 644, 744, 828]: ONE.append((whoosh(0.35, True), F(f)))
for f in [382, 432, 453, 473, 538]: ONE.append((tap(), F(f)))
for f in [14, 80, 116, 303, 656, 664, 690, 764, 874, 917]: ONE.append((pop() * 0.7, F(f)))
for i in range(12): ONE.append((tick() * 0.5, F(276 + i * 2.3)))
ONE.append((thump(80, 0.25), F(303))); ONE.append((ding(), F(580))); ONE.append((ting(2600, 0.6), F(503)))
N = 942
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
