import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# news sting whoosh at the open + cut whooshes
ONE.append((whoosh(0.5, True, 400, 7000), F(0))); ONE.append((thump(80, 0.3) * 0.7, F(4)))
for f in [62, 189, 245, 369, 640, 705]: ONE.append((whoosh(0.3, True) * 0.7, F(f)))
ONE.append((clink() * 0.6, F(129))); ONE.append((ting(1900, 0.5) * 0.4, F(131)))   # coin clink at $14
ONE.append((flap() * 0.4, F(112)))                                                  # wallet opens
for i in range(12): ONE.append((tick() * 0.5, F(250 + i * 5)))                       # ramen count
ONE.append((pop() * 0.6, F(314)))
for f in [390, 420, 438, 468, 500]: ONE.append((tap(), F(f)))                        # phone taps
ONE.append((ding() * 0.8, F(520)))
for s in [642, 661, 680]: ONE.append((rattle(0.25) * 0.35, F(s + 5))); ONE.append((flap() * 0.3, F(s + 18)))   # bag rustle / pouch set down
ONE.append((pop() * 0.5, F(668)))
ONE.append((pop() * 0.6, F(749)))
N = 830
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
