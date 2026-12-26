import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Gil Caught These Himself (Dec 27): cut whooshes, reel clicks, boot splash-out, stomach growl, phone taps + ding, footsteps, shutter, post pop
for f in [119, 181, 271, 356, 626, 681, 771]: ONE.append((whoosh(0.3, True) * 0.6, F(f)))
for s0 in [122, 186]:
    for i in range(11): ONE.append((tick() * 0.5, F(s0 + i * 3)))
for f in [150, 214]: ONE.append((flap() * 0.6, F(f)))
ONE.append((growl(0.7) * 0.8, F(318)))
for f in [380, 394, 414, 430, 454, 498]: ONE.append((tap(), F(f)))
ONE.append((ding() * 0.8, F(516)))
for i in range(4): ONE.append((step(i % 2 == 0) * 0.45, F(632 + i * 12)))
ONE.append((tick() * 0.9, F(748))); ONE.append((pop() * 0.6, F(749)))
ONE.append((pop() * 0.6, F(776))); ONE.append((ting(2600, 0.6) * 0.5, F(782)))
N = 845
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
