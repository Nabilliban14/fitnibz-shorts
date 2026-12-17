import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [77, 204, 302, 384, 669, 706, 770]: ONE.append((whoosh(0.35, True, 200, 2500), F(f)))
ONE.append((flap() * 0.7, F(6))); ONE.append((step(True), F(30))); ONE.append((step(False), F(42))); ONE.append((step(True), F(54)))
ONE.append((thump(80, 0.25), F(268))); ONE.append((ting(2000, 0.5), F(330)))
for f in [466, 498, 612]: ONE.append((tap(), F(f)))
ONE.append((pop() * 0.6, F(522))); ONE.append((ding(), F(566)))
ONE.append((thump(60, 0.45), F(676))); ONE.append((thump(80, 0.25), F(754))); ONE.append((tick(), F(818)))
N = 832
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
