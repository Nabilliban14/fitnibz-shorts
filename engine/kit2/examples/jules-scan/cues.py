import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [168, 229, 291, 352, 457, 825, 905]: ONE.append((whoosh(0.35, True), F(f)))
for f in [514]: ONE.append((tap(), F(f)))
for f in [34, 68, 128, 356, 405, 788, 840]: ONE.append((pop() * 0.7, F(f)))
for f in [202, 266, 329]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((beep(1800, 0.12), F(592))); ONE.append((ding(), F(778)))
for i in range(4): ONE.append((beep(1800, 0.09), F(836 + i * 20)))
ONE.append((beep(1500, 0.14), F(926)))
N = 950
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
