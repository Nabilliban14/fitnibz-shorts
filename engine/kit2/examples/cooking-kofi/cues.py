import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [165, 236, 357, 579, 651, 703, 791]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((ding(), F(8))); ONE.append((pop() * 0.6, F(134))); ONE.append((pop() * 0.6, F(172)))
ONE.append((rattle(0.5), F(300))); ONE.append((pop() * 0.6, F(316)))
for f in [371, 452, 470, 482, 530]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(550))); ONE.append((pop() * 0.6, F(584))); ONE.append((rattle(0.7), F(622)))
ONE.append((pop() * 0.6, F(654))); ONE.append((pop() * 0.6, F(706))); ONE.append((scratch(), F(744))); ONE.append((thump(70, 0.3), F(752)))
ONE.append((bell(), F(800))); ONE.append((pop() * 0.6, F(846)))
N = 900
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
