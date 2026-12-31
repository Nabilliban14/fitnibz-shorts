import sys; sys.path.insert(0, 'tools')
from sfxlib import *
# Weather Cheez-Its (Jan 1): clicker beeps, ON AIR -> COMMERCIAL ding, box rustle on every dip + cracker crunch + chew per bite,
# serving-card pops, cracker counter ticks, phone taps/typing/pops + verdict ding, stamp, map change, a light rimshot on "crumbs".
N = 884
for f in [95, 177, 336, 426, 701, 781]: ONE.append((whoosh(0.3, True) * 0.4, F(f)))
ONE.append((beep(2200, 0.05) * 0.25, F(41))); ONE.append((beep(2200, 0.05) * 0.25, F(839)))
ONE.append((lib('ding-correct', 'b', 0.25), F(96)))                     # studio cue: back to commercial
for f in [6, 103, 181, 252, 291, 338, 712]: ONE.append((lib('ui-pop', 'ab'[f % 2], 0.35), F(f)))
B = [132, 154, 196, 234, 272, 308, 340, 358, 376, 394, 412, 716, 738]
for i, b in enumerate(B):
    ONE.append((lib('bag-crinkle', 'ab'[i % 2], 0.22, 0.35), F(b - 7)))
    ONE.append((lib('crunch-bite', 'abcd'[i % 4], 0.32, 0.4), F(b + 5)))
    if i not in (6, 7, 8, 9): ONE.append((lib('chew', 'ab'[i % 2], 0.22, 0.6), F(b + 12)))
for k in range(14): ONE.append((tick() * 0.45, F(344 + k * 5.6)))   # cracker counter 27 -> 41
ONE.append((lib('ui-pop', 'a', 0.4), F(434)))
ONE.append((lib('phone-typing', 'a', 0.35, 0.55), F(452)))
for f in [448, 474, 486, 516, 530, 552, 590]: ONE.append((tap(), F(f)))
ONE.append((lib('ui-pop', 'b', 0.4), F(594)))
ONE.append((lib('ding-correct', 'a', 0.45), F(664))); ONE.append((sparkle(0.6, 6) * 0.4, F(666)))
ONE.append((lib('stamp-thump', 'a', 0.5), F(766)))
ONE.append((whoosh(0.35, True, 600, 5000) * 0.35, F(840))); ONE.append((sparkle(0.5, 5) * 0.35, F(842)))
ONE.append((lib('rimshot', 'a', 0.35), F(880)))
ONE.append((whoosh(0.4, True, 500, 6000), F(N))); ONE.append((pop(), F(N + 5))); ONE.append((sparkle(0.9, 8), F(N + 12)))
save()
