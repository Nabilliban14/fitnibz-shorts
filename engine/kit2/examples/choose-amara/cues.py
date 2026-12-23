import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# page turns (paper whoosh + flap) centred on the cuts
for f, up in [(293, True), (485, False), (869, True), (1083, True)]: ONE.append((whoosh(0.4, up, 400, 6000), F(f - 7))); ONE.append((flap() * 0.7, F(f)))
ONE.append((pop() * 0.6, F(20))); ONE.append((harp(True) * 0.7, F(120)))          # AMARA HAS PCOS / storybook cover
for f in [176, 514]: ONE.append((pop() * 0.6, F(f)))                                 # option cards
for f in [296, 872, 1086]: ONE.append((pop() * 0.6, F(f)))                           # page tabs
ONE.append((whoosh(0.3, True, 300, 3000) * 0.6, F(300)))                            # muffin lifted
ONE.append((thump(80, 0.3) * 0.6, F(326)))
for f in [410, 440]: ONE.append((tick() * 0.5, F(f)))                               # clock ticks while she naps
ONE.append((bell() * 0.5, F(420)))                                                  # 11 o'clock chime
ONE.append((flap() * 0.5, F(511)))                                                  # phone picked up
for f in [600, 614, 640, 662, 682, 738]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(790))); ONE.append((ting(1800, 0.5) * 0.5, F(730)))
ONE.append((bell() * 0.5, F(880)))                                                  # 12 o'clock chime
ONE.append((flap() * 0.8, F(956)))                                                  # winning hand slapped down
ONE.append((sparkle(0.7, 7) * 0.6, F(962)))
ONE.append((harp(False) * 0.6, F(998)))                                             # THE END
ONE.append((flap() * 0.5, F(1024))); ONE.append((whoosh(0.3, True, 300, 3000) * 0.5, F(1040)))                           # brother reaches
for f in [1100, 1118]: ONE.append((tick() * 0.5, F(f)))
N = 1130
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
