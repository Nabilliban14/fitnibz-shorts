import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Teacher Uncrustables (Jan 1): quiet classroom-lunch murmur bed, bites + chews (Caleb and the kids), lunch-box clicks, chip/card pops,
# a slide-whistle-up for "six foot three", phone taps + pops + ding, ×2 PROTEIN stamp, TRADE? pops, a head-shake whoosh, a last bite.
N = 875
for f in [120, 204, 295, 326, 370, 684, 770]: ONE.append((whoosh(0.3, True) * 0.35, F(f)))   # hard cuts
for f in [6, 134, 206, 298, 334, 686, 694]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.4), F(f)))
ONE.append((lib('ui-pop', 'a', 0.4), F(250)))                                   # 6g PROTEIN pops in
# bites (peak = start + 5) and chews
def bite(b, g=0.3, kid=False):
    ONE.append((lib('crunch-bite', 'abcd'[b % 4], g * (0.6 if kid else 1), 0.35), F(b + 5)))
    ONE.append((lib('chew', 'ab'[b % 2], g * (0.55 if kid else 0.8), 0.6), F(b + 10)))
for b in [24, 78, 212, 240, 268, 748, 860]: bite(b)
for b in [12, 70, 40, 96, 58, 104, 150, 230, 700]: bite(b, 0.25, True)
ONE.append((lib('slide-whistle-up', 'a', 0.35, 1.2), F(328)))                   # he stands: six foot three
# phone
ONE.append((lib('ui-pop', 'b', 0.4), F(376)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.6), F(387)))
for f in [382, 418, 432, 456, 474, 498, 548]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'a', 0.4), F(552)))
ONE.append((lib('ding-correct', 'a', 0.45), F(640)))
ONE.append((sparkle(0.6, 6) * 0.4, F(642)))
ONE.append((lib('stamp-thump', 'a', 0.5), F(730)))
ONE.append((lib('ui-pop', 'b', 0.35), F(740)))
for f in [790, 802]: ONE.append((pop() * 0.4, F(f)))                           # TRADE? bubbles
ONE.append((whoosh(0.35, False, 300, 2500) * 0.25, F(842)))                     # head shake
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
