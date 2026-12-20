import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [143, 309, 342, 684, 823, 908]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((harp(True) * 0.5, F(143))); ONE.append((harp(False) * 0.5, F(300)))
ONE.append((pop() * 0.6, F(88))); ONE.append((pop() * 0.6, F(96)))
for f in [191, 215, 237, 705, 729]: ONE.append((clink() * 0.35, F(f)))
ONE.append((thump(70, 0.35), F(270))); ONE.append((pop(), F(274)))
for f in [410, 429, 451, 473, 582]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(606)))
ONE.append((pop() * 0.6, F(796))); ONE.append((ting(1500, 0.8) * 0.5, F(826))); ONE.append((thump(60, 0.25) * 0.7, F(868)))
N = 964
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
