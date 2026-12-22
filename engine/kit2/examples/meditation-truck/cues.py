import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Breathe In. Smell That? — cues (frames at 30 fps)
ONE.append((bell() * 0.5, F(3)))                                   # session start chime
for f in [89, 177, 265, 353, 413, 689]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((sparkle(0.7, 6) * 0.6, F(200)))                       # warm glazed donuts
ONE.append((harp() * 0.5, F(300)))                                # dreamy pull toward the truck
ONE.append((ting(1900, 0.5) * 0.5, F(372)))                       # eyes open
ONE.append((pop() * 0.6, F(421)))                                  # phone out of the pocket
for f in [440, 455, 471, 489, 559]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(598)))                                       # Meets every filter
ONE.append((thump(80, 0.25), F(694)))                              # stands up
for i in range(6): ONE.append((step() * 0.5, F(702 + i * 10)))
ONE.append((scratch() * 0.6, F(767)))                             # reveal: record scratch
ONE.append((whoosh(0.3, False, 500, 4000), F(841))); ONE.append((clink() * 0.6, F(851)))  # sign spins to HALF OFF
N = 868
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
