import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# cuts / reveals
for f in [151, 268, 326, 370, 512, 733, 781]: ONE.append((whoosh(0.35, True), F(f)))
for f in [12, 122, 240, 742]: ONE.append((pop() * 0.8, F(f)))
for i in range(6): ONE.append((pop() * 0.6, F(206 + i * 6)))
ONE.append((thump(80, 0.25), F(299))); ONE.append((thump(70, 0.25), F(344)))
for f in [418, 440, 485, 500, 512]: ONE.append((tap(), F(f)))
ONE.append((beep(1800, 0.12), F(558))); ONE.append((ting(2600, 0.6), F(588))); ONE.append((ding(), F(690)))
for f in [811, 833]: ONE.append((thump(160, 0.12) * 0.7, F(f)))
ONE.append((pop(), F(833)))
N = 853
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
