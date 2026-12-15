import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [114, 266, 331, 620, 669, 747]: ONE.append((whoosh(0.35, True), F(f)))
for f in [8, 60, 182, 270, 624, 672, 760]: ONE.append((pop() * 0.6, F(f)))
for f in [379, 415, 430, 452, 498]: ONE.append((tap(), F(f)))
for f in [580]: ONE.append((ding(), F(f)))
for f in [300]: ONE.append((thump(80, 0.25), F(f)))
ONE.append((pop() * 0.6, F(633))); ONE.append((pop() * 0.6, F(655)))
N = 870
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
