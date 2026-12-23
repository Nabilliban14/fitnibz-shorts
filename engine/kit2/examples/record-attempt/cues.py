import sys; sys.path.insert(0, 'tools')
from sfxlib import *
for f in [64, 186, 341, 472, 558, 662]: ONE.append((whoosh(0.35, True), F(f)))
ONE.append((whoosh(0.25, False, 400, 5000) * 0.7, F(269)))                 # snap insert onto the chip plate
for f in [10, 132, 192, 476]: ONE.append((pop() * 0.6, F(f)))              # labels
ONE.append((thump(80, 0.3) * 0.7, F(268))); ONE.append((ting(900, 0.5) * 0.5, F(320)))   # "That's it." sad ting
for f in [358, 366, 404, 438]: ONE.append((tap(), F(f)))
ONE.append((ding(), F(418)))
ONE.append((thump(60, 0.3) * 0.6, F(486)))                                   # bowl set down on the table
for f in [514, 536, 558, 580]: ONE.append((clink() * 0.7, F(f - 3)))        # each measure set back on the table
for f in [512, 534, 558, 578]: ONE.append((pop() * 0.5, F(f)))               # cup counter
for f in [603, 697]: ONE.append((flap() * 0.6, F(f)))                        # clipboard page flips
ONE.append((thump(70, 0.4), F(631))); ONE.append((sparkle(0.8, 8) * 0.7, F(633)))      # NEW RECORD stamp
ONE.append((thump(70, 0.35), F(708))); ONE.append((sparkle(0.6, 6) * 0.6, F(710)))     # ALSO A RECORD
ONE.append((clink() * 0.6, F(674)))                                          # plate lifted
ONE.append((pop() * 0.5, F(746)))
N = 830
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
