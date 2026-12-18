import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [160, 306, 421, 471, 693, 791]: ONE.append((whoosh(0.3, True), F(f)))
ONE.append((harp(True), F(6))); ONE.append((pop() * 0.5, F(166)))
for f in [312, 330, 348, 366, 384, 402]: ONE.append((tick(), F(f)))
for f in [521, 544, 570, 588, 614]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(640))); ONE.append((pop() * 0.5, F(694))); ONE.append((pop() * 0.5, F(726))); ONE.append((pop() * 0.5, F(758)))
ONE.append((clink(), F(926))); ONE.append((harp(False), F(1030))); ONE.append((thump(60, 0.4), F(1056)))
N = 1080
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
