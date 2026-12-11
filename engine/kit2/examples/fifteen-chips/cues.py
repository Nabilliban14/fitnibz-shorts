import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [86, 211, 272, 639, 723, 820]: ONE.append((whoosh(0.35, True), F(f)))
for f in [328, 348, 400, 538]: ONE.append((tap(), F(f)))
for f in [14, 231, 248, 686, 728, 794, 852]: ONE.append((pop() * 0.7, F(f)))
for i in range(15): ONE.append((tick() * 0.6, F(88 + i * 2.2)))
for f in [16, 44, 96, 126, 156, 186]: ONE.append((clink() * 0.25, F(f + 8)))
ONE.append((rattle(0.5) * 0.5, F(226))); ONE.append((ding(), F(600))); ONE.append((ting(2600, 0.6), F(499)))
N = 887
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
