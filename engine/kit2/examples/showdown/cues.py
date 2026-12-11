import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [75, 187, 252, 389, 423, 463, 523, 787, 861, 925]: ONE.append((whoosh(0.35, True), F(f)))
for f in [554, 587, 604, 623, 680]: ONE.append((tap(), F(f)))
for f in [4, 37, 90, 160, 204, 338, 794, 887, 950]: ONE.append((pop() * 0.7, F(f)))
for i in range(12): ONE.append((tick() * 0.5, F(253 + i * 2.4)))
ONE.append((bell() * 0.6, F(37))); ONE.append((thump(70, 0.35), F(396))); ONE.append((thump(70, 0.35), F(428)))
ONE.append((whoosh(0.25, True, 800, 7000), F(492))); ONE.append((ding(), F(739))); ONE.append((ting(2600, 0.6), F(654)))
for f in [10, 30, 50, 875, 895]: ONE.append((scratch() * 0.25, F(f)))
N = 976
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
