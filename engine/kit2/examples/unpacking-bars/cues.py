import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# Thirty Boxes (Jan 2): cardboard flaps, mug clink, EMPTY stamp, fridge/freezer open + close, wrapper crinkle, bar bites + chews,
# 30 BOXES pop, forks jingle, tally pop + ding, phone taps/typing/ding, reward sparkle, soft bites at the end, end card.
N = 906
for f in [110, 150, 197, 287, 342, 428, 722, 814]: ONE.append((whoosh(0.3, True) * 0.32, F(f)))
ONE.append((lib('ui-pop', 'a', 0.38), F(8)))
ONE.append((lib('bag-crinkle', 'a', 0.15, 0.4), F(20)))                   # rummaging in the box
ONE.append((clink() * 0.25, F(30)))                                         # the mug comes out
ONE.append((lib('stamp-thump', 'a', 0.45), F(134))); ONE.append((lib('bag-crinkle', 'b', 0.15, 0.35), F(118))); ONE.append((clink() * 0.2, F(124)))
ONE.append((lib('fridge-open', 'a', 0.4, 0.9), F(150)))
ONE.append((lib('bag-crinkle', 'b', 0.18, 0.4), F(168)))                   # bar out of the box
ONE.append((thump(120, 0.15) * 0.35, F(190)))                               # freezer door shuts
ONE.append((sparkle(0.6, 6) * 0.35, F(180)))
ONE.append((lib('ui-pop', 'b', 0.38), F(202))); ONE.append((lib('ui-pop', 'a', 0.38), F(242)))
for b in [214, 252, 734, 780, 846]:
    ONE.append((lib('crunch-bite', 'abcd'[b % 4], 0.22, 0.3), F(b + 4)))
    ONE.append((lib('chew', 'ab'[b % 2], 0.2, 0.6), F(b + 10)))
ONE.append((lib('ui-pop', 'b', 0.42), F(298)))
ONE.append((flap() * 0.4, F(345))); ONE.append((flap() * 0.35, F(352)))
for f in [369, 374, 379]: ONE.append((clink() * 0.18, F(f)))                # forks jingle
ONE.append((lib('ui-pop', 'a', 0.35), F(362)))
ONE.append((lib('ding-correct', 'b', 0.4), F(404))); ONE.append((lib('ui-pop', 'b', 0.38), F(406)))
ONE.append((lib('ui-pop', 'a', 0.4), F(433)))
ONE.append((lib('phone-typing', 'a', 0.3, 0.5), F(448)))
for f in [445, 472, 484, 518, 532, 554, 600]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(606)))
ONE.append((lib('ding-correct', 'a', 0.45), F(662))); ONE.append((sparkle(0.6, 6) * 0.4, F(664)))
ONE.append((lib('ui-pop', 'a', 0.38), F(726))); ONE.append((lib('stamp-thump', 'b', 0.42), F(764)))
ONE.append((lib('ui-pop', 'b', 0.4), F(818)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
