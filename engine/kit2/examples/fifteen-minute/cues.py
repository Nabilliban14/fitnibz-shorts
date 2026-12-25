import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Fifteen-Minute Spot (Dec 26): cut whooshes, knuckle taps on the car, pen scribble, phone taps + ding, ticket tear, stamp thump
for f in [130, 219, 298, 457, 541, 813, 856, 936]: ONE.append((whoosh(0.3, True) * 0.6, F(f)))
ONE.append((pop() * 0.6, F(8))); ONE.append((pop() * 0.5, F(40)))                       # CUTTING chip, gift-tag callout
for i in range(9): ONE.append((tick() * 0.4, F(222 + i * 2)))                           # MINUTE 40 typewriter
for f in [305, 312]: ONE.append((thump(170, 0.14) * 0.9, F(f))); ONE.append((tick() * 0.8, F(f)))   # tap, tap (knuckles on the pillar)
ONE.append((pop() * 0.5, F(334)))                                                       # name card
for f in [464, 476, 488]: ONE.append((scratch() * 0.45, F(f)))                          # pen scribble
for f in [582, 604, 626, 644, 702]: ONE.append((tap(), F(f)))                           # phone taps
ONE.append((ding() * 0.8, F(722)))
ONE.append((scratch() * 0.7, F(819))); ONE.append((flap() * 0.5, F(822)))               # ticket tear
ONE.append((flap() * 0.35, F(846)))                                                     # hand-over
ONE.append((thump(70, 0.35) * 0.9, F(986))); ONE.append((pop() * 0.5, F(987)))          # IMPOUNDED stamp
N = 1020
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
