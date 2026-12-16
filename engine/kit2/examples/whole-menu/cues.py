import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [183, 333, 441, 673, 782, 854]: ONE.append((whoosh(0.35, True), F(f)))
for f in [20, 136, 186, 220, 266, 911, 940]: ONE.append((pop() * 0.6, F(f)))
for f in [444, 484, 600]: ONE.append((tap(), F(f)))
for f in [512, 562]: ONE.append((ding(), F(f)))
for f in [676, 724]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((scratch() * 0.5, F(826)))
for f in [868, 902]: ONE.append((clink() * 0.4, F(f)))
N = 984
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
