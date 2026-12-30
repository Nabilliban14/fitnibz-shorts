import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Breakfast at the Bus Stop (Dec 30): cut whooshes, chip pops, spoon bites + chews, bus engine + air brake, stomach growl,
# phone taps + ding, sparkle at the new cup's numbers
for f in [113, 261, 351, 414, 713, 776]: ONE.append((whoosh(0.3, True) * 0.5, F(f)))
for f in [6, 22, 116, 182, 314, 356, 386, 716, 744, 804]: ONE.append((pop() * 0.5, F(f)))
for f in [50, 228, 266, 286, 304, 726, 756, 798]: ONE.append((lib('crunch-bite', 'a') * 0.3, F(f + 5)))
for f in [60, 238, 276, 296, 736, 766]: ONE.append((lib('chew', 'a', 0.25, 0.6), F(f)))
ONE.append((whoosh(1.1, False, 80, 700) * 0.55, F(318)))  # the bus pulling in
ONE.append((lib('stomach-growl', 'a', 0.5, 1.3), F(380)))
ONE.append((lib('ui-pop', 'a') * 0.4, F(422)))
for f in [470, 501, 519, 540, 590]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b') * 0.4, F(594)))
ONE.append((lib('ding-correct', 'a') * 0.45, F(655)))
ONE.append((sparkle(0.6, 6) * 0.5, F(746)))
N = 845
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
