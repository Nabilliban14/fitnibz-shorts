import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [156, 201, 327, 371, 466, 506, 578, 621, 929, 991]: ONE.append((whoosh(0.35, True), F(f)))
for f in [40, 102, 160, 331, 470, 580, 933]: ONE.append((pop() * 0.7, F(f)))
ONE.append((bell() * 0.6, F(203)))
for f in [289, 400, 548, 1026]: ONE.append((thump(80, 0.3), F(f)))
ONE.append((scratch() * 0.25, F(522)))
for f in [688, 706, 739, 763, 780, 810]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(830))); ONE.append((ting(2600, 0.6), F(897))); ONE.append((ting(1800, 0.5), F(957)))
N = 1064
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
