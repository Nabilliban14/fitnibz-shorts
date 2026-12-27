import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# The Final Rose Goes to the Chips (Dec 28, IBS): soft whooshes on cuts, chip crunches (Sami), rose lays, stamp/ding,
# phone taps + typing + notify, sparkle on the chips, NO DRAMA stamp, end-card sting.
for f in [138, 194, 276, 332, 596, 665, 745]: ONE.append((whoosh(0.3, True) * 0.45, F(f)))
for f in [42, 98, 754, 778]: ONE.append((lib('crunch-bite', 'abcd'[f % 4]) * 0.5, F(f)))
ONE.append((lib('ding-correct', 'a') * 0.5, F(177)))
ONE.append((lib('ui-pop', 'a') * 0.5, F(240)))
for f in [345, 356, 437, 518]: ONE.append((tap(), F(f)))
ONE.append((lib('phone-typing', 'a', maxdur=2.2) * 0.45, F(362)))
ONE.append((lib('phone-notify', 'a') * 0.55, F(452)))
ONE.append((lib('ding-correct', 'b') * 0.5, F(534)))
for f in [636, 714]: ONE.append((flap() * 0.3, F(f)))
ONE.append((lib('sparkle', 'a') * 0.6, F(726)))
ONE.append((lib('stamp-thump', 'a') * 0.6, F(783)))
N = 805
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
