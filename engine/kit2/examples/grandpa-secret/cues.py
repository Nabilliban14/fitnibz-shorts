import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Grandpa's Secret Is Ice Cream (Dec 29): cut whooshes, chip/bubble pops, spoon bites + chew, phone taps + typing + ding,
# report hand-off, title sparkle, KIND OF. stamp
for f in [161, 219, 288, 712, 780, 872]: ONE.append((whoosh(0.3, True) * 0.5, F(f)))
for f in [8, 14, 164, 223, 716]: ONE.append((pop() * 0.5, F(f)))
for i, b in enumerate([34, 92, 132, 240]): ONE.append((lib('chew', 'ab'[i % 2], 0.35, 0.7), F(b + 10)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(294)))
for f in [318, 336, 358, 388, 414, 430, 458, 596, 615, 622]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b') * 0.4, F(462)))
ONE.append((lib('ding-correct', 'a') * 0.45, F(574)))
ONE.append((lib('phone-typing', 'a', 0.4, 0.4), F(602)))
ONE.append((lib('ui-pop', 'a') * 0.35, F(626)))
ONE.append((lib('ding-correct', 'b') * 0.35, F(636)))
ONE.append((whoosh(0.25, True, 900, 5000) * 0.35, F(744)))
ONE.append((lib('sparkle', 'a') * 0.3, F(790)))
ONE.append((lib('chew', 'b', 0.35, 0.7), F(888)))
ONE.append((lib('stamp-thump', 'a') * 0.5, F(881)))
N = 904
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
