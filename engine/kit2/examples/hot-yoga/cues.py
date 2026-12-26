import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# It's Hot Yoga (Dec 27): cut whooshes, MYTH pops + strike scratches, FACT dings, stomach growl, phone taps + ding, reveal stamp
for f in [146, 244, 358, 433, 521, 846, 959]: ONE.append((whoosh(0.3, True) * 0.6, F(f)))
for f in [150, 362]: ONE.append((pop() * 0.6, F(f)))
for f in [184, 396]: ONE.append((scratch() * 0.6, F(f)))
for f in [248, 437]: ONE.append((ting(2200, 0.5) * 0.6, F(f)))
ONE.append((growl(0.7) * 0.8, F(300)))
for f in [554, 578, 602, 618, 642, 690]: ONE.append((tap(), F(f)))
ONE.append((ding() * 0.8, F(708)))
ONE.append((thump(70, 0.35) * 0.9, F(962))); ONE.append((pop() * 0.5, F(963)))
N = 1005
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
