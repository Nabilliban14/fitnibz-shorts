import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [59, 129, 196, 331, 591, 629, 690, 758]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((pop() * 0.6, F(4))); ONE.append((thump(70, 0.35), F(22)))            # title + TOP SECRET stamp
for f in [62, 93, 131, 594, 632, 766]: ONE.append((pop() * 0.6, F(f)))           # heist tags
ONE.append((sparkle(0.8, 6) * 0.5, F(140)))                                      # the tin calls her name
ONE.append((flap() * 0.7, F(198)))                                               # blueprint unfolds
for f in range(218, 266, 4): ONE.append((tick() * 0.5, F(f)))                    # dotted path drawing
ONE.append((thump(90, 0.3), F(268))); ONE.append((thump(70, 0.35), F(290)))     # TARGET + NOBODY GETS HURT stamp
for f in [389, 421, 437, 449, 505]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(540)))
ONE.append((growl(0.7) * 0.25, F(602)))                                          # soft snore
for f in range(636, 684, 11): ONE.append((step(False) * 0.45, F(f)))             # tiptoes
ONE.append((clink() * 0.7, F(695)))                                              # tin lid lifts
ONE.append((scratch(), F(713))); ONE.append((thump(60, 0.45), F(716)))          # reveal sting: record scratch + hit
N = 836
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
