import sys, math; sys.path.insert(0, 'tools')
from sfxlib import *
# A Milkshake With a Job (Jan 3): showroom murmur bed, keys jingle, cooler door open/shut, bottle clinks, cap twist hiss, numbers pops,
# COFFEE pill, montage whooshes + a glass clink per empty set down + tally pops, phone taps/typing/scan beep/verdict, water handoff, end card.
N = 960
for t in [0, 10, 20, 30]: BEDS.append((lib('store-ambience', 'ab'[t // 10 % 2], 0.09), t))
for f in [85, 175, 284, 397, 744, 808, 885]: ONE.append((whoosh(0.3, True) * 0.3, F(f)))
for f in [346, 363, 380]: ONE.append((whoosh(0.22, True, 600, 5000) * 0.22, F(f)))
ONE.append((lib('ui-pop', 'a', 0.38), F(8)))
for f in [40, 45, 50, 60, 64]: ONE.append((clink() * 0.16, F(f)))              # keys jingle, handoff
# cooler: handle pull + door pop, bottle off the shelf, door swings shut, cap twist
for t0 in [86, 744, 808]:
    ONE.append((lib('fridge-open', 'ab'[t0 % 2], 0.35, 0.9), F(t0 + 9)))
    ONE.append((clink() * 0.2, F(t0 + 30)))
    ONE.append((thump(110, 0.15) * 0.3, F(t0 + 48)))
ONE.append((lib('can-open', 'a', 0.22, 0.45), F(152))); ONE.append((lib('can-open', 'b', 0.22, 0.45), F(781)))
for s in [186, 236, 293, 787]: ONE.append((lib('chew', 'ab'[s % 2], 0.12, 0.35), F(s + 8)))   # soft gulps
ONE.append((lib('ui-pop', 'b', 0.38), F(180))); ONE.append((lib('stamp-thump', 'a', 0.38), F(251)))
ONE.append((lib('ui-pop', 'a', 0.38), F(303)))
# montage: a glass clink as each empty is set down, tally pop
for f in [336, 353, 370, 387]: ONE.append((clink() * 0.28, F(f))); ONE.append((lib('ui-pop', 'ab'[f % 2], 0.3), F(f + 1)))
# phone
ONE.append((lib('ui-pop', 'a', 0.4), F(418)))
ONE.append((lib('barcode-beep', 'a', 0.35), F(438)))
ONE.append((lib('ui-pop', 'b', 0.35), F(448))); ONE.append((lib('phone-notify', 'b', 0.25, 0.6), F(452)))
ONE.append((lib('phone-typing', 'a', 0.28, 0.5), F(478)))
for f in [416, 474, 488, 517, 531, 547, 584]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(590)))
ONE.append((lib('ding-correct', 'a', 0.42), F(650))); ONE.append((sparkle(0.6, 6) * 0.35, F(652)))
ONE.append((lib('ui-pop', 'a', 0.3), F(690)))
# next day
ONE.append((lib('ui-pop', 'b', 0.36), F(746))); ONE.append((lib('stamp-thump', 'b', 0.35), F(761))); ONE.append((lib('ui-pop', 'a', 0.36), F(777)))
ONE.append((clink() * 0.22, F(852)))                                               # water handoff
ONE.append((clink() * 0.22, F(899))); ONE.append((lib('ui-pop', 'b', 0.4), F(919))); ONE.append((sparkle(0.6, 6) * 0.3, F(921)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
