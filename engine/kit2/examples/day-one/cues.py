import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [109, 166, 246, 301, 653, 742, 809]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((pop() * 0.6, F(10))); ONE.append((pop() * 0.6, F(120))); ONE.append((ting(1800, 0.5), F(176)))
ONE.append((thump(60, 0.4), F(262)))
for f in [320, 326, 332]: ONE.append((beep(1200, 0.07), F(f)))
for f in [415, 440, 456, 470, 518]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(596))); ONE.append((thump(80, 0.3), F(692))); ONE.append((sparkle(0.8, 7), F(760))); ONE.append((pop(), F(832)))
N = 858
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
