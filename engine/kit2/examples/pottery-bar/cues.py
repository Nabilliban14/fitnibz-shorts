import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# Big Bowls, Small Bar (Jan 3): apron pocket rustle + wrapper crinkles/peel, chewy bites + chews, wheel hum + wet clay, clock ticks,
# BIG BOWLS pop, counter pop + sad little boing, apron wipe, phone taps/typing/ding, sting on the swap, layered-bar bites, end card.
N = 966
for f in [159, 245, 313, 353, 419, 758, 844]: ONE.append((whoosh(0.3, True) * 0.3, F(f)))
ONE.append((lib('ui-pop', 'a', 0.38), F(8)))                                # BULKING chip
ONE.append((lib('bag-crinkle', 'a', 0.16, 0.35), F(98)))                   # hand in the apron pocket
ONE.append((lib('bag-crinkle', 'b', 0.22, 0.5), F(108)))                   # bar out
ONE.append((lib('bag-crinkle', 'a', 0.25, 0.5), F(134)))                   # wrapper peeled
ONE.append((lib('ui-pop', 'b', 0.38), F(166))); ONE.append((lib('ui-pop', 'a', 0.38), F(198)))
for b in [172, 206, 806, 826]:
    ONE.append((lib('crunch-bite', 'abcd'[b % 4], 0.2, 0.3), F(b + 4)))
    ONE.append((lib('chew', 'ab'[b % 2], 0.18, 0.6), F(b + 10)))
# wheel: low hum + wet slap while throwing (shot 3)
hum = np.sin(2 * np.pi * 96 * t_(2.2)) * 0.5 + np.sin(2 * np.pi * 192 * t_(2.2)) * 0.2
hum *= np.minimum(1, np.minimum(t_(2.2) / 0.1, (2.2 - t_(2.2)) / 0.2))
ONE.append((hum * 0.05, F(246)))
for f in [252, 266, 280, 294]: ONE.append((lib('chew', 'ab'[f % 2], 0.12, 0.3), F(f)))
for f in [250, 262, 274, 286, 298]: ONE.append((lib('clock-tick', 'a', 0.25, 0.2), F(f)))
ONE.append((lib('ui-pop', 'b', 0.35), F(248))); ONE.append((lib('ui-pop', 'a', 0.35), F(279)))
ONE.append((thump(90, 0.2) * 0.25, F(315))); ONE.append((lib('ui-pop', 'a', 0.4), F(320)))   # bowl lifted, BIG BOWLS pill
ONE.append((lib('ui-pop', 'b', 0.38), F(360))); ONE.append((lib('stamp-thump', 'a', 0.38), F(392))); ONE.append((lib('boing', 'a', 0.22), F(398)))
ONE.append((lib('bag-crinkle', 'b', 0.12, 0.6), F(420)))                   # hands wiped on the apron
ONE.append((thump(300, 0.08) * 0.15, F(447)))                              # phone picked up off the cart
ONE.append((lib('ui-pop', 'a', 0.38), F(456)))
ONE.append((lib('phone-typing', 'a', 0.28, 0.5), F(466)))
for f in [462, 492, 504, 529, 544, 564, 606]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(612)))
ONE.append((lib('ding-correct', 'a', 0.42), F(640))); ONE.append((sparkle(0.6, 6) * 0.35, F(642)))
ONE.append((lib('ui-pop', 'a', 0.35), F(691)))
ONE.append((lib('ui-pop', 'b', 0.38), F(762)))                             # NEXT CLASS chip
ONE.append((lib('bag-crinkle', 'a', 0.16, 0.35), F(766))); ONE.append((lib('bag-crinkle', 'b', 0.22, 0.45), F(772))); ONE.append((lib('bag-crinkle', 'a', 0.25, 0.45), F(788)))
ONE.append((lib('ui-pop', 'a', 0.4), F(786))); ONE.append((lib('stamp-thump', 'b', 0.4), F(793)))
ONE.append((lib('ui-pop', 'b', 0.38), F(860))); ONE.append((sparkle(0.6, 6) * 0.3, F(930)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
