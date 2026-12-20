import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [122, 196, 296, 646, 716, 789, 826]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((ting(1250, 1.0) * 0.5, F(6))); ONE.append((pop() * 0.6, F(20)))
for f in [122, 196, 296, 646, 716]: ONE.append((pop() * 0.6, F(f + 2)))
ONE.append((flap(), F(262)))
for f in [404]: ONE.append((tap(), F(f)))
ONE.append((beep(1800, 0.09), F(462))); ONE.append((thump(90, 0.25) * 0.7, F(499)))
ONE.append((beep(2100, 0.09), F(556))); ONE.append((ding(), F(608)))
ONE.append((thump(60, 0.3), F(828))); ONE.append((sparkle(0.7, 6), F(830)))
N = 851
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
