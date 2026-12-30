import sys; sys.path.insert(0, 'tools')
from sfxlib import *
N = 865
# stamps / callouts / cards
for f in [6, 86, 154, 276, 336, 361, 386, 758, 830]: ONE.append((lib('ui-pop', 'a', 0.45, 0.4), F(f)))
# chip row pops (soft ticks)
for i in range(12): ONE.append((tick() * 0.35, F(279 + i * 3)))
# bag rustle on every dip, crunch + chew on every bite (bite peak = g + 6)
for i, g in enumerate([178, 222, 343, 368, 393]):
    ONE.append((lib('bag-crinkle', 'ab'[i % 2], 0.35, 0.35), F(g - 4)))
    ONE.append((lib('crunch-bite', 'abcd'[i % 4], 0.7, 0.6), F(g + 6))); ONE.append((lib('chew', 'ab'[i % 2], 0.4, 0.7), F(g + 12)))
ONE.append((lib('bag-crinkle', 'b', 0.35, 0.35), F(738))); ONE.append((lib('crunch-bite', 'b', 0.7, 0.6), F(748))); ONE.append((lib('chew', 'a', 0.4, 0.7), F(754)))
ONE.append((lib('bag-crinkle', 'a', 0.5, 0.7), F(758)))  # crumple
# jump cuts + shot changes
for f in [151, 269, 334, 359, 384, 409, 723, 786]: ONE.append((whoosh(0.3, True), F(f)))
# phone taps + verdict
for f in [463, 501, 516, 538, 598]: ONE.append((tap(), F(f)))
ONE.append((lib('ding-correct', 'a', 0.5, 0.8), F(690)))
# game: lose
ONE.append((lib('buzzer-wrong', 'a', 0.45, 0.8), F(792)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
