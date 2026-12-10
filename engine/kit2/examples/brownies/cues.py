import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [97, 145, 190, 250, 366, 420, 455, 520, 840, 888, 945]: ONE.append((whoosh(0.35, True), F(f)))
for f in [584, 620, 640, 658, 710]: ONE.append((tap(), F(f)))
for f in [6, 100, 152, 194, 207, 220, 233, 262, 330, 423, 458, 846]: ONE.append((pop() * 0.7, F(f)))
ONE.append((thump(80, 0.25), F(905))); ONE.append((ding(), F(787))); ONE.append((thump(70, 0.2), F(975)))
N = 1000
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
