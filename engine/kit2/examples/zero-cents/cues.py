import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [117, 151, 184, 218, 289, 744, 802]: ONE.append((whoosh(0.35, True), F(f)))
for f in [8, 74, 119, 153, 186, 748]: ONE.append((pop() * 0.7, F(f)))
ONE.append((beep(420, 0.5), F(226))); ONE.append((beep(420, 0.5), F(238)))
for f in [262, 772, 825, 872]: ONE.append((thump(80, 0.25), F(f)))
for f in [352, 396, 428, 458, 470, 486]: ONE.append((tap(), F(f)))
ONE.append((ting(2600, 0.6), F(580))); ONE.append((ding(), F(720)))
N = 897
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
