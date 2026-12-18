import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [65, 116, 267, 301, 333, 691, 726, 771, 821]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((ding(), F(10))); ONE.append((thump(80, 0.25), F(86))); ONE.append((beep(1200, 0.2), F(118)))
ONE.append((pop() * 0.6, F(150))); ONE.append((pop() * 0.6, F(205))); ONE.append((pop() * 0.6, F(272))); ONE.append((thump(70, 0.3), F(322)))
for f in [372, 407, 422, 436, 478]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(514))); ONE.append((ding(), F(662))); ONE.append((pop() * 0.6, F(693))); ONE.append((pop() * 0.6, F(734)))
ONE.append((scratch(), F(784))); ONE.append((sparkle(0.7, 6), F(830)))
N = 880
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
