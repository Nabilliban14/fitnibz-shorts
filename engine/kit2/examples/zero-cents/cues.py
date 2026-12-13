import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [115, 219, 290, 368, 443, 499, 850, 912]: ONE.append((whoosh(0.35, True), F(f)))
for f in [8, 74, 118, 222, 293, 914]: ONE.append((pop() * 0.7, F(f)))
for f in [177, 249, 321, 852, 878, 929]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((sparkle(0.8, 7), F(404))); ONE.append((beep(420, 0.5), F(473))); ONE.append((beep(420, 0.5), F(485)))
for f in [548, 576, 596, 619, 662]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(744))); ONE.append((ting(2600, 0.6), F(776))); ONE.append((beep(300, 0.6), F(984)))
N = 1018
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
