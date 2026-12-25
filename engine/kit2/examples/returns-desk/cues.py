import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Reason for Return: Beef — SFX cues (frames at 30 fps)
for f in [175, 250, 341, 446, 523, 816]: ONE.append((whoosh(0.3, True) * 0.6, F(f)))   # cut whooshes
ONE.append((pop() * 0.5, F(8)))                                                         # vegetarian chip
ONE.append((pop() * 0.45, F(104)))                                                      # "from: her uncle" callout
for i in range(9): ONE.append((tick() * 0.5, F(182 + i * 4)))                           # 9 BEEF packs pop
ONE.append((thump(80, 0.3) * 0.6, F(217)))                                              # ALL BEEF stamp
ONE.append((tick() * 0.4, F(254)))                                                      # timestamp
ONE.append((thump(110, 0.2) * 0.5, F(296)))                                             # tower set on the counter
ONE.append((rattle(0.9) * 0.35, F(452)))                                                # receipt printer
ONE.append((flap() * 0.4, F(482))); ONE.append((flap() * 0.3, F(531)))  # phone out of the pocket                                                      # slip torn off
ONE.append((ding() * 0.6, F(458)))                                                      # register ding
ONE.append((pop() * 0.4, F(456)))                                                       # store credit chip
for f in [558, 565, 594, 722]: ONE.append((tap(), F(f)))                                # phone taps
ONE.append((pop() * 0.4, F(596))); ONE.append((pop() * 0.45, F(620)))                   # sent / reply
ONE.append((ding() * 0.5, F(738)))                                                      # verdict
ONE.append((pop() * 0.5, F(768)))                                                       # aisle 5 arrow
ONE.append((scratch() * 0.7, F(856)))                                                   # record-scratch "huh" at the uncle reveal
ONE.append((pop() * 0.4, F(922)))                                                       # gift-from chip
N = 992
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
