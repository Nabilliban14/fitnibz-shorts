import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [102, 207, 289, 412, 711, 752, 809]: ONE.append((whoosh(0.35, True), F(f)))
for f in [2, 116, 162, 214, 292, 756]: ONE.append((pop() * 0.6, F(f)))
for f in [374, 380, 386]: ONE.append((beep(1500, 0.08), F(f)))
for f in [448]: ONE.append((tap(), F(f)))
for f in [520]: ONE.append((beep(2200, 0.12), F(f)))
for f in [668]: ONE.append((ding(), F(f)))
ONE.append((thump(70, 0.3), F(830))); ONE.append((rattle(0.8) * 0.5, F(822)))
N = 860
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
