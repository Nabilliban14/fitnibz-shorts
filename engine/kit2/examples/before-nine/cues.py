import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [145, 311, 699, 839, 897]: ONE.append((whoosh(0.35, True), F(f)))
for f in [364, 378, 401, 442, 476, 498, 524, 588]: ONE.append((tap(), F(f)))
for f in [12, 88, 148, 192, 263, 722, 786, 868, 944]: ONE.append((pop() * 0.7, F(f)))
ONE.append((thump(80, 0.25), F(228))); ONE.append((ding(), F(629))); ONE.append((ting(2600, 0.6), F(561))); ONE.append((clink() * 0.4, F(926)))
ONE.append((flap() * 0.5, F(704)))
N = 978
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
